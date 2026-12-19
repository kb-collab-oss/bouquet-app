const express = require('express');
const router = express.Router();
const { Achat, AchatBouquet, Bouquet } = require('../models');
const { auth } = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

router.get('/', auth, requireRole('client'), async (req, res, next) => {
  try {
    const achats = await Achat.findAll({
      where: { userId: req.user.id },
      include: [{ model: Bouquet, as: 'bouquets' }],
      order: [['date', 'DESC']]
    });
    res.json(achats.map(a => ({
      id: a.id,
      date: a.date,
      total: a.total,
      bouquets: a.bouquets.map(b => ({ id: b.id, nom: b.nom }))
    })));
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, requireRole('client'), async (req, res, next) => {
  try {
    const { bouquets } = req.body;
    if (!Array.isArray(bouquets) || !bouquets.length)
      return res.status(400).json({ message: 'Panier vide' });

    let total = 0;
    for (const it of bouquets) {
      const b = await Bouquet.findByPk(it.bouquetId);
      if (!b) return res.status(404).json({ message: 'Bouquet introuvable' });
      total += b.prix * (it.quantite || 1);
    }

    const achat = await Achat.create({
      userId: req.user.id,
      total,
      date: new Date()
    });

    for (const it of bouquets) {
      await AchatBouquet.create({
        achatId: achat.id,
        bouquetId: it.bouquetId,
        quantite: it.quantite || 1
      });
    }

    res.json(achat);
  } catch (err) {
    next(err);
  }
});

module.exports = router;