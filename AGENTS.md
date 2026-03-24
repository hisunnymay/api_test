# AGENTS.md

## Cursor Cloud specific instructions

This is a minimal Vercel serverless function project. The only application code is `api/extract.js`, a POST webhook handler that receives data from Dify (an LLM app platform).

### Running the dev server

The `vercel dev` command requires authentication, so a local `dev-server.js` is provided for development. Start it with:

```
node dev-server.js
```

The server listens on port 3000 by default (override with `PORT` env var). The endpoint is at `http://localhost:3000/api/extract`.

### Testing the endpoint

```bash
# POST (expected: 200 with {"message":"Success"})
curl -X POST http://localhost:3000/api/extract -H "Content-Type: application/json" -d '{"key":"value"}'

# GET (expected: 405 Method Not Allowed)
curl http://localhost:3000/api/extract
```

### Notes

- No `package.json` dependencies to install — the project has zero npm dependencies.
- No test framework or lint tooling is configured in the repo.
- The project uses ES modules (`"type": "module"` in `package.json`).
