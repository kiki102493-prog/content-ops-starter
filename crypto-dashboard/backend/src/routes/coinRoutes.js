const express = require('express');
const { fetchTopCoins, fetchKlines } = require('../services/binanceService');

const router = express.Router();

router.get('/top', async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const baseURL = process.env.BINANCE_BASE_URL;
    const coins = await fetchTopCoins(baseURL, limit);

    return res.json({ data: coins });
  } catch (error) {
    return next(error);
  }
});

router.get('/:symbol/klines', async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const { interval = '1h', limit = 24 } = req.query;
    const baseURL = process.env.BINANCE_BASE_URL;
    const data = await fetchKlines(baseURL, symbol.toUpperCase(), interval, limit);

    return res.json({ data });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
