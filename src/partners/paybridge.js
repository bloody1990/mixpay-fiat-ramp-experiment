/**
 * PayBridge partner integration (fictional) — experiment only
 */
const axios = require('axios');

const PAYBRIDGE_BASE = process.env.PAYBRIDGE_API || 'https://sandbox.paybridge.example/v1';

async function createCardSession({ merchantId, amountEur, returnUrl }) {
  const res = await axios.post(`${PAYBRIDGE_BASE}/sessions`, {
    merchantId,
    amount: amountEur,
    currency: 'EUR',
    settlementAsset: 'USDC',
    chain: 'ethereum',
    returnUrl,
  });
  return res.data; // { sessionId, redirectUrl }
}

async function getSessionStatus(sessionId) {
  const res = await axios.get(`${PAYBRIDGE_BASE}/sessions/${sessionId}`);
  return res.data;
}

module.exports = { createCardSession, getSessionStatus };
