FROM node:26-slim

RUN npm install -g pnpm@12.26.0

WORKDIR /app

# Dependencies first, so Docker caches this layer until they change
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

ARG BACKEND_URL=http://localhost:8000
ENV BACKEND_URL=${BACKEND_URL}

RUN pnpm build

EXPOSE 3000
CMD ["sh", "-c", "exec pnpm start --hostname 0.0.0.0 --port ${PORT:-3000}"]