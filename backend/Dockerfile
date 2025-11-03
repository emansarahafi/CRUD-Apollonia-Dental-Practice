FROM node:18-alpine

# Image metadata
LABEL org.opencontainers.image.source="https://github.com/emansarahafi/CRUD-Apollonia-Dental-Practice"
LABEL org.opencontainers.image.url="https://github.com/emansarahafi/CRUD-Apollonia-Dental-Practice"

WORKDIR /usr/src/app

# Copy package files first to leverage Docker cache
COPY package.json package-lock.json* ./
RUN npm install --production

# Copy app sources
COPY . .

EXPOSE 4000
CMD ["npm", "start"]
