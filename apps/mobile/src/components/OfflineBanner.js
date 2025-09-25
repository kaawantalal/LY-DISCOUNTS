"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfflineBanner = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const appStore_1 = require("../state/appStore");
const OfflineBanner = () => {
    const networkState = (0, appStore_1.useAppStore)(state => state.net);
    if (networkState.online)
        return null;
    return (<react_native_1.View style={styles.container}>
      <react_native_1.Text style={styles.text}>
        متصل بلا إنترنت - سيتم المزامنة عند عودة الاتصال
      </react_native_1.Text>
    </react_native_1.View>);
};
exports.OfflineBanner = OfflineBanner;
const styles = react_native_1.StyleSheet.create({
    container: {
        backgroundColor: '#FFA500',
        padding: 12,
        alignItems: 'center',
    },
    text: {
        color: 'white',
        fontSize: 14,
        fontWeight: '500',
        textAlign: 'center',
    },
});
//# sourceMappingURL=OfflineBanner.js.map