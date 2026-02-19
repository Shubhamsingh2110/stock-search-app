import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavoriteStock } from '../types';

const FAVORITES_KEY = 'STOCK_FAVORITES';

class StorageService {
  /**
   * Get all favorite stocks from device storage
   */
  async getFavorites(): Promise<FavoriteStock[]> {
    try {
      const data = await AsyncStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading favorites:', error);
      return [];
    }
  }

  /**
   * Add a stock to favorites
   */
  async addFavorite(stock: FavoriteStock): Promise<void> {
    try {
      const favorites = await this.getFavorites();

      // Check if already exists
      const exists = favorites.some((fav) => fav.symbol === stock.symbol);
      if (!exists) {
        favorites.push(stock);
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      }
    } catch (error) {
      console.error('Error adding favorite:', error);
    }
  }

  /**
   * Remove a stock from favorites by symbol
   */
  async removeFavorite(symbol: string): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const filtered = favorites.filter((fav) => fav.symbol !== symbol);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  }

  /**
   * Check if a stock is in favorites
   */
  async isFavorite(symbol: string): Promise<boolean> {
    try {
      const favorites = await this.getFavorites();
      return favorites.some((fav) => fav.symbol === symbol);
    } catch (error) {
      console.error('Error checking favorite:', error);
      return false;
    }
  }

  /**
   * Clear all favorites
   */
  async clearFavorites(): Promise<void> {
    try {
      await AsyncStorage.removeItem(FAVORITES_KEY);
    } catch (error) {
      console.error('Error clearing favorites:', error);
    }
  }
}

export default new StorageService();
