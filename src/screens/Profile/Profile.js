import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  ScrollView,
  SafeAreaView,
} from 'react-native'
import { useSelector } from 'react-redux'
import { App_Primary_color, darkBlue, darkMode25, white } from '../../common/Colors/colors'
import CustomText from '../../components/TextComponent'
import { FONTS_FAMILY } from '../../assets/Fonts'
import { Verified } from '../../assets/SVGs'
import { useLoginCheck } from '../../utils/Context'
import { clearAsyncStorage } from '../../utils/Apis'

import Feather from 'react-native-vector-icons/Feather'

const { width } = Dimensions.get('window')

const ProfileScreen = ({ navigation }) => {
  const { isDarkMode } = useSelector(state => state.theme)
  const { loggedInby, setloggedInby } = useLoginCheck()

  console.log(loggedInby, '++++++++++++=');

  let selector = useSelector(state => state?.user?.userData);
  if (Object.keys(selector).length != 0) {
    selector = JSON.parse(selector);
  }



  // Profile menu items
  const contactItems = [
    {
      id: 1,
      title: selector?.Email,
      icon: '📧',
      iconColor: '#ff8c42'
    },
    {
      id: 2,
      title: 'Taman Anggrek',
      icon: '📍',
      iconColor: '#6366f1'
    }
  ]

  const accountItems = [
    // {
    //   id: 1,
    //   title: 'Personal Data',
    //   icon: '👤',
    //   iconColor: '#ff8c42',
    //   hasArrow: true
    // },
    // {
    //   id: 2,
    //   title: 'Office Assets',
    //   icon: '💼',
    //   iconColor: '#8b5cf6',
    //   hasArrow: true
    // },
    // {
    //   id: 3,
    //   title: 'Payroll & Tax',
    //   icon: '💳',
    //   iconColor: '#6366f1',
    //   hasArrow: true
    // },
    {
      id: 4,
      title: loggedInby == 'Employee' ? 'Order Management' : 'All Employees',
      icon: '💳',
      iconColor: '#6366f1',
      hasArrow: true,
      navigation: loggedInby == 'Manager' ? 'AllEmployees' : 'OrderManagement'
    },

    {
      id: 5,
      title: loggedInby == 'Employee' ? null : 'Tasks',
      icon: '💳',
      iconColor: '#6366f1',
      hasArrow: true,
      navigation: loggedInby == 'Employee' ? null : 'AllTasks',
      isHide: loggedInby == 'Employee' ? true : true
    }

  ]

  const settingsItems = [
    // {
    //   id: 1,
    //   title: 'Change Password',
    //   icon: '⚙️',
    //   iconColor: '#8b5cf6',
    //   hasArrow: true
    // },
    // {
    //   id: 2,
    //   title: 'Versioning',
    //   icon: '⚡',
    //   iconColor: '#6366f1',
    //   hasArrow: true
    // },
    {
      id: 3,
      title: 'FAQ and Help',
      icon: '📋',
      iconColor: '#8b5cf6',
      hasArrow: true,
      navigation: 'FAQHelpScreen'
    },
    {
      id: 4,
      title: 'Logout',
      icon: '🚪',
      iconColor: '#ef4444',
      hasArrow: true
    }
  ]

  const onLogout = async () => {
    await clearAsyncStorage()
    navigation.replace('Login')
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
    },
    header: {
      backgroundColor: App_Primary_color,
      // paddingTop: 60,
      paddingBottom: 80,
      paddingHorizontal: 20,
      borderBottomLeftRadius: 30,
      borderBottomRightRadius: 30,
      alignItems: 'center',
      position: 'relative'
    },
    backButton: {
      position: 'absolute',
      top: 20,
      left: 20,
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: 'white',
      alignItems: 'center',
      justifyContent: 'center'
    },
    backButtonText: {
      fontSize: 30,
      color: 'gray',
      bottom: 5
    },
    headerTitle: {
      fontSize: 20,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: white,
      marginTop: 20
    },
    profileContainer: {
      alignItems: 'center',
      marginTop: -30,
      paddingHorizontal: 20
    },
    profileImageContainer: {
      width: 115,
      height: 116,
      borderRadius: 20,
      backgroundColor: '#a5b4fc',
      alignItems: 'center',
      justifyContent: 'center',
      // marginBottom: 20,
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      bottom: 10
    },
    profileImage: {
      // width: 80,
      height: 80,
      borderRadius: 40
    },
    nameContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      // marginBottom: 8
    },
    userName: {
      fontSize: 18,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: isDarkMode ? white : '#333',
      marginRight: 8
    },
    verifiedIcon: {
      width: 24,
      height: 24,
      backgroundColor: '#4285f4',
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center'
    },
    userRole: {
      fontSize: 11,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: '#4285f4',
      marginBottom: 20
    },
    sectionContainer: {
      paddingHorizontal: 20,
      marginBottom: 30
    },
    sectionTitle: {
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: isDarkMode ? white : '#333',
      marginBottom: 15,
      textTransform: 'uppercase',
      letterSpacing: 1
    },
    menuItem: {
      backgroundColor: isDarkMode ? '#2a2a2a' : white,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 16,
      marginBottom: 8,
      flexDirection: 'row',
      alignItems: 'center',
      elevation: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    menuItemIcon: {
      width: 30,
      height: 30,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 15
    },
    menuItemText: {
      flex: 1,
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: isDarkMode ? white : '#333'
    },
    arrowIcon: {
      fontSize: 16,
      color: isDarkMode ? '#ccc' : '#999'
    },
    contactItem: {
      backgroundColor: '#F4F6F9',
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 16,
      // marginBottom: 8,
      flexDirection: 'row',
      alignItems: 'center',
      elevation: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    }
  })

  const renderContactItem = (item) => (
    <View key={item.id} style={styles.contactItem}>
      <View style={[styles.menuItemIcon, { backgroundColor: `${item.iconColor}20` }]}>
        <Text style={{ fontSize: 20 }}>{item.icon}</Text>
      </View>
      <CustomText style={styles.menuItemText}>
        {item.title}
      </CustomText>
    </View>
  )

  const renderMenuItem = (item) => (
    <>
      {
        !item?.isHide &&
        <TouchableOpacity key={item.id} style={styles.menuItem}
          onPress={() => item?.navigation ? navigation.navigate(item?.navigation) : item?.title == 'Logout' ? onLogout() : null}
        >
          <View style={[styles.menuItemIcon, { backgroundColor: `${item.iconColor}20` }]}>
            <Text style={{ fontSize: 20 }}>{item.icon}</Text>
          </View>
          <CustomText style={styles.menuItemText}>
            {item.title}
          </CustomText>
          {item.hasArrow && (
            <Text style={styles.arrowIcon}>›</Text>
          )}
        </TouchableOpacity>}
    </>
  )

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor={App_Primary_color}
        barStyle="light-content"
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <CustomText style={styles.headerTitle}>
          My Profile
        </CustomText>
      </View>

      <View style={styles.profileContainer}>
        <View style={styles.profileImageContainer}>
          {/* Avatar illustration - you can replace with actual image */}
          <View style={styles.profileImage}>
            <Text style={{ fontSize: 50 }}>👨‍💻</Text>
          </View>
        </View>
        <TouchableOpacity
          style={{
            // position:'absolute',
            // bottom:0, 
            marginVertical: 5
          }}
          onPress={()=>navigation.navigate('EditProfile')}
        >
          <Feather
            name='edit'
            color={darkBlue}
            size={22}

          />
        </TouchableOpacity>

        <View style={styles.nameContainer}>
          <CustomText style={styles.userName}>
            {selector?.Name}
          </CustomText>
          <Verified />
        </View>

        <CustomText style={styles.userRole}>
          {selector?.JobRole}
        </CustomText>

      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section */}

        {/* Contact Section */}
        <View style={styles.sectionContainer}>
          <CustomText style={styles.sectionTitle}>
            CONTACT
          </CustomText>
          {contactItems.map(renderContactItem)}
        </View>

        {/* Account Section */}
        <View style={styles.sectionContainer}>
          <CustomText style={styles.sectionTitle}>
            ACCOUNT
          </CustomText>
          {accountItems.map(renderMenuItem)}
        </View>

        {/* Settings Section */}
        <View style={styles.sectionContainer}>
          <CustomText style={styles.sectionTitle}>
            SETTINGS
          </CustomText>
          {settingsItems.map(renderMenuItem)}
        </View>

        {/* Bottom padding */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileScreen