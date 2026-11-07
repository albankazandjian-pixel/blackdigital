# develop stage
FROM node:22-slim as develop-stage
WORKDIR /app
COPY package*.json ./
RUN apt-get update && \
    apt-get upgrade -y && \
    apt-get install -y git
RUN npm install npm@latest -g && \ 
    npm install
COPY . .

# étape de build
FROM develop-stage as build-stage
RUN npm run build

# étape de production
FROM nginx:stable-alpine as production-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5000
CMD ["nginx", "-g", "daemon off;"]