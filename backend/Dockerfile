FROM node:22-slim
RUN apt-get update \
    && apt-get install -y --no-install-recommends gnucobol \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY store.cob server.js ./
RUN cobc -x -free -o store store.cob
CMD ["node", "server.js"]
