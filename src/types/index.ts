export interface Stock {
  symbol: string;
  name: string;
  currency: string;
  exchange: string;
  mic_code: string;
  country: string;
  type: string;
  instrumentKey?: string; // Optional Upstox instrument key
}

export interface QuoteData {
  symbol: string;
  name: string;
  exchange: string;
  currency: string;
  last_price: number;
  previous_close: number;
  high: number;
  low: number;
  open: number;
  close: number;
  volume: number;
  market_cap: number;
  pe: number;
  dividend: number;
  fifty_two_week_high: number;
  fifty_two_week_low: number;
  timestamp: number;
}

export interface TimeSeriesData {
  datetime: string;
  open: string;
  high: string;
  low: string;
  close: string;
  volume: string;
}

export interface ChartDataPoint {
  x: string;
  y: number;
}

export interface TimeFilterOption {
  label: string;
  value: string;
  interval: string;
  outputsize?: number;
}

export interface FavoriteStock {
  symbol: string;
  name: string;
  exchange?: string; // Added for Upstox API
  lastPrice: number;
  priceChange: number;
  priceChangePercent: number;
  addedAt: number;
}
