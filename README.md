# FAXORA Restaurant — Maison

A premium, dark luxury restaurant website frontend built as FAXORA Product 01.

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open the extracted `faxora-restaurant` folder in VS Code.
4. In the terminal run:

```bash
npm install
npm run dev
```

5. Open the local URL Vite prints (usually http://localhost:5173).

## Frontend features
- Responsive desktop and mobile layout
- Restaurant story, experience, menu, visit and footer sections
- Menu category filters and live search
- Add-to-cart, quantity controls, remove items and subtotal
- Cart persists in browser local storage
- Checkout form validation and demo order confirmation
- Reservation form with date, time and guest selection
- WhatsApp-ready order text helper is included in the app logic; connect your restaurant WhatsApp number before launch

## Before selling / deploying
- Replace demo address, menu, prices, hours, and food photos with each client's real information.
- Configure the restaurant's WhatsApp number and wire the checkout submit handler to `https://wa.me/<countrycode><number>?text=...`.
- Add a real backend/database and order notification flow if the client needs order management.
- Reservation currently shows a local demo confirmation; it does not send a booking to a restaurant.
- No payment gateway is connected. This is the complete frontend MVP, not a production backend.

## Tech
React + TypeScript + Vite + CSS. Images and Google Fonts load from external sources.
