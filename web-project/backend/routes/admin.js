const express = require('express');
const router = express.Router();

// Просто заглушка
router.get('/test', (req, res) => {
  res.json({ message: 'Admin route works' });
});

module.exports = router;