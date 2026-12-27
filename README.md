# Numerodón web

[![Netlify Status](https://api.netlify.com/api/v1/badges/623e5003-89ec-42bf-a090-0ca96c47954e/deploy-status)](https://app.netlify.com/sites/superlative-torrone-768f9d/deploys)

The numerology platform of Todo Está Bien: a dashboard (`/`) and a printable yearly planner (`/planner`).
It is a static React site built with Vite. All calculations come from
[`@todo-esta-bien/numerodon`](https://github.com/todo-esta-bien/numerodon) and run in the browser.

## Working on it

You need Node 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:8910, reloads as you edit
npm test
npm run typecheck
npm run storybook  # each component on its own
```

## Publishing

Netlify builds every push to `main` with `npm run build` and serves `dist`. The settings are in `netlify.toml`.
