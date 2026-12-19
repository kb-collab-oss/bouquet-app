const express = require('express');
const router = express.Router();
const { Fleur } = require('../models');
const { optionalAuth } = require('../middleware/auth');

router.get('/', optionalAuth, async (req, res) => {
  const fleurs = await Fleur.findAll();
  res.json(fleurs.map(f => ({
    id: f.id, nom: f.nom, description: f.description,
    ...(req.user ? { prixUnitaire: f.prixUnitaire } : {})
  })));
});

module.exports = router;