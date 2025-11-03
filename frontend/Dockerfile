FROM nginx:alpine

# Image metadata
LABEL org.opencontainers.image.source="https://github.com/emansarahafi/CRUD-Apollonia-Dental-Practice"
LABEL org.opencontainers.image.url="https://github.com/emansarahafi/CRUD-Apollonia-Dental-Practice"

# Static files
COPY ./index.html /usr/share/nginx/html/index.html
COPY ./styles.css /usr/share/nginx/html/styles.css
COPY ./app.js /usr/share/nginx/html/app.js

EXPOSE 80
