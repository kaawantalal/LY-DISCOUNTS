import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme/tokens';

interface LYDiscountsLogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  style?: any;
}

export const LYDiscountsLogo: React.FC<LYDiscountsLogoProps> = ({
  size = 'medium',
  showText = true,
  style,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: { width: 32, height: 32 },
          tag: { width: 24, height: 30 },
          percentage: { fontSize: 8 },
          smile: { width: 12, height: 6 },
          hole: { width: 4, height: 4 },
          text: { fontSize: 14, marginLeft: 8 },
        };
      case 'large':
        return {
          container: { width: 80, height: 80 },
          tag: { width: 60, height: 75 },
          percentage: { fontSize: 20 },
          smile: { width: 30, height: 15 },
          hole: { width: 10, height: 10 },
          text: { fontSize: 24, marginLeft: 16 },
        };
      default: // medium
        return {
          container: { width: 48, height: 48 },
          tag: { width: 36, height: 45 },
          percentage: { fontSize: 12 },
          smile: { width: 18, height: 9 },
          hole: { width: 6, height: 6 },
          text: { fontSize: 18, marginLeft: 12 },
        };
    }
  };

  const sizeStyles = getSizeStyles();

  const renderPriceTag = () => (
    <View style={[styles.tagContainer, sizeStyles.tag]}>
      {/* Blue gradient price tag background */}
      <View style={[styles.priceTag, sizeStyles.tag]}>
        {/* White hole at the top */}
        <View style={[styles.hole, sizeStyles.hole]} />
        
        {/* Orange-red percentage symbol (eyes) */}
        <View style={styles.percentageContainer}>
          <Text style={[styles.percentage, sizeStyles.percentage]}>%</Text>
        </View>
        
        {/* Yellow smiling mouth */}
        <View style={[styles.smile, sizeStyles.smile]} />
      </View>
    </View>
  );

  const renderText = () => {
    if (!showText) return null;
    
    return (
      <View style={styles.textContainer}>
        <Text style={[styles.logoText, sizeStyles.text]}>LY</Text>
        <Text style={[styles.logoSubtext, { fontSize: sizeStyles.text.fontSize * 0.7 }]}>Discounts</Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, sizeStyles.container, style]}>
      {renderPriceTag()}
      {renderText()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagContainer: {
    position: 'relative',
  },
  priceTag: {
    backgroundColor: '#1A73E8', // Trust Blue
    borderRadius: 8,
    position: 'relative',
    // Create the price tag shape with a slight taper
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  hole: {
    position: 'absolute',
    top: 4,
    left: '50%',
    marginLeft: -3, // Half of width to center
    backgroundColor: colors.white,
    borderRadius: 50,
  },
  percentageContainer: {
    position: 'absolute',
    top: 8,
    left: 4,
  },
  percentage: {
    color: '#FF3B30', // Orange-red
    fontWeight: 'bold',
    textAlign: 'center',
  },
  smile: {
    position: 'absolute',
    bottom: 8,
    left: '50%',
    marginLeft: -9, // Half of width to center
    height: 4,
    backgroundColor: '#F9A825', // Joy Yellow
    borderRadius: 2,
    // Create curved smile effect
    transform: [{ scaleY: 0.5 }],
  },
  textContainer: {
    marginLeft: 12,
  },
  logoText: {
    ...typography.h2,
    color: '#1A73E8', // Trust Blue
    fontWeight: 'bold',
    lineHeight: 20,
  },
  logoSubtext: {
    ...typography.body,
    color: '#1A73E8', // Trust Blue
    fontWeight: 'normal',
    lineHeight: 16,
  },
});
