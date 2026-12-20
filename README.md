# Padma Restaurant

A responsive, mobile-first Bengali restaurant website for Padma Restaurant, Muksudpur, Dohar, Bangladesh.

## Frontend
- Original dark glassmorphism restaurant design: hero slideshow, responsive food gallery with multi-direction scroll-reveal motion, premium glassmorphism menu cards, searchable menu, category and vegetarian filters.
- Cart with quantity controls, delivery/pickup/dine-in selection and cash order requests.
- Table reservation form and WhatsApp contact handoff.
- Vite builds the supplied HTML entry point and bundles Firebase Web SDK imports.

## Firebase backend
- Existing Firebase project: `padma-restaurants`.
- Firebase Authentication Email/Password for administrator sign-in.
- Firestore live menu and public restaurant settings.
- Firestore order and reservation submissions with server timestamps.
- Admin dashboard access is based on Firebase Authentication sign-in; no separate `admins/{UID}` Firestore document is required. Only owner-created accounts should exist; keep public sign-up disabled. Public users cannot read orders/reservations or write admin/menu/settings data.
- Firebase Storage is not used. Menu images accept HTTPS URLs; optional Cloudinary unsigned uploads are supported.

## Local development
```bash
npm install
npm run dev
```
Configure the `VITE_FIREBASE_*` values in `.env.local` (see `.env.example`). Cloudinary upload is optional.

## First-time Firebase setup
1. Enable Email/Password in Firebase Authentication.
2. Publish `firestore.rules` to Firestore.
3. Create administrator accounts manually in Firebase Authentication (Email/Password); do not add public sign-up to the website.
4. Publish the current `firestore.rules` file.
5. Sign in to the Admin dashboard and use **Publish starter menu** if the Firestore menu collection is empty.
6. Replace sample menu items/prices and confirm the restaurant's contact details and hours.

## Production notes
- The website currently records cash orders only; it does not process online payments.
- Order totals are calculated in the browser and should be independently verified by staff before fulfilment. For online payment or automated fulfilment, move price calculation/order creation to a trusted server endpoint.
- Do not commit Firebase service-account JSON or Cloudinary API secrets. Only the Cloudinary cloud name and unsigned upload preset may be exposed to the browser.


## Standalone administration
- Open `/admin.html` for the separate administrator page. The public website no longer embeds its admin dashboard.
- Admin sign-in uses Firebase Authentication Email/Password; create administrator accounts manually in Firebase Console and keep public account creation disabled.
- The admin console includes live menu, order, reservation, customer and restaurant settings views, plus an invoice register. Invoices can be printed or saved as PDF and include a Code 128 invoice barcode and a QR code linking to the current website origin.
- Order status changes are reflected in the invoice register. Invoice numbers are derived from the immutable Firestore order document ID.

## Build verification
- `npm run build` builds both the public `index.html` site and the standalone `admin.html` entry point.
- GitHub Actions CI validates TypeScript and the Vite production build on pushed branches.
