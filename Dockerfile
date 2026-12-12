FROM alpine:3.24.4

RUN apk update; apk upgrade; apk add --no-cache nodejs npm

WORKDIR /dune-page

COPY . .

# Install dependencies inside the image
RUN npm ci

EXPOSE 8080 3000

CMD npm run start & npx http-server