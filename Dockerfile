FROM oven/bun:latest

WORKDIR /app

# Copy package files
COPY package.json bun.lockb* ./

# Install dependencies
RUN bun install --production

# Copy source code
COPY . .

# Build Vite app
RUN bun run build

# Expose port for preview/serving
EXPOSE 3000

# Serve the built app
CMD ["bun", "run", "preview"]
