# Анкета клиента — Ferapika Fit

Файлы проекта:
- `index.html` — анкета
- `netlify.toml` — настройки Netlify
- `netlify/functions/send-telegram.js` — безопасная отправка ответов через Telegram Bot API

В Netlify открой Site configuration → Environment variables и добавь:
- `TELEGRAM_BOT_TOKEN` = токен, полученный у BotFather (не публикуй его)
- `TELEGRAM_CHAT_ID` = `817484411`

После добавления переменных запусти повторный deploy. Перед проверкой убедись, что пользователь открыл чат с ботом и нажал Start.
