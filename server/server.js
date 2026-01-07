const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory cache
let cache = {
  data: null,
  timestamp: 0
};
const CACHE_DURATION = 30 * 1000; // 30 seconds

// Route to fetch crypto prices
app.get('/api/prices', async (req, res) => {
  try {
    const now = Date.now();
    if (cache.data && (now - cache.timestamp) < CACHE_DURATION) {
      return res.json(cache.data);
    }

    const response = await axios.get('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd');
    cache.data = response.data;
    cache.timestamp = now;
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching prices:', error);
    res.status(500).json({ error: 'Failed to fetch prices' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
