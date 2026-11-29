# Product catalog photos implementation plan

> **For agentic workers:** Execute this small content update inline using the executing-plans workflow.

**Goal:** Replace illustrated product images with real photographs and increase the German demo catalog from 12 to exactly 50 products.

**Architecture:** Keep the existing React/Vite app, categories, product schema and twelve original product IDs. Add 38 individually described products and permanent Pexels CDN image URLs with source-page credits. Preserve the site's visual identity.

**Tech Stack:** React 18, JavaScript, CSS, Vite; no new dependencies.

**Spec:** The user's request in this conversation: real product photos and a minimum catalog of 50 products.

## Global constraints

- Exactly 50 unique products, German names and descriptions, five existing categories.
- Keep the twelve original IDs compatible with saved carts and links.
- Every product has a distinct real photo and a traceable source page.
- Maintain demo labeling; photos are illustrative rather than verified supplier images.
- No payment, checkout, account or backend changes.
- No push or deployment requested.

## Review focus

- All 50 items must pass the initial price filter and load-more pagination.
- Related products, collections and category images must resolve to catalog photographs.
- Photo crops must preserve image colors and keep overlaid text legible.
- A single stock photo must not be presented as three different product views.
- Network restrictions may prevent local downloads; document CDN dependence accurately.

## Tasks

- [x] Inspect current data, app consumers, CSS and image-source licenses.
- [x] Confirm the catalog currently fails the requested 50-product count (actual: 12).
- [ ] Update src/data/products.js with 38 products and 50 distinct photo sources.
- [ ] Update src/App.jsx category images, collection images, product-photo presentation and dynamic product count.
- [ ] Adapt src/styles.css photo crops and readable category overlays without changing layout.
- [ ] Update README.md to describe the 50-item catalog and external photo dependency.
- [ ] Verify unique IDs, photo URLs and sources, category membership, price filtering, valid options, preserved original IDs and pagination.
- [ ] Build production assets and review the final diff; inspect in a browser if one is available.

## Decisions

- Work in the existing checkout on a separate feature branch; no extra checkout or dependency install is needed.
- Image downloads failed using the approved network paths, including a direct connection. Use permanent remote image URLs rather than pretend local assets were downloaded.
- This is a reversible catalog/content update: use direct data-integrity checks and the production build, without adding an artificial test framework.
