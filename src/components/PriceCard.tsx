import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { QuoteData } from '../types';
import upstoxAPI from '../services/upstoxAPI';

interface PriceCardProps {
  stock: QuoteData;
  isFavorite: boolean;
  onFavoritePress: () => void;
  loading?: boolean;
}

export const PriceCard: React.FC<PriceCardProps> = ({
  stock,
  isFavorite,
  onFavoritePress,
  loading = false,
}) => {
  const priceChange = upstoxAPI.calculatePriceChange(
    stock.last_price,
    stock.previous_close
  );
  const isPositive = parseFloat(priceChange.change) >= 0;
  const changeColor = isPositive ? '#22AB94' : '#FF3333';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <Text style={styles.symbol}>{stock.symbol}</Text>
          <Text style={styles.name}>{stock.name}</Text>
          <Text style={styles.exchange}>{stock.exchange}</Text>
        </View>
        <TouchableOpacity
          onPress={onFavoritePress}
          disabled={loading}
          style={styles.favoriteButton}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#0066CC" />
          ) : (
            <Icon
              name={isFavorite ? 'favorite' : 'favorite-border'}
              size={28}
              color={isFavorite ? '#FF3333' : '#999'}
            />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.priceSection}>
        <Text style={styles.price}>₹{stock.last_price?.toFixed(2) || 'N/A'}</Text>
        <View style={[styles.changeContainer, { backgroundColor: changeColor }]}>
          <Icon
            name={isPositive ? 'trending-up' : 'trending-down'}
            size={16}
            color="#FFF"
            style={styles.changeIcon}
          />
          <Text style={styles.change}>
            {isPositive ? '+' : ''}{priceChange.change} ({priceChange.changePercent.toFixed(2)}%)
          </Text>
        </View>
      </View>

      <View style={styles.metaInfo}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Previous Close</Text>
          <Text style={styles.metaValue}>₹{stock.previous_close?.toFixed(2) || 'N/A'}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Volume</Text>
          <Text style={styles.metaValue}>
            {stock.volume ? (stock.volume / 1000000).toFixed(2) : '0'}M
          </Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Currency</Text>
          <Text style={styles.metaValue}>{stock.currency}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleSection: {
    flex: 1,
  },
  symbol: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  name: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  exchange: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  favoriteButton: {
    padding: 8,
  },
  priceSection: {
    marginVertical: 12,
  },
  price: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#000',
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 8,
  },
  changeIcon: {
    marginRight: 4,
  },
  change: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
});
