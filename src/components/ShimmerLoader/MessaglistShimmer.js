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

// Message Card Shimmer Component
export const MessageCardShimmer = ({ isDarkMode }) => (
  <View style={[styles.cardShimmer, { 
    backgroundColor: isDarkMode ? '#555' : 'white',
  }]}>
    <View style={styles.messageCardContent}>
      {/* Left side - Profile image and text */}
      <View style={styles.leftContent}>
        {/* Circular profile image shimmer */}
        <MetallicShimmer 
          isDarkMode={isDarkMode} 
          height={42} 
          width={42}
          borderRadius={21} 
        />
        
        <View style={styles.textContent}>
          {/* Name shimmer */}
          <MetallicShimmer 
            isDarkMode={isDarkMode} 
            height={16} 
            width={120} 
            borderRadius={4} 
            style={styles.nameShimmer} 
          />
          
          {/* Last message shimmer */}
          <MetallicShimmer 
            isDarkMode={isDarkMode} 
            height={14} 
            width={180} 
            borderRadius={4} 
            style={styles.messageShimmer} 
          />
        </View>
      </View>

      {/* Right side - Time shimmer */}
      <MetallicShimmer 
        isDarkMode={isDarkMode} 
        height={12} 
        width={60} 
        borderRadius={4} 
        style={styles.timeShimmer} 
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
  // Message Card Shimmer Styles
  cardShimmer: {
    padding: 12,
    marginTop: 8,
    width: '97%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderRadius: 10,
    margin: 9,
    alignSelf: 'center',
  },
  messageCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  textContent: {
    flex: 1,
  },
  nameShimmer: {
    marginBottom: 6,
  },
  messageShimmer: {
    marginTop: 2,
  },
  timeShimmer: {
    marginLeft: 10,
  },
});

export default MetallicShimmer;