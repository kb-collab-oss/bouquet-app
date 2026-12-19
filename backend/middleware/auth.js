const jwt = require('jsonwebtoken');
const { User } = require('../models');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

function extractToken(req) {
  if (req.cookies && req.cookies.token) return req.cookies.token;
  const h = req.headers.authorization;
  if (h && h.startsWith('Bearer ')) return h.slice(7);
  return null;
}

async function auth(req, res, next) {
  const token = extractToken(req);
  if (!token) return res.status(401).json({ message: 'Non authentifié' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findByPk(payload.id);
    if (!user) return res.status(401).json({ message: 'Utilisateur inconnu' });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: 'Token invalide' });
  }
}

async function optionalAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) { req.user = null; return next(); }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = await User.findByPk(payload.id);
  } catch { req.user = null; }
  next();
}

module.exports = { auth, optionalAuth, JWT_SECRET, extractToken };