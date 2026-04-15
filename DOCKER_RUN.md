# Docker Local Hosting

This setup runs the core platform services in Docker:

- API: `http://localhost:3001`
- Admin portal: `http://localhost:3002`
- Merchant portal: `http://localhost:3003`
- User web frontend: `http://localhost:3004`
- Postgres: `localhost:5432`
- Redis: `localhost:6379`

## Start

```bash
docker compose up --build -d
```

## Stop

```bash
docker compose down
```

## Logs

```bash
docker compose logs -f api web-admin web-merchant web-user
```

## Notes

- `web-user` currently serves the built static user frontend from `apps/web-preview/dist`.
- API is currently backed by `simple-api-server.js` in Docker for fast local bring-up.
