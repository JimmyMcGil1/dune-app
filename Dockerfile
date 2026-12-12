FROM alpine:3.24.4

RUN apk update; apk upgrade; apk add --no-cache nodejs npm

WORKDIR /dune-page

COPY . .

# Install dependencies inside the image
RUN npm ci

EXPOSE 8080

RUN npm run start &

CMD ["npx", "http-server"]