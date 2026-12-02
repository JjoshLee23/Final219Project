# Containerfile for final-exam-calculator

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY src/ ./src/

ENV MODEL_URL=http://localhost:11434

CMD ["node", "src/index.js"]