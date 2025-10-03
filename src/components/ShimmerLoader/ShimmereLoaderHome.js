import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const MetallicShimmer = ({ 
  isDarkMode = false, 
  width: customWidth = '100%', 
  height = 200,
  borderRadius = 12,
  style 
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();

    return () => animation.stop();
  }, []);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  });

  const shimmerColors = isDarkMode 
    ? ['#1a1a1a', '#2d2d2d', '#404040', '#2d2d2d', '#1a1a1a']
    : ['#e0e0e0', '#f0f0f0', '#ffffff', '#f0f0f0', '#e0e0e0'];

  return (
    <View
      style={[
        styles.container,
        {
          width: customWidth,
          height: height,
          borderRadius: borderRadius,
          backgroundColor: isDarkMode ? '#1a1a1a' : '#e0e0e0',
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.shimmer,
          {
            transform: [{ translateX }],
          },
        ]}
      >
        {/* Metallic gradient effect */}
        <View
          style={[
            styles.shimmerGradient,
            {
              backgroundColor: shimmerColors[0],
            },
          ]}
        >
          <View style={[styles.shine, { 
            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.8)' 
          }]} />
          <View style={[styles.shine, styles.shine2, { 
            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.6)' 
          }]} />
          <View style={[styles.shine, styles.shine3, { 
            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.9)' 
          }]} />
        </View>
      </Animated.View>
    </View>
  );
};

// Campaign Card Shimmer
export const CampaignCardShimmer = ({ isDarkMode }) => (
  <View style={[styles.cardShimmer, { 
    backgroundColor: isDarkMode ? '#2a2a2a' : '#fff',
    borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
  }]}>
    {/* Image shimmer */}
    <MetallicShimmer isDarkMode={isDarkMode} height={160} borderRadius={10} />
    
    <View style={styles.cardContent}>
      {/* Title shimmer */}
      <MetallicShimmer isDarkMode={isDarkMode} height={20} width="70%" borderRadius={4} style={{ marginBottom: 8 }} />
      
      {/* Description shimmer */}
      <MetallicShimmer isDarkMode={isDarkMode} height={14} width="90%" borderRadius={4} style={{ marginBottom: 12 }} />
      
      {/* Footer shimmer */}
      <MetallicShimmer isDarkMode={isDarkMode} height={40} width="100%" borderRadius={20} />
    </View>
  </View>
);

// Statistics Card Shimmer
export const StatisticsCardShimmer = ({ isDarkMode }) => (
  <View style={[styles.statsShimmer, {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  }]}>
    <MetallicShimmer isDarkMode={true} height={18} width="40%" borderRadius={4} style={{ marginBottom: 12 }} />
    <MetallicShimmer isDarkMode={true} height={32} width="50%" borderRadius={4} style={{ marginBottom: 16 }} />
    <View style={styles.statsRow}>
      <MetallicShimmer isDarkMode={true} height={12} width={40} borderRadius={4} />
      <MetallicShimmer isDarkMode={true} height={12} width={40} borderRadius={4} />
      <MetallicShimmer isDarkMode={true} height={12} width={40} borderRadius={4} />
      <MetallicShimmer isDarkMode={true} height={12} width={40} borderRadius={4} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  shimmer: {
    width: '200%',
    height: '100%',
    position: 'absolute',
  },
  shimmerGradient: {
    flex: 1,
    position: 'relative',
  },
  shine: {
    position: 'absolute',
    top: 0,
    left: '20%',
    width: '15%',
    height: '100%',
    opacity: 0.5,
    transform: [{ skewX: '-20deg' }],
  },
  shine2: {
    left: '40%',
    width: '20%',
    opacity: 0.8,
  },
  shine3: {
    left: '65%',
    width: '10%',
    opacity: 0.3,
  },
  // Card Shimmer Styles
  cardShimmer: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 0.5,
    marginBottom: 16,
    marginHorizontal: 5,
    padding: 10,
  },
  cardContent: {
    paddingTop: 12,
  },
  // Stats Shimmer Styles
  statsShimmer: {
    borderRadius: 12,
    padding: 16,
    width: '100%',
    height: 112,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default MetallicShimmer;