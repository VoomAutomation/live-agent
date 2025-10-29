FROM oven/bun:1.2.18 AS builder

WORKDIR /app

COPY package.json bun.lock ./

RUN bun install

COPY . .

RUN bun build:all

FROM nginx AS production

RUN cat > /etc/nginx/conf.d/default.conf <<'EOF'
server {
    location / {
        include  /etc/nginx/mime.types;
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri.html $uri/index.html $uri/index.htm $uri/ =404;
    }

    # Handle 404 errors
    error_page 404 /404.html;
    location = /404.html {
        root /usr/share/nginx/html;
        internal;
    }

    # Handle server errors (50x)
    error_page 500 502 503 504 /50x.html;
    location = /50x.html {
        root /usr/share/nginx/html;
        internal;
    }
}
EOF

# Copy built files to nginx html directory
COPY --from=builder /app/dist /usr/share/nginx/html

COPY --from=builder /app/src/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
