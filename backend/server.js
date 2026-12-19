const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const { sequelize, Like } = require('./models');
const { auth } = require('./middleware/auth');
const seed = require('./seed');

const app = express();

// CORS robuste (localhost + 127.0.0.1, credentials, headers)
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/user',     require('./routes/user'));
app.use('/api/bouquets', require('./routes/bouquet'));
app.use('/fleurs',       require('./routes/fleur'));
app.use('/api/achats',   require('./routes/achat'));
app.use('/api/drafts',   require('./routes/draft'));

app.post('/like', auth, async (req, res, next) => {
  try {
    const bouquetId = req.query.id;
    if (!bouquetId) return res.status(400).json({ message: 'id manquant' });

    const existing = await Like.findOne({ where: { userId: req.user.id, bouquetId } });
    if (existing) {
      await existing.destroy();
      return res.json({ liked: false });
    }
    await Like.create({ userId: req.user.id, bouquetId });
    res.json({ liked: true });
  } catch (err) {
    next(err);
  }
});

// Global error handler → renvoie JSON + garde les headers CORS au lieu de crasher
app.use((err, req, res, next) => {
  console.error('ERREUR BACKEND:', err);
  if (res.headersSent) return next(err);
  res.status(500).json({ message: err.message || 'Erreur serveur' });
});

sequelize.sync().then(async () => {
  try {
    await seed.run();
    app.listen(5000, () => console.log('Listening on port 5000'));
  } catch (e) {
    console.error('Erreur au démarrage:', e);
    process.exit(1);
  }
});