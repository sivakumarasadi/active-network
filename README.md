```markdown
# Active Network — Product catalog (React)

This is a minimal React (Vite) starter for showing products, specifications and prices for "Active Network".

Quick setup (using Vite):
1. Create app:
   npm create vite@latest active-network -- --template react
   cd active-network
2. Replace the files in `src/` with the files from this repo (or copy the files below).
3. Install dependencies:
   npm install react-router-dom
4. Run locally:
   npm run dev
   Open http://localhost:5173

Build:
  npm run build
  npm run preview

Free hosting options (recommended):
- Vercel (recommended): connect your GitHub repo and Vercel will auto-deploy. No extra config needed.
- Netlify: connect repo and deploy. For client-side routing, set a redirect rule to `index.html`.
- GitHub Pages: either use the `gh-pages` package or export build to `docs/` (if using GitHub Pages, use HashRouter or configure 404 rewrite).

Customizing:
- Edit src/data/products.js to add/remove products.
- Replace image URLs with your product images (hosted or relative if you add to public/).
- Modify styles in src/index.css.

Security & next improvements:
- Add a backend or headless CMS to manage products (Strapi, Sanity, Airtable, Google Sheets).
- Add analytics, SEO meta tags and Open Graph images for better sharing.
- Add opt-in contact form or contact email/phone in Footer.

If you want, I can:
- Convert this to use a headless CMS (Airtable, Sanity) or Firebase.
- Add a shopping cart and checkout flow.
- Deploy it to Vercel for you (I’ll give instructions you can follow).
```