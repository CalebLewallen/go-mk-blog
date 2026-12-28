FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY deploy/nginx.fly.conf /etc/nginx/conf.d/default.conf
COPY deploy/legacy-redirects.conf /etc/nginx/legacy-redirects.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 8080
