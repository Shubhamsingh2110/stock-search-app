import axios, { AxiosInstance } from 'axios';
import { Stock, QuoteData, TimeSeriesData } from '../types';
import instrumentsData from '../data/nse-instruments.json';

const BASE_URL = 'https://api.upstox.com/v2';

// Upstox API Credentials
const API_KEY = '11a42458-12bc-434f-ac4b-c8fceb1c77a2';
const API_SECRET = 'gcfe3i6co4';
const REDIRECT_URI = 'https://google.com';

// ⚠️ IMPORTANT: Generate your access token using OAuth 2.0 flow
// The token expires every 24 hours and needs to be regenerated
// See QUICK_START_UPSTOX.md for instructions
const ACCESS_TOKEN = 'eyJ0eXAiOiJKV1QiLCJrZXlfaWQiOiJza192MS4wIiwiYWxnIjoiSFMyNTYifQ.eyJzdWIiOiIzTEJGWFAiLCJqdGkiOiI2OTk2ZDI2NzE5NmQzMTYzZTIxYmMyNWQiLCJpc011bHRpQ2xpZW50IjpmYWxzZSwiaXNQbHVzUGxhbiI6ZmFsc2UsImlhdCI6MTc3MTQ5MTk0MywiaXNzIjoidWRhcGktZ2F0ZXdheS1zZXJ2aWNlIiwiZXhwIjoxNzcxNTM4NDAwfQ.cx6wLv-SytpLQW_r72S9944gLgrru744H-YqduxSYfU';

// Cache for instruments data
let instrumentsCache: any[] = [];
let cacheTimestamp: number = 0;
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

class UpstoxService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      headers: {
        'Authorization': `Bearer ${ACCESS_TOKEN}`,
        'Accept': 'application/json',
      },
    });
  }

  /**
   * Get all instruments from bundled NSE instruments file
   */
  async getAllInstruments(): Promise<any[]> {
    try {
      // Check cache first
      const now = Date.now();
      if (instrumentsCache.length > 0 && (now - cacheTimestamp) < CACHE_DURATION) {
        console.log('Using cached instruments data');
        return instrumentsCache;
      }

      console.log('Loading instruments from bundled file...');
      
      // Load from bundled JSON file
      const instruments = [...(instrumentsData.instruments || [])];
      
      // Try to fetch and add user's holdings
      try {
        const holdings = await this.getHoldings();
        holdings.forEach((holding) => {
          // Check if not already in the list
          const exists = instruments.some(
            (inst: any) => inst.symbol === holding.symbol
          );
          if (!exists && holding.symbol) {
            instruments.push({
              symbol: holding.symbol,
              name: holding.name,
              isin: '',
              instrumentKey: `NSE_EQ:${holding.symbol}`,
            });
          }
        });
        console.log('Added holdings to instrument list');
      } catch (error) {
        console.log('Could not fetch holdings, using bundled instruments only');
      }

      // Cache the results
      instrumentsCache = instruments;
      cacheTimestamp = now;

      console.log(`Loaded ${instruments.length} NSE instruments`);
      return instruments;
    } catch (error: any) {
      console.error('Error loading instruments:', error);
      
      // If cache exists, use it
      if (instrumentsCache.length > 0) {
        console.log('Using expired cache');
        return instrumentsCache;
      }
      
      // Ultimate fallback - return bundled data directly
      return instrumentsData.instruments || [];
    }
  }

  /**
   * Get user's holdings from Upstox account
   */
  async getHoldings(): Promise<Stock[]> {
    try {
      const response = await this.client.get('/portfolio/long-term-holdings');

      if (response.data?.status === 'success' && response.data?.data) {
        return response.data.data.map((holding: any) => ({
          symbol: holding.trading_symbol || holding.tradingsymbol,
          name: holding.company_name || holding.trading_symbol,
          currency: 'INR',
          exchange: holding.exchange || 'NSE',
          mic_code: 'XNSE',
          country: 'India',
          type: 'Equity',
        }));
      }

      return [];
    } catch (error: any) {
      console.error('Error fetching holdings:', error);
      // Don't throw error - holdings are optional
      return [];
    }
  }

  /**
   * Search for stocks by symbol or company name
   * Uses fuzzy search on bundled instruments database
   */
  async searchSymbols(query: string): Promise<Stock[]> {
    try {
      if (!query || query.length < 2) {
        return [];
      }

      console.log('Searching for:', query);

      const searchQuery = query.toUpperCase().trim();
      const results: Stock[] = [];
      
      // Get all instruments
      const instruments = await this.getAllInstruments();
      
      // Search through all instruments
      for (const inst of instruments) {
        const symbolMatch = inst.symbol && inst.symbol.toUpperCase().includes(searchQuery);
        const nameMatch = inst.name && inst.name.toUpperCase().includes(searchQuery);
        
        if (symbolMatch || nameMatch) {
          results.push({
            symbol: inst.symbol,
            name: inst.name,
            currency: 'INR',
            exchange: 'NSE',
            mic_code: 'XNSE',
            country: 'India',
            type: 'Equity',
            instrumentKey: inst.instrumentKey || `NSE_EQ|${inst.isin}`,
          });
          
          // Limit to 10 results
          if (results.length >= 10) break;
        }
      }
      
      // If no exact matches and query looks like a stock symbol, try allowing it
      if (results.length === 0 && searchQuery.length >= 2 && searchQuery.length <= 20) {
        console.log('No matches found, creating potential result for:', searchQuery);
        results.push({
          symbol: searchQuery,
          name: searchQuery,
          currency: 'INR',
          exchange: 'NSE',
          mic_code: 'XNSE',
          country: 'India',
          type: 'Equity',
          instrumentKey: `NSE_EQ:${searchQuery}`,
        });
      }
      
      console.log(`Found ${results.length} results for "${query}"`);
      return results;
    } catch (error: any) {
      console.error('Error searching symbols:', error);
      return [];
    }
  }

  /**
   * Get current quote data for a stock
   * Includes LTP (Last Traded Price), volume, OHLC data
   */
  async getQuote(symbol: string, exchange: string = 'NSE', providedInstrumentKey?: string): Promise<QuoteData> {
    try {
      if (!symbol) {
        throw new Error('Symbol is required');
      }

      let instrumentKey: string;
      let stockName: string = symbol.toUpperCase();

      // If instrument key is provided (from search results), use it directly
      if (providedInstrumentKey) {
        instrumentKey = providedInstrumentKey;
        console.log('Using provided instrument key:', instrumentKey);
      } else {
        // Try to search for the instrument first
        console.log('Searching for instrument:', symbol);
        
        try {
          const searchResults = await this.searchSymbols(symbol);
          
          if (searchResults.length > 0) {
            const match = searchResults.find(r => r.symbol === symbol.toUpperCase());
            const result = match || searchResults[0];
            
            instrumentKey = result.instrumentKey || `${exchange}_EQ:${symbol.toUpperCase()}`;
            stockName = result.name;
            console.log('Found instrument via search:', instrumentKey);
          } else {
            // Fallback: construct instrument key
            instrumentKey = `${exchange}_EQ:${symbol.toUpperCase()}`;
            console.log('No search results, using fallback key:', instrumentKey);
          }
        } catch (searchError) {
          console.warn('Search failed, using fallback key:', searchError);
          instrumentKey = `${exchange}_EQ:${symbol.toUpperCase()}`;
        }
      }

      console.log('Fetching quote for instrument:', instrumentKey);

      const response = await this.client.get('/market-quote/quotes', {
        params: {
          instrument_key: instrumentKey,
        },
      });

      console.log('API Response Status:', response.status);
      console.log('API Response Data:', JSON.stringify(response.data, null, 2));

      if (response.data?.status === 'error') {
        const errorMsg = response.data?.message || 'Invalid symbol';
        console.error('API Error:', errorMsg);
        throw new Error(errorMsg);
      }

      // Upstox returns data with key format: NSE_EQ:SYMBOL (not NSE_EQ|ISIN)
      // First try with the instrument key we sent
      let data = response.data?.data?.[instrumentKey];
      
      // Try alternative key format with colon and symbol
      if (!data && response.data?.data) {
        const alternativeKey = `${exchange}_EQ:${symbol.toUpperCase()}`;
        console.log('Trying alternative key format:', alternativeKey);
        data = response.data.data[alternativeKey];
      }
      
      // If still no data, try to find any key in the data object
      if (!data && response.data?.data) {
        const dataKeys = Object.keys(response.data.data);
        console.log('Available data keys:', dataKeys);
        if (dataKeys.length > 0) {
          data = response.data.data[dataKeys[0]];
          console.log('Using first available key:', dataKeys[0]);
        }
      }
      
      if (!data) {
        console.error('No data found. Response structure:', Object.keys(response.data || {}));
        console.error('Full response:', response.data);
        throw new Error('No data available for this symbol. Response structure unexpected.');
      }

      console.log('Stock data found:', JSON.stringify(data, null, 2));

      const ohlc = data.ohlc || {};
      const lastPrice = parseFloat(data.last_price) || parseFloat(data.ltp) || 0;
      
      // FIX: Use actual previous day's close from Upstox API
      // Upstox quote API returns these fields for previous close:
      // - net_change: Contains the change from previous close
      // - ohlc.close: Is today's previous day close (not today's current close)
      let prevClose = 0;
      
      // Try to calculate from net_change if available
      if (data.net_change !== undefined && data.net_change !== null) {
        prevClose = lastPrice - parseFloat(data.net_change);
        console.log('Calculated prev close from net_change:', prevClose);
      } else if (ohlc.close && parseFloat(ohlc.close) !== lastPrice) {
        // Use OHLC close only if it's different from last price
        prevClose = parseFloat(ohlc.close);
        console.log('Using ohlc.close as prev close:', prevClose);
      } else if (data.prev_day_close) {
        prevClose = parseFloat(data.prev_day_close);
        console.log('Using prev_day_close:', prevClose);
      } else if (data.previous_close) {
        prevClose = parseFloat(data.previous_close);
        console.log('Using previous_close:', prevClose);
      } else if (ohlc.open) {
        // Last resort: use today's open as approximation
        prevClose = parseFloat(ohlc.open);
        console.log('Using ohlc.open as prev close approximation:', prevClose);
      } else {
        prevClose = lastPrice;
        console.log('No prev close found, using last price:', prevClose);
      }
      
      console.log('Parsed prices - Last:', lastPrice, 'Previous Close:', prevClose);
      console.log('Raw API fields:', {
        last_price: data.last_price,
        ltp: data.ltp,
        net_change: data.net_change,
        prev_day_close: data.prev_day_close,
        previous_close: data.previous_close,
        ohlc_close: ohlc.close,
        ohlc_open: ohlc.open,
      });
      
      if (!lastPrice || lastPrice === 0) {
        console.warn('No valid price data. Data object:', data);
        throw new Error('No price data available for this symbol');
      }
      
      return {
        symbol: symbol,
        name: stockName,
        exchange: exchange,
        currency: 'INR',
        last_price: lastPrice,
        previous_close: prevClose,
        high: parseFloat(ohlc.high) || lastPrice,
        low: parseFloat(ohlc.low) || lastPrice,
        open: parseFloat(ohlc.open) || lastPrice,
        close: parseFloat(ohlc.close) || lastPrice,
        volume: parseInt(data.volume) || parseInt(data.volume_traded) || 0,
        market_cap: 0, // Upstox doesn't provide market cap in quotes
        pe: 0, // Not available in basic quote
        dividend: 0, // Not available in basic quote
        fifty_two_week_high: parseFloat(data.upper_circuit_limit) || parseFloat(data.uc_limit) || 0,
        fifty_two_week_low: parseFloat(data.lower_circuit_limit) || parseFloat(data.lc_limit) || 0,
        timestamp: Math.floor(Date.now() / 1000),
      };
    } catch (error: any) {
      console.error('Error fetching quote:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      
      if (error.response?.status === 401) {
        throw new Error('Authentication failed. Please regenerate your Upstox access token.');
      }

      if (error.response?.status === 400) {
        throw new Error('Bad request. The instrument key format might be incorrect.');
      }

      if (error.response?.status === 403) {
        throw new Error('Access forbidden. Your subscription plan might not support this feature.');
      }
      
      if (error.message && !error.message.includes('Failed to fetch')) {
        throw error;
      }
      
      throw new Error('Failed to fetch stock data. Please try again.');
    }
  }

  /**
   * Get historical candle data for charts
   * Upstox provides intraday and daily historical data
   */
  async getTimeSeries(
    symbol: string,
    interval: string,
    exchange: string = 'NSE',
    outputsize?: number,
    providedInstrumentKey?: string
  ): Promise<TimeSeriesData[]> {
    try {
      if (!symbol || symbol.trim() === '') {
        throw new Error('Symbol is required for chart data');
      }

      let instrumentKey: string;

      // If instrument key is provided, use it directly
      if (providedInstrumentKey) {
        instrumentKey = providedInstrumentKey;
        console.log('Using provided instrument key for chart:', instrumentKey);
      } else {
        // Try to search for the instrument
        try {
          const searchResults = await this.searchSymbols(symbol);
          
          if (searchResults.length > 0) {
            const match = searchResults.find(r => r.symbol === symbol.toUpperCase());
            const result = match || searchResults[0];
            
            instrumentKey = result.instrumentKey || `${exchange}_EQ:${symbol.toUpperCase()}`;
            console.log('Found instrument via search for chart:', instrumentKey);
          } else {
            // Fallback: construct instrument key
            instrumentKey = `${exchange}_EQ:${symbol.toUpperCase()}`;
            console.log('No search results for chart, using fallback key:', instrumentKey);
          }
        } catch (searchError) {
          console.warn('Search failed for chart, using fallback key:', searchError);
          instrumentKey = `${exchange}_EQ:${symbol.toUpperCase()}`;
        }
      }

      // Map intervals to Upstox format
      const upstoxInterval = this.mapInterval(interval);
      
      // Calculate date range
      const toDate = new Date();
      const fromDate = new Date();
      
      // Adjust from date based on interval and outputsize
      const days = this.calculateDaysForInterval(interval, outputsize);
      fromDate.setDate(toDate.getDate() - days);

      // Format dates as YYYY-MM-DD
      const toDateStr = toDate.toISOString().split('T')[0];
      const fromDateStr = fromDate.toISOString().split('T')[0];

      const endpoint = `/historical-candle/${encodeURIComponent(instrumentKey)}/${upstoxInterval}/${toDateStr}/${fromDateStr}`;

      console.log('Upstox API Request:', endpoint);

      const response = await this.client.get(endpoint);

      console.log('Upstox API Response status:', response.status);

      if (response.data?.status === 'error') {
        const errorMsg = response.data?.message || 'Failed to fetch historical data';
        console.error('Upstox API Error:', errorMsg);
        throw new Error(errorMsg);
      }

      if (response.data?.data?.candles && Array.isArray(response.data.data.candles)) {
        // Upstox returns candles as: [timestamp, open, high, low, close, volume, oi]
        const candles = response.data.data.candles.map((candle: any[]) => ({
          datetime: new Date(candle[0]).toISOString(),
          open: candle[1].toString(),
          high: candle[2].toString(),
          low: candle[3].toString(),
          close: candle[4].toString(),
          volume: candle[5].toString(),
        }));
        
        console.log('Chart data points received:', candles.length);
        return candles;
      }

      console.warn('No chart data in response');
      return [];
    } catch (error: any) {
      console.error('Error fetching time series:', error);
      
      if (error.response?.status === 401) {
        throw new Error('Authentication failed. Please check your Upstox access token.');
      }
      
      if (error.message && !error.message.includes('Failed to fetch')) {
        throw error;
      }
      
      throw new Error('Failed to fetch chart data. Please try again.');
    }
  }

  /**
   * Map TwelveData intervals to Upstox intervals
   */
  private mapInterval(interval: string): string {
    const intervalMap: { [key: string]: string } = {
      '1min': '1minute',
      '5min': '5minute',
      '15min': '15minute',
      '30min': '30minute',
      '1h': '60minute',
      '1day': 'day',
      '1week': 'week',
      '1month': 'month',
    };
    
    return intervalMap[interval] || 'day';
  }

  /**
   * Calculate number of days needed based on interval and output size
   */
  private calculateDaysForInterval(interval: string, outputsize: number = 30): number {
    const intervalDays: { [key: string]: number } = {
      '1min': 1,
      '5min': 5,
      '15min': 7,
      '30min': 15,
      '1h': 30,
      '1day': outputsize || 90,
      '1week': outputsize * 7 || 365,
      '1month': outputsize * 30 || 730,
    };
    
    return intervalDays[interval] || 90;
  }

  /**
   * Format time series data for chart display
   */
  formatChartData(data: TimeSeriesData[]) {
    return data.map((point) => ({
      x: point.datetime,
      y: parseFloat(point.close),
    }));
  }

  /**
   * Calculate price change between two points
   */
  calculatePriceChange(currentPrice: number, previousPrice: number) {
    // Prevent division by zero
    if (!previousPrice || previousPrice === 0) {
      return {
        change: '0.00',
        changePercent: 0,
      };
    }
    
    const change = currentPrice - previousPrice;
    const changePercent = ((change / previousPrice) * 100).toFixed(2);
    return {
      change: change.toFixed(2),
      changePercent: parseFloat(changePercent),
    };
  }

  /**
   * Get user profile (for testing authentication)
   */
  async getUserProfile() {
    try {
      const response = await this.client.get('/user/profile');
      return response.data;
    } catch (error: any) {
      console.error('Error fetching user profile:', error);
      
      if (error.response?.status === 401) {
        throw new Error('Authentication failed. Please check your Upstox access token.');
      }
      
      throw new Error('Failed to fetch user profile.');
    }
  }

  /**
   * Get all available stocks from Upstox instruments
   */
  async getAllStocks(): Promise<Stock[]> {
    try {
      const instruments = await this.getAllInstruments();
      return instruments.map((instrument) => ({
        symbol: instrument.trading_symbol,
        name: instrument.name,
        currency: 'INR',
        exchange: instrument.exchange,
        mic_code: instrument.exchange === 'NSE' ? 'XNSE' : 'XBOM',
        country: 'India',
        type: 'Equity',
      }));
    } catch (error) {
      console.error('Error fetching all stocks:', error);
      return [];
    }
  }

  /**
   * Check if a stock exists in the instruments
   */
  async isStockAvailable(symbol: string): Promise<boolean> {
    try {
      const instruments = await this.getAllInstruments();
      return instruments.some(
        (inst) => inst.trading_symbol === symbol.toUpperCase()
      );
    } catch (error) {
      console.error('Error checking stock availability:', error);
      return false;
    }
  }
}

export default new UpstoxService();
