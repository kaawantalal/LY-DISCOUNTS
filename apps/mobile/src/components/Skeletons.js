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
exports.HeaderSkeleton = exports.CategorySkeleton = exports.ListSkeleton = exports.CardSkeleton = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const tokens_1 = require("../theme/tokens");
const { width } = react_native_1.Dimensions.get('window');
const cardWidth = width - (tokens_1.spacing.md * 2);
// Shimmer animation hook
const useShimmer = () => {
    const shimmerAnim = (0, react_1.useRef)(new react_native_1.Animated.Value(0)).current;
    (0, react_1.useEffect)(() => {
        const animation = react_native_1.Animated.loop(react_native_1.Animated.sequence([
            react_native_1.Animated.timing(shimmerAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            react_native_1.Animated.timing(shimmerAnim, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
            }),
        ]));
        animation.start();
        return () => animation.stop();
    }, [shimmerAnim]);
    return shimmerAnim;
};
// Skeleton line component
const SkeletonLine = ({ width: lineWidth, height, style, }) => {
    const shimmerAnim = useShimmer();
    return (<react_native_1.View style={[styles.skeletonLine, { width: lineWidth, height }, style]}>
      <react_native_1.Animated.View style={[
            styles.shimmer,
            {
                opacity: shimmerAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.3, 0.7],
                }),
            },
        ]}/>
    </react_native_1.View>);
};
// Card skeleton component
const CardSkeleton = ({ style }) => {
    return (<react_native_1.View style={[styles.cardSkeleton, style]}>
      {/* Image skeleton */}
      <react_native_1.View style={styles.imageSkeleton}>
        <SkeletonLine width="100%" height={200}/>
      </react_native_1.View>
      
      {/* Content skeleton */}
      <react_native_1.View style={styles.contentSkeleton}>
        <SkeletonLine width="80%" height={20} style={styles.titleSkeleton}/>
        <SkeletonLine width="60%" height={16} style={styles.subtitleSkeleton}/>
        
        <react_native_1.View style={styles.footerSkeleton}>
          <react_native_1.View style={styles.metaSkeleton}>
            <SkeletonLine width={60} height={14}/>
            <SkeletonLine width={40} height={14}/>
          </react_native_1.View>
          <react_native_1.View style={styles.actionsSkeleton}>
            <SkeletonLine width={24} height={24}/>
            <SkeletonLine width={24} height={24}/>
          </react_native_1.View>
        </react_native_1.View>
      </react_native_1.View>
    </react_native_1.View>);
};
exports.CardSkeleton = CardSkeleton;
// List skeleton component
const ListSkeleton = ({ count = 5, style, }) => {
    return (<react_native_1.View style={[styles.listSkeleton, style]}>
      {Array.from({ length: count }, (_, index) => (<exports.CardSkeleton key={index} style={styles.listItemSkeleton}/>))}
    </react_native_1.View>);
};
exports.ListSkeleton = ListSkeleton;
// Category chips skeleton
const CategorySkeleton = ({ style }) => {
    return (<react_native_1.View style={[styles.categorySkeleton, style]}>
      {Array.from({ length: 5 }, (_, index) => (<react_native_1.View key={index} style={styles.categoryChipSkeleton}>
          <SkeletonLine width={60} height={32}/>
        </react_native_1.View>))}
    </react_native_1.View>);
};
exports.CategorySkeleton = CategorySkeleton;
// Header skeleton
const HeaderSkeleton = ({ style }) => {
    return (<react_native_1.View style={[styles.headerSkeleton, style]}>
      <SkeletonLine width={100} height={24}/>
      <SkeletonLine width={200} height={40}/>
      <SkeletonLine width={24} height={24}/>
    </react_native_1.View>);
};
exports.HeaderSkeleton = HeaderSkeleton;
const styles = react_native_1.StyleSheet.create({
    skeletonLine: {
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: 4,
        overflow: 'hidden',
    },
    shimmer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: tokens_1.colors.white,
    },
    cardSkeleton: {
        width: cardWidth,
        backgroundColor: tokens_1.colors.white,
        borderRadius: tokens_1.radius,
        marginBottom: tokens_1.spacing.md,
        ...tokens_1.elevation.low,
        shadowColor: tokens_1.colors.shadow,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    imageSkeleton: {
        height: 200,
        borderTopLeftRadius: tokens_1.radius,
        borderTopRightRadius: tokens_1.radius,
        overflow: 'hidden',
    },
    contentSkeleton: {
        padding: tokens_1.spacing.md,
    },
    titleSkeleton: {
        marginBottom: tokens_1.spacing.sm,
    },
    subtitleSkeleton: {
        marginBottom: tokens_1.spacing.md,
    },
    footerSkeleton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    metaSkeleton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionsSkeleton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    listSkeleton: {
        paddingHorizontal: tokens_1.spacing.md,
    },
    listItemSkeleton: {
        marginBottom: tokens_1.spacing.md,
    },
    categorySkeleton: {
        flexDirection: 'row',
        paddingHorizontal: tokens_1.spacing.md,
        marginBottom: tokens_1.spacing.lg,
    },
    categoryChipSkeleton: {
        marginRight: tokens_1.spacing.sm,
    },
    headerSkeleton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.md,
    },
});
//# sourceMappingURL=Skeletons.js.map