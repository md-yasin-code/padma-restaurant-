# Padma Restaurant

A responsive restaurant website concept for Padma Restaurant, Muksudpur, Dohar, Bangladesh.

## Stack
- React + TypeScript + Vite
- Tailwind CSS setup with custom responsive styling
- Firebase Authentication and Cloud Firestore
- Cloudinary image uploads (optional free-tier image hosting; no Firebase Storage)
- Lucide icons

## Run locally
```bash
npm install
npm run dev
```

## Current demo features
- Responsive landing page and restaurant story
- Sample menu with category filters and Bengali taka prices
- Interactive cart with quantity controls
- WhatsApp order handoff
- Reservation request form with WhatsApp handoff
- Contact details and directions link

## Important demo notes
Menu items, prices, food photography, opening hours and restaurant details are placeholders pending owner verification. WhatsApp and reservation flows open a pre-filled message; they do not process payments or confirm orders/reservations automatically.

## Next milestones
1. Verify restaurant identity, contact details, menu, prices, hours, photos and delivery area.
2. Configure Firebase Authentication and Firestore rules in the Firebase Console.
3. Configure Cloudinary's free unsigned image upload preset if admin image uploads are needed.
4. Verify real menu data and run end-to-end order/reservation tests.