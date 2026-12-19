const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { User, Bouquet, Like } = require('../models');
const { auth, JWT_SECRET } = require('../middleware/auth');

router.post('/', async (req, res) => {
  const { login, password } = req.body;
  const user = await User.findOne({ where: { login } });
  if (!user) return res.status(401).json({ message: 'Identifiants invalides' });
  if (!(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Identifiants invalides' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  const bouquets = await Bouquet.findAll();
  const likesCounts = {};
  for (const b of bouquets) {
    likesCounts[b.id] = await Like.count({ where: { bouquetId: b.id } });
  }

  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
    maxAge: 60 * 60 * 1000
  });

  res.json({
    id: user.id, login: user.login,
    nomComplet: user.nomComplet, role: user.role,
    token, likesCounts
  });
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', { httpOnly: true, sameSite: 'lax', secure: false });
  res.json({ message: 'Déconnecté' });
});

router.get('/me', auth, (req, res) => {
  res.json({
    id: req.user.id, login: req.user.login,
    nomComplet: req.user.nomComplet, role: req.user.role
  });
});

module.exports = router;