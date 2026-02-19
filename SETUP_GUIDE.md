# Stock Tracker App - Setup Guide

A Google Finance-like stock tracking app built with React Native & Expo, featuring real-time stock data from Twelve Data API.

## ✅ Prerequisites

- Node.js 16+ installed
- npm or yarn package manager
- Expo CLI: `npm install -g expo-cli`
- iOS: Xcode (for iOS builds)
- Android: Android Studio (for Android builds)

## 🔑 Step 1: Get Twelve Data API Key

1. Go to [https://twelvedata.com/](https://twelvedata.com/)
2. Sign up for a free account
3. Verify your email
4. Go to **Dashboard** → **API Keys**
5. Copy your API key (free tier: 800 requests/day)

## 📝 Step 2: Add API Key to Project

Open `src/services/twelveDataAPI.ts` and replace:

```typescript
const API_KEY = 'YOUR_API_KEY';
```

with your actual API key:

```typescript
const API_KEY = 'your_actual_api_key_here';
```

⚠️ **Important**: Never commit your API key to public repositories. Consider using environment variables in production.

## 🚀 Step 3: Install Dependencies

Navigate to the project directory:

```bash
cd stock-app
npm install
```

or with yarn:

```bash
yarn install
```

## 📱 Step 4: Run the App

### On iOS Simulator:
```bash
npm run ios
```

### On Android Emulator:
```bash
npm run android
```

### On Web (preview):
```bash
npm run web
```

### With Expo Go App:
```bash
npm start
```

Then scan the QR code with Expo Go app (available on iOS App Store & Google Play Store).

## 🛠️ Project Structure

```
stock-app/
├── src/
│   ├── screens/
│   │   ├── SearchScreen.tsx         # Stock search & favorites
│   │   ├── StockDetailScreen.tsx    # Stock details with chart
│   │   └── FavoritesScreen.tsx      # Saved favorites list
│   ├── components/
│   │   ├── StockSearchBar.tsx       # Search input with debounce
│   │   ├── PriceCard.tsx            # Price & change display
│   │   ├── MarketStatsGrid.tsx      # Market statistics
│   │   ├── InteractiveChart.tsx     # Stock chart with time filters
│   │   └── TimeFilterButtons.tsx    # 1D, 5D, 1M, 6M, 1Y, 5Y, MAX
│   ├── store/
│   │   ├── store.ts                 # Redux store setup
│   │   └── slices/
│   │       ├── stockSlice.ts        # Stock data state
│   │       ├── chartSlice.ts        # Chart data state
│   │       └── favoritesSlice.ts    # Favorites state
│   ├── services/
│   │   ├── twelveDataAPI.ts         # API integration
│   │   └── storageService.ts        # AsyncStorage handling
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   ├── constants/
│   │   └── timeIntervals.ts         # Time period configurations
│   └── App.tsx                      # Main app entry point
├── index.js                         # Expo entry point
├── app.json                         # Expo config
├── package.json                     # Dependencies
└── tsconfig.json                    # TypeScript config
```

## 🎯 Features

### ✨ Stock Search
- Search any stock by symbol (NSE, BSE, global exchanges)
- Auto-complete with debounced API calls (500ms)
- Displays symbol, name, exchange, and country
- Quick access buttons for popular stocks

### 📊 Stock Details
- **Current Price**: Large, prominent display
- **Price Change**: Color-coded (green up, red down) with percentage
- **Market Stats**: Open, High, Low, 52W High/Low, P/E, Market Cap, Dividend
- **Interactive Chart**: Line chart with multiple time periods
- **Add to Favorites**: Heart icon button

### 📈 Interactive Charts
Select time periods to see data at different intervals:
- **1D** (1 min intervals) - Intraday trading
- **5D** (5 min intervals) - Short term
- **1M** (30 min intervals) - Monthly view
- **6M** (1 day intervals) - Half year
- **1Y** (1 week intervals) - Yearly view
- **5Y** (1 week intervals) - 5 year history
- **MAX** (1 month intervals) - All available data

Chart dynamically updates API interval based on selection.

### ⭐ Favorites Management
- Add/remove stocks to favorites
- Persistent storage using AsyncStorage (survives app restart)
- Quick access from home screen
- Shows current price and change % for each favorite
- Remove favorites with confirmation dialog

### 🎨 UI/UX Design
- Clean, minimalist interface inspired by Google Finance
- Color-coded price changes (green/red)
- Smooth animations and transitions
- Bottom tab navigation (Search, Favorites)
- Loading states and error handling
- Responsive design for all screen sizes

## 🔄 Data Updates

- **Search Results**: Debounced 500ms to reduce API calls
- **Stock Quote**: Fresh data on every stock detail view
- **Chart Data**: Updates when time period is changed
- **Favorites**: Persisted locally, auto-loaded on app start

## 📊 API Limits (Free Tier)

- **Requests/Day**: 800
- **API Interval**: 1 minute minimum
- **Historical Data**: ~6 months
- **Rate Limit**: Check API documentation for per-minute limits

### Optimize API Usage:
1. Use debouncing for search (already implemented)
2. Cache popular stocks
3. Limit search results (10 results shown)
4. Use appropriate intervals for time periods

## ⚙️ Building APK/IPA

### Android APK:
```bash
eas build --platform android
```

### iOS IPA:
```bash
eas build --platform ios
```

First time setup will prompt for EAS authentication.

## 🐛 Troubleshooting

### "Symbol not found" error
- Check Twelve Data API key is correctly set
- Verify symbol is valid (e.g., AAPL, TCS, INFY)
- Ensure you haven't exceeded API rate limits

### Chart not displaying
- Verify historical data is available for the stock
- Try different time periods
- Check network connection

### Favorites not persisting
- Ensure AsyncStorage permissions are granted
- Check device storage is not full
- Try clearing app cache and reinstalling

### Build issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `expo prebuild --clean`
- Update Expo CLI: `npm install -g expo-cli@latest`

## 📚 Useful Resources

- **Twelve Data API**: https://twelvedata.com/docs
- **React Native Docs**: https://reactnative.dev/
- **Expo Documentation**: https://docs.expo.dev/
- **Redux Toolkit**: https://redux-toolkit.js.org/
- **React Navigation**: https://reactnavigation.org/
- **React Native Chart Kit**: https://github.com/indiespirit/react-native-chart-kit

## 🚀 Production Considerations

Before deploying to production:

1. **Security**: Store API key in environment variables, not in code
2. **Error Handling**: Add comprehensive error handling and user feedback
3. **Caching**: Implement request caching to reduce API calls
4. **Analytics**: Add event tracking for user behavior
5. **Testing**: Add unit and integration tests
6. **Performance**: Optimize rendering and API calls
7. **Accessibility**: Ensure screen reader support
8. **Permissions**: Request necessary device permissions

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📧 Support

For questions or issues, please open an issue on the project repository.

---

**Happy Stock Tracking! 📈**
