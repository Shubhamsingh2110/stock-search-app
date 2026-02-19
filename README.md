# 📈 Stock Tracker - Google Finance Style App

A beautiful, feature-rich stock tracking application built with React Native and Expo, featuring real-time stock data, interactive charts, and persistent favorites management.

![React Native](https://img.shields.io/badge/react--native-0.73-blue)
![Expo](https://img.shields.io/badge/expo-50.0-blue)
![Redux](https://img.shields.io/badge/redux--toolkit-1.9-purple)
![TypeScript](https://img.shields.io/badge/typescript-5.3-blue)

## 🎯 Features

### 🔍 **Advanced Stock Search**
- Search stocks from NSE, BSE (India), and global exchanges
- Real-time symbol search with auto-complete
- Debounced API calls for optimal performance (500ms)
- Quick access buttons for popular stocks (AAPL, GOOGL, MSFT, TCS, INFY, etc.)

### 📊 **Detailed Stock Information**
- Current price with large, prominent display
- Price change & percentage with color coding (green ↑ / red ↓)
- Comprehensive market statistics:
  - Open, High, Low prices
  - 52-week High & Low
  - P/E Ratio, Market Cap, Dividend Yield
  - Trading Volume

### 📈 **Interactive Charts**
- Beautiful line charts powered by React Native Chart Kit
- Multiple time period options:
  - **1D**: 1-minute intervals (intraday trading)
  - **5D**: 5-minute intervals (short-term)
  - **1M**: 30-minute intervals (monthly)
  - **6M**: Daily intervals (half-year)
  - **1Y**: Weekly intervals (yearly)
  - **5Y**: Weekly intervals (5-year history)
  - **MAX**: Monthly intervals (all available data)
- Dynamic API interval switching
- Real-time high/low range display

### ⭐ **Favorites Management**
- Add/remove stocks from favorites with heart button
- Persistent storage using AsyncStorage
- Favorites auto-load on app startup
- Quick favorite cards on home screen
- View detailed price changes for favorited stocks
- Remove favorites with confirmation dialog

### 🎨 **Modern UI/UX**
- Clean, minimalist design inspired by Google Finance
- Bottom tab navigation (Search, Favorites)
- Smooth animations and transitions
- Responsive design for all screen sizes
- Loading states and comprehensive error handling
- Color-coded price changes
- Material Design icons throughout

### 🔄 **Smart Data Management**
- Redux Toolkit for robust state management
- Separate slices for stocks, charts, and favorites
- Debounced search requests to minimize API calls
- AsyncStorage for persistent favorites
- Optimized chart data sampling to avoid overcrowding

## 🏗️ Architecture

```
Stock Tracker App
├── Redux Store (State Management)
│   ├── Stock Slice (search, quote, current stock)
│   ├── Chart Slice (time series data, period selection)
│   └── Favorites Slice (persisted favorites)
├── Services Layer
│   ├── Twelve Data API (search, quotes, time series)
│   └── AsyncStorage Service (persistence)
├── UI Components
│   ├── StockSearchBar (search with debouncing)
│   ├── PriceCard (price & favorite button)
│   ├── MarketStatsGrid (2-column stats layout)
│   ├── InteractiveChart (line chart with time filters)
│   └── TimeFilterButtons (period selection)
└── Navigation
    ├── Search Stack (Search → Stock Detail)
    └── Favorites Stack (Favorites → Stock Detail)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- Expo CLI
- Twelve Data API key (free at https://twelvedata.com)

### Installation

1. **Clone the repository**
```bash
cd stock-app
npm install
```

2. **Get API Key**
   - Sign up at [https://twelvedata.com/](https://twelvedata.com/)
   - Copy your API key

3. **Configure API Key**
   - Open `src/services/twelveDataAPI.ts`
   - Replace `YOUR_API_KEY` with your actual API key

4. **Run the app**

   On iOS:
   ```bash
   npm run ios
   ```

   On Android:
   ```bash
   npm run android
   ```

   With Expo:
   ```bash
   npm start
   ```

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup instructions.

## 📱 Screenshots

### Search Screen
- Prominent search bar with debounced API integration
- Recent/popular stock quick buttons
- Favorites preview section
- Real-time search results

### Stock Detail Screen
- Large price display with change percentage
- Add to favorites button (heart icon)
- Interactive line chart with time period filters
- Market statistics grid
- Smooth chart transitions when changing periods

### Favorites Screen
- List of all saved stocks
- Current price and change percentage
- Date when stock was added
- Quick remove button
- Empty state message when no favorites

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React Native** | Mobile app framework |
| **Expo** | Development platform & build service |
| **TypeScript** | Type-safe JavaScript |
| **Redux Toolkit** | State management |
| **React Navigation** | App navigation |
| **React Native Chart Kit** | Stock charts |
| **Axios** | HTTP requests |
| **AsyncStorage** | Local persistence |
| **Material Icons** | UI icons |

## 📊 API Integration

### Twelve Data API Endpoints Used:

1. **Symbol Search** (`/symbol_search`)
   - Search for stocks by symbol or name
   - Returns symbol, name, exchange, country

2. **Quote** (`/quote`)
   - Get current price and market data
   - Returns 20+ data points including P/E, market cap, etc.

3. **Time Series** (`/time_series`)
   - Historical OHLC data
   - Configurable intervals (1min to 1month)
   - Supports custom output size

### API Limits (Free Tier)
- **Daily Requests**: 800
- **Minimum Interval**: 1 minute
- **Historical Data**: ~6 months
- **Rate Limit**: Check Twelve Data docs for per-minute limits

## 🎯 State Management with Redux

### Stock Slice
```typescript
- searchResults: Stock[]
- currentStock: QuoteData | null
- loading: boolean
- searching: boolean
- error: string | null
```

### Chart Slice
```typescript
- data: ChartDataPoint[]
- loading: boolean
- selectedPeriod: string
- error: string | null
```

### Favorites Slice
```typescript
- items: FavoriteStock[]
- loading: boolean
- error: string | null
```

## 📈 Performance Optimizations

1. **Debounced Search**: 500ms debounce on search API calls
2. **Chart Data Sampling**: Limits chart points to 20 for smooth rendering
3. **Lazy Loading**: Only load chart data when needed
4. **Component Memoization**: Expensive components memoized
5. **AsyncStorage Caching**: Favorites cached locally
6. **Request Limiting**: Search results capped at 10 items

## 🔐 Security Considerations

- API key should be moved to environment variables in production
- Never commit API keys to public repositories
- Implement request rate limiting on backend
- Add authentication for personal watchlist features
- Validate all API responses

## 🚀 Building for Production

### Android APK:
```bash
eas build --platform android
```

### iOS IPA:
```bash
eas build --platform ios
```

First time will require EAS authentication and project setup.

## 🧪 Testing

The app includes TypeScript for type safety. Consider adding:
- Unit tests with Jest
- Integration tests with Detox
- E2E tests with Cypress

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Invalid API key" | Check key in `twelveDataAPI.ts`, regenerate if needed |
| Chart not showing | Verify stock has historical data, try different period |
| Favorites not saving | Check AsyncStorage permissions, clear app cache |
| Slow search | Verify debounce is working, check network connection |
| Build errors | Clear node_modules, run `npm install` again |

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for more troubleshooting.

## 📚 Resources

- [Twelve Data Documentation](https://twelvedata.com/docs)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Redux Toolkit Guide](https://redux-toolkit.js.org/)
- [React Navigation](https://reactnavigation.org/)

## 📝 Project Structure

```
stock-app/
├── src/
│   ├── screens/              # App screens
│   ├── components/           # Reusable components
│   ├── store/               # Redux store & slices
│   ├── services/            # API & storage services
│   ├── types/               # TypeScript interfaces
│   ├── constants/           # App constants
│   ├── hooks/               # Custom React hooks
│   └── App.tsx              # Main app component
├── index.js                 # Expo entry point
├── app.json                 # Expo configuration
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── babel.config.js          # Babel configuration
├── README.md                # This file
└── SETUP_GUIDE.md           # Detailed setup guide
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎓 Learning Resources

This project demonstrates:
- React Native best practices
- Redux state management patterns
- API integration and data fetching
- Async storage for persistence
- Navigation patterns in React Native
- TypeScript in React Native
- Component composition and reusability

## 📧 Support

For questions or support, please open an issue on the project repository.

---

**Built with ❤️ for stock enthusiasts and learners**

Happy trading! 📊
