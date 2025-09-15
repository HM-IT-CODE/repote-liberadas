# Multi-stage build for NestJS + Prisma (SQL Server external)

# 1. Build stage
FROM node:20-alpine AS build
WORKDIR /app

# Install OS deps needed for prisma engines during generate (glibc compatibility not required with alpine if using query engine lib)
RUN apk add --no-cache openssl

# Copy manifests first for better caching
COPY package*.json ./

# Install dependencies (include dev deps for build)
RUN npm ci

# Copy source
COPY . .

# Generate Prisma Client (uses binaryTargets declared in schema)
RUN npx prisma generate

# Build the NestJS app
RUN npm run build

# 2. Production runtime stage
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

# Install only production deps
COPY package*.json ./
RUN npm ci --omit=dev

# Copy generated Prisma client and build output
COPY --from=build /app/generated ./generated
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/fonts ./fonts
COPY --from=build /app/src/assets ./src/assets

# Default port (custom fallback 3002)
EXPOSE 3002

# Health check (adjust path if you add one)
# HEALTHCHECK CMD wget -qO- http://localhost:3002/health || exit 1

# Start command
CMD ["node", "dist/main.js"]
