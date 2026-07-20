FROM node:20-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build

FROM node:20-alpine

WORKDIR /usr/src/app

COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/prisma ./prisma

# Crear directorio para uploads
RUN mkdir -p /uploads
# Exponer puertos
EXPOSE 3019

# Variables de entorno por defecto
ENV NODE_ENV=production
ENV PORT=3019

# Comando para iniciar la aplicacion
CMD [ "npm", "run", "start:prod" ]
