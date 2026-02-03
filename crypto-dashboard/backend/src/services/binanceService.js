const axios = require('axios');

const getClient = (baseURL) =>
  axios.create({
    baseURL: baseURL || 'https://api.binance.com',
    timeout: 10000
  });

const fetchTopCoins = async (baseURL, limit = 10) => {
  const client = getClient(baseURL);
  const { data } = await client.get('/api/v3/ticker/24hr');

  return data
    .filter((item) => item.symbol.endsWith('USDT'))
    .sort((a, b) => Number(b.quoteVolume) - Number(a.quoteVolume))
    .slice(0, limit)
    .map((item) => ({
      symbol: item.symbol,
      lastPrice: Number(item.lastPrice),
      priceChangePercent: Number(item.priceChangePercent),
      highPrice: Number(item.highPrice),
      lowPrice: Number(item.lowPrice),
      volume: Number(item.volume)
    }));
};

const fetchKlines = async (baseURL, symbol, interval = '1h', limit = 24) => {
  const client = getClient(baseURL);
  const { data } = await client.get('/api/v3/klines', {
    params: { symbol, interval, limit }
  });

  return data.map((candle) => ({
    openTime: candle[0],
    open: Number(candle[1]),
    high: Number(candle[2]),
    low: Number(candle[3]),
    close: Number(candle[4]),
    volume: Number(candle[5])
  }));
};

module.exports = { fetchTopCoins, fetchKlines };
