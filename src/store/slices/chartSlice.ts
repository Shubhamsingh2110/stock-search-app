import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ChartDataPoint, TimeSeriesData } from '../../types';
import upstoxAPI from '../../services/upstoxAPI';

interface ChartState {
  data: ChartDataPoint[];
  loading: boolean;
  error: string | null;
  selectedPeriod: string;
}

const initialState: ChartState = {
  data: [],
  loading: false,
  error: null,
  selectedPeriod: '1d',
};

export const fetchChartData = createAsyncThunk(
  'chart/fetchData',
  async (
    {
      symbol,
      interval,
      exchange = 'NSE',
      outputsize,
      instrumentKey,
    }: { symbol: string; interval: string; exchange?: string; outputsize?: number; instrumentKey?: string },
    { rejectWithValue }
  ) => {
    try {
      if (!symbol || symbol.trim() === '') {
        console.error('Chart fetch error: symbol is empty or undefined');
        throw new Error('Stock symbol is required');
      }
      
      console.log('Fetching chart data for:', symbol, 'interval:', interval, 'exchange:', exchange, 'instrumentKey:', instrumentKey);
      
      const timeSeries = await upstoxAPI.getTimeSeries(
        symbol,
        interval,
        exchange,
        outputsize,
        instrumentKey
      );
      
      if (!timeSeries || timeSeries.length === 0) {
        throw new Error('No chart data available. Try a different time period.');
      }
      
      const chartData = upstoxAPI.formatChartData(timeSeries);
      return chartData;
    } catch (error: any) {
      console.error('Chart data fetch error:', error.message);
      return rejectWithValue(error.message);
    }
  }
);

const chartSlice = createSlice({
  name: 'chart',
  initialState,
  reducers: {
    setSelectedPeriod: (state, action: PayloadAction<string>) => {
      state.selectedPeriod = action.payload;
    },
    clearChartData: (state) => {
      state.data = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchChartData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChartData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchChartData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.data = [];
      });
  },
});

export const { setSelectedPeriod, clearChartData } = chartSlice.actions;
export default chartSlice.reducer;
