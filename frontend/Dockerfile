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

# BUILD BUILDER FOR PRODUCTION
FROM base AS builder
ENV NODE_ENV=production
RUN npm install
COPY . .
# Build the application
RUN npm run build

# PRODUCTION STAGE
FROM nginx:alpine AS production
# Copy the custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copy the build output from the builder stage
COPY --from=builder /usr/src/app/dist /usr/share/nginx/html
# Expose port 80
EXPOSE 80
# Run NGINX daemon
CMD ["nginx", "-g", "daemon off;"]
