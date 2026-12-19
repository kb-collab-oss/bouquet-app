const express = require('express');
const router = express.Router();
const { BouquetDraft } = require('../models');
const { auth } = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

// Only employees create bouquets
router.get('/me', auth, requireRole('employe'), async (req, res) => {
  const draft = await BouquetDraft.findOne({ where: { userId: req.user.id } });
  if (!draft) return res.json(null);
  try { res.json(JSON.parse(draft.payload)); }
  catch { res.json(null); }
});

router.post('/me', auth, requireRole('employe'), async (req, res) => {
  const payload = JSON.stringify(req.body);
  const [draft, created] = await BouquetDraft.findOrCreate({
    where: { userId: req.user.id },
    defaults: { payload }
  });
  if (!created) await draft.update({ payload });
  res.json({ saved: true });
});

router.delete('/me', auth, requireRole('employe'), async (req, res) => {
  await BouquetDraft.destroy({ where: { userId: req.user.id } });
  res.json({ cleared: true });
});

module.exports = router;