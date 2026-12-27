
# # Use Node.js base image
# FROM node:22-alpine

# # Set working directory
# WORKDIR /app

# # Copy package files
# COPY package*.json ./

# # Install dependencies
# RUN npm install

# # Copy frontend source code
# COPY . .

# # Build React application
# RUN npm run build

# # Install a simple static server
# RUN npm install -g serve

# # Expose frontend port
# EXPOSE 3000

# # Start frontend server
# CMD ["serve", "-s", "dist", "-l", "3000"]


####################33


# Build stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]