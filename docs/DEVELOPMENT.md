# Development

## Stack

React (Create React App) with SCSS, in `frontend_react/`. All content is static in `frontend_react/src/App.js`, and the resume lives at `frontend_react/src/assets/resume.pdf`.

## Run it

```sh
cd frontend_react
npm install
npm start        # http://localhost:3000
npm run build    # production build in frontend_react/build
```

## Deploy

Netlify builds `frontend_react` with `npm run build` and serves `build/`. A push to `main` triggers the build through a webhook.

## Icons

The logo is `logo.svg` at the repo root. The site's favicon (`frontend_react/public/favicon.svg`, plus `favicon.ico`, `logo192.png` and `logo512.png` rendered from it) uses the same mark.
