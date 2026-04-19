# Base builder image
FROM node:20-alpine AS base
WORKDIR /usr/src/app
COPY package*.json ./

# DEVELOPMENT STAGE
FROM base AS development
ENV NODE_ENV=development
# Install dependencies
RUN npm install
# Copy the rest of the application
COPY . .
# Expose Vite's default port
EXPOSE 5173
# Run Vite dev server
# Need to bind to all hosts for Docker port mapping to work with Vite
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]


