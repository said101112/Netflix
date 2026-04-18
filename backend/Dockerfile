# Base Image
FROM node:20-alpine AS base
# Set working directory
WORKDIR /usr/src/app
# Copy package.json and package-lock.json first to leverage Docker cache
COPY package*.json ./

# DEVELOPMENT STAGE
FROM base AS development
ENV NODE_ENV=development
# Install all dependencies (including devDependencies)
RUN npm install
# Copy the rest of the application
COPY . .
# Change to a non-root user for security
USER node
# Run the application in dev mode
CMD ["npm", "run", "dev"]

# PRODUCTION STAGE
FROM base AS production
ENV NODE_ENV=production
# Install only production dependencies
RUN npm ci --only=production
# Copy the rest of the application
COPY . .
# Ensure correct ownership and use a non-root user
RUN chown -R node:node /usr/src/app
USER node
# Expose the application port (assuming SERVER_PORT=8000)
EXPOSE 8000
# Run the application
CMD ["npm", "start"]
