FROM node:25-alpine3.22

WORKDIR /usr/srv/app

COPY package*.json ./
COPY index.js ./
COPY ./video ./video

RUN npm install --only=production
EXPOSE 3000

CMD ["npm", "start"]
