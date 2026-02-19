import { configureStore } from '@reduxjs/toolkit';
import stockReducer from './slices/stockSlice';
import favoritesReducer from './slices/favoritesSlice';
import chartReducer from './slices/chartSlice';

export const store = configureStore({
  reducer: {
    stock: stockReducer,
    favorites: favoritesReducer,
    chart: chartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
