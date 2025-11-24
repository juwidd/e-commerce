# ProTech Store (Front-end Demo)

Modern single-page e-commerce experience for browsing gadgets, managing carts, and fulfilling orders with role-based access.

## ✨ Features
- **Product discovery:** live search, client-side sorting, responsive grid.
- **Cart & checkout:** quantity controls, address capture, multiple payment methods with per-method instructions/reference validation.
- **Order persistence:** orders and carts are saved in `localStorage`, and order history renders instantly.
- **Role-based console:** admin/staff users unlock a fulfillment dashboard with status controls and live sales summary.
- **Secure demo login:** credentials are stored as SHA-256 hashes; passwords are never kept in plain text.
- **Responsive UI:** layout adapts to phones/tablets; cart collapses into the main flow on narrow screens.
- **Accessibility:** semantic landmarks, ARIA live regions for dynamic lists, focus management for modals.

## 🚀 Quick Start
1. Clone or download this folder.
2. Open the root in VS Code (or any editor) and run a static server:
   - VS Code: use the **Live Server** extension and open `index.html`.
   - Node users: `npx serve .` then browse to the printed URL.
   - Or simply double-click `index.html` for a local file preview.
3. Log in with one of the demo accounts below, add products to the cart, and place an order.

### Demo accounts
| Role   | Username | Password   |
|--------|----------|------------|
| Admin  | `admin`  | `admin123` |
| Staff  | `staff`  | `staff123` |
| Buyer  | `customer`| `customer123`|

> Passwords are hashed using SHA-256 before storage. The UI relies on the browser's Web Crypto API; modern Chromium, Firefox, Edge, and Safari builds are fully supported.

## 📦 Deployment
This is a static site—any static host will do:
- **GitHub Pages:** push to a repo and enable Pages (root directory). Your site goes live at `https://<user>.github.io/<repo>/`.
- **Vercel / Netlify:** create a new project, point it at this folder, set the output directory to `.`.
- **Local kiosk:** keep the folder on-device and open `index.html` in kiosk mode.

## 🧪 Recommended Verification
1. Log in as `customer`, add a few items, choose each payment option (GCash/Maya/Bank/COD), and place orders.
2. Refresh to confirm the cart is cleared but order history persists.
3. Log in as `admin` or `staff` to view the management console, adjust order statuses, and observe the summary widgets update live.
4. Resize the browser (< 980px) to confirm the responsive layout.

## 🔐 Notes on Security
- Credentials are validated by hashing the user input and comparing it to stored hashes (`script.js`).
- Orders capture creator usernames/roles, making it easy to audit who performed what action.
- Sensitive flows (login modal) lock focus when opened and trap the ESC key for reliable dismissal.

## ♿ Accessibility & UX
- Keyboard reachable (tab order follows document flow, buttons are native).
- `aria-live="polite"` used on product grid and order history so screen readers announce changes.
- Color contrast and badge usage meet WCAG AA for body text.

## 📚 Extending the App
- Replace the in-memory `PRODUCTS` array with a fetch to your backend/API.
- Swap `localStorage` persistence with real endpoints for carts/orders.
- Connect payment methods to real providers (GCash, Maya, bank APIs) by integrating their SDKs.

Enjoy building with ProTech Store! Feel free to fork and tailor it to your own portfolio or capstone requirements.

