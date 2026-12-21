exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Telegram is not configured' })
    };
  }

  let answers;
  try {
    answers = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Invalid JSON' })
    };
  }

  const fields = [
    ['Имя', 'Имя'],
    ['Возраст', 'Возраст'],
    ['Цель', 'Цель тренировок'],
    ['Опыт', 'Опыт занятий'],
    ['Ограничения', 'Травмы и противопоказания'],
    ['Активность', 'Повседневная активность'],
    ['Питание', 'Питание'],
    ['Частота тренировок', 'Частота тренировок'],
    ['Место и оборудование', 'Место и оборудование'],
    ['Акцент', 'Акцент на группы мышц / зоны']
  ];

  const lines = ['💗 НОВАЯ АНКЕТА КЛИЕНТА — Ferapika Fit', ''];

  for (const [key, label] of fields) {
    const value = answers[key] == null || String(answers[key]).trim() === ''
      ? '—'
      : String(answers[key]).trim();

    lines.push(`${label}: ${value}`);
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: lines.join('\n')
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      return {
        statusCode: 502,
        body: JSON.stringify({ error: 'Telegram delivery failed' })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true })
    };
  } catch {
    return {
      statusCode: 502,
      body: JSON.stringify({ error: 'Could not contact Telegram' })
    };
  }
};
