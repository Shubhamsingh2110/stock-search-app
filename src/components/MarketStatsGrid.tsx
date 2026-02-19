import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { QuoteData } from '../types';

interface MarketStatsGridProps {
  stock: QuoteData;
}

interface StatItem {
  label: string;
  value: string;
}

export const MarketStatsGrid: React.FC<MarketStatsGridProps> = ({ stock }) => {
  const formatMarketCap = (value: number): string => {
    if (value === 0) return 'N/A';
    if (value >= 1e12) return `₹${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `₹${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `₹${(value / 1e6).toFixed(2)}M`;
    return `₹${value.toFixed(2)}`;
  };

  const stats: StatItem[] = [
    { label: 'Open', value: stock.open ? `₹${stock.open.toFixed(2)}` : 'N/A' },
    { label: 'High', value: stock.high ? `₹${stock.high.toFixed(2)}` : 'N/A' },
    { label: 'Low', value: stock.low ? `₹${stock.low.toFixed(2)}` : 'N/A' },
    { label: '52W High', value: stock.fifty_two_week_high ? `₹${stock.fifty_two_week_high.toFixed(2)}` : 'N/A' },
    { label: '52W Low', value: stock.fifty_two_week_low ? `₹${stock.fifty_two_week_low.toFixed(2)}` : 'N/A' },
    { label: 'P/E Ratio', value: stock.pe > 0 ? stock.pe.toFixed(2) : 'N/A' },
    {
      label: 'Market Cap',
      value: formatMarketCap(stock.market_cap),
    },
    {
      label: 'Dividend Yield',
      value: stock.dividend > 0 ? `${stock.dividend.toFixed(2)}%` : 'N/A',
    },
  ];

  const StatBox = ({ item }: { item: StatItem }) => (
    <View style={styles.statBox}>
      <Text style={styles.statLabel}>{item.label}</Text>
      <Text style={styles.statValue}>{item.value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Market Statistics</Text>
      <View style={styles.grid}>
        {stats.map((stat, index) => (
          <StatBox key={index} item={stat} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statBox: {
    width: '48%',
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
});
