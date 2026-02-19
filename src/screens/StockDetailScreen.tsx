import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PriceCard } from '../components/PriceCard';
import { InteractiveChart } from '../components/InteractiveChart';
import { TimeFilterButtons } from '../components/TimeFilterButtons';
import { MarketStatsGrid } from '../components/MarketStatsGrid';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  fetchStockQuote,
  setSelectedSymbol,
} from '../store/slices/stockSlice';
import {
  fetchChartData,
  setSelectedPeriod,
} from '../store/slices/chartSlice';
import {
  addFavoriteAsync,
  removeFavoriteAsync,
} from '../store/slices/favoritesSlice';
import storageService from '../services/storageService';
import { TIME_FILTERS } from '../constants/timeIntervals';

type RootStackParamList = {
  Search: undefined;
  StockDetail: { symbol: string; instrumentKey?: string };
  Favorites: undefined;
};

type StockDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  'StockDetail'
>;

type StockDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'StockDetail'
>;

interface Props {
  route: StockDetailScreenRouteProp;
  navigation: StockDetailScreenNavigationProp;
}

export const StockDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { symbol, instrumentKey } = route.params;
  const dispatch = useAppDispatch();
  const { currentStock, loading, error } = useAppSelector(
    (state) => state.stock
  );
  const { data: chartData, loading: chartLoading, selectedPeriod, error: chartError } = useAppSelector(
    (state) => state.chart
  );
  const { items: favorites } = useAppSelector((state) => state.favorites);
  
  const [isFavorite, setIsFavorite] = useState(false);
  const [favLoading, setFavLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Load initial data
  useEffect(() => {
    if (!symbol) {
      console.error('StockDetailScreen: symbol is undefined');
      return;
    }
    
    console.log('StockDetailScreen: Loading data for symbol:', symbol, 'instrumentKey:', instrumentKey);
    
    dispatch(setSelectedSymbol(symbol));
    dispatch(fetchStockQuote({ symbol, exchange: 'NSE', instrumentKey }));
    
    // Load chart data for default 1D period
    const defaultFilter = TIME_FILTERS[0];
    dispatch(setSelectedPeriod(defaultFilter.value));
    dispatch(
      fetchChartData({
        symbol,
        interval: defaultFilter.interval,
        exchange: 'NSE',
        outputsize: defaultFilter.outputsize,
        instrumentKey,
      })
    );
  }, [symbol, dispatch]);

  // Check if stock is favorite
  useEffect(() => {
    const checkFavorite = async () => {
      const isFav = await storageService.isFavorite(symbol);
      setIsFavorite(isFav);
    };
    checkFavorite();
  }, [symbol, favorites]);

  // Update page title
  useEffect(() => {
    navigation.setOptions({
      title: currentStock?.symbol || symbol,
      headerBackTitleVisible: false,
    });
  }, [currentStock, symbol, navigation]);

  const handleTimePeriodChange = (
    period: string,
    interval: string,
    outputsize?: number
  ) => {
    if (!symbol) return;
    
    dispatch(setSelectedPeriod(period));
    dispatch(
      fetchChartData({
        symbol,
        interval,        exchange: 'NSE',        outputsize,
        instrumentKey,
      })
    );
  };

  const handleFavoritePress = async () => {
    if (!currentStock) return;

    setFavLoading(true);
    try {
      if (isFavorite) {
        await dispatch(removeFavoriteAsync(symbol));
        setIsFavorite(false);
      } else {
        const favoriteStock = {
          symbol: currentStock.symbol,
          name: currentStock.name,
          lastPrice: currentStock.last_price,
          priceChange: currentStock.last_price - currentStock.previous_close,
          priceChangePercent:
            ((currentStock.last_price - currentStock.previous_close) /
              currentStock.previous_close) *
            100,
          addedAt: Date.now(),
        };
        await dispatch(addFavoriteAsync(favoriteStock));
        setIsFavorite(true);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to update favorite');
    } finally {
      setFavLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await dispatch(fetchStockQuote({ symbol, exchange: 'NSE' }));
      // Also refresh chart data
      const filter = TIME_FILTERS.find((f) => f.value === selectedPeriod);
      if (filter) {
        await dispatch(
          fetchChartData({
            symbol,
            interval: filter.interval,
            exchange: 'NSE',
            outputsize: filter.outputsize,
          })
        );
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to refresh data');
    } finally {
      setRefreshing(false);
    }
  };

  if (loading && !currentStock) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0066CC" />
      </View>
    );
  }

  if (error && !currentStock) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!currentStock) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Stock data not available</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        onMomentumScrollEnd={() => {}}
      >
        <PriceCard
          stock={currentStock}
          isFavorite={isFavorite}
          onFavoritePress={handleFavoritePress}
          loading={favLoading}
        />

        <TimeFilterButtons
          selectedPeriod={selectedPeriod}
          onPeriodChange={handleTimePeriodChange}
        />

        <InteractiveChart
          data={chartData}
          loading={chartLoading}
          error={chartError}
          symbol={symbol}
          selectedPeriod={selectedPeriod}
          previousClose={currentStock?.previous_close}
          currentPrice={currentStock?.last_price}
        />

        <MarketStatsGrid stock={currentStock} />

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  scrollView: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
  },
  errorText: {
    fontSize: 16,
    color: '#FF3333',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  bottomPadding: {
    height: 32,
  },
});
