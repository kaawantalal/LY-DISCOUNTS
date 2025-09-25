"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RootNavigator = void 0;
const react_1 = __importDefault(require("react"));
const native_1 = require("@react-navigation/native");
const bottom_tabs_1 = require("@react-navigation/bottom-tabs");
const native_stack_1 = require("@react-navigation/native-stack");
const drawer_1 = require("@react-navigation/drawer");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
// Screens
const HomeScreen_1 = require("../screens/Home/HomeScreen");
const SearchScreen_1 = require("../screens/Search/SearchScreen");
const MapScreen_1 = require("../screens/Map/MapScreen");
const SavedScreen_1 = require("../screens/Saved/SavedScreen");
const ProfileScreen_1 = require("../screens/Profile/ProfileScreen");
const OfferDetailScreen_1 = require("../screens/Offer/OfferDetailScreen");
const CartScreen_1 = require("../components/Cart/CartScreen");
const AuthGate_1 = require("../screens/Auth/AuthGate");
// Components
const SideMenu_1 = require("../components/SideMenu/SideMenu");
// Theme
const tokens_1 = require("../theme/tokens");
const rtl_1 = require("../utils/rtl");
// Stack Navigators
const HomeStack = (0, native_stack_1.createNativeStackNavigator)();
const SearchStack = (0, native_stack_1.createNativeStackNavigator)();
const MapStack = (0, native_stack_1.createNativeStackNavigator)();
const SavedStack = (0, native_stack_1.createNativeStackNavigator)();
const ProfileStack = (0, native_stack_1.createNativeStackNavigator)();
// Tab Navigator
const Tab = (0, bottom_tabs_1.createBottomTabNavigator)();
// Drawer Navigator
const Drawer = (0, drawer_1.createDrawerNavigator)();
// Root Stack Navigator
const RootStack = (0, native_stack_1.createNativeStackNavigator)();
// Home Stack
const HomeStackNavigator = () => {
    return (<HomeStack.Navigator screenOptions={{
            headerShown: false,
        }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen_1.HomeScreen}/>
      <HomeStack.Screen name="OfferDetail" component={OfferDetailScreen_1.OfferDetailScreen} options={{
            headerShown: true,
            title: 'Offer Details',
            headerStyle: {
                backgroundColor: tokens_1.colors.white,
            },
            headerTintColor: tokens_1.colors.text,
            headerTitleStyle: {
                fontWeight: 'bold',
            },
        }}/>
    </HomeStack.Navigator>);
};
// Search Stack
const SearchStackNavigator = () => {
    return (<SearchStack.Navigator screenOptions={{
            headerShown: false,
        }}>
      <SearchStack.Screen name="SearchMain" component={SearchScreen_1.SearchScreen}/>
      <SearchStack.Screen name="OfferDetail" component={OfferDetailScreen_1.OfferDetailScreen} options={{
            headerShown: true,
            title: 'Offer Details',
            headerStyle: {
                backgroundColor: tokens_1.colors.white,
            },
            headerTintColor: tokens_1.colors.text,
            headerTitleStyle: {
                fontWeight: 'bold',
            },
        }}/>
    </SearchStack.Navigator>);
};
// Map Stack
const MapStackNavigator = () => {
    return (<MapStack.Navigator screenOptions={{
            headerShown: false,
        }}>
      <MapStack.Screen name="MapMain" component={MapScreen_1.MapScreen}/>
      <MapStack.Screen name="OfferDetail" component={OfferDetailScreen_1.OfferDetailScreen} options={{
            headerShown: true,
            title: 'Offer Details',
            headerStyle: {
                backgroundColor: tokens_1.colors.white,
            },
            headerTintColor: tokens_1.colors.text,
            headerTitleStyle: {
                fontWeight: 'bold',
            },
        }}/>
    </MapStack.Navigator>);
};
// Saved Stack
const SavedStackNavigator = () => {
    return (<SavedStack.Navigator screenOptions={{
            headerShown: false,
        }}>
      <SavedStack.Screen name="SavedMain" component={SavedScreen_1.SavedScreen}/>
      <SavedStack.Screen name="OfferDetail" component={OfferDetailScreen_1.OfferDetailScreen} options={{
            headerShown: true,
            title: 'Offer Details',
            headerStyle: {
                backgroundColor: tokens_1.colors.white,
            },
            headerTintColor: tokens_1.colors.text,
            headerTitleStyle: {
                fontWeight: 'bold',
            },
        }}/>
    </SavedStack.Navigator>);
};
// Profile Stack
const ProfileStackNavigator = () => {
    return (<ProfileStack.Navigator screenOptions={{
            headerShown: false,
        }}>
      <ProfileStack.Screen name="ProfileMain" component={ProfileScreen_1.ProfileScreen}/>
    </ProfileStack.Navigator>);
};
// Main Tab Navigator
const MainTabNavigator = () => {
    const { isRTL, rtlIcon } = (0, rtl_1.useRTL)();
    return (<Tab.Navigator screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
                let iconName;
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
                return <MaterialCommunityIcons_1.default name={iconName} size={size} color={color}/>;
            },
            tabBarActiveTintColor: tokens_1.colors.primary,
            tabBarInactiveTintColor: tokens_1.colors.textMuted,
            tabBarStyle: {
                backgroundColor: tokens_1.colors.white,
                borderTopColor: tokens_1.colors.border,
                borderTopWidth: 1,
                paddingBottom: tokens_1.spacing.sm,
                paddingTop: tokens_1.spacing.sm,
                height: 60,
            },
            tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: '500',
            },
            headerShown: false,
        })}>
      <Tab.Screen name="Home" component={HomeStackNavigator} options={{
            tabBarLabel: 'Home',
        }}/>
      <Tab.Screen name="Search" component={SearchStackNavigator} options={{
            tabBarLabel: 'Search',
        }}/>
      <Tab.Screen name="Map" component={MapStackNavigator} options={{
            tabBarLabel: 'Map',
        }}/>
      <Tab.Screen name="Saved" component={SavedStackNavigator} options={{
            tabBarLabel: 'Saved',
        }}/>
      <Tab.Screen name="Profile" component={ProfileStackNavigator} options={{
            tabBarLabel: 'Profile',
        }}/>
    </Tab.Navigator>);
};
// App Tabs with Drawer
const AppTabsNavigator = () => {
    const { isRTL } = (0, rtl_1.useRTL)();
    return (<Drawer.Navigator drawerPosition={isRTL ? 'right' : 'left'} drawerContent={(props) => <SideMenu_1.SideMenu {...props}/>} screenOptions={{
            headerShown: false,
            drawerStyle: {
                width: 280,
            },
            drawerType: 'front',
            swipeEnabled: true,
            swipeEdgeWidth: 20,
        }}>
      <Drawer.Screen name="AppTabs" component={MainTabNavigator}/>
    </Drawer.Navigator>);
};
// Root Navigator
const RootNavigator = () => {
    const { isRTL } = (0, rtl_1.useRTL)();
    return (<native_1.NavigationContainer>
      <RootStack.Navigator screenOptions={{
            headerShown: false,
        }}>
        <RootStack.Screen name="AppTabs" component={AppTabsNavigator}/>
        <RootStack.Screen name="OfferDetail" component={OfferDetailScreen_1.OfferDetailScreen} options={{
            headerShown: true,
            title: 'Offer Details',
            headerStyle: {
                backgroundColor: tokens_1.colors.white,
            },
            headerTintColor: tokens_1.colors.text,
            headerTitleStyle: {
                fontWeight: 'bold',
            },
        }}/>
        <RootStack.Screen name="Cart" component={CartScreen_1.CartScreen} options={{
            headerShown: false,
        }}/>
        <RootStack.Screen name="Auth" component={AuthGate_1.AuthGate}/>
      </RootStack.Navigator>
    </native_1.NavigationContainer>);
};
exports.RootNavigator = RootNavigator;
//# sourceMappingURL=RootNavigator.js.map