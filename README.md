# GCG Supply Co. — PWA

> **Quality Gear. Built Not Bought.** Est 2010 · Tasmania, Australia

Progressive Web App for GCG Supply Co. — an Australian truckie lifestyle brand born from a viral radio prank call moment on the road in Tasmania. Founded by Cassie & Grant.

## Tech Stack

- **React** (Vite)
- **vite-plugin-pwa** (Workbox service worker, offline support, installable)
- **Deployment target**: Cloudflare Pages

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build & Preview

```bash
npm run build
npm run preview
```

## Project Structure

```
gcg-supply-co-pwa/
├── public/
│   └── icons/          # PWA icons (192, 512) + original logo
├── src/
│   ├── App.jsx         # Main PWA component (home, shop, nav)
│   └── main.jsx        # React entry point
├── index.html          # HTML shell with PWA meta tags
├── vite.config.js      # Vite + PWA plugin config
└── package.json
```

## Planned Stack Integration

- **Cloudflare** — hosting via CF Pages
- **Clerk** — auth & user accounts
- **Resend** — transactional email (order confirmations, etc.)
- **OpenRouter** — AI-powered product recommendations

## Links

- [Etsy Shop](https://www.etsy.com/shop/gcgsupplyco/)
- [Facebook](https://www.facebook.com/profile.php?id=61587635807897)

---

*Built with care for GCG Supply Co.*
