FROM node:20-alpine

WORKDIR /app

# Instalujemy tylko podstawowego OpenSSL, tak jak w standardzie
RUN apk add --no-cache openssl

COPY package*.json ./
COPY prisma ./prisma/

RUN npm install

# To pobierze poprawny silnik pod ten system
RUN npx prisma generate

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]