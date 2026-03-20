FROM node:20

# installer GDAL
RUN apt-get update && apt-get install -y gdal-bin

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["node","server.js"]
