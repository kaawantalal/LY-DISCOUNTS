import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { colors, radius, spacing, elevation } from '../theme/tokens';

const { width } = Dimensions.get('window');
const cardWidth = width - (spacing.md * 2);

// Shimmer animation hook
const useShimmer = () => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();

    return () => animation.stop();
  }, [shimmerAnim]);

  return shimmerAnim;
};

// Skeleton line component
const SkeletonLine: React.FC<{ width: number | string; height: number; style?: any }> = ({
  width: lineWidth,
  height,
  style,
}) => {
  const shimmerAnim = useShimmer();

  return (
    <View style={[styles.skeletonLine, { width: lineWidth, height }, style]}>
      <Animated.View
        style={[
          styles.shimmer,
          {
            opacity: shimmerAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.3, 0.7],
            }),
          },
        ]}
      />
    </View>
  );
};

// Card skeleton component
export const CardSkeleton: React.FC<{ style?: any }> = ({ style }) => {
  return (
    <View style={[styles.cardSkeleton, style]}>
      {/* Image skeleton */}
      <View style={styles.imageSkeleton}>
        <SkeletonLine width="100%" height={200} />
      </View>
      
      {/* Content skeleton */}
      <View style={styles.contentSkeleton}>
        <SkeletonLine width="80%" height={20} style={styles.titleSkeleton} />
        <SkeletonLine width="60%" height={16} style={styles.subtitleSkeleton} />
        
        <View style={styles.footerSkeleton}>
          <View style={styles.metaSkeleton}>
            <SkeletonLine width={60} height={14} />
            <SkeletonLine width={40} height={14} />
          </View>
          <View style={styles.actionsSkeleton}>
            <SkeletonLine width={24} height={24} />
            <SkeletonLine width={24} height={24} />
          </View>
        </View>
      </View>
    </View>
  );
};

// List skeleton component
export const ListSkeleton: React.FC<{ count?: number; style?: any }> = ({
  count = 5,
  style,
}) => {
  return (
    <View style={[styles.listSkeleton, style]}>
      {Array.from({ length: count }, (_, index) => (
        <CardSkeleton key={index} style={styles.listItemSkeleton} />
      ))}
    </View>
  );
};

// Category chips skeleton
export const CategorySkeleton: React.FC<{ style?: any }> = ({ style }) => {
  return (
    <View style={[styles.categorySkeleton, style]}>
      {Array.from({ length: 5 }, (_, index) => (
        <View key={index} style={styles.categoryChipSkeleton}>
          <SkeletonLine width={60} height={32} />
        </View>
      ))}
    </View>
  );
};

// Header skeleton
export const HeaderSkeleton: React.FC<{ style?: any }> = ({ style }) => {
  return (
    <View style={[styles.headerSkeleton, style]}>
      <SkeletonLine width={100} height={24} />
      <SkeletonLine width={200} height={40} />
      <SkeletonLine width={24} height={24} />
    </View>
  );
};

const styles = StyleSheet.create({
  skeletonLine: {
    backgroundColor: colors.bgLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.white,
  },
  cardSkeleton: {
    width: cardWidth,
    backgroundColor: colors.white,
    borderRadius: radius,
    marginBottom: spacing.md,
    ...elevation.low,
    shadowColor: colors.shadow,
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
    borderTopLeftRadius: radius,
    borderTopRightRadius: radius,
    overflow: 'hidden',
  },
  contentSkeleton: {
    padding: spacing.md,
  },
  titleSkeleton: {
    marginBottom: spacing.sm,
  },
  subtitleSkeleton: {
    marginBottom: spacing.md,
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
    paddingHorizontal: spacing.md,
  },
  listItemSkeleton: {
    marginBottom: spacing.md,
  },
  categorySkeleton: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  categoryChipSkeleton: {
    marginRight: spacing.sm,
  },
  headerSkeleton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
});
