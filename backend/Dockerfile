FROM node:20-slim

# better-sqlite3 nécessite python3 et build tools
RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY src/ ./src/

ENV PORT=3001
ENV NODE_ENV=production

EXPOSE 3001

# Init DB + seed au démarrage si DB absente, puis lancer le serveur
CMD ["sh", "-c", "[ ! -f /data/travel.db ] && node src/db/init.js && node src/db/seed.js; node src/index.js"]
