# Muhammad Shahzaib — Portfolio

A responsive portfolio built with React, TypeScript, Vite, Framer Motion, and Lucide icons.

## Features

- Dedicated routes for about, experience, skills, projects, education, and contact
- Responsive home page with project filtering and animated project cards
- Persistent light/dark theme
- Profile-grounded portfolio chat with a local fallback
- Contact form with server-side validation

## Run locally

```sh
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

Run the API in a separate terminal:

```sh
npm run dev:server
```

The Vite development server proxies `/api` requests to `http://localhost:3001`. To enable LLM responses, configure `OPENAI_API_KEY` and optionally `OPENAI_MODEL` and `OPENAI_API_URL` in a local `.env` file. Without a key, the chat uses its profile-grounded fallback.

## Build

```sh
npm run build
```

The production frontend output is generated in `dist/`.
