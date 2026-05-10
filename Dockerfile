# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# VITE_ vars harus di-bake saat build (client-side)
# Jangan beri default di sini — override saat build-time dengan --build-arg
ARG VITE_API_URL
ARG VITE_MAX_FILE_MB=10
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_MAX_FILE_MB=$VITE_MAX_FILE_MB
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
