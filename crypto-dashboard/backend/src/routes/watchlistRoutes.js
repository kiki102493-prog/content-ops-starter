const express = require('express');
const User = require('../models/User');

const router = express.Router();

router.use((req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Not authenticated.' });
  }
  return next();
});

router.get('/', async (req, res, next) => {
  try {
    const user = await User.findById(req.session.userId).select('watchlist');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json({ watchlist: user.watchlist });
  } catch (error) {
    return next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { symbol } = req.body;
    if (!symbol) {
      return res.status(400).json({ message: 'Symbol is required.' });
    }

    const user = await User.findById(req.session.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const normalizedSymbol = symbol.toUpperCase();
    const alreadyAdded = user.watchlist.some(
      (item) => item.symbol === normalizedSymbol
    );

    if (!alreadyAdded) {
      user.watchlist.push({ symbol: normalizedSymbol });
      await user.save();
    }

    return res.status(201).json({ watchlist: user.watchlist });
  } catch (error) {
    return next(error);
  }
});

router.delete('/:symbol', async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const user = await User.findById(req.session.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.watchlist = user.watchlist.filter(
      (item) => item.symbol !== symbol.toUpperCase()
    );
    await user.save();

    return res.json({ watchlist: user.watchlist });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
