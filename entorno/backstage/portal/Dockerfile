# La imagen del portal. Backstage no se descarga hecho: es una aplicación que cada empresa
# construye con sus plugins y su configuración. Aquí se construye entera dentro de Docker,
# en tres pasos, para que no haga falta tener Node en la máquina.

# --- 1. Solo los package.json: mientras no cambien las dependencias, Docker reutiliza la
#        capa de la instalación, que es la lenta.
FROM node:24-trixie-slim AS paquetes
WORKDIR /app
COPY backstage.json package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn
COPY packages packages
COPY plugins plugins
RUN find packages plugins -mindepth 2 -maxdepth 2 \! -name "package.json" -exec rm -rf {} \+

# --- 2. Instalar y construir
FROM node:24-trixie-slim AS construccion
RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 g++ build-essential libsqlite3-dev \
 && rm -rf /var/lib/apt/lists/*
USER node
WORKDIR /app
COPY --from=paquetes --chown=node:node /app .
RUN yarn install --immutable
COPY --chown=node:node . .
RUN yarn tsc
RUN yarn build:backend
RUN mkdir -p /tmp/esqueleto /tmp/aplicacion \
 && tar xzf packages/backend/dist/skeleton.tar.gz -C /tmp/esqueleto \
 && tar xzf packages/backend/dist/bundle.tar.gz -C /tmp/aplicacion

# --- 3. La imagen que se ejecuta: solo lo necesario para funcionar
FROM node:24-trixie-slim
# mkdocs, para generar la documentación de los proyectos (TechDocs), y lo que piden los módulos nativos
RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 python3-venv g++ build-essential libsqlite3-dev git \
 && rm -rf /var/lib/apt/lists/* \
 && python3 -m venv /opt/mkdocs \
 && /opt/mkdocs/bin/pip install --no-cache-dir mkdocs-techdocs-core
ENV PATH=/opt/mkdocs/bin:$PATH

USER node
WORKDIR /app
ENV NODE_ENV=production
COPY --from=construccion --chown=node:node /app/.yarn ./.yarn
COPY --from=construccion --chown=node:node /app/.yarnrc.yml /app/backstage.json /app/yarn.lock /app/package.json ./
COPY --from=construccion --chown=node:node /tmp/esqueleto ./
RUN yarn workspaces focus --all --production && yarn cache clean
COPY --from=construccion --chown=node:node /tmp/aplicacion ./
COPY --chown=node:node app-config.yaml ./

EXPOSE 7007
CMD ["node", "packages/backend", "--config", "app-config.yaml"]
