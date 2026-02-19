import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { store } from './store/store';
import { SearchScreen } from './screens/SearchScreen';
import { StockDetailScreen } from './screens/StockDetailScreen';
import { FavoritesScreen } from './screens/FavoritesScreen';
import { useAppDispatch } from './hooks/redux';
import { loadFavorites } from './store/slices/favoritesSlice';

type RootStackParamList = {
  SearchTab: undefined;
  StockDetail: { symbol: string };
  FavoritesTab: undefined;
};

type SearchStackParamList = {
  Search: undefined;
  StockDetail: { symbol: string };
};

type FavoritesStackParamList = {
  Favorites: undefined;
  StockDetail: { symbol: string };
};

const SearchStack = createNativeStackNavigator<SearchStackParamList>();
const FavoritesStack = createNativeStackNavigator<FavoritesStackParamList>();
const Tab = createBottomTabNavigator<RootStackParamList>();

const SearchStackNavigator = () => (
  <SearchStack.Navigator
    screenOptions={{
      headerShown: true,
      headerBackTitleVisible: false,
      headerTintColor: '#0066CC',
    }}
  >
    <SearchStack.Screen
      name="Search"
      component={SearchScreen}
      options={{
        headerShown: false,
      }}
    />
    <SearchStack.Screen
      name="StockDetail"
      component={StockDetailScreen}
      options={{
        title: 'Stock Details',
        headerTintColor: '#0066CC',
      }}
    />
  </SearchStack.Navigator>
);

const FavoritesStackNavigator = () => (
  <FavoritesStack.Navigator
    screenOptions={{
      headerShown: false,
      headerBackTitleVisible: false,
      headerTintColor: '#0066CC',
    }}
  >
    <FavoritesStack.Screen
      name="Favorites"
      component={FavoritesScreen}
      options={{
        title: 'Favorite Stocks',
      }}
    />
    <FavoritesStack.Screen
      name="StockDetail"
      component={StockDetailScreen}
      options={{
        title: 'Stock Details',
      }}
    />
  </FavoritesStack.Navigator>
);

const AppRoot = () => {
  const dispatch = useAppDispatch();

  // Load favorites on app startup
  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName = 'home';
            if (route.name === 'SearchTab') {
              iconName = 'search';
            } else if (route.name === 'FavoritesTab') {
              iconName = 'favorite';
            }
            return (
              <Icon
                name={iconName}
                size={size}
                color={color}
              />
            );
          },
          tabBarActiveTintColor: '#0066CC',
          tabBarInactiveTintColor: '#999',
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderTopColor: '#F0F0F0',
            paddingBottom: 4,
            height: 56,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
            marginBottom: 4,
          },
        })}
      >
        <Tab.Screen
          name="SearchTab"
          component={SearchStackNavigator}
          options={{
            title: 'Search',
          }}
        />
        <Tab.Screen
          name="FavoritesTab"
          component={FavoritesStackNavigator}
          options={{
            title: 'Favorites',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export const App = () => {
  return (
    <Provider store={store}>
      <AppRoot />
    </Provider>
  );
};

export default App;
