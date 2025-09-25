FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

# generate prisma client
RUN npx prisma generate

# build for production (optional). For dev you can run the dev command mounted.
RUN npm run build

EXPOSE 3000
CMD ["node", "dist/index.js"]