# Personal Portfolio

My single-page portfolio at [david-zhou-portfolio.netlify.app](https://david-zhou-portfolio.netlify.app): who I am, my experience (Stripe, AWS, StreamingFast, the National Research Council), my running PRs, a publication, and a link to the live dashboard of everything I'm building.

## What's on it

- **About:** a short intro and my race times (1500m, 5K, 10K, half marathon).
- **Experience:** each internship with its impact numbers, mirroring my resume.
- **Projects:** one link to my [workspace dashboard](https://rampex1.github.io/workspace/), which lists every project with its activity, status and docs, updated from my machine every few minutes.
- **Publications:** the ArUco multi-camera tracking paper (NRC and Queen's University, 2024).
- **Resume:** the PDF, linked from the sidebar.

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
