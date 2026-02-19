# Stock Tracker - Quick Reference Guide

## 🚀 Get Started in 3 Steps

### Step 1: Setup
```bash
cd stock-app
npm install
```

### Step 2: Add API Key
1. Get free key from https://twelvedata.com/
2. Edit `src/services/twelveDataAPI.ts`
3. Replace `YOUR_API_KEY` with your key

### Step 3: Run
```bash
npm start          # Expo preview
npm run ios        # iOS simulator
npm run android    # Android emulator
```

---

## 📱 App Navigation

```
┌─────────────────────────┐
│  Stock Tracker (Title)  │
├─────────────────────────┤
│  [Search Bar]           │
│                         │
│  📌 Your Favorites      │
│  ├─ AAPL $150.25 ↑2.5%  │
│  ├─ GOOGL $140.50 ↓1.2% │
│  └─ See All             │
│                         │
│  Popular Stocks         │
│  [AAPL] [GOOGL]         │
│  [MSFT] [TSLA]          │
│  [TCS]  [INFY]          │
│                         │
├─────────────────────────┤
│ [🔍 Search] [❤️ Fav]   │ ← Tab Navigation
└─────────────────────────┘
```

---

## 🎯 Core Features at a Glance

| Feature | Location | How It Works |
|---------|----------|-------------|
| **Search** | SearchScreen | Type stock symbol → see results in 500ms |
| **View Details** | StockDetailScreen | Tap result → see full details & chart |
| **Add Favorite** | Stock Detail (❤️ icon) | Tap heart → saves to AsyncStorage |
| **View Favorites** | FavoritesScreen | Shows all saved stocks with prices |
| **Change Chart Period** | Stock Detail (buttons) | Tap 1D/5D/1M/6M/1Y/5Y/MAX → chart updates |

---

## 📊 Time Periods & API Intervals

| Period | Interval | Use Case |
|--------|----------|----------|
| 1D | 1 min | Intraday trading |
| 5D | 5 min | Short-term trends |
| 1M | 30 min | Monthly overview |
| 6M | 1 day | Half-year trends |
| 1Y | 1 week | Yearly performance |
| 5Y | 1 week | Long-term history |
| MAX | 1 month | All available data |

---

## 🔑 Important Files

```
src/
├── App.tsx                  ← Navigation setup (entry point)
├── screens/
│   ├── SearchScreen.tsx     ← Stock search & home
│   ├── StockDetailScreen.tsx ← Chart & details
│   └── FavoritesScreen.tsx  ← Saved stocks
├── components/
│   ├── StockSearchBar.tsx   ← Search input
│   ├── PriceCard.tsx        ← Price display
│   ├── InteractiveChart.tsx ← Stock chart
│   ├── MarketStatsGrid.tsx  ← Stats (P/E, Market Cap, etc)
│   └── TimeFilterButtons.tsx ← Period selector
├── services/
│   ├── twelveDataAPI.ts     ← 🔑 API KEY HERE
│   └── storageService.ts    ← AsyncStorage handling
└── store/
    └── slices/
        ├── stockSlice.ts    ← Redux: search, quote
        ├── chartSlice.ts    ← Redux: chart data
        └── favoritesSlice.ts ← Redux: favorites
```

---

## 🔧 Common Tasks

### ✏️ Change API Key
**File**: `src/services/twelveDataAPI.ts`
```typescript
const API_KEY = 'YOUR_API_KEY'; // ← Replace this
```

### 🎨 Change Colors
**File**: `src/components/*.tsx`
- Primary Blue: `#0066CC`
- Success Green: `#22AB94`
- Error Red: `#FF3333`
- Background: `#F8F8F8`

### ➕ Add New Stock to Quick Buttons
**File**: `src/screens/SearchScreen.tsx`
```typescript
<TouchableOpacity onPress={() => handleStockSelect({ symbol: 'SYMBOL' })}>
  <Text>SYMBOL</Text>
</TouchableOpacity>
```

### 📱 Add New Tab
**File**: `src/App.tsx`
```typescript
<Tab.Screen name="NewTab" component={NewComponent} />
```

---

## 🔄 Data Flow

```
User Search
    ↓
SearchScreen
    ↓
Redux Action: searchStocks()
    ↓
twelveDataAPI.searchSymbols()
    ↓
Update Redux State
    ↓
Display Results
    ↓
User Taps Stock
    ↓
Navigate to StockDetailScreen
    ↓
Redux Action: fetchStockQuote() + fetchChartData()
    ↓
Display Price Card + Chart
    ↓
User Taps Heart
    ↓
Redux Action: addFavoriteAsync()
    ↓
Save to AsyncStorage
    ↓
Show Heart Filled
```

---

## 🚨 Debug Tips

### Check State in Redux
```typescript
import { useAppSelector } from '../hooks/redux';

const stock = useAppSelector(state => state.stock.currentStock);
console.log('Current stock:', stock);
```

### Check Favorites Storage
```typescript
import storageService from '../services/storageService';

const faves = await storageService.getFavorites();
console.log('Saved favorites:', faves);
```

### Monitor API Calls
All API calls are logged to console in `twelveDataAPI.ts`

---

## ⚡ Performance Tips

1. **Search is Debounced** (500ms) - Saves API calls
2. **Chart Data is Sampled** - Max 20 points displayed
3. **Favorites are Cached** - Loaded once on startup
4. **Results are Limited** - Max 10 search results
5. **Components are Memoized** - Chart component reuses memo

---

## 📊 Redux Store Structure

```typescript
RootState {
  stock: {
    searchResults: Stock[]
    currentStock: QuoteData | null
    loading: boolean
    searching: boolean
    error: string | null
    selectedSymbol: string | null
  }
  chart: {
    data: ChartDataPoint[]
    loading: boolean
    error: string | null
    selectedPeriod: string
  }
  favorites: {
    items: FavoriteStock[]
    loading: boolean
    error: string | null
  }
}
```

---

## 🛠️ Quick Commands

```bash
# Install dependencies
npm install

# Start app (all platforms)
npm start

# iOS
npm run ios

# Android
npm run android

# Web
npm run web

# Clear cache
expo prebuild --clean

# Type check
npx tsc --noEmit

# Build APK (Android)
eas build --platform android

# Build IPA (iOS)
eas build --platform ios
```

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| "API key not working" | Regenerate key from twelvedata.com |
| Chart blank | Stock may not have historical data |
| Favorites not saving | Restart app or clear AsyncStorage |
| App won't start | Delete node_modules and reinstall |
| Slow search | Check internet, API rate limits |

---

## 📚 Stock Symbols to Test

### US Stocks
- AAPL - Apple
- GOOGL - Google
- MSFT - Microsoft
- TSLA - Tesla
- AMZN - Amazon

### Indian Stocks
- TCS - Tata Consultancy Services
- INFY - Infosys
- HDFC - HDFC Bank
- RELIANCE - Reliance Industries
- WIPRO - Wipro

---

## 📞 Support

- **Twelve Data API Issues**: https://twelvedata.com/docs
- **React Native Help**: https://reactnative.dev/
- **Expo Support**: https://docs.expo.dev/
- **Redux Questions**: https://redux-toolkit.js.org/

---

**Happy Coding! 🚀**
