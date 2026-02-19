# 🚀 Quick Start Guide - Upstox API Integration

## ⚡ Get Started in 5 Steps

### Step 1: Create Upstox Developer Account
1. Visit: https://api.upstox.com/
2. Sign up (or use existing Upstox account)
3. Complete verification

### Step 2: Create an App
1. Go to Developer Console → "My Apps"
2. Click "Create App"
3. Set **Redirect URL**: `https://google.com`
4. Your credentials:
   - **API Key**: `11a42458-12bc-434f-ac4b-c8fceb1c77a2`
   - **API Secret**: `gcfe3i6co4`

### Step 3: Generate Access Token

**Open this URL in browser**:
```
https://api.upstox.com/v2/login/authorization/dialog?client_id=11a42458-12bc-434f-ac4b-c8fceb1c77a2&redirect_uri=https://google.com&response_type=code
```

1. Login and authorize
2. You'll be redirected to: `https://google.com?code=XXXXX`
3. Copy the **code** from the redirected URL

**Exchange code for token** (in PowerShell):
```powershell
$authCode = "YOUR_AUTH_CODE_FROM_STEP_2"  # Replace with actual code

$body = @{
    code = $authCode
    client_id = "11a42458-12bc-434f-ac4b-c8fceb1c77a2"
    client_secret = "gcfe3i6co4"
    redirect_uri = "https://google.com"
    grant_type = "authorization_code"
}

$response = Invoke-RestMethod -Uri "https://api.upstox.com/v2/login/authorization/token" -Method POST -Body $body -ContentType "application/x-www-form-urlencoded"

$response.access_token
```

**Or using curl**:
```bash
curl -X POST https://api.upstox.com/v2/login/authorization/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "code=YOUR_AUTH_CODE" \
  -d "client_id=11a42458-12bc-434f-ac4b-c8fceb1c77a2" \
  -d "client_secret=gcfe3i6co4" \
  -d "redirect_uri=https://google.com" \
  -d "grant_type=authorization_code"
```

4. Copy the **access_token** from response

### Step 4: Add Token to App

Edit: `stock-app/src/services/upstoxAPI.ts`

```typescript
const ACCESS_TOKEN = 'paste_your_access_token_here';
```

### Step 5: Run the App

```bash
cd stock-app
npm start
# or
expo start
```

---

## 🧪 Test the Integration

1. **Search**: Try `INFY`, `TCS`, `RELIANCE`, `HDFCBANK`
2. **View Details**: Click on any stock
3. **Check Charts**: Switch between 1D, 1W, 1M periods
4. **Add to Watchlist**: Tap the heart icon

---

## ⚠️ Important Notes

- ✅ **Works with**: Indian stocks (NSE, BSE)
- ❌ **Doesn't work with**: US stocks (AAPL, GOOGL, etc.)
- ⏰ **Token expires**: Every 24 hours - regenerate daily
- 📊 **Real-time data**: During market hours (9:15 AM - 3:30 PM IST)

---

## 📝 Example Stocks to Try

- **IT**: INFY, TCS, WIPRO, HCLTECH
- **Banking**: HDFCBANK, ICICIBANK, SBIN, KOTAKBANK
- **Auto**: MARUTI, TATAMOTORS
- **Energy**: RELIANCE, ONGC
- **Pharma**: SUNPHARMA, DRREDDY

---

## 🔧 Troubleshooting

### "Authentication failed"
- Token expired (valid for 24 hours)
- Regenerate token using Step 3

### "No results found"
- Try Indian stocks only (NSE/BSE)
- US stocks not supported by Upstox

### "No data available"
- Check if market is open
- Historical data may have limited range

---

## 📚 More Help

- **Full Setup Guide**: See `API_SETUP.md`
- **Migration Details**: See `UPSTOX_MIGRATION.md`
- **Upstox Docs**: https://upstox.com/developer/api-documentation

---

**Ready to start! 🎉**
