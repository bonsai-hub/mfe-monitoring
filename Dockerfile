# Image du dashboard : build Angular (Native Federation), servie par nginx sous /monitoring/.
# Construite par ci-deploy.yml, lancée par compose.yaml sur bonsai.

FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/browser /usr/share/nginx/html/monitoring
EXPOSE 80
