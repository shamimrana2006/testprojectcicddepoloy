FROM node:22-alpine

WORKDIR /app

# Copy package files first for better layer caching
COPY package*.json ./

# Install dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY . .

# Environment variable for port (matches server.js)
ENV PORT=5000

EXPOSE ${PORT}

CMD ["node", "server.js"]
