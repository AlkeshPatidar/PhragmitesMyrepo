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
        <View style={styles.shimmerGradient}>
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

// Influencer Card Shimmer Component
export const InfluencerCardShimmer = ({ isDarkMode }) => (
  <View style={[styles.cardShimmer, { 
    backgroundColor: isDarkMode ? '#333' : 'white',
    borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
  }]}>
    {/* Profile Image shimmer (circular) */}
    <View style={styles.imageShimmerContainer}>
      <MetallicShimmer 
        isDarkMode={isDarkMode} 
        height={70} 
        width={70}
        borderRadius={35} 
        style={styles.profileImageShimmer}
      />
    </View>
    
    <View style={styles.cardContentShimmer}>
      {/* Name shimmer */}
      <MetallicShimmer 
        isDarkMode={isDarkMode} 
        height={18} 
        width="80%" 
        borderRadius={4} 
        style={styles.nameShimmer} 
      />
      
      {/* Category shimmer */}
      <MetallicShimmer 
        isDarkMode={isDarkMode} 
        height={14} 
        width="90%" 
        borderRadius={4} 
        style={styles.categoryShimmer} 
      />
      
      {/* Status badge shimmer */}
      <MetallicShimmer 
        isDarkMode={isDarkMode} 
        height={24} 
        width={60} 
        borderRadius={19} 
        style={styles.statusShimmer} 
      />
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
    borderRadius: 7,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 0.5,
    marginBottom: 5,
  },
  imageShimmerContainer: {
    marginBottom: 12,
    alignItems: 'center',
  },
  profileImageShimmer: {
    alignSelf: 'center',
  },
  cardContentShimmer: {
    alignItems: 'center',
    width: '100%',
  },
  nameShimmer: {
    marginBottom: 8,
    alignSelf: 'center',
  },
  categoryShimmer: {
    marginBottom: 12,
    alignSelf: 'center',
  },
  statusShimmer: {
    alignSelf: 'center',
  },
});

export default MetallicShimmer;