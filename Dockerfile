FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

COPY app.js server.js ./
COPY public ./public

ARG APP_VERSION=local
ARG DEPLOYED_BY=manual
ENV APP_VERSION=$APP_VERSION DEPLOYED_BY=$DEPLOYED_BY PORT=3000

USER node
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "server.js"]
