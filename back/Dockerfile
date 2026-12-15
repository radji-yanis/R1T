FROM node:24-bookworm-slim

WORKDIR /R1T/back

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 3000

CMD ["node", "src/index.js"]