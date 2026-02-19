// import React, { useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useFocusEffect } from '@react-navigation/native';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { useAppDispatch, useAppSelector } from '../hooks/redux';
// import {
//   loadFavorites,
//   removeFavoriteAsync,
// } from '../store/slices/favoritesSlice';
// import { fetchStockQuote } from '../store/slices/stockSlice';
// import { FavoriteStock } from '../types';

// type RootStackParamList = {
//   Search: undefined;
//   StockDetail: { symbol: string };
//   Favorites: undefined;
// };

// type FavoritesScreenNavigationProp = NativeStackNavigationProp<
//   RootStackParamList,
//   'Favorites'
// >;

// interface Props {
//   navigation: FavoritesScreenNavigationProp;
// }

// export const FavoritesScreen: React.FC<Props> = ({ navigation }) => {
//   const dispatch = useAppDispatch();
//   const { items: favorites, loading } = useAppSelector(
//     (state) => state.favorites
//   );

//   // Load favorites when screen is focused
//   useFocusEffect(
//     React.useCallback(() => {
//       dispatch(loadFavorites());
//     }, [dispatch])
//   );

//   const handleStockPress = async (stock: FavoriteStock) => {
//     await dispatch(fetchStockQuote(stock.symbol));
//     navigation.navigate('StockDetail', { symbol: stock.symbol });
//   };

//   const handleRemoveFavorite = (symbol: string) => {
//     Alert.alert(
//       'Remove Favorite',
//       `Remove ${symbol} from favorites?`,
//       [
//         { text: 'Cancel', onPress: () => {}, style: 'cancel' },
//         {
//           text: 'Remove',
//           onPress: async () => {
//             await dispatch(removeFavoriteAsync(symbol));
//             Alert.alert('Success', 'Removed from favorites');
//           },
//           style: 'destructive',
//         },
//       ]
//     );
//   };

//   const renderFavoriteItem = ({ item }: { item: FavoriteStock }) => {
//     const isPositive = item.priceChangePercent >= 0;
//     const changeColor = isPositive ? '#22AB94' : '#FF3333';
//     const changeBackgroundColor = isPositive ? '#22AB9422' : '#FF333322';

//     return (
//       <TouchableOpacity
//         style={styles.favoriteItem}
//         onPress={() => handleStockPress(item)}
//         activeOpacity={0.7}
//       >
//         <View style={styles.favoriteInfo}>
//           <View>
//             <Text style={styles.favoriteSymbol}>{item.symbol}</Text>
//             <Text style={styles.favoriteName}>{item.name}</Text>
//           </View>
//           <Text style={styles.favoriteAddedDate}>
//             Added {new Date(item.addedAt).toLocaleDateString()}
//           </Text>
//         </View>

//         <View style={styles.favoritePrice}>
//           <Text style={styles.favoritePriceValue}>
//             ${item.lastPrice?.toFixed(2) || '0.00'}
//           </Text>
//           <View style={[styles.changeTag, { backgroundColor: changeBackgroundColor }]}>
//             <Icon
//               name={isPositive ? 'trending-up' : 'trending-down'}
//               size={14}
//               color={changeColor}
//               style={styles.trendIcon}
//             />
//             <Text style={[styles.changeValue, { color: changeColor }]}>
//               {isPositive ? '+' : ''}{item.priceChangePercent?.toFixed(2) || '0.00'}%
//             </Text>
//           </View>
//         </View>

//         <TouchableOpacity
//           style={styles.removeButton}
//           onPress={() => handleRemoveFavorite(item.symbol)}
//         >
//           <Icon name="close" size={20} color="#FF3333" />
//         </TouchableOpacity>
//       </TouchableOpacity>
//     );
//   };

//   const renderEmptyState = () => (
//     <View style={styles.emptyStateContainer}>
//       <Icon name="favorite-border" size={48} color="#DDD" />
//       <Text style={styles.emptyStateTitle}>No Favorites Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Add stocks to your favorites to track them easily
//       </Text>
//     </View>
//   );

//   if (loading && favorites.length === 0) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#0066CC" />
//         </View>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Favorite Stocks</Text>
//         {favorites.length > 0 && (
//           <Text style={styles.headerSubtitle}>{favorites.length} stocks</Text>
//         )}
//       </View>

//       <FlatList
//         data={favorites}
//         renderItem={renderFavoriteItem}
//         keyExtractor={(item, index) => `${item.symbol}-${index}`}
//         contentContainerStyle={styles.listContent}
//         ListEmptyComponent={renderEmptyState}
//         scrollEnabled={true}
//         showsVerticalScrollIndicator={false}
//       />
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8F8F8',
//   },
//   header: {
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     backgroundColor: '#FFFFFF',
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//   },
//   headerTitle: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   headerSubtitle: {
//     fontSize: 12,
//     color: '#999',
//     marginTop: 4,
//   },
//   listContent: {
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     flexGrow: 1,
//   },
//   favoriteItem: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   favoriteInfo: {
//     flex: 1,
//   },
//   favoriteSymbol: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   favoriteName: {
//     fontSize: 12,
//     color: '#999',
//     marginTop: 2,
//   },
//   favoriteAddedDate: {
//     fontSize: 11,
//     color: '#CCC',
//     marginTop: 4,
//   },
//   favoritePrice: {
//     alignItems: 'flex-end',
//     marginHorizontal: 12,
//   },
//   favoritePriceValue: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   changeTag: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 6,
//     marginTop: 4,
//   },
//   trendIcon: {
//     marginRight: 2,
//   },
//   changeValue: {
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   removeButton: {
//     padding: 8,
//   },
//   emptyStateContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 32,
//   },
//   emptyStateTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#000',
//     marginTop: 16,
//   },
//   emptyStateText: {
//     fontSize: 14,
//     color: '#999',
//     textAlign: 'center',
//     marginTop: 8,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Feather'; // Switched to Feather for cleaner UI
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  loadFavorites,
  removeFavoriteAsync,
} from '../store/slices/favoritesSlice';
import { fetchStockQuote, setSelectedSymbol } from '../store/slices/stockSlice';
import { FavoriteStock } from '../types';

type RootStackParamList = {
  Search: undefined;
  StockDetail: { symbol: string; instrumentKey?: string };
};

type FavoritesScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Props {
  navigation: FavoritesScreenNavigationProp;
}

export const FavoritesScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { items: favorites, loading } = useAppSelector((state) => state.favorites);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(loadFavorites());
    }, [dispatch])
  );

  const handleStockPress = async (stock: FavoriteStock) => {
    dispatch(setSelectedSymbol(stock.symbol));
    await dispatch(fetchStockQuote({ symbol: stock.symbol, exchange: stock.exchange || 'NSE' }));
    navigation.navigate('StockDetail', { symbol: stock.symbol });
  };

  const handleRemoveFavorite = (symbol: string) => {
    Alert.alert(
      'Remove Watchlist',
      `Stop tracking ${symbol}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          onPress: async () => {
            await dispatch(removeFavoriteAsync(symbol));
          },
          style: 'destructive',
        },
      ]
    );
  };

  const renderFavoriteItem = ({ item }: { item: FavoriteStock }) => {
    const isPositive = item.priceChangePercent >= 0;
    const themeColor = isPositive ? '#00C805' : '#FF3B30';

    return (
      <TouchableOpacity
        style={styles.favoriteRow}
        onPress={() => handleStockPress(item)}
        activeOpacity={0.6}
      >
        <View style={styles.leftContent}>
          <Text style={styles.symbolText}>{item.symbol}</Text>
          <Text style={styles.nameText} numberOfLines={1}>{item.name}</Text>
        </View>

        <View style={styles.rightContent}>
          <View style={styles.priceContainer}>
            <Text style={styles.priceText}>
              ${item.lastPrice?.toFixed(2) || '0.00'}
            </Text>
            <Text style={[styles.changeText, { color: themeColor }]}>
              {isPositive ? '+' : ''}{item.priceChangePercent?.toFixed(2)}%
            </Text>
          </View>

          <TouchableOpacity
            style={styles.heartButton}
            onPress={() => handleRemoveFavorite(item.symbol)}
          >
            <Icon name="heart" size={22} color="#FF3B30" style={styles.filledHeart} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.mainWrapper}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Watchlist</Text>
          <Text style={styles.headerSubtitle}>{favorites.length} Assets</Text>
        </View>

        {loading && favorites.length === 0 ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="small" color="#000" />
          </View>
        ) : (
          <FlatList
            data={favorites}
            renderItem={renderFavoriteItem}
            keyExtractor={(item) => item.symbol}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Icon name="activity" size={48} color="#E5E5EA" />
                <Text style={styles.emptyTitle}>Watchlist is empty</Text>
                <Text style={styles.emptyText}>Stocks you favorite will appear here for quick tracking.</Text>
              </View>
            }
          />
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#000',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  favoriteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5EA',
  },
  leftContent: {
    flex: 1,
  },
  symbolText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  nameText: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
    maxWidth: '80%',
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceContainer: {
    alignItems: 'flex-end',
    marginRight: 15,
  },
  priceText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#000',
  },
  changeText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  heartButton: {
    padding: 5,
  },
  filledHeart: {
    // Note: Some icon sets use different names for filled vs outline. 
    // If Feather doesn't fill, use FontAwesome or Material
    textShadowColor: 'rgba(255, 59, 48, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginTop: 15,
  },
  emptyText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});