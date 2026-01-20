# WestWP App Service - Dockerfile
# Uses common Node.js base image from operations module
# Build base images first: cd operations && ./docker/scripts/build-base-images.sh

FROM westwp/nodejs-base:latest

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install --include=dev --legacy-peer-deps

# Copy source code
COPY . .

# Set memory limit for build
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Build Next.js application
RUN npm run build

# Expose port
EXPOSE 3000

# Set environment variable for port
ENV PORT=3000

# Start application
CMD ["npm", "start"]
