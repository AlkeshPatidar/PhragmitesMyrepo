import React, { useEffect, useRef } from 'react'
import { View, StyleSheet, Animated } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { useSelector } from 'react-redux'

const ShimmerLoader = ({ width = 240, height = 191, borderRadius = 8, style }) => {
  const { isDarkMode } = useSelector(state => state.theme)
  const animatedValue = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      })
    ).start()
  }, [])

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  })

  const shimmerColors = isDarkMode
    ? ['#2a2a2a', '#3a3a3a', '#2a2a2a']
    : ['#e0e0e0', '#f0f0f0', '#e0e0e0']

  return (
    <View
      style={[
        styles.shimmerContainer,
        {
          width,
          height,
          borderRadius,
          backgroundColor: isDarkMode ? '#2a2a2a' : '#e0e0e0',
        },
        style,
      ]}>
      <Animated.View
        style={[
          styles.shimmerWrapper,
          {
            transform: [{ translateX }],
          },
        ]}>
        <LinearGradient
          colors={shimmerColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.shimmerGradient}
        />
      </Animated.View>
    </View>
  )
}

// Card Shimmer for Brand/Offer Cards
export const CardShimmer = () => {
  const { isDarkMode } = useSelector(state => state.theme)

  return (
    <View style={[styles.cardShimmer, { backgroundColor: isDarkMode ? '#333' : 'white' }]}>
      <ShimmerLoader width={220} height={120} borderRadius={10} style={styles.imageShimmer} />
      <View style={styles.textShimmerContainer}>
        <ShimmerLoader width={150} height={16} borderRadius={4} style={styles.titleShimmer} />
        <ShimmerLoader width={100} height={12} borderRadius={4} style={styles.subtitleShimmer} />
      </View>
    </View>
  )
}

// Horizontal Scroll Shimmer
export const HorizontalShimmer = ({ count = 3 }) => {
  return (
    <View style={styles.horizontalShimmer}>
      {[...Array(count)].map((_, index) => (
        <View key={index} style={styles.cardWrapper}>
          <CardShimmer />
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  shimmerContainer: {
    overflow: 'hidden',
  },
  shimmerWrapper: {
    width: '100%',
    height: '100%',
  },
  shimmerGradient: {
    width: '100%',
    height: '100%',
  },
  cardShimmer: {
    height: 191,
    borderRadius: 8,
    overflow: 'hidden',
    width: 240,
    padding: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.05)',
    marginBottom: 5,
  },
  imageShimmer: {
    alignSelf: 'center',
  },
  textShimmerContainer: {
    marginTop: 8,
    paddingLeft: 5,
  },
  titleShimmer: {
    marginBottom: 6,
  },
  subtitleShimmer: {
    marginTop: 2,
  },
  horizontalShimmer: {
    flexDirection: 'row',
    paddingLeft: 16,
  },
  cardWrapper: {
    marginRight: 16,
  },
})

export default ShimmerLoader