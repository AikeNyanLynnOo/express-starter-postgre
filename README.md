# stop and remove everything
docker-compose down -v

# rebuild clean with fresh node_modules inside
docker-compose build --no-cache app

# start services
docker-compose up -d

# inside container: install prisma client
docker-compose exec app npx prisma generate
docker-compose exec app npx prisma migrate dev --name init

# restart app so Express reloads with generated client
docker-compose restart app

# check logs
docker-compose logs -f app


# To test

curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email":"aike@example.com","name":"Aike"}'

If no curl inside container, install it.
apk add --no-cache curl (Alpine)
apt-get update && apt-get install -y curl (Bullseye)