# 🎯 Upstox API - Ready to Use!

## ✅ Your Configuration

Your Upstox API has been configured with the following credentials:

- **API Key**: `11a42458-12bc-434f-ac4b-c8fceb1c77a2`
- **API Secret**: `gcfe3i6co4`
- **Redirect URL**: `https://google.com`

All files have been updated with these credentials!

---

## 🚀 Quick Start - Generate Access Token

### Option 1: Automated Script (Recommended)

**For Windows PowerShell:**
```powershell
cd stock-app
.\generate-token.ps1
```

**For Mac/Linux:**
```bash
cd stock-app
chmod +x generate-token.sh
./generate-token.sh
```

The script will:
1. Open the authorization URL in your browser
2. Prompt you for the authorization code
3. Generate and display the access token
4. Save it to `upstox_token.txt`
5. Copy it to your clipboard

### Option 2: Manual Process

**Step 1:** Open this URL in your browser:
```
https://api.upstox.com/v2/login/authorization/dialog?client_id=11a42458-12bc-434f-ac4b-c8fceb1c77a2&redirect_uri=https://google.com&response_type=code
```

**Step 2:** After authorizing, you'll be redirected to:
```
https://google.com?code=XXXXXX
```
Copy the `code` parameter from the URL.

**Step 3:** Exchange the code for an access token using PowerShell:
```powershell
$authCode = "PASTE_CODE_HERE"

$body = @{
    code = $authCode
    client_id = "11a42458-12bc-434f-ac4b-c8fceb1c77a2"
    client_secret = "gcfe3i6co4"
    redirect_uri = "https://google.com"
    grant_type = "authorization_code"
}

$response = Invoke-RestMethod -Uri "https://api.upstox.com/v2/login/authorization/token" -Method POST -Body $body -ContentType "application/x-www-form-urlencoded"

Write-Host "Access Token: " -NoNewline; Write-Host $response.access_token -ForegroundColor Green
```

**Step 4:** Copy the access token and update [src/services/upstoxAPI.ts](src/services/upstoxAPI.ts):
```typescript
const ACCESS_TOKEN = 'paste_your_token_here';
```

---

## 📋 What's Been Updated

### Files Modified
✅ [src/services/upstoxAPI.ts](src/services/upstoxAPI.ts) - API credentials configured
✅ [QUICK_START_UPSTOX.md](QUICK_START_UPSTOX.md) - Updated with your credentials
✅ [API_SETUP.md](API_SETUP.md) - Updated redirect URL to https://google.com
✅ [UPSTOX_MIGRATION.md](UPSTOX_MIGRATION.md) - Updated with correct credentials

### Files Created
✅ [generate-token.ps1](generate-token.ps1) - PowerShell token generator
✅ [generate-token.sh](generate-token.sh) - Bash token generator
✅ This README - Setup completion guide

---

## ⚡ Next Steps

1. **Generate Access Token** (using automated script or manual process above)
2. **Update** `src/services/upstoxAPI.ts` with your access token
3. **Run the app**:
   ```bash
   cd stock-app
   npm start
   # or
   expo start
   ```
4. **Test** with Indian stocks: INFY, TCS, RELIANCE, HDFCBANK

---

## 🧪 Testing Your Integration

Once you've added the access token:

1. **Start the app**: `npm start` or `expo start`
2. **Search for stocks**: Try "INFY", "TCS", "RELIANCE"
3. **View stock details**: Click on any search result
4. **Check real-time data**: See current price, volume, OHLC
5. **View charts**: Switch between 1D, 1W, 1M periods
6. **Add to watchlist**: Tap the heart icon

---

## ⚠️ Important Reminders

- 🔄 **Token Expires**: Access tokens expire every **24 hours**
- 📅 **Daily Regeneration**: You'll need to run the token generator daily
- 🇮🇳 **Indian Markets Only**: Upstox supports NSE, BSE, MCX (not US stocks)
- 🕐 **Market Hours**: Real-time data during 9:15 AM - 3:30 PM IST
- 🔒 **Security**: Never commit your access token to public repositories

---

## 🛠️ Troubleshooting

### Token Generation Issues

**"Invalid redirect_uri"**
- Ensure your Upstox app is configured with redirect URL: `https://google.com`
- Check for exact match (no trailing slash)

**"Code expired"**
- Authorization codes expire quickly (within minutes)
- Start over and complete the process faster

**"Code already used"**
- Each authorization code can only be used once
- Get a new code by starting the process again

### App Issues

**"Authentication failed"**
- Token has expired (24 hours)
- Regenerate token using the script

**"No results found"**
- Only Indian stocks are supported (NSE, BSE)
- Try: INFY, TCS, RELIANCE, HDFCBANK

---

## 📚 Additional Resources

- **Full Setup Guide**: [API_SETUP.md](API_SETUP.md)
- **Migration Details**: [UPSTOX_MIGRATION.md](UPSTOX_MIGRATION.md)
- **Quick Start**: [QUICK_START_UPSTOX.md](QUICK_START_UPSTOX.md)
- **Upstox API Docs**: https://upstox.com/developer/api-documentation

---

## 🎉 You're All Set!

Your app is now configured to use Upstox API. Just generate your access token and start trading data!

**Run the token generator now:**
```powershell
.\generate-token.ps1
```

Happy coding! 🚀
