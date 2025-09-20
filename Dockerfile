# Use Node LTS
FROM node:18-alpine

# Create app dir
WORKDIR /app

# Install deps first (better caching)
COPY package*.json ./
RUN npm install --production

# Copy source
COPY . .

# Expose port
EXPOSE 5000

# Run server
CMD ["node", "src/server.js"]
