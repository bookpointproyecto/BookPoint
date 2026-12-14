

# ETAPA 1: Compilación
FROM node:22-alpine AS build


WORKDIR /app


COPY package*.json ./


RUN npm ci


COPY . .


RUN npm run build




# ETAPA 2: Servidor web
FROM nginx:alpine


COPY nginx.conf /etc/nginx/conf.d/default.conf


COPY --from=build /app/dist /usr/share/nginx/html


EXPOSE 80
