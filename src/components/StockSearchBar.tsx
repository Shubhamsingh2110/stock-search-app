import React, { useState, useCallback } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { searchStocks, clearSearchResults } from '../store/slices/stockSlice';
import debounce from 'lodash.debounce';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface StockSearchBarProps {
  onFocus?: () => void;
  onBlur?: () => void;
}

export const StockSearchBar: React.FC<StockSearchBarProps> = ({
  onFocus,
  onBlur,
}) => {
  const [query, setQuery] = useState('');
  const dispatch = useAppDispatch();
  const { searching } = useAppSelector((state) => state.stock);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((text: string) => {
      if (text.length > 0) {
        dispatch(searchStocks(text));
      } else {
        dispatch(clearSearchResults());
      }
    }, 500),
    [dispatch]
  );

  const handleChangeText = (text: string) => {
    setQuery(text);
    debouncedSearch(text);
  };

  const handleClear = () => {
    setQuery('');
    dispatch(clearSearchResults());
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          placeholder="Search stocks (e.g., AAPL, TCS, INFY)"
          placeholderTextColor="#999"
          value={query}
          onChangeText={handleChangeText}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            {searching ? (
              <ActivityIndicator size="small" color="#0066CC" />
            ) : (
              <Icon name="close" size={20} color="#666" />
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 24,
    paddingHorizontal: 12,
    height: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    paddingVertical: 8,
  },
  clearButton: {
    padding: 4,
  },
});
