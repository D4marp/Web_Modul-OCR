# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# VITE_ vars harus di-bake saat build (client-side)
# Hardcode untuk deploy PAAS Docker Swarm (opsi B)
ENV VITE_API_URL=http://backend_modul-ocr.paas.hcm-lab.id/
ENV VITE_MAX_FILE_MB=10
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
