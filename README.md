# Northline — Milestone Project 1
An original frontend-only e-commerce storefront built in React. The product catalog uses fictional sample data and generated product illustrations. It is an educational demo, not a real shop.

## Features
- Responsive product catalog, text search, category filters and sorting
- Product details and saved favorites
- Shopping bag with add/remove controls and quantity management
- Cart totals and demo shipping fees (free from ₹1,999)
- LocalStorage cart and favorites persistence
- Validated demo checkout and local order confirmation
- No backend, database, payment collection or actual delivery

## Technologies
React, JavaScript (ES modules), CSS, Vite, localStorage, HTML5 and Netlify.

## Run locally (Node.js 22.12+)
From this folder in VS Code:
```powershell
npm install
npm run dev
```
Open the localhost URL printed by Vite (normally http://localhost:5173).

## Netlify deployment
Option A — manual: the included `dist` directory is the ready-to-host build. In your existing Netlify project dashboard, go to Deploys and upload the **dist folder itself** to the manual deploy area. Do not upload node_modules or the source folder as the build output.

Option B — GitHub: push the source files to a new repository, then connect that repository to Netlify. The included netlify.toml sets the build command to npm run build and the publish directory to dist. Netlify installs dependencies during the build.

To rebuild after editing:
```powershell
npm run build
```

## Project structure
- src/main.jsx: components and storefront interactions
- src/data.js: catalog and cart calculation functions
- src/style.css: responsive visual design
- public/products.png: generated catalog photography atlas
- netlify.toml: deploy configuration
- dist/: prebuilt website
- tests/cart.test.js: basic unit tests for calculation and cart quantity logic

## Tests
Run `node --test tests/cart.test.js`. For checkout, use fictional name, email, address and six-digit PIN code. Never enter actual payment details.

## Credits
Original application source created with AI assistance for an educational milestone; product imagery was generated specifically for this demo. Prices, products and order confirmation are sample data.
