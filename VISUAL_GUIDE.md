# 📱 Stock Tracker App - Visual & Architecture Guide

## 🎨 App Navigation Flow

```
┌─────────────────────────────────────────────────┐
│          STOCK TRACKER APP SCREENS              │
└─────────────────────────────────────────────────┘

                    ┌──────────────┐
                    │   App.tsx    │ Redux Provider + Navigation
                    └──────┬───────┘
                           │
            ┌──────────────┴──────────────┐
            │                             │
      ┌─────▼────────┐           ┌──────▼──────┐
      │  Search Tab  │           │ Favorites   │
      │   Stack      │           │ Tab Stack   │
      └─────┬────────┘           └──────┬──────┘
            │                          │
      ┌─────▼─────────┐        ┌──────▼───────┐
      │ Search Screen │        │ Favorites    │
      │               │        │ Screen       │
      └────────┬──────┘        └──────────────┘
               │
        ┌──────▼────────┐
        │ Stock Detail  │
        │ Screen        │
        └───────────────┘
```

---

## 🔄 Data Flow Diagram

```
┌──────────────────────────────────────────────────────────┐
│                    USER INTERACTION                      │
│  (Type, Tap, Swipe, Click Heart, Change Time Period)   │
└────────────────┬─────────────────────────────────────────┘
                 │
         ┌───────▼────────┐
         │  Components    │
         │  (UI Display)  │
         └────────┬───────┘
                  │
         ┌────────▼───────────────┐
         │  Redux Dispatch Action │
         │ (searchStocks,         │
         │  fetchQuote,           │
         │  addFavorite, etc.)    │
         └────────┬───────────────┘
                  │
         ┌────────▼──────────────────┐
         │   Redux Reducers/Slices   │
         │ (Update state in store)   │
         └────────┬──────────────────┘
                  │
         ┌────────▼────────────┐
         │  Services Layer     │
         │ ┌──────────────┐    │
         │ │ twelveData   │    │
         │ │ API Service │    │
         │ ├──────────────┤    │
         │ │ AsyncStorage│    │
         │ │ Service     │    │
         │ └──────────────┘    │
         └────────┬────────────┘
                  │
         ┌────────▼��───────────────────┐
         │    External Data Sources    │
         │ ┌──────────────┐            │
         │ │ Twelve Data  │            │
         │ │ API          │            │
         │ ├──────────────┤            │
         │ │ Device       │            │
         │ │ Storage      │            │
         │ └──────────────┘            │
         └─────────────────────────────┘
```

---

## 📊 Redux State Tree

```
RootState
│
├─ stock
│  ├─ searchResults: Stock[]          ← Search results
│  ├─ currentStock: QuoteData | null  ← Viewed stock
│  ├─ loading: boolean                ← Quote loading
│  ├─ searching: boolean              ← Search loading
│  ├─ error: string | null            ← Error message
│  └─ selectedSymbol: string | null   ← Selected symbol
│
├─ chart
│  ├─ data: ChartDataPoint[]         ← Chart points
│  ├─ loading: boolean               ← Chart loading
│  ├─ error: string | null           ← Error message
│  └─ selectedPeriod: string         ← "1d", "5d", etc.
│
└─ favorites
   ├─ items: FavoriteStock[]         ← Saved stocks
   ├─ loading: boolean               ← Loading state
   └─ error: string | null           ← Error message
```

---

## 🖼️ Screen Layouts

### Search Screen
```
┌─────────────────────────────────────┐
│ Stock Tracker            (Top)      │
├─────────────────────────────────────┤
│ [🔍 Search for stocks...] (Input)   │
├─────────────────────────────────────┤
│                                     │
│ ⭐ YOUR FAVORITES                   │
│ ┌─────────────────────────────────┐ │
│ │ AAPL  Apple Inc.   $150.25 ↑2%  │ │
│ │ GOOGL Google Corp  $140.50 ↓1%  │ │
│ │ TCS   TCS Ltd      $3,500 ↑0.5% │ │
│ └─────────────────────────────────┘ │
│                                     │
│ 📈 POPULAR STOCKS                   │
│ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐     │
│ │AA│ │GO│ │MS│ │TS│ │IN│ │TC│     │
│ │PL│ │OG│ │FT│ │LA│ │FY│ │S │     │
│ └──┘ └──┘ └──┘ └──┘ └──┘ └──┘     │
│                                     │
├─────────────────────────────────────┤
│  [🔍 Search]    [❤️ Favorites]    │ ← Tabs
└─────────────────────────────────────┘
```

### Stock Detail Screen
```
┌─────────────────────────────────────┐
│ AAPL            (Header)            │
├─────────────────────────────────────┤
│ Apple Inc. | NASDAQ                 │
│                                     │
│ $150.25                        [❤️] │ ← Price + Favorite
│ +$2.00 (+1.33%)                     │ ← Change (Green)
│ Previous Close: $148.25             │
│ Volume: 50.5M                       │
│                                     │
├─────────────────────────────────────┤
│ [1D] [5D] [1M] [6M] [1Y] [5Y] [MAX] │ ← Time Filters
├─────────────────────────────────────┤
│                                     │
│           📈 LINE CHART             │
│        /‾‾‾‾‾‾\                    │
│       /        \___                 │
│      /            \                 │
│                                     │
│ Low: $148.00  High: $152.50         │
│ Range: $4.50                        │
│                                     │
├─────────────────────────────────────┤
│ MARKET STATISTICS                   │
│ ┌────────────┬───────────────────┐  │
│ │ Open       │ $149.50           │  │
│ │ High       │ $152.50           │  │
│ │ Low        │ $148.00           │  │
│ │ 52W High   │ $199.62           │  │
│ │ 52W Low    │ $119.64           │  │
│ │ P/E Ratio  │ 28.5              │  │
│ │ Market Cap │ $2.35T            │  │
│ │ Dividend   │ 0.92%             │  │
│ └────────────┴───────────────────┘  │
└─────────────────────────────────────┘
```

### Favorites Screen
```
┌─────────────────────────────────────┐
│ FAVORITE STOCKS         (5 stocks)  │
├─────────────────────────────────────┤
│                                     │
│ ┌───────────────────────────────────┐│
│ │ AAPL Apple Inc.    $150.25 ↑2%   ││ ← Swipe to
│ │ Added: Jan 15, 2024              ││   remove
│ └───────────────────────────────────┘│
│                                     │
│ ┌───────────────────────────────────┐│
│ │ GOOGL Google Corp  $140.50 ↓1%   ││
│ │ Added: Jan 10, 2024              ││
│ └───────────────────────────────────┘│
│                                     │
│ ┌───────────────────────────────────┐│
│ │ TCS   TCS Ltd      $3,500 ↑0.5%  ││
│ │ Added: Jan 08, 2024              ││
│ └───────────────────────────────────┘│
│                                     │
│                                     │
│ [Tap to view details]               │
│                                     │
├─────────────────────────────────────┤
│  [🔍 Search]    [❤️ Favorites]    │ ← Tabs
└─────────────────────────────────────┘
```

---

## 🔄 Component Hierarchy

```
App (Redux Provider + Navigation)
│
├─ NavigationContainer
│  └─ BottomTabNavigator
│     │
│     ├─ SearchStack
│     │  ├─ SearchScreen
│     │  │  ├─ StockSearchBar
│     │  │  ├─ PriceCard (for favorites preview)
│     │  │  └─ FavoriteItem component
│     │  │
│     │  └─ StockDetailScreen
│     │     ├─ PriceCard
│     │     ├─ TimeFilterButtons
│     │     ├─ InteractiveChart
│     │     └─ MarketStatsGrid
│     │
│     └─ FavoritesStack
│        ├─ FavoritesScreen
│        │  ├─ FavoriteItem component
│        │  └─ EmptyState component
│        │
│        └─ StockDetailScreen
│           └─ (same as above)
```

---

## 📱 State Flow for Search Action

```
User Types "AAPL"
    ↓
StockSearchBar captures text
    ↓
500ms debounce waits...
    ↓
dispatch(searchStocks("AAPL"))
    ↓
Redux Action: searchStocks.pending
├─ Set searching: true
└─ Clear error
    ↓
APIService.searchSymbols("AAPL")
├─ Call: api.twelvedata.com/symbol_search?symbol=AAPL
├─ Parse response
└─ Return Stock[] (max 10 results)
    ↓
Redux Action: searchStocks.fulfilled
├─ Set searchResults: Stock[]
├─ Set searching: false
└─ Update UI with results
    ↓
SearchScreen renders results as dropdown
    ↓
User taps "AAPL"
    ↓
dispatch(fetchStockQuote("AAPL"))
    ↓
Navigate to StockDetailScreen
    ↓
StockDetailScreen receives AAPL data
```

---

## 📊 Time Period to API Interval Mapping

```
TIME_FILTERS Constant:

Period  │ Interval    │ Use Case           │ API Calls
────────┼─────────────┼────────────────────┼──────────
1D      │ 1min        │ Intraday trading   │ 390
5D      │ 5min        │ Short-term trends  │ 390
1M      │ 30min       │ Monthly overview   │ 390
6M      │ 1day        │ Half-year view     │ 130
1Y      │ 1week       │ Yearly performance │ 52
5Y      │ 1week       │ 5-year history     │ 260
MAX     │ 1month      │ All available      │ ~50
```

---

## 🔐 Data Persistence Strategy

```
AsyncStorage (Device)
│
├─ Favorites List
│  ├─ Symbol (string)
│  ├─ Name (string)
│  ├─ Last Price (number)
│  ├─ Price Change (number)
│  ├─ Price Change % (number)
│  └─ Added At (timestamp)
│
└─ Triggers:
   ├─ Save: User clicks ❤️ heart
   ├─ Load: App starts (onMountEffect)
   ├─ Delete: User clicks remove
   └─ Clear: User clears all
```

---

## 🎯 Search Result to Detail Flow

```
Step 1: Search
┌──────────────────┐
│ Search Bar       │
│ "AAPL"           │
└────────┬─────────┘
         │
Step 2: API Call
┌────────▼─────────────────────────────┐
│ APIService.searchSymbols("AAPL")     │
│ Returns: Stock[] (10 results)        │
└────────┬─────────────────────────────┘
         │
Step 3: Redux Update
┌────────▼──────────────────────────────┐
│ stockSlice.searchResults = Stock[]    │
│ SearchScreen renders dropdown         │
└────────┬──────────────────────────────┘
         │
Step 4: User Selection
┌────────▼──────────────────────────────┐
│ User taps: Apple Inc. (AAPL)          │
└────────┬──────────────────────────────┘
         │
Step 5: Fetch Details
┌────────▼──────────────────────────────┐
│ dispatch(fetchStockQuote("AAPL"))     │
│ dispatch(fetchChartData("AAPL", ...)) │
└────────┬──────────────────────────────┘
         │
Step 6: Navigate
┌────────▼─────────────────────────────┐
│ Navigation.navigate("StockDetail",    │
│   { symbol: "AAPL" })                │
└────────┬─────────────────────────────┘
         │
Step 7: Display
┌────────▼──────────────────────────────┐
│ StockDetailScreen rendered with:      │
│ - Price Card                          │
│ - Chart                               │
│ - Market Stats                        │
│ - All populated from Redux            │
└───────────────────────────────────────┘
```

---

## ❤️ Add to Favorites Flow

```
User sees Stock Detail
         │
    ┌────▼────┐
    │[❤️]Btn │
    └────┬────┘
         │
    Clicked
         │
    ┌────▼──────────────────────────┐
    │ handleFavoritePress()          │
    │ ├─ isFavorite = true/false     │
    │ └─ toggleFavorite()            │
    └────┬──────────────────────────┘
         │
    ┌────▼──────────────────────────┐
    │ IF NOT Favorite:               │
    │   dispatch(addFavoriteAsync()) │
    │ ELSE:                          │
    │   dispatch(removeFav...)       │
    └────┬──────────────────────────┘
         │
    ┌────▼──────────────────────────┐
    │ Redux Action Handlers:         │
    │ ├─ storageService.addFav()     │
    │ └─ AsyncStorage.setItem()      │
    └────┬──────────────────────────┘
         │
    ┌────▼──────────────────────────┐
    │ Redux Update State:            │
    │ favorites.items.push(stock)    │
    └────┬──────────────────────────┘
         │
    ┌────▼──────────────────────────┐
    │ Visual Feedback:               │
    │ └─ Heart fills (red)           │
    └────────────────────────────────┘
         │
    ┌────▼──────────────────────────┐
    │ Favorites automatically shown: │
    │ ├─ FavoritesScreen            │
    │ └─ SearchScreen preview       │
    └────────────────────────────────┘
```

---

## 🎨 Color System

```
Color Palette (5 colors total):

Primary Brand: #0066CC (Blue)
├─ Used for: Buttons, links, active states, header
├─ RGB: (0, 102, 204)
└─ Hex: #0066CC

Success: #22AB94 (Green)
├─ Used for: Positive price changes (↑)
├─ RGB: (34, 171, 148)
└─ Background: #22AB9444

Error/Warning: #FF3333 (Red)
├─ Used for: Negative price changes (↓)
├─ RGB: (255, 51, 51)
└─ Background: #FF333344

Neutral Light: #F8F8F8 (Light Gray)
├─ Used for: Background, sections
└─ RGB: (248, 248, 248)

Neutral Dark: #000000 (Black)
├─ Used for: Text, headings
└─ Contrast: WCAG AAA compliant
```

---

## 📐 Spacing System

```
Base Unit: 4px (Tailwind-inspired)

Common Spacing Values:
├─ 2px  (0.5 unit)
├─ 4px  (1 unit)   - xs
├─ 8px  (2 units)  - sm
├─ 12px (3 units)  - md
├─ 16px (4 units)  - lg  [PRIMARY]
├─ 20px (5 units)  - xl
├─ 24px (6 units)  - 2xl
└─ 32px (8 units)  - 3xl

Rounding:
├─ 4px  - Small elements
├─ 8px  - Buttons, cards
└─ 12px - Large sections
```

---

## 🔊 API Call Sequence Diagram

```
                       ┌─────────────────┐
                       │ Redux Action    │
                       │ searchStocks()  │
                       └────────┬────────┘
                                │
                                │ 500ms debounce
                                ▼
                    ┌──────────────────────┐
                    │ Twelve Data API      │
                    │ /symbol_search       │
                    └────────┬─────────────┘
                             │
                    ┌────────▼─────────────┐
                    │ Response parsed      │
                    │ Stock[] returned     │
                    └────────┬─────────────┘
                             │
                    ┌────────▼─────────────┐
                    │ Redux State Updated  │
                    │ searchResults set    │
                    └────────┬─────────────┘
                             │
                    ┌────────▼─────────────┐
                    │ Component Re-renders │
                    │ Dropdown appears     │
                    └─────────────────────┘
```

---

## 🧪 Component Lifecycle (Stock Detail)

```
Component Mount
    ↓
useEffect 1: Fetch Data
├─ dispatch(fetchStockQuote("AAPL"))
├─ dispatch(fetchChartData("AAPL", "1day"))
└─ setNavigationTitle("AAPL")
    ↓
useEffect 2: Check Favorite
├─ storageService.isFavorite("AAPL")
└─ setIsFavorite(boolean)
    ↓
Component Renders
├─ PriceCard (displays quote data)
├─ TimeFilterButtons (displays periods)
├─ InteractiveChart (displays chart data)
└─ MarketStatsGrid (displays stats)
    ↓
User Interaction
├─ Clicks time filter
│  └─ dispatch(fetchChartData(...))
│     └─ Chart updates
├─ Clicks heart
│  └─ dispatch(addFav/removeFav)
│     └─ isFavorite state updates
└─ Pulls to refresh
   └─ Refetch all data
    ↓
Component Unmount
├─ Cleanup any timers
└─ Redux state persists
```

---

## 🔗 File Dependencies Graph

```
App.tsx (Main)
│
├─→ SearchScreen.tsx
│   ├─→ StockSearchBar.tsx
│   │   └─→ Redux (stockSlice)
│   │       └─→ twelveDataAPI.ts
│   └─→ Redux (stockSlice, favoritesSlice)
│
├─→ StockDetailScreen.tsx
│   ├─→ PriceCard.tsx
│   ├─→ InteractiveChart.tsx
│   ├─→ TimeFilterButtons.tsx
│   ├─→ MarketStatsGrid.tsx
│   └─→ Redux (all slices)
│       ├─→ twelveDataAPI.ts
│       └─→ storageService.ts
│
└─→ FavoritesScreen.tsx
    └─→ Redux (favoritesSlice)
        └─→ storageService.ts
```

---

## ✨ This visual guide helps understand the app's architecture at a glance!

For detailed code, refer to the source files in `/src/`
