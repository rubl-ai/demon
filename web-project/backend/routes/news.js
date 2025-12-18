const express = require('express');
const News = require('../models/News');
const router = express.Router();

// Получить все новости
router.get('/', async (req, res) => {
  try {
    const news = await News.find();
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Создать новость
router.post('/', async (req, res) => {
  try {
    const { title, content } = req.body;
    const news = new News({ title, content });
    await news.save();
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;