import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  FlatList,
  SafeAreaView,
} from 'react-native'
import { useSelector } from 'react-redux'
import { App_Primary_color, darkMode25, white } from '../../../common/Colors/colors'
import CustomText from '../../../components/TextComponent'
import { FONTS_FAMILY } from '../../../assets/Fonts'
import CustomButton from '../../../components/Button'

const { width } = Dimensions.get('window')

const EmployeeAttendanceScreen = ({ navigation }) => {
  const { isDarkMode } = useSelector(state => state.theme)
  const [currentTime, setCurrentTime] = useState('08:15')

  // Attendance data
  const attendanceData = [
    {
      id: 1,
      date: '27 September 2024',
      totalHours: '08:00:00 hrs',
      clockIn: '09:00 AM',
      clockOut: '05:00 PM'
    },
    {
      id: 2,
      date: '26 September 2024',
      totalHours: '08:00:00 hrs',
      clockIn: '09:00 AM',
      clockOut: '05:00 PM'
    },
    {
      id: 3,
      date: '25 September 2024',
      totalHours: '08:00:00 hrs',
      clockIn: '09:00 AM',
      clockOut: '05:00 PM'
    }
  ]

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
    },
    orangeHeader: {
      backgroundColor: App_Primary_color,
      paddingTop: StatusBar.currentHeight || 44,
      paddingBottom: 90,
      paddingHorizontal: 20,
      borderBottomLeftRadius: 25,
      borderBottomRightRadius: 25,
    },
  
  
    headerContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    //   marginBottom: 20
    },
    headerTitle: {
      fontSize: 20,
      fontFamily: FONTS_FAMILY.Poppins_Bold,
      color: white,
    //   flex: 1
    },
    headerSubtitle: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: white,
      opacity: 0.9,
      marginBottom: 20
    },
    clockIcon: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    workingSummaryCard: {
      backgroundColor: isDarkMode ? '#2a2a2a' : white,
      margin: 16,
      marginTop: -90,
      borderRadius: 20,
      padding: 20,
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
    },
    cardTitle: {
      fontSize: 18,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: isDarkMode ? white : '#333',
    //   marginBottom: 5
    },
    payPeriod: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#ccc' : '#666',
      marginBottom: 16
    },
    hoursContainer: {
      flexDirection: 'row',
      marginBottom: 17,
      gap:8
    },
    hoursSection: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 10,
      backgroundColor: isDarkMode ? '#333' : '#f8f9fa',
      borderRadius: 15,
    //   marginHorizontal: 5,
      borderWidth:1,
      borderColor:'lightgray'

    },
    hoursLabel: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5
    },
    clockIconSmall: {
      width: 17,
      height: 17,
      borderRadius: 8,
      backgroundColor: isDarkMode ? '#555' : '#ddd',
      marginRight: 8,
      alignItems: 'center',
      justifyContent: 'center'
    },
    hoursLabelText: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#ccc' : '#666'
    },
    hoursValue: {
      fontSize: 20,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: isDarkMode ? white : '#333'
    },
    clockInButton: {
      backgroundColor: '#1976d2',
      paddingVertical: 18,
      borderRadius: 50,
      alignItems: 'center',
      justifyContent: 'center'
    },
    clockInText: {
      fontSize: 18,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: white
    },
    attendanceHistory: {
      flex: 1,
      paddingHorizontal: 20
    },
    attendanceItem: {
      backgroundColor: isDarkMode ? '#2a2a2a' : white,
      borderRadius: 16,
      padding: 20,
      marginBottom: 15,
      elevation: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    dateHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15
    },
    calendarIcon: {
      width: 24,
      height: 24,
      backgroundColor: '#ff8c42',
      borderRadius: 6,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10
    },
    dateText: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: isDarkMode ? white : '#333'
    },
    attendanceDetails: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderWidth:0.6,
      borderRadius:12,
      padding:7,
      backgroundColor:'#EAECF0',
      borderColor:'rgba(192, 190, 192, 0.8)'
    },
    detailSection: {
      flex: 1,
    },
    detailLabel: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#ccc' : '#666',
      marginBottom: 5
    },
    detailValue: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Comfortaa_Medium,
      color: isDarkMode ? white : '#333'
    },
    clockInOutSection: {
      flex: 1.5,
      alignItems: 'flex-end'
    },
    clockInOutText: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Comfortaa_Medium,
      color: isDarkMode ? white : '#333'
    },
    divider: {
      color: isDarkMode ? '#666' : '#999',
      marginHorizontal: 8,
      fontSize: 16
    }
  })

  const renderAttendanceItem = ({ item }) => (
    <View style={styles.attendanceItem}>
      <View style={styles.dateHeader}>
        <View style={styles.calendarIcon}>
          <Text style={{ color: white, fontSize: 12 }}>📅</Text>
        </View>
        <CustomText style={styles.dateText}>
          {item.date}
        </CustomText>
      </View>
      
      <View style={styles.attendanceDetails}>
        <View style={styles.detailSection}>
          <CustomText style={styles.detailLabel}>
            Total Hours
          </CustomText>
          <CustomText style={styles.detailValue}>
            {item.totalHours}
          </CustomText>
        </View>
        
        <View style={styles.clockInOutSection}>
          <CustomText style={styles.detailLabel}>
            Clock In & Out
          </CustomText>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomText style={styles.clockInOutText}>
              {item.clockIn}
            </CustomText>
            <CustomText style={styles.divider}>—</CustomText>
            <CustomText style={styles.clockInOutText}>
              {item.clockOut}
            </CustomText>
          </View>
        </View>
      </View>
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={App_Primary_color} barStyle="light-content" />
      
      {/* Orange Header */}
      <View style={styles.orangeHeader}>
        <View style={styles.headerContent}>
          <View style={{ flex: 1 }}>
            <CustomText style={styles.headerTitle}>
              Let's Clock-In!
            </CustomText>
          </View>
          <View style={styles.clockIcon}>
            <Text style={{ fontSize: 30, color: white }}>🕐</Text>
            <View style={{ position: 'absolute', top: 10, right: -10 }}>
              <Text style={{ color: white, fontSize: 12 }}>✨</Text>
            </View>
            <View style={{ position: 'absolute', top: -5, right: 5 }}>
              <Text style={{ color: white, fontSize: 8 }}>⭐</Text>
            </View>
            <View style={{ position: 'absolute', top: 15, left: -5 }}>
              <Text style={{ color: white, fontSize: 10 }}>✨</Text>
            </View>
          </View>
        </View>
        
        <CustomText style={styles.headerSubtitle}>
          Don't miss your clock in schedule
        </CustomText>
      </View>

      {/* Working Summary Card */}
      <View style={styles.workingSummaryCard}>
        <CustomText style={styles.cardTitle}>
          Total Working Hour
        </CustomText>
        <CustomText style={styles.payPeriod}>
          Paid Period 1 Sept 2024 - 30 Sept 2024
        </CustomText>
        
        <View style={styles.hoursContainer}>
          <View style={styles.hoursSection}>
            <View style={styles.hoursLabel}>
              <View style={styles.clockIconSmall}>
                <Text style={{ fontSize: 10 }}>🕐</Text>
              </View>
              <CustomText style={styles.hoursLabelText}>
                Today
              </CustomText>
            </View>
            <CustomText style={styles.hoursValue}>
              00:00 Hrs
            </CustomText>
          </View>
          
          <View style={styles.hoursSection}>
            <View style={styles.hoursLabel}>
              <View style={styles.clockIconSmall}>
                <Text style={{ fontSize: 10 }}>🕐</Text>
              </View>
              <CustomText style={styles.hoursLabelText}>
                This Pay Period
              </CustomText>
            </View>
            <CustomText style={styles.hoursValue}>
              32:00 Hrs
            </CustomText>
          </View>
        </View>
        <CustomButton
        title={"Clock In Now"}
onPress={()=>navigation.navigate('ClockIn')}
        />
      </View>

      {/* Attendance History */}
      <FlatList
        style={styles.attendanceHistory}
        data={attendanceData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderAttendanceItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  )
}

export default EmployeeAttendanceScreen