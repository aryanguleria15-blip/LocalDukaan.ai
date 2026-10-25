
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import request from "supertest";
import esmock from "esmock";
import mongoose from "mongoose";

const ORDER_ID = new mongoose.Types.ObjectId().toString();
const PARTNER_ID = new mongoose.Types.ObjectId().toString();
const OTHER_PARTNER_ID = new mongoose.Types.ObjectId().toString();

let app;
let mockOrder;
let mockIo;
let currentOrder;
let updateResult;
let lastUpdateFilter;
let lastUpdateDocument;

const makeQuery = (value) => ({
  select() {
    return this;
  },
  then(resolve, reject) {
    return Promise.resolve(value).then(resolve, reject);
  },
});

const resetOrder = (overrides = {}) => {
  currentOrder = {
    _id: new mongoose.Types.ObjectId(ORDER_ID),
    status: "Confirmed",
    deliveryPartnerId: new mongoose.Types.ObjectId(PARTNER_ID),
    ...overrides,
  };

  updateResult = null;
  lastUpdateFilter = null;
  lastUpdateDocument = null;
};

before(async () => {
  mockOrder = {
    findById: () => makeQuery(currentOrder),

    findOneAndUpdate: (filter, update) => {
      lastUpdateFilter = filter;
      lastUpdateDocument = update;

      return {
        select: async () => updateResult,
      };
    },

    find: () => ({
      select() {
        return this;
      },
      sort() {
        return this;
      },
      lean: async () => [],
    }),
  };

  mockIo = {
    to: () => ({
      emit: () => {},
    }),
  };

  const authMocks = {
    requireAuth: (req, res, next) => {
      req.userId = req.headers["x-test-user-id"] || PARTNER_ID;
      req.userRole = "delivery";
      next();
    },

    requireDelivery: [
      (req, res, next) => next(),
      (req, res, next) => {
        if (req.userRole !== "delivery") {
          return res.status(403).json({ success: false });
        }

        next();
      },
    ],
  };

  const orderModule = await esmock("../src/routes/order.routes.js", {
    "../src/models/Order.js": { default: mockOrder },
    "../src/middleware/auth.js": authMocks,
    "../src/services/razorpay.js": {
      getRazorpay: () => ({}),
      getRazorpayKeyId: () => "test-key",
    },
  });

  app = express();
  app.use(express.json());
  app.set("io", mockIo);
  app.use("/api/orders", orderModule.default);

  app.use((error, req, res, next) => {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  });
});

after(() => {
  // Tests use mocked models; no real server or database is started.
});

test("assigned partner can advance Confirmed to Processing", async () => {
  resetOrder();

  updateResult = {
    _id: ORDER_ID,
    status: "Processing",
    statusHistory: [
      {
        status: "Processing",
        actorId: new mongoose.Types.ObjectId(PARTNER_ID),
      },
    ],
  };

  const response = await request(app)
    .patch(`/api/orders/${ORDER_ID}/delivery-status`)
    .set("x-test-user-id", PARTNER_ID)
    .send({ status: "Processing" });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.order.status, "Processing");
  assert.equal(
    String(lastUpdateDocument.$push.statusHistory.actorId),
    PARTNER_ID
  );
  assert.equal(String(lastUpdateFilter.deliveryPartnerId), PARTNER_ID);
  assert.equal(lastUpdateFilter.status, "Confirmed");
});

test("another partner cannot update the order", async () => {
  resetOrder();

  const response = await request(app)
    .patch(`/api/orders/${ORDER_ID}/delivery-status`)
    .set("x-test-user-id", OTHER_PARTNER_ID)
    .send({ status: "Processing" });

  assert.equal(response.status, 403);
  assert.equal(lastUpdateDocument, null);
});

test("invalid status transition is rejected", async () => {
  resetOrder();

  const response = await request(app)
    .patch(`/api/orders/${ORDER_ID}/delivery-status`)
    .set("x-test-user-id", PARTNER_ID)
    .send({ status: "Delivered" });

  assert.equal(response.status, 422);
  assert.equal(lastUpdateDocument, null);
});

test("concurrent change returns 409 when atomic update matches no order", async () => {
  resetOrder();
  updateResult = null;

  const response = await request(app)
    .patch(`/api/orders/${ORDER_ID}/delivery-status`)
    .set("x-test-user-id", PARTNER_ID)
    .send({ status: "Processing" });

  assert.equal(response.status, 409);
  assert.match(response.body.message, /changed concurrently/i);
  assert.equal(lastUpdateFilter.status, "Confirmed");
});

test("terminal orders cannot be advanced", async () => {
  resetOrder({ status: "Delivered" });

  const response = await request(app)
    .patch(`/api/orders/${ORDER_ID}/delivery-status`)
    .set("x-test-user-id", PARTNER_ID)
    .send({ status: "Processing" });

  assert.equal(response.status, 409);
  assert.equal(lastUpdateDocument, null);
});

test("invalid order ID is rejected", async () => {
  resetOrder();

  const response = await request(app)
    .patch("/api/orders/not-a-valid-id/delivery-status")
    .set("x-test-user-id", PARTNER_ID)
    .send({ status: "Processing" });

  assert.equal(response.status, 422);
  assert.equal(lastUpdateDocument, null);
});

test("missing order returns 404", async () => {
  resetOrder();
  currentOrder = null;

  const response = await request(app)
    .patch(`/api/orders/${ORDER_ID}/delivery-status`)
    .set("x-test-user-id", PARTNER_ID)
    .send({ status: "Processing" });

  assert.equal(response.status, 404);
  assert.equal(lastUpdateDocument, null);
});

test("status history uses authenticated partner ID, not body actorId", async () => {
  resetOrder();

  updateResult = {
    _id: ORDER_ID,
    status: "Processing",
    statusHistory: [],
  };

  const response = await request(app)
    .patch(`/api/orders/${ORDER_ID}/delivery-status`)
    .set("x-test-user-id", PARTNER_ID)
    .send({
      status: "Processing",
      actorId: OTHER_PARTNER_ID,
    });

  assert.equal(response.status, 200);

  const recordedActorId = String(
    lastUpdateDocument.$push.statusHistory.actorId
  );

  assert.equal(recordedActorId, PARTNER_ID);
  assert.notEqual(recordedActorId, OTHER_PARTNER_ID);
});
