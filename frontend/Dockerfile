FROM nginx:alpine

# Copiar los archivos compilados (React build)
COPY dist /usr/share/nginx/html

# Copiar la configuración personalizada de Nginx (opcional, si usás rutas internas)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]