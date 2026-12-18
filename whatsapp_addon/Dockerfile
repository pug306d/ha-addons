# Base image set here (build.yaml is deprecated). hassio-addons base 21.x is
# Alpine, multi-arch (aarch64 + amd64).
FROM ghcr.io/hassio-addons/base:21.1.1

RUN apk add --no-cache git npm

COPY . /
RUN chmod a+x /run.sh

# Baileys now comes from npm (pinned in package-lock.json). git is still
# needed for its libsignal dependency.
RUN npm ci --omit=dev || npm install --omit=dev --force

EXPOSE 3000
CMD [ "/run.sh" ]