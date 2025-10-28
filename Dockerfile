FROM oven/bun:latest AS builder

WORKDIR /app
COPY package.json bun.lockb* ./
RUN bun install  # Install all deps here
COPY . .
RUN bun run build

FROM oven/bun:latest

WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY package.json bun.lockb* ./
RUN bun install --production  # Only prod deps in final image

EXPOSE 3000
CMD ["bun", "run", "preview"]
