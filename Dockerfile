FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
# src dibutuhkan oleh npm run db:seed (src/db/seed.ts dan src/lib/data.ts).
# Tanpa ini, seed gagal dengan "Cannot find module '/app/src/db/seed.ts'".
COPY --from=builder /app/src ./src
# Folder public tidak dicopy di sini karena aplikasi ini tidak punya
# folder public. Next.js tetap jalan tanpa itu. Kalau nanti ada aset
# statis di public/, tambahkan lagi baris COPY untuk public di bawah ini.
EXPOSE 3000
CMD ["npm", "start"]
