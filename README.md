# Backroad Braap

A standalone React, TypeScript, and Vite storefront concept for Ashley Casey's Backroad Braap brand.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Publish on GitHub Pages

The GitHub Actions workflow deploys the site to
https://ambattaglia.github.io/backroad-braap/ when changes are pushed to `main`.
For the first deployment, set the repository's Pages source to **GitHub Actions**
under **Settings → Pages**.

## Checkout status

The cart and checkout confirmation are a front-end demo only. No card numbers are requested, stored, or charged. Before taking orders, connect a payment provider such as Stripe Checkout using a server-side integration and configure real product, shipping, tax, and order handling.

Product and lifestyle photography currently uses remote Unsplash image URLs.
