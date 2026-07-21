FROM node:20-slim AS builder

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma

RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build

FROM node:20-slim

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

RUN mkdir -p uploads
RUN mkdir -p uploads/certificates
RUN mkdir -p uploads/modules
RUN mkdir -p uploads/payment-proofs
RUN mkdir -p uploads/profile
RUN mkdir -p uploads/thumbnails

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "dist/src/main.js"]