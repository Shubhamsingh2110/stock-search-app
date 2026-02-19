import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { TIME_FILTERS } from '../constants/timeIntervals';

interface TimeFilterButtonsProps {
  selectedPeriod: string;
  onPeriodChange: (period: string, interval: string, outputsize?: number) => void;
}

export const TimeFilterButtons: React.FC<TimeFilterButtonsProps> = ({
  selectedPeriod,
  onPeriodChange,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {TIME_FILTERS.map((filter) => {
          const isSelected = selectedPeriod === filter.value;
          return (
            <TouchableOpacity
              key={filter.value}
              style={[
                styles.button,
                isSelected && styles.buttonActive,
              ]}
              onPress={() =>
                onPeriodChange(filter.value, filter.interval, filter.outputsize)
              }
            >
              <Text
                style={[
                  styles.buttonText,
                  isSelected && styles.buttonTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  scroll: {
    paddingHorizontal: 8,
  },
  scrollContent: {
    paddingHorizontal: 8,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  buttonActive: {
    backgroundColor: '#0066CC',
    borderColor: '#0066CC',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  buttonTextActive: {
    color: '#FFFFFF',
  },
});
