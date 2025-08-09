FROM node:22 as frontend-build

WORKDIR /app

COPY frontend/package.json  ./

RUN npm install

COPY frontend/ ./

RUN npm run build

FROM oven/bun:1

WORKDIR /app

COPY backend/package.json backend/bun.lock ./

RUN bun install

COPY backend/ .

COPY --from=frontend-build /app/build ./src/express/public

ENTRYPOINT ["bun", "run", "start"]