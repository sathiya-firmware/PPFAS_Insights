import express from 'express';
import cors from 'cors';
import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3001;

// Stock ticker mappings for NSE
const stockTickerMap = {
  "INE040A01034": "HDFCBANK.NS",
  "INE118A01012": "BAJAJHLDNG.NS",
  "INE752E01010": "POWERGRID.NS",
  "INE522F01014": "COALINDIA.NS",
  "INE090A01021": "ICICIBANK.NS",
  "INE154A01025": "ITC.NS",
  "INE237A01028": "KOTAKBANK.NS",
  "INE585B01010": "MARUTI.NS",
  "INE101A01026": "M&M.NS",
  "INE238A01034": "AXISBANK.NS",
  "INE860A01027": "HCLTECH.NS",
  "INE009A01021": "INFY.NS",
  "INE089A01031": "DRREDDY.NS",
  "INE059A01026": "CIPLA.NS",
  "INE010B01027": "ZYDUSLIFE.NS",
  "INE787D01026": "BALKRISIND.NS",
  "INE022Q01020": "IEX.NS",
  "INE338I01027": "MOTILAL.NS",
  "INE745G01035": "MCX.NS",
  "INE571A01038": "IPCALAB.NS",
  "INE736A01011": "CDSL.NS",
  "INE410P01011": "NARAYANA.NS",
  "INE126A01031": "EIDPARRY.NS",
  "INE725G01011": "ICRA.NS",
  "INE379A01028": "ITCHOTELS.NS",
  "INE288A01013": "MAHSCOOTER.NS",
  "INE277A01016": "SWARAJEN.NS",
  "INE397D01024": "BHARTIARTL.NS",
  "INE317F01035": "NESCO.NS",
  "INE768C01028": "ZYDUSWELL.NS",
  "INE467B01029": "TCS.NS",
  "INE121J01017": "INDUSTOWER.NS",
  "INE017A01032": "GESHIPS.NS",
  "INE536H01010": "CIEAUT.NS",
  "INE925R01014": "CMSINFO.NS",
  "INE203G01027": "IGL.NS",
  "INE002S01010": "MGL.NS",
  "INE347G01014": "PETRONET.NS"
};

// Cache for prices (to avoid excessive API calls)
const priceCache = new Map();
const CACHE_DURATION = 60000; // 1 minute

async function getYahooFinancePrice(ticker) {
  try {
    // Using Yahoo Finance API endpoint
    const response = await axios.get(
      `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?interval=1d`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      }
    );

    const data = response.data;
    if (data && data.chart && data.chart.result && data.chart.result[0]) {
      const result = data.chart.result[0];
      if (result.meta && result.meta.regularMarketPrice) {
        return {
          price: result.meta.regularMarketPrice,
          currency: result.meta.currency,
          timestamp: new Date().toISOString()
        };
      }
    }
    return null;
  } catch (error) {
    console.error(`Error fetching price for ${ticker}:`, error.message);
    return null;
  }
}

app.get('/api/prices', async (req, res) => {
  try {
    const isins = req.query.isins ? req.query.isins.split(',') : [];
    const prices = {};

    for (const isin of isins) {
      const ticker = stockTickerMap[isin];
      if (!ticker) continue;

      // Check cache
      if (priceCache.has(ticker) && Date.now() - priceCache.get(ticker).timestamp < CACHE_DURATION) {
        prices[isin] = priceCache.get(ticker).price;
        continue;
      }

      // Fetch from API
      const priceData = await getYahooFinancePrice(ticker);
      if (priceData) {
        prices[isin] = priceData.price;
        priceCache.set(ticker, { 
          price: priceData.price, 
          timestamp: Date.now() 
        });
      }
    }

    res.json({ prices, timestamp: new Date().toISOString() });
  } catch (error) {
    console.error('Error in /api/prices:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/price/:isin', async (req, res) => {
  try {
    const { isin } = req.params;
    const ticker = stockTickerMap[isin];

    if (!ticker) {
      return res.status(400).json({ error: 'Invalid ISIN' });
    }

    // Check cache
    if (priceCache.has(ticker) && Date.now() - priceCache.get(ticker).timestamp < CACHE_DURATION) {
      return res.json({ 
        isin, 
        price: priceCache.get(ticker).price,
        source: 'cache',
        timestamp: new Date().toISOString()
      });
    }

    // Fetch from API
    const priceData = await getYahooFinancePrice(ticker);
    if (priceData) {
      priceCache.set(ticker, { 
        price: priceData.price, 
        timestamp: Date.now() 
      });
      return res.json({ isin, ...priceData });
    }

    res.status(404).json({ error: 'Price not found' });
  } catch (error) {
    console.error('Error in /api/price/:isin:', error);
    res.status(500).json({ error: error.message });
  }
});

// Storage Endpoints
const DATA_DIR = path.join(process.cwd(), 'data');

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

app.get('/api/storage/:key', async (req, res) => {
  try {
    await ensureDataDir();
    const { key } = req.params;
    const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '');
    const filePath = path.join(DATA_DIR, `${safeKey}.json`);
    
    try {
      const data = await fs.readFile(filePath, 'utf-8');
      res.json({ value: data });
    } catch (err) {
      if (err.code === 'ENOENT') {
        res.status(404).json({ value: null });
      } else {
        throw err;
      }
    }
  } catch (error) {
    console.error(`Error reading storage for ${req.params.key}:`, error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/storage/:key', async (req, res) => {
  try {
    await ensureDataDir();
    const { key } = req.params;
    const { value } = req.body;
    
    if (value === undefined) {
      return res.status(400).json({ error: 'Value is required' });
    }

    const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '');
    const filePath = path.join(DATA_DIR, `${safeKey}.json`);
    
    await fs.writeFile(filePath, value, 'utf-8');
    res.json({ success: true });
  } catch (error) {
    console.error(`Error writing storage for ${req.params.key}:`, error);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/storage/:key', async (req, res) => {
  try {
    await ensureDataDir();
    const { key } = req.params;
    const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '');
    const filePath = path.join(DATA_DIR, `${safeKey}.json`);
    
    try {
      await fs.unlink(filePath);
      res.json({ success: true });
    } catch (err) {
      if (err.code === 'ENOENT') {
        res.json({ success: true }); // Already deleted/doesn't exist
      } else {
        throw err;
      }
    }
  } catch (error) {
    console.error(`Error deleting storage for ${req.params.key}:`, error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('API endpoints:');
  console.log(`  GET /api/price/:isin - Get single stock price`);
  console.log(`  GET /api/prices?isins=INE040A01034,INE118A01012 - Get multiple prices`);
});
