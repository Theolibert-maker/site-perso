FROM node:lts
EXPOSE 3000
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["sh", "-c", "npx drizzle-kit push --force && npm start"]
