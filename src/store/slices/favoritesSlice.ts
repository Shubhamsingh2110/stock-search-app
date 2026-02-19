import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { FavoriteStock } from '../../types';
import storageService from '../../services/storageService';

interface FavoritesState {
  items: FavoriteStock[];
  loading: boolean;
  error: string | null;
}

const initialState: FavoritesState = {
  items: [],
  loading: false,
  error: null,
};

export const loadFavorites = createAsyncThunk(
  'favorites/load',
  async (_, { rejectWithValue }) => {
    try {
      const favorites = await storageService.getFavorites();
      return favorites;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const addFavoriteAsync = createAsyncThunk(
  'favorites/add',
  async (stock: FavoriteStock, { rejectWithValue }) => {
    try {
      await storageService.addFavorite(stock);
      return stock;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeFavoriteAsync = createAsyncThunk(
  'favorites/remove',
  async (symbol: string, { rejectWithValue }) => {
    try {
      await storageService.removeFavorite(symbol);
      return symbol;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Load favorites
    builder
      .addCase(loadFavorites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Add favorite
    builder
      .addCase(addFavoriteAsync.fulfilled, (state, action) => {
        const exists = state.items.some(
          (item) => item.symbol === action.payload.symbol
        );
        if (!exists) {
          state.items.push(action.payload);
        }
      });

    // Remove favorite
    builder
      .addCase(removeFavoriteAsync.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item.symbol !== action.payload
        );
      });
  },
});

// Selectors
export const selectIsFavorite = (symbol: string) => (state: { favorites: FavoritesState }) =>
  state.favorites.items.some((item) => item.symbol === symbol);

export default favoritesSlice.reducer;
