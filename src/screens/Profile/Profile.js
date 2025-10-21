import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native'
import { Back, BackArrow, EditIcon, ForwordChev } from '../../assets/SVGs'
import { FONTS_FAMILY } from '../../assets/Fonts'
import IMG from '../../assets/Images'
import { App_Primary_color, darkMode25, darkOfPrimary, white } from '../../common/Colors/colors'
import { clearAsyncStorage } from '../../utils/Apis'
import { showError } from '../../utils/helperFunctions'
import { useSelector } from 'react-redux'
import { setEnabled } from 'react-native/Libraries/Performance/Systrace'
import Ionicons from 'react-native-vector-icons/Ionicons'
import LinearGradient from 'react-native-linear-gradient'
import { useLoginCheck } from '../../utils/Context'

const ProfileScreen = ({ navigation }) => {
  const { isDarkMode } = useSelector(state => state.theme)
    const { loggedInby, setloggedInby } = useLoginCheck()
  

  const menuItems = [
    { icon: '💳', title: 'Bank Account', onPress: () => { } },
    // {icon: '📄', title: 'All Attendees', onPress: () => {navigation.navigate('AtedessReq')}},
    { icon: '📋', title: 'Delivery Details', onPress: () => { navigation.navigate('TermsAndConditionsScreen') } },
    { icon: '📊', title: 'Linkes Social Midea', onPress: () => { } },
    { icon: '🔔', title: 'Notification Settings', onPress: () => { } },
    { icon: '🌐', title: 'Influencer Request', onPress: () => {navigation.navigate('CampaignInfluencersScreen') } },

    // {icon: '🌐', title: 'Language Settings', onPress: () => {}},
    // {icon: '📄', title: 'Disclaimer', onPress: () => {}},
    // {icon: '❌', title: 'Cancellation', onPress: () => {}},
    { icon: '🔒', title: 'Terms & Condition', onPress: () => { navigation.navigate('TermsAndConditionsScreen') } },
    { icon: '🔒', title: 'Privacy Policy', onPress: () => { navigation.navigate('PrivacyPolicyScreen') } },
    { icon: '❓', title: 'Support', onPress: () => { navigation.navigate('Support') } },
    { icon: '⚙️', title: 'Settings', onPress: () => { navigation.navigate('Settings') } },

    { icon: 'ℹ️', title: 'About', onPress: () => { navigation.navigate('About') } },
  ]

  let selector = useSelector(state => state?.user?.userData)
  if (Object.keys(selector).length != 0) {
    selector = JSON.parse(selector)
  }

  console.log(selector, 'Selector')

  const onLogout = async () => {
    try {
      await clearAsyncStorage()
      navigation?.replace('Splash1')
    } catch (error) {
      showError('Error while logging out')
    }
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? darkMode25 : 'white',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: App_Primary_color,
      // marginTop: 30,
    },
    backButton: {
      width: 30,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
    },
    backArrow: {
      color: 'white',
      fontSize: 24,
      fontWeight: 'bold',
    },
    headerTitle: {
      color: 'white',
      fontSize: 18,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    settingsButton: {
      width: 30,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
    },
    settingsIcon: {
      fontSize: 20,
    },
    scrollView: {
      flex: 1,
    },
    profileSection: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      paddingBottom: 20,
      backgroundColor: App_Primary_color,
      alignItems: 'center',
    },
    profileImage: {
      width: 60,
      height: 60,
      borderRadius: 40,
      backgroundColor: '#ddd',
    },
    profileInfo: {
      marginLeft: 15,
      flex: 1,
    },
    profileName: {
      color: 'white',
      fontSize: 18,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      // marginBottom: 5,
    },
    profileEmail: {
      color: 'white',
      fontSize: 14,
      opacity: 0.9,
      marginBottom: 10,
    },
    editButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    editIcon: {
      // marginRight: 20,
      // fontSize: 14,
    },
    editText: {
      color: 'white',
      fontSize: 14,
      textDecorationLine: 'underline',
    },
    balanceCard: {
      backgroundColor: 'white',
      marginHorizontal: 20,
      marginTop: -10,
      borderRadius: 15,
      padding: 20,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
      marginBottom: 20,
    },
    balanceHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15,
    },
    dollarIcon: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: '#FFD700',
      alignItems: 'center',
      justifyContent: 'center',
    },
    dollarText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 16,
    },
    viewHistoryButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    viewHistoryText: {
      color: '#E85A4F',
      fontSize: 12,
      marginRight: 5,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    viewHistoryArrow: {
      color: '#E85A4F',
      fontSize: 16,
    },
    balanceAmount: {
      fontSize: 32,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: '#333',
      // marginBottom: 5,
      alignSelf: 'center',
    },
    balanceEquivalent: {
      fontSize: 14,
      color: '#666',
      alignSelf: 'center',
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    menuContainer: {
      backgroundColor: isDarkMode ? darkMode25 : 'white',
      marginHorizontal: 0,
      // borderTopLeftRadius: 20,
      // borderTopRightRadius: 20,
      paddingTop: 10,
      flex: 1,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 14,
      borderBottomWidth: 0.5,
      borderBottomColor: isDarkMode ? 'gray' : '#f0f0f0',
    },
    menuLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    menuIcon: {
      fontSize: 12,
      marginRight: 12,
      width: 25,
    },
    menuTitle: {
      fontSize: 14,
      color: isDarkMode ? white : '#333',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    menuArrow: {
      fontSize: 18,
      color: '#ccc',
    },
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: isDarkMode ? '#777' : '#EDEFF2',
      paddingVertical: 12,
      borderRadius: 8,
      // paddingHorizontal:60,
      marginTop: 10,
      width: '90%',
      alignSelf: 'center',
    },
    logoutIcon: {
      fontSize: 22,
      marginRight: 10,
      color: darkOfPrimary,
      bottom: 2
    },
    logoutText: {
      fontSize: 16,
      color: App_Primary_color,
      fontWeight: '500',
    },
    bottomIndicator: {
      width: 150,
      height: 60,
      // backgroundColor: '#333',
      alignSelf: 'center',
      borderRadius: 2,
      marginTop: 20,
      marginBottom: 10,
    },
  })

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle='light-content'
        backgroundColor={App_Primary_color}
        translucent={false}
      />
      {/* Header */}
      {/* <View style={styles.header}> */}
      <LinearGradient
        colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingVertical: 15,
          // height:100
          // position: 'absolute',
          // left: 0,
          // right: 0,
          // top: 0,
          // bottom: 0,

        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >
          <BackArrow />

        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Text style={styles.settingsIcon}>☀️</Text>
        </TouchableOpacity>
        {/* </View> */}
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        {/* Profile Section */}

        <LinearGradient
          colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            flexDirection: 'row',
            paddingHorizontal: 20,
            paddingBottom: 20,
            // backgroundColor: App_Primary_color,
            alignItems: 'center',
          }}
        >
          {/* <View style={styles.profileSection}> */}
          <Image source={selector?.Image ? { uri: selector?.Image } : IMG.AvatorImage} style={styles.profileImage} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>
              {selector?.FirstName}
              {selector?.LastName}
            </Text>
            <Text style={styles.profileEmail}>{selector?.Email}</Text>
            <TouchableOpacity style={styles.editButton}
              onPress={() => navigation.navigate('EditInfluencerProfileScreen')}>
              <EditIcon />
              <Text style={styles.editText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>
          {/* </View> */}
        </LinearGradient>

        {/* <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <View style={styles.dollarIcon}>
              <Text style={styles.dollarText}>$</Text>
            </View>
            <TouchableOpacity style={styles.viewHistoryButton}>
              <Text style={styles.viewHistoryText}>View History</Text>
              <ForwordChev />
            </TouchableOpacity>
          </View>
          <Text style={styles.balanceAmount}>500.000</Text>
          <Text style={styles.balanceEquivalent}>Equivalent to Rp 500.000</Text>
        </View> */}

        {/* Menu Items */}
        {/* <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}>
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>
              <Ionicons name='chevron-forward' color={isDarkMode ? 'white' : 'black'} size={20} />
            </TouchableOpacity>
            
          ))}
        </View> */}

        <View style={styles.menuContainer}>
  {menuItems.map((item, index) => (
    loggedInby === 'Influencers' && item?.title === 'Influencer Request' ? null : (
      <TouchableOpacity
        key={index}
        style={styles.menuItem}
        onPress={item.onPress}>
        <View style={styles.menuLeft}>
          <Text style={styles.menuIcon}>{item.icon}</Text>
          <Text style={styles.menuTitle}>{item.title}</Text>
        </View>
        <Ionicons name='chevron-forward' color={isDarkMode ? 'white' : 'black'} size={20} />
      </TouchableOpacity>
    )
  ))}
</View>

        {/* Log Out Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutIcon}>⟲</Text>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        {/* Bottom Indicator */}
        <View style={styles.bottomIndicator} />
      </ScrollView>
    </View>
  )
}



export default ProfileScreen
