# TuxTripFE

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

The browser uses same-origin `/api` and `/routing/route/v1` endpoints. The Vite
development server proxies these to local ports 5000 and 5001 respectively.
For other layouts, set `VITE_API_URL` and `VITE_OSRM_URL` at build time.
Production uses the UBI 10 Nginx S2I image with SPA fallback and reverse proxies,
configured by `deploy/nginx/nginx.conf`. The Node.js S2I assemble script compiles
the assets; a chained Nginx S2I build copies only those assets and the server
configuration. Git-backed OKD BuildConfigs are maintained in the parent TuxTrip
repository.
