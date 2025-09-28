FROM node:20.18 AS base


FROM base AS dependencies

WORKDIR /usr/src/app

COPY package.json package-lock.json ./

RUN npm install


FROM base AS build

WORKDIR /usr/src/app

COPY . .
COPY --from=dependencies /usr/src/app/node_modules ./node_modules

RUN npm run build

RUN npm prune --production

# FROM cgr.dev/chainguard/node:latest AS deploy
FROM gcr.io/distroless/nodejs20-debian12 AS deploy

# Change to a root-less user
# This user was created by the image
USER 1000

WORKDIR /usr/src/app

COPY --from=build /usr/src/app/package.json ./package.json
COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/node_modules ./node_modules

EXPOSE 3333

# CMD ["npm", "run", "start"]
CMD ["dist/infra/http/server.js"]