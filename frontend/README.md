# PDF Chat Frontend

Simple Next.js frontend for uploading PDFs and asking questions from the RAG backend.

## Run

```bash
npm install
npm run dev
```

The frontend proxies requests to the backend at `http://localhost:8080` by default.
To change it, create `.env.local`:

```bash
BACKEND_URL=http://localhost:8080
```

## Backend endpoints used

- `POST /api/v1/upload` with form field `pdf`
- `POST /api/v1/chat` with JSON body `{ "question": "..." }`
