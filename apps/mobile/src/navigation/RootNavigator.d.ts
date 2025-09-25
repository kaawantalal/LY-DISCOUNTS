import React from 'react';
export type RootStackParamList = {
    AppTabs: undefined;
    OfferDetail: {
        offerId: string;
    };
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
    OfferDetail: {
        offerId: string;
    };
};
export type SearchStackParamList = {
    SearchMain: undefined;
    OfferDetail: {
        offerId: string;
    };
};
export type MapStackParamList = {
    MapMain: undefined;
    OfferDetail: {
        offerId: string;
    };
};
export type SavedStackParamList = {
    SavedMain: undefined;
    OfferDetail: {
        offerId: string;
    };
};
export type ProfileStackParamList = {
    ProfileMain: undefined;
    Settings: undefined;
};
export declare const RootNavigator: () => React.JSX.Element;
//# sourceMappingURL=RootNavigator.d.ts.map