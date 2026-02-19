# 📊 Available Stocks in Upstox API Integration

## ✅ Currently Supported Stocks

The app now includes a curated list of 25+ popular Indian stocks with their correct Upstox instrument keys (ISIN codes).

### 🏦 Banking & Financial Services
- **HDFCBANK** - HDFC Bank Ltd
- **ICICIBANK** - ICICI Bank Ltd
- **SBIN** - State Bank of India
- **KOTAKBANK** - Kotak Mahindra Bank Ltd
- **AXISBANK** - Axis Bank Ltd
- **BAJFINANCE** - Bajaj Finance Ltd

### 💻 Information Technology
- **TCS** - Tata Consultancy Services Ltd
- **INFY** - Infosys Ltd
- **WIPRO** - Wipro Ltd
- **HCLTECH** - HCL Technologies Ltd
- **TECHM** - Tech Mahindra Ltd

### 🏭 Industrials & Conglomerates
- **RELIANCE** - Reliance Industries Ltd
- **LT** - Larsen & Toubro Ltd
- **ITC** - ITC Ltd

### 🚗 Automobile
- **MARUTI** - Maruti Suzuki India Ltd
- **TATAMOTORS** - Tata Motors Ltd

### ⚡ Energy & Power
- **ONGC** - Oil and Natural Gas Corporation Ltd
- **NTPC** - NTPC Ltd
- **POWERGRID** - Power Grid Corporation of India Ltd

### 🏗️ Construction & Materials
- **ULTRACEMCO** - UltraTech Cement Ltd

### 🎨 Consumer Goods
- **HINDUNILVR** - Hindustan Unilever Ltd
- **ASIANPAINT** - Asian Paints Ltd
- **TITAN** - Titan Company Ltd

### 💊 Pharmaceuticals
- **SUNPHARMA** - Sun Pharmaceutical Industries Ltd

### 📱 Telecom
- **BHARTIARTL** - Bharti Airtel Ltd

---

## 🔍 How to Search

The search function now works with the local stock database. You can search by:

1. **Stock Symbol**: `TCS`, `INFY`, `RELIANCE`
2. **Company Name**: `Tata`, `Infosys`, `HDFC`

### Examples:
- Search "TCS" → Returns Tata Consultancy Services
- Search "Bank" → Returns all banks (HDFCBANK, ICICIBANK, SBIN, etc.)
- Search "Tata" → Returns TCS, TATAMOTORS
- Search "tech" → Returns HCLTECH, TECHM

---

## 🚀 Usage

### Search for Stocks
```typescript
// Search returns matching stocks from the database
const results = await upstoxAPI.searchSymbols('INFY');
// Returns: [{ symbol: 'INFY', name: 'Infosys Ltd', ... }]
```

### Get Stock Quote
```typescript
// Get real-time quote data
const quote = await upstoxAPI.getQuote('TCS', 'NSE');
// Returns: { last_price: 3500.50, high: 3525.00, ... }
```

### Get Chart Data
```typescript
// Get historical candle data
const chartData = await upstoxAPI.getTimeSeries('RELIANCE', '1day', 'NSE', 30);
// Returns: [{ datetime: '2024-02-18', open: '2800', close: '2850', ... }]
```

### Check Stock Availability
```typescript
// Check if a stock is in the database
const isAvailable = upstoxAPI.isStockAvailable('TCS');
// Returns: true

const notAvailable = upstoxAPI.isStockAvailable('AAPL');
// Returns: false (US stocks not supported)
```

### Get All Available Stocks
```typescript
// Get complete list of all supported stocks
const allStocks = upstoxAPI.getAllStocks();
// Returns: Array of all 25+ stocks
```

---

## ⚠️ Important Notes

### What Works ✅
- ✅ **Real-time quotes** for all listed stocks (during market hours)
- ✅ **Historical data** for charts (1D, 1W, 1M, etc.)
- ✅ **Search** by symbol or company name
- ✅ **OHLC data** (Open, High, Low, Close)
- ✅ **Volume** and trading information

### Limitations ⚠️
- ⚠️ **Stock Database**: Only 25+ pre-configured stocks available
- ⚠️ **No US Stocks**: AAPL, GOOGL, MSFT not supported (Indian stocks only)
- ⚠️ **Market Hours**: Real-time data only during 9:15 AM - 3:30 PM IST
- ⚠️ **Token Expiry**: Access token expires every 24 hours

---

## 🔧 Adding More Stocks

To add more stocks to the database, you need their ISIN codes:

1. Find the stock's ISIN code from NSE/BSE website
2. Add to `STOCK_DATABASE` in `upstoxAPI.ts`:

```typescript
'STOCKSYMBOL': { 
  name: 'Company Name', 
  instrumentKey: 'NSE_EQ|INExxxxxxxxx', 
  exchange: 'NSE' 
},
```

### Where to Find ISIN Codes
- **NSE India**: https://www.nseindia.com/
- **BSE India**: https://www.bseindia.com/
- **Upstox**: Developer documentation or master contract file

---

## 🎯 Testing Your Integration

1. **Start the app**: `npm start` or `expo start`
2. **Search**: Type any of the symbols above (e.g., "TCS", "INFY")
3. **View Details**: Click on a search result
4. **Check Real-time Data**: See current price and volume
5. **View Charts**: Switch between different time periods

### Sample Test Queries
```
TCS
INFY
RELIANCE
HDFCBANK
Bank
Tata
Tech
```

---

## 📈 Market Data Availability

### Trading Hours (IST)
- **Pre-market**: 9:00 AM - 9:15 AM
- **Regular Trading**: 9:15 AM - 3:30 PM
- **Post-market**: 3:40 PM - 4:00 PM

### Data Freshness
- **During Market Hours**: Real-time (few seconds delay)
- **After Market Hours**: Previous day's close

---

## 🆘 Troubleshooting

### "Stock not found in database"
- The stock is not in the pre-configured list
- Check available stocks above
- Add the stock using ISIN code

### "No data available"
- Market might be closed
- Stock might be suspended
- Check if it's a trading holiday

### "Authentication failed"
- Access token expired (24 hours)
- Run `generate-token.ps1` to get a new token

---

## 📚 Additional Resources

- **Upstox API Docs**: https://upstox.com/developer/api-documentation
- **NSE Symbol Search**: https://www.nseindia.com/
- **Market Holidays**: https://www.nseindia.com/rules-and-circulars/holiday-list

---

**Happy Trading! 📊**

For help, see:
- [SETUP_COMPLETE.md](SETUP_COMPLETE.md)
- [QUICK_START_UPSTOX.md](QUICK_START_UPSTOX.md)
- [API_SETUP.md](API_SETUP.md)
