FROM node:20-bookworm AS builder

WORKDIR /app

RUN apt-get update && apt-get install -y openssl

COPY package*.json ./
COPY prisma ./prisma

RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build

FROM node:20-bookworm

WORKDIR /app

RUN apt-get update && apt-get install -y openssl

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

RUN mkdir -p uploads \
    && mkdir -p uploads/certificates \
    && mkdir -p uploads/modules \
    && mkdir -p uploads/payment-proofs \
    && mkdir -p uploads/profile \
    && mkdir -p uploads/thumbnails

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node","dist/src/main.js"]