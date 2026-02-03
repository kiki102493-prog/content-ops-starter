const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export const fetchTopCoins = async (limit = 10) => {
  const response = await fetch(`${API_BASE_URL}/api/coins/top?limit=${limit}`, {
    credentials: 'include'
  });
  if (!response.ok) {
    throw new Error('Failed to fetch coins');
  }
  const payload = await response.json();
  return payload.data;
};

export const fetchKlines = async (symbol, interval = '1h', limit = 24) => {
  const response = await fetch(
    `${API_BASE_URL}/api/coins/${symbol}/klines?interval=${interval}&limit=${limit}`,
    { credentials: 'include' }
  );
  if (!response.ok) {
    throw new Error('Failed to fetch chart data');
  }
  const payload = await response.json();
  return payload.data;
};

export const signup = async (body) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body)
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Signup failed');
  }
  return response.json();
};

export const login = async (body) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body)
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Login failed');
  }
  return response.json();
};

export const fetchMe = async () => {
  const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
    credentials: 'include'
  });
  if (!response.ok) {
    return null;
  }
  return response.json();
};

export const addToWatchlist = async (symbol) => {
  const response = await fetch(`${API_BASE_URL}/api/watchlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ symbol })
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to update watchlist');
  }
  return response.json();
};

export const fetchWatchlist = async () => {
  const response = await fetch(`${API_BASE_URL}/api/watchlist`, {
    credentials: 'include'
  });
  if (!response.ok) {
    return { watchlist: [] };
  }
  return response.json();
};
