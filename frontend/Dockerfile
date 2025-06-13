# Etapa de construcción
FROM node:20-alpine AS build
WORKDIR /app

# Copiar los archivos de proyecto
COPY . .

# Instalar dependencias y construir
RUN npm install
RUN npm run build

# Etapa de producción con Nginx
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html

# Copiar configuración Nginx si querés usar rutas internas (SPA)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
