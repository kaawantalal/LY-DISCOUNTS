import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// State
import { useAppStore } from '../src/state/appStore';

// Services
import { NotificationService } from '../src/services/NotificationService';
import { OfflineService } from '../src/services/OfflineService';
import { BiometricService } from '../src/services/BiometricService';

// Components
import { OfflineBanner } from '../src/components/OfflineBanner';

// Utils
import { setupRTL } from '../src/utils/rtl';
import { track, EVENTS } from '../src/analytics/track';

// Theme
import { colors } from '../src/theme/tokens';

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
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { user, actions } = useAppStore();
  const [isReady, setIsReady] = useState(false);
  const [fontsLoaded] = useFonts({
    // Add any custom fonts here if needed
  });

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Set up RTL based on user locale
        setupRTL(user.locale);
        
        // Set i18n language
        await i18n.changeLanguage(user.locale);
        
        // Initialize services
        await Promise.all([
          NotificationService.getInstance().initialize(),
          OfflineService.getInstance().initialize(),
          BiometricService.getInstance().initialize(),
        ]);
        
        // Track app open
        track(EVENTS.APP_OPEN, { locale: user.locale });
        
        setIsReady(true);
      } catch (error) {
        console.error('App initialization error:', error);
        setIsReady(true);
      }
    };

    if (fontsLoaded) {
      initializeApp();
    }
  }, [user.locale, actions, fontsLoaded]);

  useEffect(() => {
    if (isReady && fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [isReady, fontsLoaded]);

  if (!isReady || !fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" backgroundColor={colors.white} />
        <OfflineBanner />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen 
            name="auth" 
            options={{ 
              headerShown: false,
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="offer/[id]" 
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
          <Stack.Screen 
            name="cart" 
            options={{ 
              headerShown: false 
            }} 
          />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
