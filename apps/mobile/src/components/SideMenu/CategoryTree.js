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
exports.CategoryTree = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
// Enable LayoutAnimation on Android
if (react_native_1.Platform.OS === 'android' && react_native_1.UIManager.setLayoutAnimationEnabledExperimental) {
    react_native_1.UIManager.setLayoutAnimationEnabledExperimental(true);
}
const CategoryItem = ({ node, taxonomy, selection, level, onCategorySelect, }) => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const [isExpanded, setIsExpanded] = (0, react_1.useState)(false);
    const rotateAnim = (0, react_1.useRef)(new react_native_1.Animated.Value(0)).current;
    const hasChildren = node.children && node.children.length > 0;
    const isSelected = selection.categoryId === node.id;
    const isCategory = node.type === 'category';
    const isSubcategory = node.type === 'subcategory';
    const handlePress = () => {
        if (hasChildren) {
            // Toggle expansion
            const newExpanded = !isExpanded;
            setIsExpanded(newExpanded);
            // Animate chevron rotation
            react_native_1.Animated.timing(rotateAnim, {
                toValue: newExpanded ? 1 : 0,
                duration: 200,
                useNativeDriver: true,
            }).start();
            // Animate layout
            react_native_1.LayoutAnimation.configureNext({
                duration: 200,
                create: { type: 'easeInEaseOut', property: 'opacity' },
                update: { type: 'easeInEaseOut' },
                delete: { type: 'easeInEaseOut', property: 'opacity' },
            });
        }
        else {
            // Select category/subcategory
            const level = isSubcategory ? 'subcategory' : 'category';
            onCategorySelect(node.id, node.title, level);
        }
    };
    const chevronRotation = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '90deg'],
    });
    const getItemStyle = () => {
        const baseStyle = [
            styles.categoryItem,
            { paddingLeft: tokens_1.spacing.md + (level * tokens_1.spacing.md) },
            rtlStyle({ paddingLeft: tokens_1.spacing.md + (level * tokens_1.spacing.md) }),
        ];
        if (isSelected) {
            baseStyle.push(styles.categoryItemSelected);
        }
        return baseStyle;
    };
    const getTextStyle = () => {
        const baseStyle = [
            styles.categoryText,
            isSubcategory && styles.subcategoryText,
        ];
        if (isSelected) {
            baseStyle.push(styles.categoryTextSelected);
        }
        return baseStyle;
    };
    return (<react_native_1.View>
      <react_native_1.TouchableOpacity style={getItemStyle()} onPress={handlePress} activeOpacity={0.7}>
        <react_native_1.View style={styles.categoryItemContent}>
          {hasChildren && (<react_native_1.Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
              <MaterialCommunityIcons_1.default name={isRTL ? 'chevron-left' : 'chevron-right'} size={16} color={tokens_1.colors.textMuted}/>
            </react_native_1.Animated.View>)}
          
          <react_native_1.Text style={getTextStyle()}>{node.title}</react_native_1.Text>
          
          {isSelected && (<MaterialCommunityIcons_1.default name="check" size={16} color={tokens_1.colors.primary}/>)}
        </react_native_1.View>
      </react_native_1.TouchableOpacity>

      {hasChildren && isExpanded && (<react_native_1.View>
          {node.children.map((childId) => {
                const childNode = taxonomy[childId];
                if (!childNode)
                    return null;
                return (<CategoryItem key={childId} node={childNode} taxonomy={taxonomy} selection={selection} level={level + 1} onCategorySelect={onCategorySelect}/>);
            })}
        </react_native_1.View>)}
    </react_native_1.View>);
};
const CategoryTree = ({ title, kind, nodeIds, taxonomy, selection, onKindChange, onCategorySelect, }) => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const [isExpanded, setIsExpanded] = (0, react_1.useState)(false);
    const rotateAnim = (0, react_1.useRef)(new react_native_1.Animated.Value(0)).current;
    // Find the group node for this kind
    const groupNode = nodeIds.find(id => {
        const node = taxonomy[id];
        return node && node.kind === kind;
    });
    if (!groupNode)
        return null;
    const node = taxonomy[groupNode];
    const hasChildren = node.children && node.children.length > 0;
    const isKindSelected = selection.kind === kind;
    const handleHeaderPress = () => {
        if (hasChildren) {
            const newExpanded = !isExpanded;
            setIsExpanded(newExpanded);
            // Animate chevron rotation
            react_native_1.Animated.timing(rotateAnim, {
                toValue: newExpanded ? 1 : 0,
                duration: 200,
                useNativeDriver: true,
            }).start();
            // Animate layout
            react_native_1.LayoutAnimation.configureNext({
                duration: 200,
                create: { type: 'easeInEaseOut', property: 'opacity' },
                update: { type: 'easeInEaseOut' },
                delete: { type: 'easeInEaseOut', property: 'opacity' },
            });
        }
        else {
            // Select the kind directly
            onKindChange(kind);
        }
    };
    const chevronRotation = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '90deg'],
    });
    return (<react_native_1.View style={styles.treeContainer}>
      <react_native_1.TouchableOpacity style={[
            styles.treeHeader,
            isKindSelected && styles.treeHeaderSelected,
            rtlStyle(styles.treeHeader)
        ]} onPress={handleHeaderPress} activeOpacity={0.7}>
        <react_native_1.View style={styles.treeHeaderContent}>
          {hasChildren && (<react_native_1.Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
              <MaterialCommunityIcons_1.default name={isRTL ? 'chevron-left' : 'chevron-right'} size={20} color={isKindSelected ? tokens_1.colors.primary : tokens_1.colors.textMuted}/>
            </react_native_1.Animated.View>)}
          
          <react_native_1.Text style={[
            styles.treeTitle,
            isKindSelected && styles.treeTitleSelected
        ]}>
            {title}
          </react_native_1.Text>
          
          {isKindSelected && (<MaterialCommunityIcons_1.default name="check" size={20} color={tokens_1.colors.primary}/>)}
        </react_native_1.View>
      </react_native_1.TouchableOpacity>

      {hasChildren && isExpanded && (<react_native_1.View style={styles.treeContent}>
          {node.children.map((childId) => {
                const childNode = taxonomy[childId];
                if (!childNode)
                    return null;
                return (<CategoryItem key={childId} node={childNode} taxonomy={taxonomy} selection={selection} level={0} onCategorySelect={onCategorySelect}/>);
            })}
        </react_native_1.View>)}
    </react_native_1.View>);
};
exports.CategoryTree = CategoryTree;
const styles = react_native_1.StyleSheet.create({
    treeContainer: {
        marginBottom: tokens_1.spacing.md,
    },
    treeHeader: {
        paddingHorizontal: tokens_1.spacing.lg,
        paddingVertical: tokens_1.spacing.md,
        backgroundColor: tokens_1.colors.bgLight,
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.border,
    },
    treeHeaderSelected: {
        backgroundColor: tokens_1.colors.primaryLight,
        borderBottomColor: tokens_1.colors.primary,
    },
    treeHeaderContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    treeTitle: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
        marginLeft: tokens_1.spacing.sm,
        flex: 1,
        fontWeight: '600',
    },
    treeTitleSelected: {
        color: tokens_1.colors.primary,
    },
    treeContent: {
        backgroundColor: tokens_1.colors.white,
    },
    categoryItem: {
        paddingVertical: tokens_1.spacing.sm,
        paddingRight: tokens_1.spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.borderLight,
    },
    categoryItemSelected: {
        backgroundColor: tokens_1.colors.primaryLight,
        borderBottomColor: tokens_1.colors.primary,
    },
    categoryItemContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    categoryText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.text,
        marginLeft: tokens_1.spacing.sm,
        flex: 1,
    },
    subcategoryText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
    },
    categoryTextSelected: {
        color: tokens_1.colors.primary,
        fontWeight: '600',
    },
});
//# sourceMappingURL=CategoryTree.js.map