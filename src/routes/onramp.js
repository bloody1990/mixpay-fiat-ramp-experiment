const express = require('express');
const { createCardSession } = require('../partners/paybridge');

const router = express.Router();

// Never exposed publicly — internal demo only
router.post('/card-session', async (req, res) => {
  const { merchantId, amountEur } = req.body;
  const session = await createCardSession({
    merchantId,
    amountEur,
    returnUrl: 'https://localhost:3000/onramp/return',
  });
  res.json(session);
});

router.get('/status', (_req, res) => {
  res.json({ experiment: 'fiat-ramp', status: 'killed', killDate: '2024-06-30' });
});

module.exports = router;
