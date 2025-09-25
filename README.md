## Express + PostgreSQL Starter (Docker, Prisma, TypeScript)

Minimal starter to run an Express API with PostgreSQL using Docker Compose and Prisma.

### Prerequisites
- Docker and Docker Compose
- Node.js (optional, for local tooling outside containers)

### Quick start
1) Stop and remove any existing containers/volumes (optional clean slate):
```bash
docker-compose down -v
```

2) Build fresh images (installs dependencies inside the image):
```bash
docker-compose build --no-cache app
```

3) Start services:
```bash
docker-compose up -d
```

4) Generate Prisma client and run initial migration inside the app container:
```bash
docker-compose exec app npx prisma generate
docker-compose exec app npx prisma migrate dev --name init
```

5) Restart the app so Express loads the generated Prisma client:
```bash
docker-compose restart app
```

6) Tail logs:
```bash
docker-compose logs -f app
```

### API - Quick test
Create a user:
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email":"aike@example.com","name":"Aike"}'
```

If you run commands inside the container and `curl` is missing, install it:
- Alpine: `apk add --no-cache curl`
- Debian/Ubuntu: `apt-get update && apt-get install -y curl`

### Useful commands
- Exec into the app container:
```bash
docker-compose exec app sh
```

- Re-run Prisma generate/migrations:
```bash
docker-compose exec app npx prisma generate
docker-compose exec app npx prisma migrate dev --name <migration_name>
```

### Configuration
- See `docker-compose.yml` for service names, ports, and environment variables.
- Prisma schema lives in `prisma/schema.prisma`. Generated client output is under `src/generated/prisma`.

### Project scripts
Common development tasks may be available via `package.json` scripts. Check `package.json` for details.