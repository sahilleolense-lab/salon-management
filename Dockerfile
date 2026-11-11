# Multi-stage lightweight Node Alpine container for SHAUKEENS SalonOS
FROM node:20-alpine AS base

# Security & environment
ENV NODE_ENV=production
ENV PORT=3001

WORKDIR /app

# Copy dependency files
COPY package.json ./

# Copy application source & static assets
COPY server.js ./
COPY public/ ./public/

# Expose web port
EXPOSE 3001

# Healthcheck definition
HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3001/api/health || exit 1

# Start server
CMD ["node", "server.js"]
