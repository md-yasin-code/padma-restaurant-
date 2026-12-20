# Padma Restaurant — Firebase setup

Firebase project: `padma-restaurants`.

## Enable Firebase products
1. Authentication → Sign-in method → enable Email/Password.
2. Firestore Database → create/use the default database.
3. Publish the repository's `firestore.rules` ruleset.
4. Register the Firebase Web App named Padma Restaurant Website.
5. Configure App Check in monitoring mode first; enforce only after end-to-end testing.

## GitHub Actions secrets
- `FIREBASE_SERVICE_ACCOUNT_PADMA_RESTAURANTS`: deployment service-account JSON.
- Optional: `CLOUDINARY_CLOUD_NAME` and `CLOUDINARY_UPLOAD_PRESET` for unsigned menu image uploads.

The workflow retrieves the Firebase Web SDK config for the existing `padma-restaurants` project after authenticating to Google Cloud. Never commit service-account JSON or a Cloudinary API secret.

## Create the first administrator
1. Create an owner account in Firebase Authentication using Email/Password.
2. Copy the account UID.
3. In Firestore, create document `admins/{UID}` with fields:
   - `role: "owner"`
   - `active: true`
   - `email: "owner@example.com"`
4. The dashboard checks both Authentication and this Firestore allow-list. The Firestore rules also deny admin operations if `active` is false.

## Collections

### `menu/{itemId}`
Fields: `name`, `category`, `price` (number), `description`, `image` (HTTPS URL), `available`, `featured`, optional `vegetarian`. Public read; admin write.

### `orders/{orderId}`
Public checkout creates a pending request with `customerName`, `phone`, `orderType` (delivery/pickup/dine-in), `address`, `paymentMethod: "cash"`, `items`, `total`, `status: "pending"` and `createdAt: serverTimestamp()`. Only admins can read or update orders.

### `reservations/{reservationId}`
Public reservation form creates `name`, `phone`, `date`, `time`, `guests`, optional `notes`, `status: "pending"` and `createdAt: serverTimestamp()`. Only admins can read or update reservations.

### `settings/public`
Public-readable restaurant contact details, hours, delivery fee, minimum order and order-acceptance flag. Admin write only.

## Image hosting
Firebase Storage is intentionally not used because it requires a billing-enabled project. Menu items can use an HTTPS image URL. Optional upload uses Cloudinary's unsigned upload preset; configure the two GitHub secrets above. Never expose a Cloudinary API secret.

## Deployment
The GitHub Actions workflow builds the Vite website and deploys Firebase Hosting only. If the deployment service account cannot publish Firestore rules, publish `firestore.rules` manually in Firebase Console → Firestore Database → Rules.

## Important safeguards
- The bundled menu is sample content. Confirm actual dishes, prices, opening hours and delivery area before accepting orders.
- Checkout currently records cash requests only; no payment gateway is connected.
- The browser calculates the requested order total. Staff must verify line items and prices before confirming; move order calculation to a trusted server endpoint before enabling automated fulfilment or online payment.
- Use Firebase Emulator/Rules Playground to test anonymous and admin access. Never make `orders`, `reservations`, or `admins` publicly readable/writable.
