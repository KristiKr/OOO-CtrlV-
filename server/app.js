const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const dictsRoutes = require('./routes/dicts');
const usersRoutes = require('./routes/users');
const postsRoutes = require('./routes/posts');
const commentsRoutes = require('./routes/comments');
const reactionsRoutes = require('./routes/reactions');

app.get('/', (req, res) => {
  res.send('<h3>+VIBE Forum API is running</h3>');
});

app.use('/api', dictsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/comments', commentsRoutes);
app.use('/api/reactions', reactionsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

app.use((err, req, res, next) => {
  console.error('Server error:', err);

  if (err.code === '23505') {
    return res.status(409).json({ error: 'Такая запись уже существует' });
  }
  if (err.code === '23503') {
    return res.status(400).json({ error: 'Связанная запись не найдена' });
  }

  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

module.exports = app;