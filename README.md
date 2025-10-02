# Knowledge Objects Platform

A composable knowledge management platform for international higher education, implementing FAIR-aligned knowledge objects with independent versioning, discoverability, and RESTful accessibility.

## Project Structure

- `server/` – Node.js + Express API with MongoDB models, Elasticsearch integration hooks, authentication, and OpenAPI documentation.
- `client/` – React + TypeScript experience for faceted exploration, relationship visualization, and collection export workflows.
- `docs/progress.json` – Structured progress tracker for milestone updates.

## Getting Started

```bash
npm install
```

### Development

- API: `npm run dev --workspace=server`
- Web client: `npm run dev --workspace=client`

### Testing

Run all automated tests:

```bash
npm test
```

Individual workspaces:

```bash
npm run test --workspace=server
npm run test --workspace=client
```

### Linting

```bash
npm run lint
```

## Environment

Configure environment variables in `server/.env` if deploying against real MongoDB or Elasticsearch instances:

- `MONGO_URI`
- `JWT_SECRET`
- `ELASTICSEARCH_NODE`
- `API_KEY`

The application gracefully degrades for tests and local demos without external services.
