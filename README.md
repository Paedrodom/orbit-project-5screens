# Orbit Junkyard (React)

A five-screen shopping flow (listing → bag → coupons → checkout → success) for a made-up store that sells space junk.
React 18 + Vite. No backend, everything is mocked.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```
Deploy: push to GitHub, then import the repo in Vercel or Netlify (build command `npm run build`, output `dist`).

## Structure
```
src/
  data/        products.js, coupons.js          (mock data)
  utils/       money.js (ALL price maths), payment.js (card/UPI validation)
  hooks/       useLocalStorage.js
  context/     ShopContext.jsx                  (bag, coupon, totals, toast)
  components/  Header, ProductCard, BagLine, CouponCard, PriceSummary, AddressBox, PaymentForm, Toast, Footer
  screens/     ProductList, Bag, Coupons, Checkout, Success
```

## Rules I followed
- Free delivery at ₹999 or more, otherwise ₹49.
- One coupon at a time. It is removed automatically if the bag drops below its minimum.
- COD only when the payable amount is under ₹5,000.
- Bag, coupon, address and last used payment method survive a refresh (`localStorage`).
- Mock failure: UPI ID `fail@upi` fails so you can see the retry path.

## Thought process
**Direction:** a junkyard sticker-sheet. Thick ink outlines, hard shadows, slightly tilted cards, pink, yellow and mint on a pale lavender background.
**State:** the bag and coupon live in one React context. Totals are computed from them in `calcTotals()`, never stored, so every screen shows the same numbers.
**Screens:** a simple `screen` state in `App` instead of a router. Five screens did not need one.
**Trade-offs:** emoji instead of photos; no search or wishlist; no router, so the browser back button leaves the site.
**With more time:** photos with hover swipe, search, wishlist, saved cards, delivery slot picker, a router, and unit tests for `calcTotals()`.
