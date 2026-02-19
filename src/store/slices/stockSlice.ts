import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Stock, QuoteData } from '../../types';
import upstoxAPI from '../../services/upstoxAPI';

interface StockState {
  searchResults: Stock[];
  currentStock: QuoteData | null;
  loading: boolean;
  searching: boolean;
  error: string | null;
  selectedSymbol: string | null;
}

const initialState: StockState = {
  searchResults: [],
  currentStock: null,
  loading: false,
  searching: false,
  error: null,
  selectedSymbol: null,
};

export const searchStocks = createAsyncThunk(
  'stock/searchStocks',
  async (query: string, { rejectWithValue }) => {
    try {
      const results = await upstoxAPI.searchSymbols(query);
      return results;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchStockQuote = createAsyncThunk(
  'stock/fetchQuote',
  async ({ symbol, exchange = 'NSE', instrumentKey }: { symbol: string; exchange?: string; instrumentKey?: string }, { rejectWithValue }) => {
    try {
      if (!symbol) {
        console.error('fetchStockQuote: symbol is empty');
        throw new Error('Symbol is required');
      }
      
      console.log('Fetching quote for:', symbol, 'Exchange:', exchange, 'InstrumentKey:', instrumentKey);
      const quote = await upstoxAPI.getQuote(symbol, exchange, instrumentKey);
      console.log('Quote received:', quote);
      
      return quote;
    } catch (error: any) {
      console.error('fetchStockQuote error:', error.message);
      return rejectWithValue(error.message);
    }
  }
);

const stockSlice = createSlice({
  name: 'stock',
  initialState,
  reducers: {
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
    clearError: (state) => {
      state.error = null;
    },
    setSelectedSymbol: (state, action: PayloadAction<string | null>) => {
      state.selectedSymbol = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Search stocks
    builder
      .addCase(searchStocks.pending, (state) => {
        state.searching = true;
        state.error = null;
      })
      .addCase(searchStocks.fulfilled, (state, action) => {
        state.searching = false;
        state.searchResults = action.payload;
      })
      .addCase(searchStocks.rejected, (state, action) => {
        state.searching = false;
        state.error = action.payload as string;
        state.searchResults = [];
      });

    // Fetch stock quote
    builder
      .addCase(fetchStockQuote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStockQuote.fulfilled, (state, action) => {
        state.loading = false;
        state.currentStock = action.payload;
      })
      .addCase(fetchStockQuote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.currentStock = null;
      });
  },
});

export const { clearSearchResults, clearError, setSelectedSymbol } =
  stockSlice.actions;
export default stockSlice.reducer;
