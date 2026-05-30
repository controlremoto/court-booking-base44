e.g.
**Welcome to CourtBook**

This repository contains the CourtBook Vite + React starter application.

## Run locally

1. Install dependencies: `npm install`
2. Create a `.env` file with the following variables:

```
VITE_APP_ID=your_app_id
VITE_APP_BASE_URL=your_backend_url
VITE_FUNCTIONS_VERSION=2024-06-01
```

3. Start the dev server: `npm run dev`

## Notes

- A local API adapter lives at `src/api/apiClient.js` and replaces any previous third-party SDK integration.
- If you previously used a different SDK, update `src/api/apiClient.js` accordingly.

