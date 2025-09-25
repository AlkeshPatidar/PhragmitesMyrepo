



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
import { App_Primary_color, dark33, darkBlue, darkMode25, white } from '../../common/Colors/colors'
import { useSelector } from 'react-redux'
import { CartOnboarding, CheckedCheckBox, EmailIcon, EyeIcon } from '../../assets/SVGs'
import CustomText from '../../components/TextComponent'
import { FONTS_FAMILY } from '../../assets/Fonts'
import SpaceBetweenRow from '../../components/wrapper/spacebetween'
import CustomButton from '../../components/Button'
import CustomInputField from '../../components/wrapper/CustomInput'
import Row from '../../components/wrapper/row'
import { useLoginCheck } from '../../utils/Context'

const { width } = Dimensions.get('window')

const Login = ({ navigation }) => {
  const { isDarkMode } = useSelector(state => state.theme)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [userSelected, setUserSelected] = useState('Employee')
  const { loggedInby, setloggedInby } = useLoginCheck()
  // Onboarding data






  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center'
    },
    BottomSlide: {
      backgroundColor: isDarkMode ? darkMode25 : white,
      height: 470,
      width: '100%',
      position: 'absolute',
      bottom: 0,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      elevation: 5,
      padding: 20,
      alignItems: 'center'
    },
    loginText: {
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      fontSize: 20
    },
    loginSubtext: {
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      fontSize: 14,
      color: isDarkMode ? white : dark33
    }
  })

  return (
    <ImageBackground source={IMG.Onboarding} style={styles.container}>
      <StatusBar backgroundColor={App_Primary_color} barStyle='light-content' />
      <View style={styles.BottomSlide}>
        <CustomText style={styles?.loginText}>Login In</CustomText>
        <CustomText style={styles?.loginSubtext}>Sign in to my account</CustomText>
        <SpaceBetweenRow style={{ gap: 10, marginTop: 20 }}>
          <CustomButton
            style={{
              width: 150,
              backgroundColor: userSelected == 'Employee' ? darkBlue : 'white',
              borderColor: darkBlue,
              borderWidth: 1,
              borderColor: darkBlue,
              height: 32


            }}
            title={'Employee'}
            onPress={() => {
              setUserSelected('Employee')
              setloggedInby('Employee')

            }


            }
            txtColor={{ color: userSelected == 'Employee' ? white : darkBlue }}
          />
          <CustomButton
            style={{

              width: 150,
              backgroundColor: userSelected == 'Manager' ? darkBlue : 'white',
              borderWidth: 1,
              borderColor: darkBlue,
              height: 32
            }}
            title={'Manager'}
            onPress={() => {
              setUserSelected('Manager')
              setloggedInby('Manager')
            }

            }
            txtColor={{ color: userSelected == 'Manager' ? white : darkBlue }}
          />
        </SpaceBetweenRow>
        <View style={{
          marginTop: 30,
          width: '100%'
        }}>
          <CustomInputField
            label={'Email'}
            icon={<EmailIcon />}
            placeholder={'My Email'}

          />
          <CustomInputField
            label={'Password'}
            icon={<EyeIcon />}
            placeholder={'My Password'}
            secureTextEntry={true}
            isPassword={true}


          />
          <SpaceBetweenRow>
            {/* <CustomText></CustomText> */}
            <Row style={{ gap: 10 }}>
              <CheckedCheckBox />
              <CustomText style={{
                fontSize: 14,
                fontFamily: FONTS_FAMILY.Poppins_Regular
              }}>Remember Me</CustomText>
            </Row>
            <TouchableOpacity>
              <CustomText style={{
                fontSize: 14,
                fontFamily: FONTS_FAMILY.Poppins_Regular,
                color: darkBlue
              }}>Forgot Password</CustomText>
            </TouchableOpacity>
          </SpaceBetweenRow>
          <CustomButton
            title={'Log In'}
            style={{ marginTop: 20 }}
            onPress={() => {
              userSelected == 'Employee' ?
                navigation.navigate('EmployeeTab') :
                navigation?.navigate('TabNavigationManager')
            }}
          />
        </View>
        <TouchableOpacity>
          <CustomText style={{
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: darkBlue,
            marginTop: 10
          }}><CustomText style={{
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            // color: black,
            marginTop: 10
          }}>Don’t have an account?</CustomText> Forgot Password</CustomText>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  )
}

export default Login