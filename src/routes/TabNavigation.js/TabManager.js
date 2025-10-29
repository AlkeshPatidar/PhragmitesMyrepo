import * as React from 'react'
import { useState, useEffect } from 'react'
import { Keyboard, Dimensions, View, Image } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
import CustomText from '../../components/TextComponent'
import color, { App_Primary_color, darkBlue } from '../../common/Colors/colors'
import { FONTS_FAMILY } from '../../assets/Fonts'
import IMG from '../../assets/Images'

import { useSelector } from 'react-redux'
import EmployeeHomeScreen from '../../screens/Employee/Home/EmployeeHome'
import EmployeeAttendanceScreen from '../../screens/Employee/Attendance/EmployeeAttendance'
import EmployeeTaskAssigned from '../../screens/Employee/EmployeeTaskAssigned/EmployeeTaskAssigned'
import ReportsScreen from '../../screens/Employee/EmployeeReport/EmployeeReport'
import ProfileScreen from '../../screens/Profile/Profile'
import ManagerHomeScreen from '../../screens/Manager/ManagerHome/ManagerHome'
import ManagerTaskAssigned from '../../screens/Manager/ManagerTask/ManagerTaskt'
import ManagerAttendanceScreen from '../../screens/Manager/ManagerAttendance/ManagerAttendance'


const Tab = createBottomTabNavigator()

function TabNavigationManager() {
  const [keyboardVisible, setKeyboardVisible] = useState(false)
  const { isDarkMode } = useSelector(state => state.theme)


  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true)
      },
    )
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false)
      },
    )

    return () => {
      keyboardDidShowListener.remove()
      keyboardDidHideListener.remove()
    }
  }, [])

  return (
    <Tab.Navigator
      initialRouteName='Home'
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: verticalScale(0),
          borderRadius: moderateScale(0),
          height: verticalScale(68),
          justifyContent: 'center',
          alignItems: 'center',
          elevation: 20,
          shadowColor: '#000',
          paddingHorizontal: 20,
          backgroundColor: isDarkMode ? '#444' : 'white',
          display: keyboardVisible ? 'none' : 'flex', // Hide tab bar when keyboard is open
        },
      }}>
      <Tab.Screen
        name='Home'
        component={ManagerHomeScreen}
        options={{
          tabBarLabel: () => <></>,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Image
                  source={IMG.TabHome}
                  style={{
                    height: 25,
                    width: 25,

                    // bottom:30
                    tintColor: darkBlue,

                  }}
                />
                <View style={{ height: 2, width: 10, backgroundColor: darkBlue }} />


              </View>
            ) : (
              <View>
                <Image
                  source={IMG.TabHome}
                  style={{
                    height: 25,
                    width: 25,
                    tintColor: isDarkMode ? 'white' : '#6B7280',
                  }}
                />

              </View>
            ),
        }}
      />
      {/* <Tab.Screen
        name='attance'
        component={ManagerAttendanceScreen}
        options={{
          tabBarLabel: () => <></>,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Image
                  source={IMG.TabAttendance}
                  style={{
                    height: 25,
                    width: 25,
                    // borderBottomWidth:1
                    // bottom:30
                    // tintColor: darkBlue,

                  }}
                />
                <View style={{ height: 2, width: 10, backgroundColor: darkBlue }} />

              </View>
            ) : (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Image
                  source={IMG.TabAttendance}
                  style={{
                    height: 25,
                    width: 25,
                    // tintColor: darkBlue,
                  }}
                />


              </View>
            ),
        }}
      /> */}
      {/* <Tab.Screen
        name='Task'
        component={ManagerTaskAssigned}
        options={{
          tabBarLabel: () => <></>,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Image
                  source={IMG.TabTask}
                  style={{
                    height: 25,
                    width: 25,
                    borderBottomWidth: 1
                    // bottom:30
                    // tintColor: da,

                  }}
                />
                <View style={{ height: 2, width: 10, backgroundColor: darkBlue }} />

              </View>
            ) : (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Image
                  source={IMG.TabTask}
                  style={{
                    height: 25,
                    width: 25,
                    tintColor: '#6B7280',

                    // tintColor: isDarkMode ? 'white' : '#6B7280'
                  }}
                />

              </View>
            ),
        }}
      /> */}

      {/* <Tab.Screen
        name='Report'
        component={ReportsScreen}
        options={{
          tabBarLabel: () => <></>,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,

                }}>
                <Image
                  source={IMG.TabReport}
                  style={{
                    height: 25,
                    width: 25,

                    tintColor: darkBlue,
                    // bottom:30
                  }}
                />
                <View style={{ height: 2, width: 10, backgroundColor: darkBlue }} />
              </View>
            ) : (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Image
                  source={IMG.TabReport}
                  style={{
                    height: 25,
                    width: 25,
                    // tintColor: isDarkMode ? 'white' : '#6B7280'

                  }}
                />

              </View>
            ),
        }}
      /> */}

      <Tab.Screen
        name='Profile'
        component={ProfileScreen}
        options={{
          tabBarLabel: () => <></>,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Image
                  source={IMG.TabLast}
                  style={{
                    height: 25,
                    width: 25,

                    tintColor: darkBlue,
                    // bottom:30
                  }}
                />
                <View style={{ height: 2, width: 10, backgroundColor: darkBlue }} />

              </View>
            ) : (
              <View
                style={{
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Image
                  source={IMG.TabLast}
                  style={{
                    height: 25,
                    width: 25,
                    // tintColor: isDarkMode ? 'white' : '#6B7280'
                  }}
                />

              </View>
            ),
        }}
      />
    </Tab.Navigator>
  )
}

export default TabNavigationManager
