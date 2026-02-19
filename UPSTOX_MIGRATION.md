# 🔄 Upstox API Migration Guide

## ✅ Migration Completed

This app has been successfully migrated from **Twelve Data API** to **Upstox API** for accessing Indian stock market data.

---

## 📝 What Changed

### 1. **New API Service**
- ✅ Created `src/services/upstoxAPI.ts`
- ❌ Removed `src/services/twelveDataAPI.ts`
- All API calls now use Upstox endpoints

### 2. **Updated Redux Slices**
- **stockSlice.ts**: Updated `searchStocks` and `fetchStockQuote` to use Upstox API
- **chartSlice.ts**: Updated `fetchChartData` to use Upstox historical candles
- Added `exchange` parameter support (NSE, BSE, etc.)

### 3. **Updated Components**
- **PriceCard.tsx**: Updated to use upstoxAPI for price calculations
- **StockDetailScreen.tsx**: Added exchange parameter to API calls
- **SearchScreen.tsx**: Added exchange parameter support
- **FavoritesScreen.tsx**: Added exchange parameter support

### 4. **Updated Types**
- Added optional `exchange` field to `FavoriteStock` interface
- Types remain compatible with existing data structures

### 5. **Updated Documentation**
- **API_SETUP.md**: Complete Upstox setup guide with OAuth 2.0 instructions
- Added this migration guide

---

## 🔑 What You Need to Do

### Step 1: Get Upstox API Credentials

1. Visit: https://api.upstox.com/
2. Create a developer account
3. Create an app and get:
   - API Key
   - API Secret

### Step 2: Generate Access Token

Follow the OAuth 2.0 flow to generate an access token:

```bash
# 1. Authorization URL (open in browser)
https://api.upstox.com/v2/login/authorization/dialog?client_id=11a42458-12bc-434f-ac4b-c8fceb1c77a2&redirect_uri=https://google.com&response_type=code

# 2. Exchange authorization code for access token
curl -X POST https://api.upstox.com/v2/login/authorization/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "code=AUTH_CODE" \
  -d "client_id=11a42458-12bc-434f-ac4b-c8fceb1c77a2" \
  -d "client_secret=gcfe3i6co4" \
  -d "redirect_uri=https://google.com" \
  -d "grant_type=authorization_code"
```

### Step 3: Configure the App

Edit `src/services/upstoxAPI.ts`:

```typescript
const ACCESS_TOKEN = 'your_access_token_here'; // Replace this
```

⚠️ **Important**: Access tokens expire every 24 hours!

---

## 📊 Key Differences: Twelve Data vs Upstox

| Feature | Twelve Data | Upstox |
|---------|------------|--------|
| **Markets** | Global (US, India, EU) | Indian markets only (NSE, BSE, MCX) |
| **Authentication** | API Key | OAuth 2.0 + Access Token |
| **Token Validity** | Permanent | 24 hours |
| **Real-time Data** | Delayed (5-15 min) | Real-time (market hours) |
| **Symbol Format** | `AAPL`, `TCS.NSE` | `NSE_EQ\|INFY` |
| **Rate Limits** | 800/day (free tier) | 250/sec (typical) |
| **Historical Data** | Up to 6 months (free) | Full historical data |
| **Setup Complexity** | Simple (just API key) | Complex (OAuth flow) |

---

## 🔧 Technical Changes

### API Endpoints Mapping

#### Symbol Search
**Before (Twelve Data):**
```
GET /symbol_search?symbol=AAPL&apikey=KEY
```

**After (Upstox):**
```
GET /v2/market-quote/search?q=INFY
Authorization: Bearer ACCESS_TOKEN
```

#### Quote Data
**Before (Twelve Data):**
```
GET /quote?symbol=AAPL&apikey=KEY
```

**After (Upstox):**
```
GET /v2/market-quote/quotes?instrument_key=NSE_EQ|INFY
Authorization: Bearer ACCESS_TOKEN
```

#### Historical Data
**Before (Twelve Data):**
```
GET /time_series?symbol=AAPL&interval=1day&apikey=KEY
```

**After (Upstox):**
```
GET /v2/historical-candle/NSE_EQ|INFY/day/2024-02-15/2024-01-15
Authorization: Bearer ACCESS_TOKEN
```

---

## 📱 App Changes Required

### Search Screen
Now passes exchange parameter:
```typescript
// Before
dispatch(fetchStockQuote(symbol));

// After
dispatch(fetchStockQuote({ symbol, exchange: 'NSE' }));
```

### Chart Data
Now includes exchange:
```typescript
// Before
dispatch(fetchChartData({ symbol, interval, outputsize }));

// After
dispatch(fetchChartData({ symbol, interval, exchange: 'NSE', outputsize }));
```

---

## ⚠️ Important Notes

### 1. Token Expiration
- Access tokens expire every **24 hours**
- You must regenerate the token daily
- For production, implement automatic token refresh

### 2. Market Coverage
- Upstox focuses on **Indian markets** (NSE, BSE, MCX)
- US stocks (AAPL, GOOGL, etc.) are **NOT supported**
- Use NSE/BSE listed stocks: INFY, TCS, RELIANCE, etc.

### 3. Authentication
- Requires OAuth 2.0 flow (more complex than simple API key)
- Need to implement token refresh mechanism for production

### 4. Instrument Keys
- Upstox uses format: `{EXCHANGE}_EQ|{SYMBOL}`
- Example: `NSE_EQ|INFY` for Infosys on NSE
- Use search API to find correct instrument keys

---

## 🧪 Testing

### Test Search
1. Search for: `INFY`, `TCS`, `RELIANCE`, `HDFCBANK`
2. Should see Indian stocks from NSE/BSE

### Test Quotes
1. Select a stock
2. Should see current price, OHLC data, volume
3. Real-time during market hours (9:15 AM - 3:30 PM IST)

### Test Charts
1. Select different time periods (1D, 1W, 1M, etc.)
2. Should see historical candle data
3. Intraday charts available for recent dates

---

## 🔄 Rollback (If Needed)

To rollback to Twelve Data API:

1. Restore `src/services/twelveDataAPI.ts` from git history
2. Revert changes to Redux slices (stockSlice, chartSlice)
3. Revert component changes
4. Update API_SETUP.md

---

## 📚 Resources

- **Upstox API Docs**: https://upstox.com/developer/api-documentation
- **OAuth 2.0 Guide**: https://upstox.com/developer/api-documentation/authorization
- **Sample Apps**: https://github.com/upstox
- **Support**: https://upstox.com/support

---

## 🎯 Next Steps

1. ✅ Generate Upstox access token
2. ✅ Add token to `upstoxAPI.ts`
3. ✅ Test app with Indian stocks
4. ⏳ Implement automatic token refresh (production)
5. ⏳ Handle market hours gracefully
6. ⏳ Add error handling for expired tokens

---

## 💡 Production Recommendations

For production deployment:

1. **Token Management**
   - Implement automated OAuth refresh flow
   - Store tokens securely (encrypted storage)
   - Handle token expiration gracefully

2. **Error Handling**
   - Show user-friendly messages for expired tokens
   - Provide re-authentication flow
   - Handle market closed scenarios

3. **Caching**
   - Cache market data during closed hours
   - Reduce API calls for frequently accessed stocks
   - Implement local storage for offline mode

4. **Rate Limiting**
   - Implement request throttling
   - Queue API requests during high usage
   - Monitor API usage dashboard

---

**Migration Complete! 🎉**

The app is now powered by Upstox API for Indian stock market data.

For setup instructions, see **API_SETUP.md**
