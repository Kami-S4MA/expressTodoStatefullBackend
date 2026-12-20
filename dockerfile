FROM node:lts-trixie-slim

WORKDIR /app

COPY . .

RUN ["npm", "i"]

ENTRYPOINT ["npm", "start"]
