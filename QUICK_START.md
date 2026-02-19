# 🚀 Stock Tracker - Quick Start (5 Minutes)

## Step 1: Get API Key (2 minutes)

1. Go to https://twelvedata.com
2. Click "Sign Up" → Enter email → Verify
3. Go to Dashboard → API Keys
4. Copy your **API Key** (free: 800 requests/day)

## Step 2: Add API Key (1 minute)

Open `src/services/twelveDataAPI.ts` and find this line:

```typescript
const API_KEY = 'YOUR_API_KEY';
```

Replace with your key:

```typescript
const API_KEY = 'tvly_your_actual_key_here';
```

## Step 3: Install & Run (2 minutes)

```bash
# Install dependencies
npm install

# Start Expo
npm start
```

## Step 4: Open App

- **iPhone**: Press `i`
- **Android**: Press `a`
- **Or**: Scan QR code with Expo Go app

---

## 🎯 What You Can Do

### Search Stocks
- Type symbol (AAPL, TCS, INFY)
- Or click popular stock buttons
- Tap to view details

### View Stock Details
- See current price (large display)
- View market statistics (8 metrics)
- Check add to favorites button

### Interactive Charts
- **1D, 5D, 1M, 6M, 1Y, 5Y, MAX** buttons
- Watch chart update as you change periods
- See price high/low ranges

### Manage Favorites
- Tap ❤️ heart to add/remove
- View all favorites in "Favorites" tab
- Favorites auto-save (persistent)

---

## 📱 Screens

**Search Tab**
- Search box at top
- Recent favorites preview
- Tap any stock → Details

**Details Screen**
- Large price with % change
- Chart with time filters
- 8 market statistics
- ❤️ Button to add favorite

**Favorites Tab**
- All saved stocks
- Current price & change
- Swipe left to remove
- Tap to view details

---

## 🔧 Troubleshooting

| Problem | Fix |
|---------|-----|
| "Invalid API key" | Check key pasted correctly in `twelveDataAPI.ts` |
| App won't load | Run `npm install` again |
| Chart not showing | Check internet, try different time period |
| App crashed | Clear cache: `expo start --clear` |

---

## 📚 More Info

- **Setup Details**: See `SETUP_GUIDE.md`
- **Full Documentation**: See `README.md`
- **Project Details**: See `PROJECT_COMPLETION.md`
- **API Docs**: https://twelvedata.com/docs

---

## 💡 Tips

1. Free tier: 800 API calls/day
2. Popular stocks preloaded for quick access
3. Favorites saved locally (no account needed)
4. Try 1D for intraday, 5Y for long-term trends
5. Search works with partial symbols (AAPfor AAPL)

---

**Happy Trading! 📈**

Need help? Check SETUP_GUIDE.md for detailed instructions.
