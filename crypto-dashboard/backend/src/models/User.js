const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true },
    addedAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    displayName: { type: String, required: true },
    watchlist: { type: [watchlistSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
