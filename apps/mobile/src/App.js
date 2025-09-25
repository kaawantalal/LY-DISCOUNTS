"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const react_native_safe_area_context_1 = require("react-native-safe-area-context");
const react_native_gesture_handler_1 = require("react-native-gesture-handler");
const i18next_1 = __importDefault(require("i18next"));
const react_i18next_1 = require("react-i18next");
// Navigation
const RootNavigator_1 = require("./navigation/RootNavigator");
// State
const appStore_1 = require("./state/appStore");
// Services
const NotificationService_1 = require("./services/NotificationService");
const OfflineService_1 = require("./services/OfflineService");
const BiometricService_1 = require("./services/BiometricService");
// Components
const OfflineBanner_1 = require("./components/OfflineBanner");
// Utils
const rtl_1 = require("./utils/rtl");
const track_1 = require("./analytics/track");
// Theme
const tokens_1 = require("./theme/tokens");
// i18n resources
const resources = {
    en: {
        translation: {
            // Common
            common: {
                loading: 'Loading...',
                error: 'Error',
                retry: 'Retry',
                cancel: 'Cancel',
                confirm: 'Confirm',
                save: 'Save',
                share: 'Share',
                search: 'Search',
                filter: 'Filter',
                clear: 'Clear',
                apply: 'Apply',
                close: 'Close',
                back: 'Back',
                next: 'Next',
                done: 'Done',
            },
            // Navigation
            navigation: {
                home: 'Home',
                search: 'Search',
                map: 'Map',
                saved: 'Saved',
                profile: 'Profile',
            },
            // Home
            home: {
                title: 'LY Discounts',
                subtitle: 'Find the best deals in Libya',
                nearYou: 'Near you',
                trending: 'Trending',
                endingSoon: 'Ending soon',
                showAll: 'Show all',
            },
            // Search
            search: {
                placeholder: 'Search offers...',
                noResults: 'No results found',
                adjustSearch: 'Try adjusting your search or filters',
                filters: 'Filters',
                category: 'Category',
                minDiscount: 'Minimum Discount',
            },
            // Map
            map: {
                nearbyOffers: 'Nearby Offers',
                offersFound: 'offers found',
                mapUnavailable: 'Map unavailable',
                checkConnection: 'Unable to load the map. Please check your connection.',
            },
            // Saved
            saved: {
                title: 'Saved Offers',
                noSaved: 'No saved offers',
                saveOffers: 'Save offers you like to find them easily later',
                removeAll: 'Remove All',
            },
            // Profile
            profile: {
                editProfile: 'Edit Profile',
                paymentMethods: 'Payment Methods',
                addresses: 'Addresses',
                language: 'Language',
                notifications: 'Notifications',
                darkMode: 'Dark Mode',
                helpSupport: 'Help & Support',
                about: 'About',
                signOut: 'Sign Out',
                totalSaved: 'Total Saved',
                offersUsed: 'Offers Used',
                savedOffers: 'Saved Offers',
                recentActivity: 'Recent Activity',
                viewAll: 'View All',
            },
            // Auth
            auth: {
                welcomeBack: 'Welcome Back',
                signInContinue: 'Sign in to continue',
                createAccount: 'Create Account',
                joinUsers: 'Join thousands of users saving money',
                fullName: 'Full Name',
                email: 'Email',
                password: 'Password',
                signIn: 'Sign In',
                signUp: 'Sign Up',
                noAccount: "Don't have an account? Sign up",
                haveAccount: 'Already have an account? Sign in',
                continueGuest: 'Continue as Guest',
            },
            // Offer
            offer: {
                redeem: 'Redeem Offer',
                generateQR: 'Generate QR',
                qrGenerated: 'QR Code Generated',
                showMerchant: 'Show this to the merchant. Code expires in:',
                confirmUse: 'Confirm Use',
                redeemed: 'Redeemed!',
                discountApplied: 'Your discount has been applied',
                description: 'Description',
                availableLocations: 'Available Locations',
                termsConditions: 'Terms & Conditions',
            },
            // Empty states
            empty: {
                noOffers: 'No offers found',
                tryFilters: 'Try adjusting your filters or check back later',
                noResults: 'No results found',
                adjustSearch: 'Try adjusting your search or filters',
                noSaved: 'No saved offers',
                saveOffers: 'Save offers you like to find them easily later',
            },
            // Error states
            error: {
                somethingWrong: 'Something went wrong',
                loadData: "We couldn't load the data. Please check your connection and try again.",
                failedLoad: 'Failed to load offers',
                networkError: 'Network error. Please check your connection.',
            },
        },
    },
    ar: {
        translation: {
            // Common
            common: {
                loading: 'جاري التحميل...',
                error: 'خطأ',
                retry: 'إعادة المحاولة',
                cancel: 'إلغاء',
                confirm: 'تأكيد',
                save: 'حفظ',
                share: 'مشاركة',
                search: 'بحث',
                filter: 'تصفية',
                clear: 'مسح',
                apply: 'تطبيق',
                close: 'إغلاق',
                back: 'رجوع',
                next: 'التالي',
                done: 'تم',
            },
            // Navigation
            navigation: {
                home: 'الرئيسية',
                search: 'البحث',
                map: 'الخريطة',
                saved: 'المحفوظة',
                profile: 'الملف الشخصي',
            },
            // Home
            home: {
                title: 'ليبي دسكونتس',
                subtitle: 'اعثر على أفضل العروض في ليبيا',
                nearYou: 'بالقرب منك',
                trending: 'الأكثر شعبية',
                endingSoon: 'تنتهي قريباً',
                showAll: 'عرض الكل',
            },
            // Search
            search: {
                placeholder: 'البحث في العروض...',
                noResults: 'لم يتم العثور على نتائج',
                adjustSearch: 'حاول تعديل البحث أو المرشحات',
                filters: 'المرشحات',
                category: 'الفئة',
                minDiscount: 'الخصم الأدنى',
            },
            // Map
            map: {
                nearbyOffers: 'العروض القريبة',
                offersFound: 'عرض موجود',
                mapUnavailable: 'الخريطة غير متاحة',
                checkConnection: 'تعذر تحميل الخريطة. يرجى التحقق من الاتصال.',
            },
            // Saved
            saved: {
                title: 'العروض المحفوظة',
                noSaved: 'لا توجد عروض محفوظة',
                saveOffers: 'احفظ العروض التي تعجبك للعثور عليها بسهولة لاحقاً',
                removeAll: 'إزالة الكل',
            },
            // Profile
            profile: {
                editProfile: 'تعديل الملف الشخصي',
                paymentMethods: 'طرق الدفع',
                addresses: 'العناوين',
                language: 'اللغة',
                notifications: 'الإشعارات',
                darkMode: 'الوضع المظلم',
                helpSupport: 'المساعدة والدعم',
                about: 'حول',
                signOut: 'تسجيل الخروج',
                totalSaved: 'إجمالي المحفوظ',
                offersUsed: 'العروض المستخدمة',
                savedOffers: 'العروض المحفوظة',
                recentActivity: 'النشاط الأخير',
                viewAll: 'عرض الكل',
            },
            // Auth
            auth: {
                welcomeBack: 'مرحباً بعودتك',
                signInContinue: 'سجل الدخول للمتابعة',
                createAccount: 'إنشاء حساب',
                joinUsers: 'انضم إلى آلاف المستخدمين الذين يوفرون المال',
                fullName: 'الاسم الكامل',
                email: 'البريد الإلكتروني',
                password: 'كلمة المرور',
                signIn: 'تسجيل الدخول',
                signUp: 'إنشاء حساب',
                noAccount: 'ليس لديك حساب؟ سجل الآن',
                haveAccount: 'لديك حساب بالفعل؟ سجل الدخول',
                continueGuest: 'المتابعة كضيف',
            },
            // Offer
            offer: {
                redeem: 'استخدام العرض',
                generateQR: 'إنشاء رمز QR',
                qrGenerated: 'تم إنشاء رمز QR',
                showMerchant: 'اعرض هذا للتاجر. ينتهي الرمز خلال:',
                confirmUse: 'تأكيد الاستخدام',
                redeemed: 'تم الاستخدام!',
                discountApplied: 'تم تطبيق الخصم',
                description: 'الوصف',
                availableLocations: 'المواقع المتاحة',
                termsConditions: 'الشروط والأحكام',
            },
            // Empty states
            empty: {
                noOffers: 'لا توجد عروض',
                tryFilters: 'حاول تعديل المرشحات أو تحقق لاحقاً',
                noResults: 'لم يتم العثور على نتائج',
                adjustSearch: 'حاول تعديل البحث أو المرشحات',
                noSaved: 'لا توجد عروض محفوظة',
                saveOffers: 'احفظ العروض التي تعجبك للعثور عليها بسهولة لاحقاً',
            },
            // Error states
            error: {
                somethingWrong: 'حدث خطأ ما',
                loadData: 'لم نتمكن من تحميل البيانات. يرجى التحقق من الاتصال والمحاولة مرة أخرى.',
                failedLoad: 'فشل في تحميل العروض',
                networkError: 'خطأ في الشبكة. يرجى التحقق من الاتصال.',
            },
        },
    },
};
// Initialize i18n
i18next_1.default
    .use(react_i18next_1.initReactI18next)
    .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false,
    },
});
const App = () => {
    const { user, actions } = (0, appStore_1.useAppStore)();
    const [isReady, setIsReady] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        const initializeApp = async () => {
            try {
                // Set up RTL based on user locale
                (0, rtl_1.setupRTL)(user.locale);
                // Set i18n language
                await i18next_1.default.changeLanguage(user.locale);
                // Initialize services
                await Promise.all([
                    NotificationService_1.NotificationService.getInstance().initialize(),
                    OfflineService_1.OfflineService.getInstance().initialize(),
                    BiometricService_1.BiometricService.getInstance().initialize(),
                ]);
                // Track app open
                (0, track_1.track)(track_1.EVENTS.APP_OPEN, { locale: user.locale });
                // Set up network monitoring
                const unsubscribe = react_native_1.NetInfo.addEventListener(state => {
                    actions.setOnline(state.isConnected ?? false);
                });
                setIsReady(true);
                return () => unsubscribe();
            }
            catch (error) {
                console.error('App initialization error:', error);
                setIsReady(true);
            }
        };
        initializeApp();
    }, [user.locale, actions]);
    if (!isReady) {
        return null; // Or a loading screen
    }
    return (<react_native_gesture_handler_1.GestureHandlerRootView style={{ flex: 1 }}>
      <react_native_safe_area_context_1.SafeAreaProvider>
        <react_native_1.StatusBar barStyle="dark-content" backgroundColor={tokens_1.colors.white} translucent={false}/>
        <OfflineBanner_1.OfflineBanner />
        <RootNavigator_1.RootNavigator />
      </react_native_safe_area_context_1.SafeAreaProvider>
    </react_native_gesture_handler_1.GestureHandlerRootView>);
};
exports.default = App;
//# sourceMappingURL=App.js.map