const express = require('express');
const admin = require('firebase-admin');

// Инициализация Firebase Admin SDK
const serviceAccount = require('./firebase-service-account.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Сервер push-уведомлений запущен ✅' });
});

// Эндпоинт: уведомить админа о новом заказе
app.post('/notify-admin', async (req, res) => {
  const { clientName, adminToken } = req.body;

  await admin.messaging().send({
    token: adminToken,
    notification: {
      title: 'Новый заказ',
      body: `Поступил заказ от ${clientName}`,
    },
  });

  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
});
