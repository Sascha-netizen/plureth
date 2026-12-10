FROM node:26-slim

RUN npm install -g pnpm@12.26.0

WORKDIR /app

# Dependencies first, so Docker caches this layer until they change
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

EXPOSE 3000
CMD ["pnpm", "dev", "--hostname", "0.0.0.0"]