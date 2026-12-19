const express = require('express');
const router = express.Router();
const { Bouquet, Fleur, BouquetFleur, Like, User } = require('../models');
const { auth, optionalAuth } = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

// GET /api/bouquets — list bouquets; hides price/likes if not authenticated
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const bouquets = await Bouquet.findAll({
      include: [{ model: Fleur, as: 'fleurs' }]
    });

    const out = await Promise.all(bouquets.map(async (b) => {
      const likesCount = await Like.count({ where: { bouquetId: b.id } });

      const base = {
        id: b.id,
        nom: b.nom,
        description: b.description,
        image: b.image,
        fleurs: b.fleurs
      };

      if (req.user) {
        base.prix       = b.prix;
        base.likesCount = likesCount;
        base.liked      = !!(await Like.findOne({
          where: { userId: req.user.id, bouquetId: b.id }
        }));
      }

      return base;
    }));

    res.json(out);
  } catch (err) {
    next(err);
  }
});

// GET /api/bouquets/:id/likes — list users who liked the bouquet
router.get('/:id/likes', auth, async (req, res, next) => {
  try {
    const likes = await Like.findAll({
      where: { bouquetId: req.params.id },
      include: [{ model: User, as: 'user' }]
    });

    res.json(
      likes
        .filter(l => l.user)
        .map(l => ({
          id: l.user.id,
          nomComplet: l.user.nomComplet
        }))
    );
  } catch (err) {
    next(err);
  }
});

// POST /api/bouquets — add a bouquet (employee only)
router.post('/', auth, requireRole('employe'), async (req, res, next) => {
  try {
    const { nom, description, image, prix, fleurs } = req.body;
    const bouquet = await Bouquet.create({ nom, description, image, prix });

    if (Array.isArray(fleurs)) {
      for (const f of fleurs) {
        if (!f.fleurId) continue;
        await bouquet.addFleur(f.fleurId, {
          through: { quantite: f.quantite || 1 }
        });
      }
    }

    res.json(bouquet);
  } catch (err) {
    next(err);
  }
});

// PUT /api/bouquets/:id — update a bouquet (employee only)
router.put('/:id', auth, requireRole('employe'), async (req, res, next) => {
  try {
    const b = await Bouquet.findByPk(req.params.id);
    if (!b) return res.status(404).json({ message: 'Introuvable' });

    const { nom, description, image, prix, fleurs } = req.body;
    await b.update({ nom, description, image, prix });

    if (Array.isArray(fleurs)) {
      await BouquetFleur.destroy({ where: { bouquetId: b.id } });

      for (const f of fleurs) {
        if (!f.fleurId) continue;
        await b.addFleur(f.fleurId, {
          through: { quantite: f.quantite || 1 }
        });
      }
    }

    res.json(b);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/bouquets/:id — delete a bouquet (employee only)
router.delete('/:id', auth, requireRole('employe'), async (req, res, next) => {
  try {
    const b = await Bouquet.findByPk(req.params.id);
    if (!b) return res.status(404).json({ message: 'Introuvable' });

    // Clean related rows to avoid FK issues
    await BouquetFleur.destroy({ where: { bouquetId: b.id } });
    await Like.destroy({ where: { bouquetId: b.id } });

    await b.destroy();
    res.json({ message: 'Supprimé' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;