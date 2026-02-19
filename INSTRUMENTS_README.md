# NSE Instruments - Dynamic Stock Search

This app now uses a **bundled instruments file** for production-ready stock search across all NSE stocks.

## How It Works

### 1. Instruments Database
- **Location:** `src/data/nse-instruments.json`
- **Current Count:** 179+ NSE stocks
- **Update Method:** Run script to regenerate

### 2. Dynamic Search
The app searches through:
- ✅ All bundled NSE instruments (179+ stocks)
- ✅ User's Upstox holdings (fetched dynamically)
- ✅ Allows searching for ANY symbol (validates via quote API)

### 3. Search Features
- **Symbol Search:** Type "TCS", "INFY", "ZOMATO"
- **Company Name Search:** Type "Tata", "Infosys", "Bank"
- **Partial Match:** Searches both symbol and company name
- **Top 10 Results:** Returns most relevant matches
- **Unknown Stocks:** Allows trying any symbol, validated when fetching quote

## Adding More Stocks

### Method 1: Update Instruments File (Recommended)

1. Edit `scripts/fetch-instruments.js`
2. Add stocks to the instruments array:
```javascript
{ symbol: 'LENSKART', name:' Lenskart Solutions Private Limited', isin: 'INE0DWZ01016' },
{ symbol: 'TRIDENT', name: 'Trident Limited', isin: 'INE064C01022' },
```

3. Run the script:
```bash
node scripts/fetch-instruments.js
```

4. Restart the app - new stocks are now searchable!

### Method 2: Direct JSON Edit

1. Open `src/data/nse-instruments.json`
2. Add to the `instruments` array:
```json
{
  "symbol": "TRIDENT",
  "name": "Trident Limited",
  "isin": "INE064C01022",
  "instrumentKey": "NSE_EQ|INE064C01022"
}
```
3. Update the `count` field
4. Restart the app

### Method 3: Auto-Include from Holdings

Stocks you own in your Upstox account are **automatically included** in search results!

## Finding Stock Details

To add a stock, you need its ISIN code. Find it here:

1. **NSE India:**  
   https://www.nseindia.com/  
   Search for the stock → Details page shows ISIN

2. **BSE India:**  
   https://www.bseindia.com/  
   Search for stock → Company information shows ISIN

3. **Upstox App:**  
   Open stock → View details → ISIN shown

4. **MoneyControl:**  
   https://www.moneycontrol.com/  
   Search stock → Info section shows ISIN

## Instrument Key Format

Upstox uses two formats:
- **With ISIN:** `NSE_EQ|INE467B01029` (preferred)
- **With Symbol:** `NSE_EQ:TCS` (fallback)

The app handles both automatically.

## Production Deployment

### Before Release:

1. **Update instruments:**
```bash
node scripts/fetch-instruments.js
```

2. **Verify file:**
```bash
# Check instrument count
Get-Content src/data/nse-instruments.json | ConvertFrom-Json | Select-Object count

# View first 5 instruments
Get-Content src/data/nse-instruments.json | ConvertFrom-Json | Select-Object -ExpandProperty instruments | Select-Object -First 5
```

3. **Test search:**
   - Search for various stocks
   - Verify results are correct
   - Test with unknown symbols

### Updating in Production:

**Option A: App Update**
1. Update instruments JSON
2. Build new app versionand 3. Deploy to store

**Option B: Over-the-Air Update** (if using Expo OTA)
1. Update instruments JSON
2. `expo publish`
3. Users get updated list without app store update

## File Structure

```
stock-app/
├── scripts/
│   └── fetch-instruments.js  ← Script to regenerate instruments
├── src/
│   ├── data/
│   │   └── nse-instruments.json  ← Bundled instruments database
│   └── services/
│       └── upstoxAPI.ts  ← Loads and searches instruments
```

## JSON File Format

```json
{
  "version": "2026-02-18",
  "count": 179,
  "exchange": "NSE",
  "instruments": [
    {
      "symbol": "TCS",
      "name": "Tata Consultancy Services Limited",
      "isin": "INE467B01029",
      "instrumentKey": "NSE_EQ|INE467B01029"
    }
  ]
}
```

## Performance

- **Load Time:** Instant (bundled with app)
- **Search Speed:** Milliseconds (local search)
- **Memory:** ~50KB for 179 stocks
- **Cache:** 24-hour in-memory cache
- **Network:** Only for quote/chart data, not for search

## Current Coverage

### Sectors Included (179 stocks):

- **Banking & Finance:** HDFC Bank, ICICI Bank, SBI, Kotak, Axis, etc.
- **IT & Tech:** TCS, Infosys, Wipro, HCL, Tech Mahindra, etc.
- **Auto:** Maruti, Tata Motors, M&M, Bajaj Auto, etc.
- **Pharma:** Sun Pharma, Dr Reddy's, Cipla, Divi's, Biocon, etc.
- **Energy:** Reliance, ONGC, NTPC, Power Grid, etc.
- **Consumer:** HUL, ITC, Asian Paints, Titan, Nestlé, etc.
- **Metals:** Tata Steel, JSW Steel, Hindalco, etc.
- **Infrastructure:** L&T, Adani Ports, UltraTech, etc.
- **New Economy:** Zomato, Paytm, Nykaa, PolicyBazaar, etc.
- **Retail:** DMart, Trent, Jubilant FoodWorks, etc.

### To Add Full NSE Coverage:

Update the script to include all ~2000 NSE stocks. This will increase the JSON file size to ~300-500KB, which is still very manageable for a mobile app.

## Troubleshooting

### "Stock not found" error:

1. **Check if stock exists in NSE:**
   - Visit https://www.nseindia.com/
   - Search for the stock

2. **Add to instruments file:**
   - Get the ISIN code
   - Add to `scripts/fetch-instruments.js`
   - Run `node scripts/fetch-instruments.js`

3. **Verify instrumentKey format:**
   - Should be `NSE_EQ|ISIN` or `NSE_EQ:SYMBOL`
   - Check Upstox API docs for correct format

### Search not working:

1. Clear app cache and restart
2. Verify JSON file is valid (no syntax errors)
3. Check console logs for specific errors

### Performance issues:

- Current 179 stocks: Very fast
- 500+ stocks: Still fast  
- 2000+ stocks: May need optimization (pagination, indexing)

## Best Practices

1. **Keep instruments updated:** Run script monthly
2. **Test after updates:** Verify search still works
3. **Include user holdings:** Automatically adds their stocks
4. **Allow unknown symbols:** Validates via quote API
5. **Monitor file size:** Keep under 1MB for best performance

## Future Enhancements

- [ ] BSE stocks support
- [ ] Sector/industry filtering
- [ ] Market cap filtering
- [ ] Auto-update instruments from server
- [ ] Fuzzy search algorithm improvements
- [ ] Search history and suggestions

## Support

For issues or questions:
1. Check this README
2. Review `scripts/fetch-instruments.js`
3. Verify `src/data/nse-instruments.json` format
4. Test with known stocks first

---

**Current Status:** ✅ Production Ready  
**Instruments:** 179+ NSE stocks  
**Search:** Dynamic, local, fast  
**Updates:** Manual script-based
