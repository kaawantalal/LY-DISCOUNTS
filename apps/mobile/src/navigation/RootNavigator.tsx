import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Screens
import { HomeScreen } from '../screens/Home/HomeScreen';
import { SearchScreen } from '../screens/Search/SearchScreen';
import { MapScreen } from '../screens/Map/MapScreen';
import { SavedScreen } from '../screens/Saved/SavedScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { OfferDetailScreen } from '../screens/Offer/OfferDetailScreen';
import { CartScreen } from '../components/Cart/CartScreen';
import { AuthGate } from '../screens/Auth/AuthGate';

// Components
import { SideMenu } from '../components/SideMenu/SideMenu';

// Theme
import { colors, spacing } from '../theme/tokens';
import { useRTL } from '../utils/rtl';

// Types
export type RootStackParamList = {
  AppTabs: undefined;
  OfferDetail: { offerId: string };
  Cart: undefined;
  Auth: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Map: undefined;
  Saved: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  HomeMain: undefined;
  OfferDetail: { offerId: string };
};

export type SearchStackParamList = {
  SearchMain: undefined;
  OfferDetail: { offerId: string };
};

export type MapStackParamList = {
  MapMain: undefined;
  OfferDetail: { offerId: string };
};

export type SavedStackParamList = {
  SavedMain: undefined;
  OfferDetail: { offerId: string };
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  Settings: undefined;
};

// Stack Navigators
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const SearchStack = createNativeStackNavigator<SearchStackParamList>();
const MapStack = createNativeStackNavigator<MapStackParamList>();
const SavedStack = createNativeStackNavigator<SavedStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

// Tab Navigator
const Tab = createBottomTabNavigator<MainTabParamList>();

// Drawer Navigator
const Drawer = createDrawerNavigator();

// Root Stack Navigator
const RootStack = createNativeStackNavigator<RootStackParamList>();

// Home Stack
const HomeStackNavigator = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen
        name="OfferDetail"
        component={OfferDetailScreen}
        options={{
          headerShown: true,
          title: 'Offer Details',
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
    </HomeStack.Navigator>
  );
};

// Search Stack
const SearchStackNavigator = () => {
  return (
    <SearchStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <SearchStack.Screen name="SearchMain" component={SearchScreen} />
      <SearchStack.Screen
        name="OfferDetail"
        component={OfferDetailScreen}
        options={{
          headerShown: true,
          title: 'Offer Details',
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
    </SearchStack.Navigator>
  );
};

// Map Stack
const MapStackNavigator = () => {
  return (
    <MapStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <MapStack.Screen name="MapMain" component={MapScreen} />
      <MapStack.Screen
        name="OfferDetail"
        component={OfferDetailScreen}
        options={{
          headerShown: true,
          title: 'Offer Details',
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
    </MapStack.Navigator>
  );
};

// Saved Stack
const SavedStackNavigator = () => {
  return (
    <SavedStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <SavedStack.Screen name="SavedMain" component={SavedScreen} />
      <SavedStack.Screen
        name="OfferDetail"
        component={OfferDetailScreen}
        options={{
          headerShown: true,
          title: 'Offer Details',
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
    </SavedStack.Navigator>
  );
};

// Profile Stack
const ProfileStackNavigator = () => {
  return (
    <ProfileStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} />
    </ProfileStack.Navigator>
  );
};

// Main Tab Navigator
const MainTabNavigator = () => {
  const { isRTL, rtlIcon } = useRTL();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = rtlIcon('home');
              break;
            case 'Search':
              iconName = rtlIcon('magnify');
              break;
            case 'Map':
              iconName = rtlIcon('map');
              break;
            case 'Saved':
              iconName = rtlIcon('heart');
              break;
            case 'Profile':
              iconName = rtlIcon('account');
              break;
            default:
              iconName = 'help-circle';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingBottom: spacing.sm,
          paddingTop: spacing.sm,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchStackNavigator}
        options={{
          tabBarLabel: 'Search',
        }}
      />
      <Tab.Screen
        name="Map"
        component={MapStackNavigator}
        options={{
          tabBarLabel: 'Map',
        }}
      />
      <Tab.Screen
        name="Saved"
        component={SavedStackNavigator}
        options={{
          tabBarLabel: 'Saved',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

// App Tabs with Drawer
const AppTabsNavigator = () => {
  const { isRTL } = useRTL();

  return (
    <Drawer.Navigator
      drawerPosition={isRTL ? 'right' : 'left'}
      drawerContent={(props) => <SideMenu {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 280,
        },
        drawerType: 'front',
        swipeEnabled: true,
        swipeEdgeWidth: 20,
      }}
    >
      <Drawer.Screen name="AppTabs" component={MainTabNavigator} />
    </Drawer.Navigator>
  );
};

// Root Navigator
export const RootNavigator = () => {
  const { isRTL } = useRTL();

  return (
    <NavigationContainer>
      <RootStack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <RootStack.Screen name="AppTabs" component={AppTabsNavigator} />
        <RootStack.Screen
          name="OfferDetail"
          component={OfferDetailScreen}
          options={{
            headerShown: true,
            title: 'Offer Details',
            headerStyle: {
              backgroundColor: colors.white,
            },
            headerTintColor: colors.text,
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <RootStack.Screen
          name="Cart"
          component={CartScreen}
          options={{
            headerShown: false,
          }}
        />
        <RootStack.Screen name="Auth" component={AuthGate} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
