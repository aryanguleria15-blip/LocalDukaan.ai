
import { test } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import Order from "../src/models/Order.js";

const TEST_DB_URI = "mongodb://127.0.0.1:27017/localdukaan_test";

test("MongoDB persists statusHistory actorId and atomic status updates", async () => {
  let orderId;

  try {
    // Connect explicitly to the isolated test database.
    await mongoose.connect(TEST_DB_URI);

    assert.equal(mongoose.connection.name, "localdukaan_test");

    const customerId = new mongoose.Types.ObjectId();
    const partnerId = new mongoose.Types.ObjectId();

    const order = await Order.create({
      user: customerId,
      items: [
        {
          productId: "integration-test-product",
          name: "Integration Test Item",
          price: 100,
          quantity: 1,
          storeName: "Test Store",
        },
      ],
      paymentMethod: "test",
      subtotal: 100,
      total: 100,
      status: "Confirmed",
      deliveryPartnerId: partnerId,
      statusHistory: [
        {
          status: "Confirmed",
          actorId: null,
          note: "Integration test initial status",
        },
      ],
    });

    orderId = order._id;

    const actorId = new mongoose.Types.ObjectId();

    const updatedOrder = await Order.findOneAndUpdate(
      {
        _id: order._id,
        deliveryPartnerId: partnerId,
        status: "Confirmed",
      },
      {
        $set: { status: "Processing" },
        $push: {
          statusHistory: {
            status: "Processing",
            timestamp: new Date(),
            actorId,
            note: "Integration test status update",
          },
        },
      },
      { returnDocument: "after", runValidators: true }
    );

    assert.ok(updatedOrder);
    assert.equal(updatedOrder.status, "Processing");

    const persistedOrder = await Order.findById(order._id).lean();

    assert.ok(persistedOrder);

    const historyEntry = persistedOrder.statusHistory.find(
      (entry) => entry.note === "Integration test status update"
    );

    assert.ok(historyEntry, "Status history entry should persist");
    assert.equal(String(historyEntry.actorId), String(actorId));
    assert.ok(historyEntry.timestamp instanceof Date);

    // A second update using the stale status must not match.
    const conflictingUpdate = await Order.findOneAndUpdate(
      {
        _id: order._id,
        deliveryPartnerId: partnerId,
        status: "Confirmed",
      },
      {
        $set: { status: "Processing" },
      },
      { returnDocument: "after" }
    );

    assert.equal(conflictingUpdate, null);

    console.log("Integration assertions passed against localdukaan_test.");
  } finally {
    // Delete only this test's order; never clear the database.
    if (mongoose.connection.readyState === 1 && orderId) {
      await Order.deleteOne({ _id: orderId });
    }

    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
});
