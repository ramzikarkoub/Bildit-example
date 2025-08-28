# BILDIT-Style Marketing Demo (React + Vite)

A polished demo you can host for free that showcases:
- API-style integration (fetch JSON, render React components)
- SDK/snippet integration for any website (no React required)
- Reusable React module (`BilditWidget.jsx`) clients can import

## Quick Start
```bash
npm i
npm run dev
# open http://localhost:5173
```

## Build & Deploy (Vercel, Netlify, GitHub Pages)
```bash
npm run build
npm run preview
```

Deploy the repository to **Vercel** for a free, production URL.

## Where things live
- **Public SDK**: `public/sdk.js` (exposes `window.BilditSDK.renderCarousel`)
- **Data JSON**: `public/data/homepage-carousel.json`
- **Plain HTML embed**: `public/embed-snippet.html`
- **React Widget**: `src/lib/BilditWidget.jsx` (give this file to clients)
- **Carousel Component**: `src/components/Carousel.jsx`

## SDK Snippet (copy/paste)
```html
<div id="bildit-homepage-carousel"></div>
<script src="https://YOUR-DOMAIN/sdk.js"></script>
<script>
  BilditSDK.renderCarousel({
    container: "#bildit-homepage-carousel",
    contentId: "homepage-carousel"
  });
</script>
```

## React Widget Usage
```jsx
import BilditWidget from './src/lib/BilditWidget.jsx';
export default () => <BilditWidget contentId="homepage-carousel" />;
```
