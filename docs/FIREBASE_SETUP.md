# Padma Restaurant — Firebase production setup

Firebase project: `padma-restaurants`.

## Firebase products to enable
1. Authentication → Sign-in method → Email/Password.
2. Firestore Database → create the default database.
3. Storage → create the default bucket.
4. App Check → register the Web App. Monitor first, then enforce after testing.
5. Firebase Console → Project settings → General → register a Web App named Padma Restaurant Website.

## GitHub Actions secrets
In GitHub → repository Settings → Secrets and variables → Actions, configure:

| Secret | Value |
| --- | --- |
| `FIREBASE_SERVICE_ACCOUNT_PADMA_RESTAURANTS` | Full service-account JSON used only by deployment |
| `VITE_FIREBASE_API_KEY` | Firebase Web App apiKey |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Web App authDomain |
| `VITE_FIREBASE_PROJECT_ID` | `padma-restaurants` |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Web App storageBucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase Web App messagingSenderId |
| `VITE_FIREBASE_APP_ID` | Firebase Web App appId |

The service-account JSON must never be committed, put in a Vite variable, or pasted into chat. Restrict the service account's Google Cloud IAM roles to deployment needs. Workload Identity Federation is preferable to long-lived JSON keys when available.

## First owner account
1. Create the owner's Email/Password account in Firebase Authentication.
2. Copy its UID.
3. In Firestore, create `admins/{UID}`, with fields such as:
   - `role: "owner"`
   - `email: "owner@example.com"`
   - `active: true`
4. Do not create a public write rule for `admins`. The dashboard checks this allow-list before granting access.

## Firestore collections

### `menu/{itemId}`
Fields: `name`, `bangla`, `description`, `category`, `price` (number), `image`, `available` (boolean), `featured` (boolean). Menu is public-read and admin-write.

### `orders/{orderId}`
Created from the website checkout with `customerName`, `phone`, `orderType` (`pickup` or `delivery`), `address`, `paymentMethod` (`cash`), `items`, `total`, `status: "pending"`, and server timestamp `createdAt`. Public customers can submit validated pending orders; only allow-listed admins can read or update orders.

### `reservations/{reservationId}`
Created from the website form with `name`, `phone`, `date`, `time`, `guests`, `status: "pending"`, and server timestamp `createdAt`. Only admins can read/manage requests.

### `settings/public`
Managed by the dashboard: restaurant name, phone, email, address, opening hours, delivery fee, minimum order, and whether online orders are accepted. Public-read and admin-write.

## Storage
Menu images are uploaded under `menu/`; gallery images can be stored under `gallery/`. Public image reads are enabled; only allow-listed admins can upload or delete images. Uploads are limited to image MIME types and file size limits in `storage.rules`.

## Website and Admin
- Public website: `/`
- Admin dashboard: `/admin`
- Menu, checkout, reservations and public site settings use Firebase Firestore.
- Admin login uses Firebase Authentication and the Firestore `admins/{UID}` allow-list.
- The deployment workflow builds the Vite app, authenticates with the deployment service account, and deploys Hosting plus Firestore/Storage rules.

## Important production safeguards
- The menu prices currently in the source are sample content. Replace them with verified restaurant items and prices before accepting real orders.
- Current browser checkout writes a client-calculated order total. Before accepting online payments or relying on totals for fulfilment, move price calculation and order creation to a trusted Cloud Function/Cloud Run endpoint that reads authoritative menu prices. Client-side totals must not be trusted.
- Configure Firebase App Check and monitor abuse before enforcing it.
- Test Firestore and Storage rules with the Firebase Emulator Suite or Rules Playground.
- Payment gateway integration is not enabled; checkout currently records cash-on-pickup or cash-on-delivery orders only.
- Provision staff Authentication accounts in Firebase Console and assign their UIDs in the admin allow-list. Do not share the owner's account.
