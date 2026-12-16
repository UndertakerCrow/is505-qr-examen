FROM mcr.microsoft.com/devcontainers/javascript-node:24-bookworm
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
RUN npm run build
EXPOSE 3000
USER node
CMD ["npm", "start"]
