# Firebase setup — Padma Restaurant

Firebase project ID: `padma-restaurants`.

## 1. Register the Web app
In Firebase Console → Project settings → General → Your apps, add a Web app named `Padma Restaurant Website`. Copy its Firebase web config into a local `.env.local` file using the keys in `.env.example`. The web config is intended for client apps; protect data with Authentication, Firestore/Storage Rules, and App Check.

## 2. Enable Firebase products
- Authentication → Sign-in method → enable Email/Password.
- Firestore Database → create the database (choose the region carefully).
- Storage → get started and create the default bucket.
- App Check → register the web app and configure a supported web provider before enforcing it.

## 3. Create the GitHub deployment credential
Create a dedicated Google Cloud service account in project `padma-restaurants`. Grant only the roles needed to deploy Firebase Hosting and manage Firestore/Storage rules. Enable required APIs if prompted.

Create a JSON key for that service account. In GitHub repository → Settings → Secrets and variables → Actions → New repository secret:
- Name: `FIREBASE_SERVICE_ACCOUNT_PADMA_RESTAURANTS`
- Value: the entire JSON key file content.

Do not paste the service-account JSON into chat, commit it to Git, or put it in `.env`. If exposed, revoke it immediately. Prefer Workload Identity Federation over long-lived JSON keys when ready.

## 4. GitHub Actions deployment
`.github/workflows/firebase-deploy.yml` runs on pushes to `main` and manual dispatch. It installs dependencies, builds the Vite site, authenticates using the repository secret, and deploys Hosting plus Firestore and Storage rules.

Before first deployment, create the Firestore database and Storage bucket in Firebase Console.

## 5. Create the first admin
1. Enable Email/Password Authentication.
2. Create the owner's user in Authentication.
3. Copy that user's UID.
4. In Firestore, create document `admins/{UID}` (document ID must exactly equal the Authentication UID). It can contain `role: "owner"` and `createdAt` timestamp.
5. Do not grant public writes to `admins`. The supplied rules deny client-side writes to that collection.

## 6. Important status and safety notes
- Website and dashboard remain frontend previews; Firebase SDK integration and live data workflows are not yet wired into React.
- Rules permit public order/reservation submissions with basic field validation for guest requests. Public endpoints can still receive spam; configure App Check and add server-side validation/rate limiting before launch.
- Order rules do not verify item prices against the menu. Production totals must be recalculated by a trusted backend before payment or fulfilment.
- Storage rules allow public image reads and admin-only uploads under `menu/` and `gallery/`.
- Review rules and test with Firebase Emulator/Rules Playground before production use.

## 7. Add Firebase Web App config to GitHub Actions
The React application uses Firebase Auth, Firestore, and Storage. Add these six **repository Actions secrets** from Firebase Console → Project settings → General → Your apps → SDK setup and configuration → Config:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID` (must be `padma-restaurants`)
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

The deployment workflow injects these at build time. Do not put the Service Account JSON in any of these fields.

## 8. Enable Authentication and provision the owner
In Firebase Console → Authentication → Sign-in method, enable Email/Password. Create the owner account under Users, copy its UID, then create Firestore document `admins/{UID}` manually. The app checks this document after sign-in; a normal authenticated user without the allow-list document cannot enter the dashboard.

## 9. Current app features
- Public menu subscribes to Firestore `menu` documents when the collection contains records; otherwise it shows sample items.
- Reservation form writes pending reservation records and opens WhatsApp for manual confirmation.
- Cart checkout asks for customer name and phone, writes a pending order to Firestore, and opens WhatsApp.
- Admin dashboard uses Firebase Auth and the admins allow-list, listens to menu/orders/reservations, supports menu CRUD, image uploads, availability and order/reservation status updates.

The displayed menu and prices are illustrative, not a verified restaurant menu. Replace them with the actual approved menu before public launch. Online order totals are currently calculated client-side; before taking payments or fulfilling orders, move price validation and total calculation to a trusted backend/Cloud Function and add App Check/abuse controls.
