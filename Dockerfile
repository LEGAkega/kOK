FROM node:20-alpine

WORKDIR /app

# Сначала копируем манифесты зависимостей для кэширования слоёв
COPY package*.json ./

# Устанавливаем только production-зависимости
RUN npm ci --omit=dev

# Копируем остальной код проекта
COPY . .

# Запускаем от безопасного встроенного пользователя node
USER node

CMD ["node", "bot.js"]