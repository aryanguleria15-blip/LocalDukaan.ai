# LocalDukaan backend

Express and MongoDB API for LocalDukaan.ai.

## Setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and a strong `JWT_SECRET`.
2. Run `npm install`.
3. Run `npm run dev` (or `npm start`). The API listens on port 5000 by default.

The frontend uses `http://localhost:5000/api` by default. Set `VITE_API_URL` in the frontend environment to use a different API URL.

## Environment and browser origins

`MONGODB_URI`, `JWT_SECRET`, and at least one frontend origin (`CLIENT_URL` or
`CLIENT_ORIGINS`) are required in production. `JWT_SECRET` must be a unique,
non-placeholder value of at least 32 characters. The sample values in
`.env.example` are intentionally unsafe for production.

`CLIENT_ORIGINS` is a comma-separated allowlist for credentialed browser
requests and Socket.IO connections. For example:

```env
CLIENT_ORIGINS=https://app.example.com,https://admin.example.com
```

Do not place real credentials in `.env.example`, source control, or frontend
`VITE_` variables. Razorpay secrets remain backend-only.

## API

- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`
- `POST /api/auth/forgot-password`
- `GET/PATCH /api/users/me`
- `POST/DELETE /api/users/me/addresses`
- `GET/POST /api/orders`, `GET /api/orders/:id`
- Admin delivery management (admin only):
  - `GET/POST /api/admin/delivery-partners`
  - `PATCH /api/admin/delivery-partners/:id/status`
  - `GET /api/admin/orders/delivery-eligible`
  - `PATCH /api/admin/orders/:id/delivery-partner`
- `GET /api/health`

Authenticated endpoints accept a bearer token and also support the secure session cookie issued at sign-in.

Delivery partners are created by administrators only; public registration cannot
create either delivery or admin accounts. A partner with non-terminal assigned
orders cannot be deactivated. An administrator must explicitly reassign those
orders first, which preserves both the current assignment and its audit trail.

The delivery assignment/deactivation endpoints use conditional MongoDB writes
and a short per-partner lease, so they remain safe on standalone MongoDB used
for local development. They do not require transactions (which require a
replica set). For production deployments spanning multiple application servers,
keep clocks synchronized and use a MongoDB replica set if broader multi-document
transaction guarantees are required.
