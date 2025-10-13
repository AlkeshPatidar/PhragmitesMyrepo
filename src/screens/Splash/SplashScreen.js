import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ActivityIndicator,
  StatusBar,
  ImageBackground,
} from 'react-native'
import { App_Primary_color, darkBlue, white } from '../../common/Colors/colors'
import { apiGet, getItem } from '../../utils/Apis'
import { useLoginCheck } from '../../utils/Context'
import urls from '../../config/urls'
import { useDispatch } from 'react-redux'
import { setUser } from '../../redux/reducer/user'
import { initializeTheme } from "../../redux/actions/themeActions";
import IMG from '../../assets/Images'
import CustomText from '../../components/TextComponent'
import { FONTS_FAMILY } from '../../assets/Fonts'


const { width } = Dimensions.get('window')

const SplashScreen = ({ navigation }) => {
  const { loggedInby, setloggedInby } = useLoginCheck()
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()

  useEffect(() => {
    roleCheck()
    // initializeTheme();

    // setTimeout(()=>{
    //   navigation.navigate('Onboarding')
    // },3000)

  }, [])

  const roleCheck = async () => {
    const UserType = await getItem('UserType')
    const token = await getItem('token')
    console.log('UserType at SPlas', UserType)
    if (token) {
      if (UserType == 'Employee') {
        setloggedInby('Employee')
        getUserProfile(urls.getEmployeProfile, 'Employee')
      } else {
        setloggedInby('Manager')
        getUserProfile(urls.getManagerProfile, 'Manager')
      }
    } else {
      navigation.replace('Onboarding')
    }
  }

  const getUserProfile = async (endPoint, role) => {
    try {
      setLoading(true)
      const response = await apiGet(endPoint)
      dispatch(setUser(JSON.stringify(response?.data)))
      if (role == 'Employee') {
        navigation.replace('EmployeeTab')
      } else {
        navigation.replace('TabNavigationManager')
      }
      setLoading(false)
    } catch (error) {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={white} translucent={false} barStyle={'dark-content'} />
      <View style={{
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10
      }}>
        <Image source={IMG.Logo}
          style={{
            height: 70,
            width: 70
          }}
        />
        <CustomText style={{
          color: darkBlue,
          fontFamily: FONTS_FAMILY.Poppins_Medium,
          fontSize: 20
        }}>PHRAGMITES</CustomText>
      </View>
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: white,
    justifyContent: 'center'

  },
  topSection: {
    flex: 1.2,
    backgroundColor: '#E8443B',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  skipText: {
    alignSelf: 'flex-end',
    color: '#fff',
    marginBottom: 20,
    fontSize: 14,
    fontWeight: '600',
  },
  illustration: {
    width: '100%',
    height: 200,
  },
  dotsContainer: {
    flexDirection: 'row',
    // marginTop: 20,
    gap: 6,
    bottom: 30,
  },
  dot: {
    width: 40,
    height: 5,
    borderRadius: 4,
    backgroundColor: '#fff',
    opacity: 0.5,
  },
  activeDot: {
    width: 16,
    borderRadius: 4,
    opacity: 1,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 25,
    paddingTop: 30,
    // alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    // textAlign: 'center',
    color: '#000',
  },
  highlighted: {
    color: '#E8443B',
  },
  description: {
    // textAlign: 'center',
    fontSize: 14,
    color: '#555',
    marginTop: 15,
    lineHeight: 20,
  },
  button: {
    marginTop: 30,
    backgroundColor: '#E8443B',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
})
