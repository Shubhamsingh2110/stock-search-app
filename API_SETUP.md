# Upstox API - Setup Instructions

## 🔑 Getting Your API Credentials

### Step-by-Step Guide

1. **Visit Upstox Developer Console**
   - Go to https://api.upstox.com/

2. **Sign Up for Developer Account**
   - Click "Get Started" or "Sign In"
   - Use your existing Upstox trading account or create a new one
   - Enter your email address and mobile number
   - Complete KYC if required
   - Accept terms & conditions

3. **Verify Your Account**
   - Check your email inbox
   - Verify your mobile number via OTP
   - You're now signed up!

4. **Create an App**
   - Log in to the Developer Console
   - Go to **"My Apps"** section
   - Click **"Create App"**
   - Fill in app details:
     * App Name: e.g., "Stock Search App"
     * Redirect URL: `http://localhost` (for testing)
   - Note down your **API Key** and **API Secret**

5. **Generate Access Token**
   - You need to complete OAuth 2.0 flow to get an access token
   - See detailed steps below

---

## 🔐 Generate Access Token

Upstox uses OAuth 2.0 for authentication. Follow these steps:

### Step 1: Authorization URL

Open this URL in browser:

```
https://api.upstox.com/v2/login/authorization/dialog?
  client_id=11a42458-12bc-434f-ac4b-c8fceb1c77a2
  &redirect_uri=https://google.com
  &response_type=code
```

### Step 2: Login and Authorize

1. Log in with your Upstox credentials
2. Authorize the app
3. You'll be redirected to: `https://google.com?code=AUTHORIZATION_CODE`
4. Copy the `AUTHORIZATION_CODE` from the URL

### Step 3: Exchange Code for Token

Use this API call:

```bash
curl -X POST https://api.upstox.com/v2/login/authorization/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "code=AUTHORIZATION_CODE" \
  -d "client_id=11a42458-12bc-434f-ac4b-c8fceb1c77a2" \
  -d "client_secret=gcfe3i6co4" \
  -d "redirect_uri=https://google.com" \
  -d "grant_type=authorization_code"
```

Response will contain:
```json
{
  "access_token": "YOUR_ACCESS_TOKEN",
  "token_type": "Bearer",
  "expires_in": 86400
}
```

### Step 4: Copy Access Token

- Copy the `access_token` value
- This token is valid for 24 hours
- You'll need to regenerate it daily

---

## ⚙️ Adding Access Token to Your App

### Method 1: Direct (Development Only)

**File**: `src/services/upstoxAPI.ts`

Find this line:
```typescript
const ACCESS_TOKEN = 'YOUR_UPSTOX_ACCESS_TOKEN';
```

Replace with:
```typescript
const ACCESS_TOKEN = 'your_actual_access_token_here';
```

⚠️ **Warning**: Never commit this to a public Git repository!

### Method 2: Environment Variables (Recommended)

1. **Create `.env` file in project root**:
```bash
EXPO_PUBLIC_UPSTOX_ACCESS_TOKEN=your_access_token_here
```

2. **Update `upstoxAPI.ts`**:
```typescript
const ACCESS_TOKEN = process.env.EXPO_PUBLIC_UPSTOX_ACCESS_TOKEN || 'YOUR_UPSTOX_ACCESS_TOKEN';
```

3. **Add `.env` to `.gitignore`**:
```
.env
.env.local
```

---

## 🧪 Testing Your Access Token

### Quick Test in App

When you run the app, try searching for a stock:
1. Tap search bar
2. Type "INFY" or "TCS" or "RELIANCE"
3. See results appear

**If you see results**: ✅ Access token is working!
**If you see error**: ❌ Check your access token or regenerate it

### Test via Terminal (Optional)

```bash
# Replace YOUR_ACCESS_TOKEN with your actual token
curl -X GET "https://api.upstox.com/v2/user/profile" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Accept: application/json"
```

You should see JSON response with your profile information.

---

## 📊 API Features & Limits

### What's Included
- ✅ Market quote search (NSE, BSE, MCX, NFO)
- ✅ Real-time quotes (LTP, OHLC, volume)
- ✅ Historical candle data (intraday and daily)
- ✅ Market depth and order book
- ✅ WebSocket for real-time streaming
- ✅ Up to 250 requests per second

### Limitations
- ⚠️ Access token expires every 24 hours
- ⚠️ Requires trading account to generate tokens
- ⚠️ Rate limiting based on subscription plan

### Rate Limits
- **Requests/Second**: 250 (typical)
- **WebSocket Connections**: 5 concurrent
- **Token Validity**: 24 hours

---

## 🎯 Supported Stock Exchanges

### India Markets (All Supported)
- **NSE**: National Stock Exchange (Equities, Futures, Options)
- **BSE**: Bombay Stock Exchange (Equities)
- **MCX**: Multi Commodity Exchange (Commodities)
- **NFO**: NSE Futures & Options
- Examples: `NSE_EQ|INFY`, `BSE_EQ|TCS`

### Major Stocks
- IT: INFY, TCS, WIPRO, HCLTECH
- Banking: HDFCBANK, ICICIBANK, SBIN, KOTAKBANK
- Auto: MARUTI, TATAMOTORS
- Energy: RELIANCE, ONGC
- Pharma: SUNPHARMA, DRREDDY

---

## 📈 API Endpoints Used in This App

### 1. Market Quote Search
```
GET /v2/market-quote/search
Parameters:
  - q: Search query (required)

Headers:
  - Authorization: Bearer YOUR_ACCESS_TOKEN
  - Accept: application/json

Example:
GET https://api.upstox.com/v2/market-quote/search?q=INFY

Response:
{
  "status": "success",
  "data": [
    {
      "trading_symbol": "INFY",
      "name": "Infosys Limited",
      "instrument_type": "Equity",
      "exchange": "NSE"
    }
  ]
}
```

### 2. Market Quotes
```
GET /v2/market-quote/quotes
Parameters:
  - instrument_key: NSE_EQ|INFY (required)

Headers:
  - Authorization: Bearer YOUR_ACCESS_TOKEN
  - Accept: application/json

Example:
GET https://api.upstox.com/v2/market-quote/quotes?instrument_key=NSE_EQ|INE009A01021

Response:
{
  "status": "success",
  "data": {
    "NSE_EQ|INE009A01021": {
      "last_price": 1450.50,
      "ohlc": {
        "open": 1445.00,
        "high": 1455.00,
        "low": 1440.00,
        "close": 1448.00
      },
      "volume": 5000000,
      "previous_close": 1448.00
    }
  }
}
```

### 3. Historical Candle Data
```
GET /v2/historical-candle/{instrument_key}/{interval}/{to_date}/{from_date}

Parameters:
  - instrument_key: NSE_EQ|INFY
  - interval: 1minute, 5minute, 30minute, day, week, month
  - to_date: YYYY-MM-DD
  - from_date: YYYY-MM-DD

Headers:
  - Authorization: Bearer YOUR_ACCESS_TOKEN
  - Accept: application/json

Example:
GET https://api.upstox.com/v2/historical-candle/NSE_EQ|INE009A01021/day/2024-02-15/2024-01-15

Response:
{
  "status": "success",
  "data": {
    "candles": [
      [timestamp, open, high, low, close, volume, oi],
      [1707955200000, 1445, 1455, 1440, 1450, 5000000, 0],
      ...
    ]
  }
}
```

---

## 🔄 Token Management

### Token Expiration
- Access tokens expire after 24 hours
- You must regenerate token daily
- Set up automatic token refresh for production

### Automated Token Refresh (Advanced)

You can create a script to automate token generation:

```typescript
// tokenRefresh.ts
async function refreshToken() {
  const authCode = await getAuthorizationCode(); // Implement OAuth flow
  const response = await axios.post('https://api.upstox.com/v2/login/authorization/token', {
    code: authCode,
    client_id: '11a42458-12bc-434f-ac4b-c8fceb1c77a2',
    client_secret: 'gcfe3i6co4',
    redirect_uri: 'https://google.com',
    grant_type: 'authorization_code'
  });
  return response.data.access_token;
}
```

---

## 🔒 Security Best Practices

### ❌ Don't Do This
```typescript
// ❌ NEVER hardcode in public repo
const ACCESS_TOKEN = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...';
```

### ✅ Do This Instead
```typescript
// ✅ Use environment variables
const ACCESS_TOKEN = process.env.EXPO_PUBLIC_UPSTOX_ACCESS_TOKEN;
```

### 🛡️ Additional Security
1. Store token in `.env` file
2. Add `.env` to `.gitignore`
3. Use secrets management for production
4. Rotate tokens daily
5. Monitor API usage for unusual patterns
6. Never share API secret publicly

---

## 📞 Troubleshooting

### Error: "Authentication failed"
- Check access token is valid and not expired
- Access tokens expire every 24 hours
- Regenerate token using OAuth flow
- Verify Bearer token is correctly formatted in headers

### Error: "Invalid instrument key"
- Upstox uses format: `{EXCHANGE}_EQ|{SYMBOL}`
- Example: `NSE_EQ|INFY` for Infosys on NSE
- Use search API to find correct instrument key

### Error: "Rate limit exceeded"
- You've made too many API calls
- Wait a few seconds and retry
- Implement exponential backoff

### Error: "No data available"
- Stock may not have data for requested period
- Try a different time range
- Check if market is open (Indian market hours: 9:15 AM - 3:30 PM IST)

### Error: "Market closed"
- Historical data only during market hours
- Real-time quotes only when market is open
- Use previous day's close price when market is closed

---

## 📚 API Documentation

- **Full Docs**: https://upstox.com/developer/api-documentation
- **Postman Collection**: Available in developer console
- **Support**: https://upstox.com/support
- **Developer Forum**: https://forum.upstox.com/

---

## 💡 Tips for Optimal Usage

1. **Token Management** - Automate daily token refresh
2. **Cache Results** - Store frequently accessed stocks locally
3. **Use WebSocket** - For real-time data streaming (advanced)
4. **Batch Requests** - Get multiple quotes in single API call
5. **Monitor Usage** - Check API dashboard regularly
6. **Handle Market Hours** - Show appropriate messages when market is closed

---

## 🎓 Learning Resources

- **Upstox Developer Blog**: https://upstox.com/blog/developers
- **API Tutorials**: https://upstox.com/developer/tutorials
- **YouTube Channel**: Upstox Developer
- **Sample Apps**: https://github.com/upstox

---

## 🔄 API Status & Maintenance

- Check API status: https://status.upstox.com/
- Maintenance usually happens on weekends
- Subscribe to developer updates for notifications

---

**You're all set! 🎉 Your app is ready to use Upstox API for Indian stock market data.**

**Important Notes:**
- ⚠️ Access token expires every 24 hours - regenerate daily
- 📊 Primarily for Indian stock markets (NSE, BSE, MCX)
- 🔐 Keep your API credentials secure

Need help? Check the SETUP_GUIDE.md or QUICK_REFERENCE.md!


### Step-by-Step Guide

1. **Visit Twelve Data Website**
   - Go to https://twelvedata.com/

2. **Sign Up for Free Account**
   - Click "Sign Up" or "Get Started Free"
   - Enter your email address
   - Create a strong password
   - Accept terms & conditions
   - Click "Create Account"

3. **Verify Your Email**
   - Check your email inbox
   - Click verification link
   - You're now signed up!

4. **Access API Keys**
   - Log in to your account
   - Go to **Dashboard** (top menu)
   - Find **API Keys** section (or click your profile → API Keys)
   - You should see your default API key

5. **Copy Your API Key**
   - Look for a string like: `abc123def456...`
   - Click copy icon or select all and copy
   - Keep this private!

---

## ⚙️ Adding API Key to Your App

### Method 1: Direct (Development Only)

**File**: `src/services/twelveDataAPI.ts`

Find this line:
```typescript
const API_KEY = 'YOUR_API_KEY';
```

Replace with:
```typescript
const API_KEY = 'your_actual_key_here_e33f6f2f5d3g4h5i';
```

⚠️ **Warning**: Never commit this to a public Git repository!

### Method 2: Environment Variables (Recommended)

1. **Create `.env` file in project root**:
```bash
EXPO_PUBLIC_TWELVE_DATA_API_KEY=your_api_key_here
```

2. **Update `twelveDataAPI.ts`**:
```typescript
const API_KEY = process.env.EXPO_PUBLIC_TWELVE_DATA_API_KEY;
```

3. **Add `.env` to `.gitignore`**:
```
.env
.env.local
```

---

## 🧪 Testing Your API Key

### Quick Test in App

When you run the app, try searching for a stock:
1. Tap search bar
2. Type "AAPL" or "TCS"
3. See results appear in 500ms

**If you see results**: ✅ API key is working!
**If you see error**: ❌ Check your API key

### Test via Terminal (Optional)

```bash
# Replace YOUR_API_KEY with your actual key
curl "https://api.twelvedata.com/symbol_search?symbol=AAPL&apikey=YOUR_API_KEY"
```

You should see JSON response with Apple Inc.

---

## 📊 Free Tier Features & Limits

### What's Included (Free)
- ✅ Symbol search (all exchanges)
- ✅ Stock quotes (latest price, change %, etc.)
- ✅ Time series data (OHLC - Open, High, Low, Close)
- ✅ 6 months historical data
- ✅ Up to 800 requests per day
- ✅ Up to 1 request per second

### Limitations
- ❌ Real-time data (delayed by 5-15 minutes)
- ❌ Options data
- ❌ Crypto data
- ❌ Forex data
- ❌ Technical indicators

### Rate Limits
- **Requests/Day**: 800
- **Requests/Minute**: 120 (approx)
- **Requests/Second**: 1

---

## 🎯 Supported Stock Exchanges

### India (NSE & BSE)
- NSE: National Stock Exchange (SYMBOL.NSE)
- BSE: Bombay Stock Exchange (SYMBOL.BSE)
- Examples: TCS.NSE, INFY.BSE, RELIANCE.NSE

### United States
- NASDAQ: Technology stocks (AAPL, MSFT, GOOGL)
- NYSE: Blue-chip stocks (JPM, BAC, F)
- Examples: AAPL, MSFT, GOOGL

### Other Major Exchanges
- EURONEXT (Paris, Amsterdam, Brussels)
- LSE (London Stock Exchange)
- TSX (Toronto Stock Exchange)
- ASX (Australian Securities Exchange)

---

## 📈 API Endpoints Used in This App

### 1. Symbol Search
```
GET /symbol_search
Parameters:
  - symbol: Stock symbol or name (required)
  - apikey: Your API key (required)

Example:
https://api.twelvedata.com/symbol_search?symbol=AAPL&apikey=YOUR_KEY

Response:
{
  "data": [
    {
      "symbol": "AAPL",
      "name": "Apple Inc.",
      "currency": "USD",
      "exchange": "NASDAQ",
      "mic_code": "XNAS",
      "country": "US",
      "type": "Common Stock"
    }
  ]
}
```

### 2. Quote
```
GET /quote
Parameters:
  - symbol: Stock symbol (required)
  - apikey: Your API key (required)

Example:
https://api.twelvedata.com/quote?symbol=AAPL&apikey=YOUR_KEY

Response:
{
  "symbol": "AAPL",
  "name": "Apple Inc.",
  "exchange": "NASDAQ",
  "currency": "USD",
  "last_price": "150.25",
  "previous_close": "149.50",
  "open": "150.00",
  "high": "151.50",
  "low": "149.75",
  "close": "150.25",
  "volume": "45000000",
  "market_cap": "2350000000000",
  "pe": "28.5",
  "dividend": "0.92",
  "fifty_two_week_high": "199.62",
  "fifty_two_week_low": "119.64"
}
```

### 3. Time Series
```
GET /time_series
Parameters:
  - symbol: Stock symbol (required)
  - interval: 1min, 5min, 15min, 30min, 1h, 1day, 1week, 1month (required)
  - outputsize: Number of data points (optional, max 5000)
  - apikey: Your API key (required)

Example:
https://api.twelvedata.com/time_series?symbol=AAPL&interval=1day&apikey=YOUR_KEY

Response:
{
  "values": [
    {
      "datetime": "2024-02-15",
      "open": "150.00",
      "high": "151.50",
      "low": "149.75",
      "close": "150.25",
      "volume": "45000000"
    },
    ...
  ]
}
```

---

## 🚀 Upgrading to Paid Plan

If you exceed free tier limits, upgrade options:

| Plan | Price | Requests/Day | Features |
|------|-------|--------------|----------|
| Free | $0 | 800 | Basic |
| Pro | $9/mo | 10,000 | Advanced |
| Business | $99/mo | 500,000 | Enterprise |

More info: https://twelvedata.com/pricing

---

## 🔒 Security Best Practices

### ❌ Don't Do This
```typescript
// ❌ NEVER hardcode in public repo
const API_KEY = 'abc123def456ghi789';
```

### ✅ Do This Instead
```typescript
// ✅ Use environment variables
const API_KEY = process.env.EXPO_PUBLIC_TWELVE_DATA_API_KEY;
```

### 🛡️ Additional Security
1. Regenerate key if compromised: Settings → API Keys → Regenerate
2. Store key in `.env` file
3. Add `.env` to `.gitignore`
4. Use secrets management for production
5. Rotate keys periodically
6. Monitor API usage for unusual patterns

---

## 📞 Troubleshooting

### Error: "Invalid API key"
- Check key is copied completely (no spaces)
- Verify key in Twelve Data dashboard is active
- Try regenerating key and using new one

### Error: "Rate limit exceeded"
- You've made too many API calls (> 800/day or > 1/sec)
- Wait a few hours, or upgrade plan
- Use debouncing for search (already implemented!)

### Error: "Invalid symbol"
- Symbol doesn't exist in their database
- Try different stock exchange suffix (e.g., SYMBOL.NSE)
- Use symbol search to find correct symbol

### Error: "No data available"
- Stock may not have historical data for requested period
- Try a different time period
- Some stocks have limited historical data

### Error: "CORS error"
- May happen if API called from web
- Ensure proper headers (already handled in app)
- Not an issue for mobile apps

---

## 📚 API Documentation

- **Full Docs**: https://twelvedata.com/docs
- **Status Page**: https://status.twelvedata.com/
- **Support**: https://twelvedata.com/contact

---

## 💡 Tips for Optimal Usage

1. **Debounce Search** (500ms) - Already implemented! Saves API calls
2. **Cache Results** - Store frequently accessed stocks locally
3. **Limit Results** - Show top 10 search results (implemented)
4. **Use Appropriate Intervals** - Use daily data for long periods, minute data for intraday
5. **Batch Requests** - Combine multiple stocks in single request if possible
6. **Monitor Usage** - Check API dashboard regularly

---

## 🎓 Learning Resources

- **Twelve Data Blog**: https://twelvedata.com/blog
- **API Tutorials**: https://twelvedata.com/docs/tutorials
- **Community**: https://twelvedata.com/community

---

## 🔄 API Status & Maintenance

- Check API status: https://status.twelvedata.com/
- Maintenance usually happens on weekends
- Subscribe to status updates for notifications

---

**You're all set! 🎉 Your app is ready to use real stock data.**

Need help? Check the SETUP_GUIDE.md or QUICK_REFERENCE.md!
