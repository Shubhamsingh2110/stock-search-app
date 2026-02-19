import React, { useMemo } from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  Dimensions,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { ChartDataPoint } from '../types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CHART_WIDTH = SCREEN_WIDTH - 32;
const CHART_HEIGHT = Math.min(280, SCREEN_WIDTH * 0.7); // Responsive height

interface InteractiveChartProps {
  data: ChartDataPoint[];
  loading: boolean;
  error: string | null;
  symbol: string;
  selectedPeriod?: string;
  previousClose?: number;
  currentPrice?: number;
}

export const InteractiveChart: React.FC<InteractiveChartProps> = ({
  data,
  loading,
  error,
  symbol,
  selectedPeriod = '1d',
  previousClose,
  currentPrice,
}) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        labels: [],
        datasets: [
          {
            data: [0],
          },
        ],
      };
    }

    // For 1D with previous close: add it as the starting point
    let enhancedData = [...data];
    if (selectedPeriod === '1d' && previousClose && data.length > 0) {
      // Add previous close as the first point (at start of day)
      const firstDataTime = new Date(data[0].x);
      const startOfDay = new Date(firstDataTime);
      startOfDay.setHours(9, 15, 0, 0); // Market opens at 9:15 AM
      
      enhancedData = [
        { x: startOfDay.toISOString(), y: previousClose },
        ...data
      ];
      
      // If market is closed (after 3:30 PM), add endpoint at market close time
      const now = new Date();
      const marketCloseTime = new Date(firstDataTime);
      marketCloseTime.setHours(15, 30, 0, 0); // Market closes at 3:30 PM
      
      // Check if current time is after market close
      if (now > marketCloseTime && currentPrice) {
        // Check if the last data point is before 3:30 PM
        const lastDataTime = new Date(enhancedData[enhancedData.length - 1].x);
        if (lastDataTime < marketCloseTime) {
          // Add a data point at exactly 3:30 PM with current price
          enhancedData.push({
            x: marketCloseTime.toISOString(),
            y: currentPrice
          });
        }
      }
    }

    // Determine max points and sampling based on selected period
    let maxPoints = 20;
    if (selectedPeriod === '1m') {
      maxPoints = 8; // More points for 1 month
    } else if (selectedPeriod === '5d') {
      maxPoints = 8; // More points for 5 days
    } else if (selectedPeriod === '1d') {
      maxPoints = 20; // More granular for intraday
    } else if (selectedPeriod === '6m') {
      maxPoints = 10;
    } else if (selectedPeriod === '1y') {
      maxPoints = 12;
    } else {
      maxPoints = 15;
    }

    const step = Math.max(1, Math.ceil(enhancedData.length / maxPoints));
    const sampledData = enhancedData.filter((_, index) => index % step === 0);
    
    // Always include the last data point
    if (enhancedData.length > 0 && sampledData[sampledData.length - 1] !== enhancedData[enhancedData.length - 1]) {
      sampledData.push(enhancedData[enhancedData.length - 1]);
    }

    // Prepare datasets
    const datasets: any[] = [
      {
        data: sampledData.map((point) => point.y),
        strokeWidth: 2,
        color: (opacity = 1) => `rgba(0, 102, 204, ${opacity})`, // Blue line for price
      },
    ];

    return {
      labels: sampledData.map((point) => {
        const dateObj = new Date(point.x);
        
        // Format labels based on selected period
        if (selectedPeriod === '1d') {
          // For 1 day: show time (HH:mm) - market hours 9:15 to 15:30
          return dateObj.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          });
        } else if (selectedPeriod === '5d' || selectedPeriod === '1m') {
          // For 5 days and 1 month: show date (e.g., "Feb 19")
          return dateObj.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          });
        } else if (selectedPeriod === '6m') {
          // For 6 months: show month and day
          return dateObj.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          });
        } else if (selectedPeriod === '1y') {
          // For 1 year: show month and year
          return dateObj.toLocaleDateString('en-US', {
            month: 'short',
            year: '2-digit',
          });
        } else {
          // For 5Y and MAX: show month and year
          return dateObj.toLocaleDateString('en-US', {
            month: 'short',
            year: '2-digit',
          });
        }
      }),
      datasets,
    };
  }, [data, selectedPeriod, previousClose, currentPrice]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066CC" />
        <Text style={styles.loadingText}>Loading chart data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No chart data available</Text>
      </View>
    );
  }

  const minValue = Math.min(...data.map((d) => d.y));
  const maxValue = Math.max(...data.map((d) => d.y));
  
  // Calculate price change from previous close
  // For 1D view with currentPrice: use actual current price from stock quote
  // Otherwise: use last chart data point
  const lastPrice = (selectedPeriod === '1d' && currentPrice) ? currentPrice : data[data.length - 1].y;
  const basePrice = previousClose || data[0].y;
  const priceChange = lastPrice - basePrice;
  const priceChangePercent = basePrice > 0 ? ((priceChange / basePrice) * 100).toFixed(2) : '0.00';
  const isPositive = priceChange >= 0;

  return (
    <View style={styles.container}>
      <View style={styles.chartHeader}>
        <Text style={styles.chartTitle}>{symbol} Price Chart</Text>
        <View
          style={[
            styles.priceChangeTag,
            { backgroundColor: isPositive ? '#22AB9455' : '#FF333355' },
          ]}
        >
          <Text
            style={[
              styles.priceChangeText,
              { color: isPositive ? '#22AB94' : '#FF3333' },
            ]}
          >
            {isPositive ? '+' : ''}₹{Math.abs(priceChange).toFixed(2)} ({isPositive ? '+' : ''}{priceChangePercent}%)
          </Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        <LineChart
          data={chartData}
          width={CHART_WIDTH}
          height={CHART_HEIGHT}
          chartConfig={{
            backgroundColor: '#FFFFFF',
            backgroundGradientFrom: '#FFFFFF',
            backgroundGradientTo: '#FFFFFF',
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(0, 102, 204, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            style: {
              borderRadius: 8,
            },
            propsForDots: {
              r: '4',
              strokeWidth: '2',
              stroke: '#0066CC',
            },
            propsForBackgroundLines: {
              strokeDasharray: '',
              stroke: '#F0F0F0',
            },
          }}
          bezier
          style={styles.chart}
          withVerticalLabels={true}
          yAxisLabel="₹"
        />
      </View>

      <View style={styles.rangeInfo}>
        <View style={styles.rangeItem}>
          <Text style={styles.rangeLabel}>Low</Text>
          <Text style={styles.rangeValue}>₹{minValue?.toFixed(2) || '0.00'}</Text>
        </View>
        <View style={styles.rangeItem}>
          <Text style={styles.rangeLabel}>High</Text>
          <Text style={styles.rangeValue}>₹{maxValue?.toFixed(2) || '0.00'}</Text>
        </View>
        {previousClose && (
          <View style={styles.rangeItem}>
            <Text style={styles.rangeLabel}>Prev Close</Text>
            <Text style={styles.rangeValue}>₹{previousClose.toFixed(2)}</Text>
          </View>
        )}
        {!previousClose && (
          <View style={styles.rangeItem}>
            <Text style={styles.rangeLabel}>Range</Text>
            <Text style={styles.rangeValue}>
              ₹{(maxValue - minValue).toFixed(2)}
            </Text>
          </View>
        )}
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
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  priceChangeTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priceChangeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: 12,
  },
  chart: {
    borderRadius: 8,
  },
  rangeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  rangeItem: {
    alignItems: 'center',
  },
  rangeLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  rangeValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  loadingContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 350,
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
    fontSize: 14,
  },
  errorContainer: {
    backgroundColor: '#FFF3F3',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FF3333',
  },
  errorText: {
    color: '#FF3333',
    fontSize: 14,
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 350,
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
  },
});
