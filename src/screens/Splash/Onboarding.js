// import React from 'react'
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Image,
//   Dimensions,
//   StatusBar,
//   ImageBackground,
// } from 'react-native'
// import IMG from '../../assets/Images'
// import { App_Primary_color, darkMode25, white } from '../../common/Colors/colors'
// import { useSelector } from 'react-redux'
// import { CartOnboarding } from '../../assets/SVGs'
// import CustomText from '../../components/TextComponent'
// import { FONTS_FAMILY } from '../../assets/Fonts'
// import SpaceBetweenRow from '../../components/wrapper/spacebetween'
// import CustomButton from '../../components/Button'

// const { width } = Dimensions.get('window')

// const OnboardingScreen = ({ navigation }) => {
//   const { isDarkMode } = useSelector(state => state.theme)


//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: '#fff',
//       alignItems: 'center'
//     },
//     BottomSlide: {
//       backgroundColor: isDarkMode ? darkMode25 : white,
//       height: 255,
//       width: '100%',
//       position: 'absolute',
//       bottom: 0,
//       borderTopLeftRadius: 30,
//       borderTopRightRadius: 30,
//       elevation: 5,
//       padding: 20,
//       alignItems: 'center'

//     }

//   })
//   return (
//     <ImageBackground source={IMG.Onboarding} style={styles.container}>
//       <StatusBar backgroundColor={App_Primary_color} barStyle='light-content' />
//       <View style={styles.BottomSlide}>
//         <View style={{
//           gap: 10,
//           alignItems: 'center',
//           width: '100%'
//         }}>
//           <CustomText style={{
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             fontSize: 20
//           }}>Welcome to Phragmites!</CustomText>
//           <CustomText style={{
//             fontSize: 13,
//             fontFamily: FONTS_FAMILY.Poppins_Regular,

//           }}>Make Smart Decisions! Set clear timelines for projects and celebrate your achievements!</CustomText>
//           <CustomText>dot...</CustomText>
//           <CustomButton
//             title={'Next'}
//             style={{marginTop:40}}
//           />
//         </View>
//       </View>


//     </ImageBackground>
//   )
// }

// export default OnboardingScreen



import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  ImageBackground,
} from 'react-native'
import IMG from '../../assets/Images'
import { App_Primary_color, darkMode25, white } from '../../common/Colors/colors'
import { useSelector } from 'react-redux'
import { CartOnboarding } from '../../assets/SVGs'
import CustomText from '../../components/TextComponent'
import { FONTS_FAMILY } from '../../assets/Fonts'
import SpaceBetweenRow from '../../components/wrapper/spacebetween'
import CustomButton from '../../components/Button'

const { width } = Dimensions.get('window')

const OnboardingScreen = ({ navigation }) => {
  const { isDarkMode } = useSelector(state => state.theme)
  const [currentSlide, setCurrentSlide] = useState(0)

  // Onboarding data
  const onboardingData = [
    {
      id: 1,
      title: "Welcome to Phragmites!",
      description: "Make Smart Decisions! Set clear timelines for projects and celebrate your achievements!",
      image: IMG.Onboarding
    },
    {
      id: 2,
      title: "Track Your Progress",
      description: "Monitor your project milestones and stay on track with intelligent progress tracking!",
      image: IMG.Onboarding // You can change this to different background images
    },
    {
      id: 3,
      title: "Achieve Your Goals",
      description: "Complete tasks efficiently and celebrate every milestone on your journey to success!",
      image: IMG.Onboarding // You can change this to different background images
    }
  ]

  const handleNext = () => {
    if (currentSlide < onboardingData.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      // Navigate to next screen or complete onboarding
      navigation.navigate('Login')
      console.log('Onboarding completed')
    }
  }

  const handleSkip = () => {
    // Navigate to next screen
    // navigation.navigate('YourNextScreen')
    console.log('Onboarding skipped')
  }

  const renderDots = () => {
    return (
      <View style={styles.dotsContainer}>
        {onboardingData.map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: currentSlide === index 
                  ? App_Primary_color 
                  : isDarkMode ? '#666' : '#D3D3D3',
                width: currentSlide === index ? 20 : 8,
              }
            ]}
            onPress={() => setCurrentSlide(index)}
          />
        ))}
      </View>
    )
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center'
    },
    BottomSlide: {
      backgroundColor: isDarkMode ? darkMode25 : white,
      height: 255,
      width: '100%',
      position: 'absolute',
      bottom: 0,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      elevation: 5,
      padding: 20,
      alignItems: 'center'
    },
    dotsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: 10,
      gap: 8
    },
    dot: {
      height: 8,
      borderRadius: 4,
      transition: 'all 0.3s ease'
    },
    skipButton: {
      position: 'absolute',
      top: 50,
      right: 20,
      zIndex: 1
    },
    skipText: {
      color: white,
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_Medium
    }
  })

  return (
    <ImageBackground source={onboardingData[currentSlide].image} style={styles.container}>
      <StatusBar backgroundColor={App_Primary_color} barStyle='light-content' />
      
      {/* Skip button */}
      {/* <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <CustomText style={styles.skipText}>Skip</CustomText>
      </TouchableOpacity> */}

      <View style={styles.BottomSlide}>
        <View style={{
          gap: 10,
          alignItems: 'center',
          width: '100%'
        }}>
          <CustomText style={{
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            fontSize: 20
          }}>
            {onboardingData[currentSlide].title}
          </CustomText>
          
          <CustomText style={{
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            textAlign: 'center'
          }}>
            {onboardingData[currentSlide].description}
          </CustomText>
          
          {/* Dots Indicator */}
          {renderDots()}
          
          <CustomButton
            title={currentSlide === onboardingData.length - 1 ? 'Get Started' : 'Next'}
            style={{ marginTop: 30 }}
            onPress={handleNext}
          />
        </View>
      </View>
    </ImageBackground>
  )
}

export default OnboardingScreen