# LocalDukaan.ai route inventory

Last audited: 2026-10-22

All application routes are declared in `localdukaan-frontend/src/App.jsx`. The
frontend uses `BrowserRouter`; the production host must rewrite unknown
non-API paths to `index.html` for direct URL loads to work.

| Route | Page | Access | Status |
| --- | --- | --- | --- |
| `/` | Home | Public | Connected |
| `/about`, `/contact`, `/careers`, `/blog` | Company pages | Public | Connected |
| `/faq`, `/help-center`, `/support` | Help pages | Public | Connected |
| `/privacy`, `/terms` | Legal pages | Public | Connected |
| `/stores`, `/store/:id` | Stores and store details | Public | Connected (catalogue data is local) |
| `/categories`, `/products`, `/products/:id` | Discovery and product details | Public | Connected (catalogue data is local) |
| `/assistant` | AI Assistant | Public; authenticated sessions are sent to the API | Connected |
| `/cart`, `/wishlist` | Cart and wishlist | Public | Connected (browser commerce state) |
| `/checkout` | Checkout | Authenticated | Connected to orders and saved-address APIs |
| `/order-success` | Order confirmation | Authenticated | Connected through checkout route state |
| `/orders`, `/orders/:id` | Customer orders and tracking | Authenticated | Connected to orders API and tracking socket |
| `/profile` | Customer profile | Authenticated | Connected to user, address, and order APIs |
| `/login`, `/register`, `/forgot-password` | Authentication | Public | Connected to supported auth APIs |
| `/become-a-seller` | Seller onboarding information | Public | Connected; CTA opens seller registration |
| `/seller` | Seller dashboard/profile | Seller or admin | Connected to seller profile and stats APIs |
| `/admin` | Admin dashboard | Admin | Connected to admin APIs |
| `/delivery/dashboard` | Delivery dashboard | Delivery | Connected to delivery order APIs |
| `/dashboard` | Role-aware dashboard alias | Authenticated | Redirects to the user's permitted dashboard/profile |
| `/contact-form`, `/partner`, `/shop`, `/settings` | Legacy aliases | Varies | Redirect to current routes |
| `*` | Not Found | Public | Connected |

## Navigation and authorization

- The primary nav, footer, product/store/category cards, CTAs, cart, wishlist,
  account menu, order cards, and support links point to registered routes.
- `ProtectedRoute` waits for session restoration, stores the requested location
  for login, and blocks role-incompatible dashboard routes.
- Login sends admins, sellers, and delivery partners to their own dashboards;
  `/dashboard` no longer sends every authenticated role to the seller area.
- The delivery dashboard shortcut is shown only to delivery accounts.

## API integration status

| Frontend feature | Backend endpoint(s) | Status |
| --- | --- | --- |
| Session/authentication | `/api/auth/*`, `/api/users/me` | Connected |
| Customer profile and addresses | `/api/users/me`, `/api/users/me/addresses` | Connected |
| Checkout, payment, orders, tracking | `/api/orders/*` | Connected |
| Delivery dashboard | `/api/orders/delivery/*` | Connected |
| Seller profile and metrics | `/api/seller/profile`, `/api/seller/stats` | Connected |
| Admin management | `/api/admin/*` | Connected |
| AI chat | `/api/ai/chat` | Connected with existing unauthenticated fallback |

## Known capability boundaries

- Products, stores, categories, wishlist, saved payment methods, and premium
  membership currently use frontend data/state: there is no corresponding
  product, store, catalogue, wishlist, payment-method, or subscription model
  in the backend.
- There are no seller product-management, inventory, seller-order, payout, or
  analytics page components. The order schema also has no seller ID per item.
  Seller stats therefore match the currently recorded `items.storeName` and
  explicitly mark catalogue counts as unavailable rather than inventing data.
- The forgot-password endpoint accepts a privacy-preserving request, but the
  backend does not send email or implement a reset-token endpoint. The UI now
  reports that limitation accurately.
