# ==========================
# Build Stage
# ==========================
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build


# ==========================
# Runtime Stage
# ==========================
FROM node:20-alpine AS runner

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

# Buat folder uploads kosong
RUN mkdir -p uploads/certificates

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "dist/main"]