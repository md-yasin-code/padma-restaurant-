# Firebase setup — Padma Restaurant

The current website and `/admin` dashboard are a frontend preview. Firebase is not connected yet. Do not use the preview gate as production authentication.

## Recommended Firebase services
- Authentication: Email/Password for owner and approved staff.
- Cloud Firestore: menu, orders, reservations, settings, and admin allow-list.
- Cloud Storage: menu and gallery images.
- Hosting: deploy the Vite build (Firebase Hosting or another static host).

## Project configuration
1. Create or select a Firebase project.
2. Register a Web app in Project settings.
3. Enable Email/Password in Authentication.
4. Create a Firestore database and Storage bucket.
5. Add the web app config to a local `.env.local` file using the variable names below. Never commit real credentials or private service-account keys.

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Firebase web config is intended for client apps; access control must come from Authentication and Security Rules, not from hiding config values.

## Admin provisioning
1. Create the owner's account through Firebase Authentication.
2. Copy the owner's Authentication UID.
3. In Firestore, create `admins/{UID}` (document ID must exactly match the UID).
4. Do not allow public writes to the `admins` collection. The supplied rules deny all client writes to it.
5. Add staff only after deciding their access level. For role-based staff permissions, extend the rules deliberately rather than making every signed-in user an admin.

## Security rules
The repository's `firestore.rules` file is a starting point. Review it against the final data model before deployment. Deploy it with the Firebase CLI:

```bash
firebase deploy --only firestore:rules
```

The rules allow public menu/settings reads and public order/reservation creation with required fields; only allow-listed admins can read/manage operational records. Add strict field types, size limits, price bounds, spam protection, and rate limiting before accepting public traffic.

## Current implementation status
- Public restaurant website: frontend preview committed.
- Admin dashboard: local-browser preview committed; not production-secure.
- Firebase SDK, live authentication, Firestore CRUD, image upload, and live order/reservation inbox: not connected yet.
- Menu entries and prices currently shown on the site are sample content. Confirm the actual menu before launch.
