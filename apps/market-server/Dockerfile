FROM node:20-alpine AS base
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps ./apps
COPY packages ./packages
RUN npm install
EXPOSE 4100
CMD ["npm", "run", "dev:market"]
