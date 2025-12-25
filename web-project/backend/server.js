const User = require('./models/User');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Подключение к MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log(' MongoDB подключен успешно (наверное)'))
  .catch(err => console.error(' MongoDB   error:', err));

// Базовый роут
app.get('/', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Подключаем роуты
app.use('/api/auth', require('./routes/auth'));
app.use('/api/news', require('./routes/news'));
app.use('/api/admin', require('./routes/admin'));

// Запуск сервера
app.listen(PORT, () => {
  console.log(` Сервер запущен на http://localhost:${PORT}`);
});
app.get('/api/users-test', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});