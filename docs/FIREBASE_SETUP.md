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
