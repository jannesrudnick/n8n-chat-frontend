# n8n Chat Frontend (Next.js)

This repository contains a lightweight frontend for the n8n Chat feature, built with Next.js and React. It renders a chat UI and forwards user messages to your n8n Chat webhook/endpoint.

![Chat UI Screenshot](./screenshot.png)

## Tech Stack

- Next.js App Router
- React + @tanstack/react-query
- shadcn/ui components (via `src/components/ui`)

## Requirements

- Node.js 18+
- An accessible n8n instance with a Chat workflow exposed via HTTP
- The n8n Chat endpoint URL

## Quick Start

1. Install dependencies:

```bash
npm install
```

1. Configure environment:

Create a `.env` file in the project root and set the n8n Chat endpoint URL:

```bash
NEXT_PUBLIC_N8N_CHAT_ENDPOINT="https://your-n8n-host/webhook/chat"
```

1. Run the dev server:

```bash
npm run dev
```

Open `http://localhost:3000` to use the chat.

## How It Works

- The UI collects user input and sends it to `process.env.NEXT_PUBLIC_N8N_CHAT_ENDPOINT` as a POST request with `{ action: "sendMessage", chatInput, sessionId }`.
- The response is displayed inline in the chat.

You can find the request logic in `src/app/page.tsx` and a small helper in `src/lib/utils.ts`.

## Configuration

- `NEXT_PUBLIC_N8N_CHAT_ENDPOINT` must point to your n8n Chat webhook/endpoint.
- Ensure CORS and network access allow the browser to reach your n8n instance.

## Development

- UI components: `src/components/ui`
- Global styles: `src/app/globals.css`
- Main page: `src/app/page.tsx`

## Deploy

Build and start:

```bash
npm run build && npm start
```

Deploy anywhere that supports Next.js (e.g., Vercel). Ensure the `NEXT_PUBLIC_N8N_CHAT_ENDPOINT` env var is set in your hosting provider.
