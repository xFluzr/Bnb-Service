# Zmieniamy system na Debian (slim) - koniec walki z Alpine!
FROM node:20-slim

WORKDIR /app

# Debian używa apt-get, a nie apk. To instaluje OpenSSL bez błędów.
RUN apt-get update -y && apt-get install -y openssl ca-certificates

COPY package*.json ./
COPY prisma ./prisma/

RUN npm install

# Generujemy klienta Prisma
RUN npx prisma generate

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]