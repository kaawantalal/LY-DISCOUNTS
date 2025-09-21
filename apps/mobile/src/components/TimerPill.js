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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TimerPill = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const tokens_1 = require("../theme/tokens");
const time_1 = require("../utils/time");
const TimerPill = ({ endTime, style, }) => {
    const [timeRemaining, setTimeRemaining] = (0, react_1.useState)((0, time_1.formatTimeRemaining)(endTime));
    const [isExpiring, setIsExpiring] = (0, react_1.useState)((0, time_1.isExpiringSoon)(endTime));
    (0, react_1.useEffect)(() => {
        const interval = setInterval(() => {
            const remaining = (0, time_1.formatTimeRemaining)(endTime);
            const expiring = (0, time_1.isExpiringSoon)(endTime);
            setTimeRemaining(remaining);
            setIsExpiring(expiring);
            // Clear interval if expired
            if (remaining === '00:00') {
                clearInterval(interval);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [endTime]);
    const backgroundColor = isExpiring ? tokens_1.colors.discount : tokens_1.colors.accent;
    const textColor = tokens_1.colors.white;
    return (<react_native_1.View style={[styles.container, { backgroundColor }, style]}>
      <react_native_1.Text style={[styles.text, { color: textColor }]}>
        {timeRemaining}
      </react_native_1.Text>
    </react_native_1.View>);
};
exports.TimerPill = TimerPill;
const styles = react_native_1.StyleSheet.create({
    container: {
        paddingHorizontal: tokens_1.spacing.sm,
        paddingVertical: tokens_1.spacing.xs,
        borderRadius: tokens_1.radius / 2,
        minWidth: 60,
        alignItems: 'center',
    },
    text: {
        ...tokens_1.typography.small,
        fontWeight: 'bold',
    },
});
//# sourceMappingURL=TimerPill.js.map