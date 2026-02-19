// import React, { useState } from 'react';
// import {
//   View,
//   ScrollView,
//   TouchableOpacity,
//   Text,
//   StyleSheet,
//   FlatList,
//   ActivityIndicator,
//   ListRenderItem,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { StockSearchBar } from '../components/StockSearchBar';
// import { useAppDispatch, useAppSelector } from '../hooks/redux';
// import { setSelectedSymbol, fetchStockQuote } from '../store/slices/stockSlice';
// import { loadFavorites } from '../store/slices/favoritesSlice';
// import { Stock } from '../types';

// type RootStackParamList = {
//   Search: undefined;
//   StockDetail: { symbol: string };
//   Favorites: undefined;
// };

// type SearchScreenNavigationProp = NativeStackNavigationProp<
//   RootStackParamList,
//   'Search'
// >;

// export const SearchScreen: React.FC = () => {
//   const navigation = useNavigation<SearchScreenNavigationProp>();
//   const dispatch = useAppDispatch();
//   const { searchResults, searching, loading } = useAppSelector(
//     (state) => state.stock
//   );
//   const { items: favorites } = useAppSelector((state) => state.favorites);
//   const [showSearchResults, setShowSearchResults] = useState(false);

//   const handleStockSelect = async (stock: Stock) => {
//     dispatch(setSelectedSymbol(stock.symbol));
//     await dispatch(fetchStockQuote(stock.symbol));
//     navigation.navigate('StockDetail', { symbol: stock.symbol });
//   };

//   const handleFavoritePress = (symbol: string) => {
//     navigation.navigate('StockDetail', { symbol });
//   };

//   const renderSearchResult: ListRenderItem<Stock> = ({ item }) => (
//     <TouchableOpacity
//       style={styles.searchResult}
//       onPress={() => handleStockSelect(item)}
//       activeOpacity={0.7}
//     >
//       <View style={styles.resultContent}>
//         <View style={styles.resultHeader}>
//           <Text style={styles.resultSymbol}>{item.symbol}</Text>
//           <Text style={styles.resultExchange}>{item.exchange}</Text>
//         </View>
//         <Text style={styles.resultName} numberOfLines={1}>
//           {item.name}
//         </Text>
//         <Text style={styles.resultCountry}>{item.country}</Text>
//       </View>
//       <Icon name="chevron-right" size={24} color="#999" />
//     </TouchableOpacity>
//   );

//   const renderFavoriteItem = (favorite: any) => (
//     <TouchableOpacity
//       style={styles.favoriteCard}
//       onPress={() => handleFavoritePress(favorite.symbol)}
//       activeOpacity={0.7}
//     >
//       <View>
//         <Text style={styles.favoriteSymbol}>{favorite.symbol}</Text>
//         <Text style={styles.favoriteName}>{favorite.name}</Text>
//       </View>
//       <View style={styles.favoritePrice}>
//         <Text style={styles.favoritePriceValue}>${favorite.lastPrice?.toFixed(2) || '0.00'}</Text>
//         <View
//           style={[
//             styles.favoriteChange,
//             {
//               backgroundColor:
//                 favorite.priceChangePercent >= 0
//                   ? '#22AB9444'
//                   : '#FF333344',
//             },
//           ]}
//         >
//           <Text
//             style={[
//               styles.favoriteChangeText,
//               {
//                 color:
//                   favorite.priceChangePercent >= 0 ? '#22AB94' : '#FF3333',
//               },
//             ]}
//           >
//             {favorite.priceChangePercent >= 0 ? '+' : ''}
//             {favorite.priceChangePercent?.toFixed(2) || '0.00'}%
//           </Text>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Stock Tracker</Text>
//       </View>

//       <StockSearchBar
//         onFocus={() => setShowSearchResults(true)}
//         onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
//       />

//       {showSearchResults && searchResults.length > 0 ? (
//         <FlatList
//           data={searchResults}
//           renderItem={renderSearchResult}
//           keyExtractor={(item, index) => `${item.symbol}-${item.exchange}-${index}`}
//           style={styles.searchResultsList}
//           scrollEnabled={false}
//         />
//       ) : showSearchResults && searching ? (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#0066CC" />
//         </View>
//       ) : (
//         <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//           {favorites.length > 0 && (
//             <View style={styles.section}>
//               <View style={styles.sectionHeader}>
//                 <Text style={styles.sectionTitle}>Your Favorites</Text>
//                 <TouchableOpacity
//                   onPress={() => navigation.navigate('Favorites')}
//                 >
//                   <Text style={styles.seeAllLink}>See All</Text>
//                 </TouchableOpacity>
//               </View>

//               <View style={styles.favoritesList}>
//                 {favorites.slice(0, 5).map((favorite, index) => (
//                   <View key={`${favorite.symbol}-${index}`}>
//                     {renderFavoriteItem(favorite)}
//                   </View>
//                 ))}
//               </View>
//             </View>
//           )}

//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Popular Stocks</Text>
//             <Text style={styles.sectionSubtitle}>
//               Search for any stock to get started
//             </Text>
//           </View>

//           <View style={styles.quickButtons}>
//             <TouchableOpacity
//               style={styles.quickButton}
//               onPress={() => handleStockSelect({ symbol: 'AAPL' } as Stock)}
//             >
//               <Text style={styles.quickButtonText}>AAPL</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.quickButton}
//               onPress={() => handleStockSelect({ symbol: 'GOOGL' } as Stock)}
//             >
//               <Text style={styles.quickButtonText}>GOOGL</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.quickButton}
//               onPress={() => handleStockSelect({ symbol: 'MSFT' } as Stock)}
//             >
//               <Text style={styles.quickButtonText}>MSFT</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.quickButton}
//               onPress={() => handleStockSelect({ symbol: 'TSLA' } as Stock)}
//             >
//               <Text style={styles.quickButtonText}>TSLA</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.quickButton}
//               onPress={() => handleStockSelect({ symbol: 'TCS' } as Stock)}
//             >
//               <Text style={styles.quickButtonText}>TCS</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.quickButton}
//               onPress={() => handleStockSelect({ symbol: 'INFY' } as Stock)}
//             >
//               <Text style={styles.quickButtonText}>INFY</Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8F8F8',
//   },
//   header: {
//     paddingHorizontal: 16,
//     paddingTop: 16,
//     paddingBottom: 8,
//     backgroundColor: '#FFFFFF',
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//   },
//   headerTitle: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   content: {
//     flex: 1,
//     paddingTop: 16,
//   },
//   section: {
//     marginBottom: 24,
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     marginBottom: 12,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#000',
//   },
//   sectionSubtitle: {
//     fontSize: 14,
//     color: '#999',
//     paddingHorizontal: 16,
//     marginTop: 8,
//   },
//   seeAllLink: {
//     fontSize: 14,
//     color: '#0066CC',
//     fontWeight: '500',
//   },
//   favoritesList: {
//     paddingHorizontal: 16,
//   },
//   favoriteCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 8,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   favoriteSymbol: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   favoriteName: {
//     fontSize: 12,
//     color: '#999',
//     marginTop: 2,
//   },
//   favoritePrice: {
//     alignItems: 'flex-end',
//   },
//   favoritePriceValue: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#000',
//   },
//   favoriteChange: {
//     marginTop: 4,
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   favoriteChangeText: {
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   quickButtons: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-around',
//     paddingHorizontal: 16,
//   },
//   quickButton: {
//     width: '32%',
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     paddingVertical: 12,
//     marginBottom: 8,
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#E0E0E0',
//   },
//   quickButtonText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#0066CC',
//   },
//   searchResultsList: {
//     backgroundColor: '#FFFFFF',
//     marginHorizontal: 16,
//     borderRadius: 8,
//     marginTop: 8,
//   },
//   searchResult: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//   },
//   resultContent: {
//     flex: 1,
//   },
//   resultHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   resultSymbol: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#000',
//     marginRight: 8,
//   },
//   resultExchange: {
//     fontSize: 12,
//     color: '#999',
//   },
//   resultName: {
//     fontSize: 12,
//     color: '#666',
//     marginTop: 4,
//   },
//   resultCountry: {
//     fontSize: 11,
//     color: '#999',
//     marginTop: 2,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });





import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  ListRenderItem,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Feather';
import { StockSearchBar } from '../components/StockSearchBar';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setSelectedSymbol, fetchStockQuote } from '../store/slices/stockSlice';
import { Stock } from '../types';

type RootStackParamList = {
  Search: undefined;
  StockDetail: { symbol: string; instrumentKey?: string };
};

type SearchScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Search'>;

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const dispatch = useAppDispatch();
  const { searchResults, searching } = useAppSelector((state) => state.stock);
  
  // 1. Local state to track actual recent searches
  const [recentSearches, setRecentSearches] = useState<Partial<Stock>[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const handleStockSelect = async (stock: Partial<Stock>) => {
    const symbol = stock.symbol;
    if (!symbol) return;

    // 2. Logic to update Recent Searches list
    setRecentSearches((prev) => {
      // Remove if it already exists to avoid duplicates, then add to front
      const filtered = prev.filter((item) => item.symbol !== symbol);
      return [{ symbol, name: stock.name || 'Stock Market' }, ...filtered].slice(0, 5);
    });

    dispatch(setSelectedSymbol(symbol));
    await dispatch(fetchStockQuote({ symbol, exchange: stock.exchange || 'NSE', instrumentKey: stock.instrumentKey }));
    navigation.navigate('StockDetail', { symbol, instrumentKey: stock.instrumentKey });
  };

  const renderSearchResult: ListRenderItem<Stock> = ({ item }) => (
    <TouchableOpacity
      style={styles.searchResultRow}
      onPress={() => handleStockSelect(item)}
    >
      <View style={styles.symbolIconSmall}>
        <Text style={styles.symbolLetter}>{item.symbol[0]}</Text>
      </View>
      <View style={styles.resultTextContainer}>
        <Text style={styles.resultSymbol}>{item.symbol}</Text>
        <Text style={styles.resultName} numberOfLines={1}>{item.name}</Text>
      </View>
      <Icon name="arrow-up-right" size={18} color="#C7C7CC" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.topFixedSection}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Search</Text>
          </View>

          <View style={styles.searchWrapper}>
            <StockSearchBar
              onFocus={() => setShowSearchResults(true)}
              onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
            />
          </View>
        </View>

        <View style={styles.mainContent}>
          {showSearchResults ? (
            <View style={styles.searchOverlay}>
              {searching ? (
                <ActivityIndicator style={{ marginTop: 30 }} color="#000" />
              ) : (
                <FlatList
                  data={searchResults}
                  renderItem={renderSearchResult}
                  keyExtractor={(item, index) => `${item.symbol}-${index}`}
                  contentContainerStyle={styles.searchListContent}
                  keyboardShouldPersistTaps="handled"
                />
              )}
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
              
              {/* Recent Searches Section - Now dynamic */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                {recentSearches.length > 0 && (
                  <TouchableOpacity onPress={() => setRecentSearches([])}>
                    <Text style={styles.clearText}>Clear</Text>
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.recentsContainer}>
                {recentSearches.length > 0 ? (
                  recentSearches.map((item, idx) => (
                    <TouchableOpacity
                      key={`${item.symbol}-${idx}`}
                      style={styles.recentItem}
                      onPress={() => handleStockSelect(item)}
                    >
                      <View style={styles.recentLeft}>
                        <Icon name="clock" size={16} color="#8E8E93" style={{ marginRight: 12 }} />
                        <View>
                          <Text style={styles.recentSymbolText}>{item.symbol}</Text>
                          <Text style={styles.recentNameText} numberOfLines={1}>{item.name}</Text>
                        </View>
                      </View>
                      <Icon name="chevron-right" size={16} color="#C7C7CC" />
                    </TouchableOpacity>
                  ))
                ) : (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyStateText}>Stocks you search for will appear here.</Text>
                  </View>
                )}
              </View>

              <Text style={styles.sectionLabel}>Popular Stocks</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillContainer}>
                {['AAPL', 'TSLA', 'GOOGL', 'NVDA', 'MSFT', 'RELIANCE', 'TCS'].map((sym) => (
                  <TouchableOpacity 
                    key={sym} 
                    style={styles.pill} 
                    onPress={() => handleStockSelect({ symbol: sym, name: sym })}
                  >
                    <Text style={styles.pillText}>{sym}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              
            </ScrollView>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    flex: 1,
  },
  topFixedSection: {
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#000',
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingBottom: 15,
  },
  mainContent: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  clearText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  recentsContainer: {
    marginHorizontal: 20,
    marginBottom: 30,
  },
  recentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F2F2F7',
  },
  recentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  recentSymbolText: {
    fontSize: 16,
    fontWeight: '600',
  },
  recentNameText: {
    fontSize: 13,
    color: '#8E8E93',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#A1A1A1',
    marginLeft: 20,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  pillContainer: {
    paddingLeft: 20,
  },
  pill: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
  },
  pillText: {
    fontSize: 14,
    fontWeight: '600',
  },
  searchOverlay: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  searchResultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F2F2F7',
  },
  symbolIconSmall: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F9F9F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F2F2F7',
  },
  symbolLetter: {
    fontSize: 18,
    fontWeight: '700',
  },
  resultTextContainer: {
    flex: 1,
  },
  resultSymbol: {
    fontSize: 16,
    fontWeight: '600',
  },
  resultName: {
    fontSize: 13,
    color: '#8E8E93',
  },
  emptyState: {
    paddingVertical: 20,
  },
  emptyStateText: {
    color: '#C7C7CC',
    fontSize: 14,
  },
  searchListContent: {
    paddingBottom: 20,
  }
});