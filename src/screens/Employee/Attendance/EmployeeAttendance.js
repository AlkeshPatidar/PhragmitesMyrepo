

// import React, { useState, useEffect } from 'react'


// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Dimensions,
//   StatusBar,
//   FlatList,
//   SafeAreaView,
//   ActivityIndicator,
// } from 'react-native'
// import { useSelector } from 'react-redux'
// import { App_Primary_color, darkMode25, white } from '../../../common/Colors/colors'
// import CustomText from '../../../components/TextComponent'
// import { FONTS_FAMILY } from '../../../assets/Fonts'
// import CustomButton from '../../../components/Button'
// import { useIsFocused } from '@react-navigation/native'
// import { apiGet } from '../../../utils/Apis'
// import SpaceBetweenRow from '../../../components/wrapper/spacebetween'
// import ApplyLeaveModal from './ApplyLeaveModel'

// const { width } = Dimensions.get('window')

// const EmployeeAttendanceScreen = ({ navigation }) => {
//   const { isDarkMode } = useSelector(state => state.theme)
//   const [currentTime, setCurrentTime] = useState('08:15')
//   const [attendanceData, setAttendanceData] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [totalHoursToday, setTotalHoursToday] = useState('00:00')
//   const [totalHoursPeriod, setTotalHoursPeriod] = useState('00:00')
//   const [payPeriodStart, setPayPeriodStart] = useState('')
//   const [payPeriodEnd, setPayPeriodEnd] = useState('')
//   const [openApplyLeave, setApplyLeave] = useState(false)

//   const isFocused = useIsFocused()

//   useEffect(() => {
//     fetchAttendanceData()
//   }, [isFocused])

//   const fetchAttendanceData = async () => {
//     try {
//       setLoading(true)
//       const currentDate = new Date()
//       const month = currentDate.getMonth() + 1
//       const year = currentDate.getFullYear()
//       const day = currentDate.getDate()

//       const response = await apiGet(`/api/employee/GetMyCheckInCheckOut?month=${month}&year=${year}&day=${day}`)

//       if (response.statusCode === 200 && response.data) {
//         const formattedData = formatAttendanceData(response.data)
//         setAttendanceData(formattedData)
//         calculateTotalHours(response.data)
//       }
//     } catch (error) {
//       console.error('Error fetching attendance data:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const formatDate = (dateString) => {
//     const date = new Date(dateString)
//     const options = { day: 'numeric', month: 'long', year: 'numeric' }
//     return date.toLocaleDateString('en-US', options)
//   }

//   const calculateWorkingHours = (checkIn, checkOut) => {
//     if (!checkIn || !checkOut) return '00:00:00 hrs'

//     try {
//       const parseTime = (timeStr) => {
//         const [time, period] = timeStr.split(' ')
//         let [hours, minutes] = time.split(':').map(Number)

//         if (period === 'PM' && hours !== 12) hours += 12
//         if (period === 'AM' && hours === 12) hours = 0

//         return hours * 60 + minutes
//       }

//       const checkInMinutes = parseTime(checkIn)
//       const checkOutMinutes = parseTime(checkOut)
//       const totalMinutes = checkOutMinutes - checkInMinutes

//       const hours = Math.floor(totalMinutes / 60)
//       const minutes = totalMinutes % 60

//       return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00 hrs`
//     } catch (error) {
//       return '00:00:00 hrs'
//     }
//   }

//   const calculateTotalHours = (data) => {
//     if (!data || data.length === 0) {
//       setPayPeriodStart('N/A')
//       setPayPeriodEnd('N/A')
//       return
//     }

//     const today = new Date().toISOString().split('T')[0]
//     let todayHours = 0
//     let periodHours = 0

//     // Sort data by date to get first and last date
//     const sortedData = [...data].sort((a, b) => new Date(a.Date) - new Date(b.Date))
//     const firstDate = sortedData[0]?.Date
//     const lastDate = sortedData[sortedData.length - 1]?.Date

//     // Format pay period dates
//     if (firstDate) {
//       const startDate = new Date(firstDate)
//       setPayPeriodStart(`${startDate.getDate()} ${startDate.toLocaleString('default', { month: 'short' })} ${startDate.getFullYear()}`)
//     }
//     if (lastDate) {
//       const endDate = new Date(lastDate)
//       setPayPeriodEnd(`${endDate.getDate()} ${endDate.toLocaleString('default', { month: 'short' })} ${endDate.getFullYear()}`)
//     }

//     data.forEach(record => {
//       if (record.Type === 'Present' && record.CheckIn && record.CheckOut) {
//         const hours = calculateHoursInMinutes(record.CheckIn.Time, record.CheckOut.Time)
//         periodHours += hours

//         if (record.Date === today) {
//           todayHours += hours
//         }
//       }
//     })

//     setTotalHoursToday(formatMinutesToHours(todayHours))
//     setTotalHoursPeriod(formatMinutesToHours(periodHours))
//   }

//   const calculateHoursInMinutes = (checkIn, checkOut) => {
//     try {
//       const parseTime = (timeStr) => {
//         const [time, period] = timeStr.split(' ')
//         let [hours, minutes] = time.split(':').map(Number)

//         if (period === 'PM' && hours !== 12) hours += 12
//         if (period === 'AM' && hours === 12) hours = 0

//         return hours * 60 + minutes
//       }

//       return parseTime(checkOut) - parseTime(checkIn)
//     } catch (error) {
//       return 0
//     }
//   }

//   const formatMinutesToHours = (minutes) => {
//     const hours = Math.floor(minutes / 60)
//     const mins = minutes % 60
//     return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
//   }

//   const formatAttendanceData = (data) => {
//     return data.map((record, index) => {
//       if (record.Type === 'Present') {
//         return {
//           id: record._id || index,
//           date: formatDate(record.Date),
//           totalHours: calculateWorkingHours(record.CheckIn?.Time, record.CheckOut?.Time),
//           clockIn: record.CheckIn?.Time || 'N/A',
//           clockOut: record.CheckOut?.Time || 'N/A',
//           location: record.CheckIn?.Location || 'N/A',
//           type: record.Type
//         }
//       } else if (record.Type === 'Leave') {
//         return {
//           id: record._id || index,
//           date: formatDate(record.Date),
//           totalHours: 'Leave',
//           clockIn: '-',
//           clockOut: '-',
//           leaveReason: record.Leave?.Reason || 'N/A',
//           leaveType: record.Leave?.LeaveType || 'N/A',
//           type: record.Type
//         }
//       }
//       return null
//     }).filter(Boolean)
//   }

//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
//     },
//     orangeHeader: {
//       backgroundColor: App_Primary_color,
//       paddingTop: StatusBar.currentHeight || 44,
//       paddingBottom: 90,
//       paddingHorizontal: 20,
//       borderBottomLeftRadius: 25,
//       borderBottomRightRadius: 25,
//     },
//     headerContent: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       justifyContent: 'space-between',
//     },
//     headerTitle: {
//       fontSize: 20,
//       fontFamily: FONTS_FAMILY.Poppins_Bold,
//       color: white,
//     },
//     headerSubtitle: {
//       fontSize: 13,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: white,
//       opacity: 0.9,
//       marginBottom: 20
//     },
//     clockIcon: {
//       alignItems: 'center',
//       justifyContent: 'center',
//     },
//     workingSummaryCard: {
//       backgroundColor: isDarkMode ? '#2a2a2a' : white,
//       margin: 16,
//       marginTop: -90,
//       borderRadius: 20,
//       padding: 20,
//       elevation: 8,
//       shadowColor: '#000',
//       shadowOffset: { width: 0, height: 4 },
//       shadowOpacity: 0.15,
//       shadowRadius: 8,
//     },
//     cardTitle: {
//       fontSize: 18,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//       color: isDarkMode ? white : '#333',
//     },
//     payPeriod: {
//       fontSize: 12,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: isDarkMode ? '#ccc' : '#666',
//       marginBottom: 16
//     },
//     hoursContainer: {
//       flexDirection: 'row',
//       marginBottom: 17,
//       gap: 8
//     },
//     hoursSection: {
//       flex: 1,
//       alignItems: 'center',
//       paddingVertical: 10,
//       backgroundColor: isDarkMode ? '#333' : '#f8f9fa',
//       borderRadius: 15,
//       borderWidth: 1,
//       borderColor: 'lightgray'
//     },
//     hoursLabel: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       marginBottom: 5
//     },
//     clockIconSmall: {
//       width: 17,
//       height: 17,
//       borderRadius: 8,
//       backgroundColor: isDarkMode ? '#555' : '#ddd',
//       marginRight: 8,
//       alignItems: 'center',
//       justifyContent: 'center'
//     },
//     hoursLabelText: {
//       fontSize: 13,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: isDarkMode ? '#ccc' : '#666'
//     },
//     hoursValue: {
//       fontSize: 20,
//       fontFamily: FONTS_FAMILY.Poppins_Medium,
//       color: isDarkMode ? white : '#333'
//     },
//     attendanceHistory: {
//       flex: 1,
//       paddingHorizontal: 20
//     },
//     attendanceItem: {
//       backgroundColor: isDarkMode ? '#2a2a2a' : white,
//       borderRadius: 16,
//       padding: 20,
//       marginBottom: 15,
//       elevation: 1,
//       shadowColor: '#000',
//       shadowOffset: { width: 0, height: 2 },
//       shadowOpacity: 0.1,
//       shadowRadius: 4,
//     },
//     leaveItem: {
//       backgroundColor: isDarkMode ? '#2a2a2a' : '#fff5f5',
//       borderLeftWidth: 4,
//       borderLeftColor: '#ff6b6b',
//     },
//     dateHeader: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       marginBottom: 15
//     },
//     calendarIcon: {
//       width: 24,
//       height: 24,
//       backgroundColor: '#ff8c42',
//       borderRadius: 6,
//       alignItems: 'center',
//       justifyContent: 'center',
//       marginRight: 10
//     },
//     leaveCalendarIcon: {
//       backgroundColor: '#ff6b6b',
//     },
//     dateText: {
//       fontSize: 13,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//       color: isDarkMode ? white : '#333'
//     },
//     attendanceDetails: {
//       flexDirection: 'row',
//       justifyContent: 'space-between',
//       borderWidth: 0.6,
//       borderRadius: 12,
//       padding: 7,
//       backgroundColor: '#EAECF0',
//       borderColor: 'rgba(192, 190, 192, 0.8)'
//     },
//     leaveDetails: {
//       backgroundColor: '#ffe0e0',
//       borderColor: '#ffcccc',
//     },
//     detailSection: {
//       flex: 1,
//     },
//     detailLabel: {
//       fontSize: 13,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: isDarkMode ? '#ccc' : '#666',
//       marginBottom: 5
//     },
//     detailValue: {
//       fontSize: 14,
//       fontFamily: FONTS_FAMILY.Comfortaa_Medium,
//       color: isDarkMode ? white : '#333'
//     },
//     clockInOutSection: {
//       flex: 1.5,
//       alignItems: 'flex-end'
//     },
//     clockInOutText: {
//       fontSize: 13,
//       fontFamily: FONTS_FAMILY.Comfortaa_Medium,
//       color: isDarkMode ? white : '#333'
//     },
//     divider: {
//       color: isDarkMode ? '#666' : '#999',
//       marginHorizontal: 8,
//       fontSize: 16
//     },
//     loadingContainer: {
//       flex: 1,
//       justifyContent: 'center',
//       alignItems: 'center',
//     },
//     leaveReasonContainer: {
//       marginTop: 10,
//       padding: 10,
//       backgroundColor: isDarkMode ? '#333' : '#fff',
//       borderRadius: 8,
//     },
//     leaveReasonLabel: {
//       fontSize: 12,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: isDarkMode ? '#ccc' : '#666',
//       marginBottom: 3,
//     },
//     leaveReasonText: {
//       fontSize: 13,
//       fontFamily: FONTS_FAMILY.Poppins_Medium,
//       color: isDarkMode ? white : '#333',
//     },
//   })

//   const renderAttendanceItem = ({ item }) => (
//     <View style={[
//       styles.attendanceItem,
//       item.type === 'Leave' && styles.leaveItem
//     ]}>
//       <View style={styles.dateHeader}>
//         <View style={[
//           styles.calendarIcon,
//           item.type === 'Leave' && styles.leaveCalendarIcon
//         ]}>
//           <Text style={{ color: white, fontSize: 12 }}>
//             {item.type === 'Leave' ? '🏖️' : '📅'}
//           </Text>
//         </View>
//         <CustomText style={styles.dateText}>
//           {item.date}
//         </CustomText>
//       </View>

//       {item.type === 'Present' ? (
//         <View style={styles.attendanceDetails}>
//           <View style={styles.detailSection}>
//             <CustomText style={styles.detailLabel}>
//               Total Hours
//             </CustomText>
//             <CustomText style={styles.detailValue}>
//               {item.totalHours}
//             </CustomText>
//           </View>

//           <View style={styles.clockInOutSection}>
//             <CustomText style={styles.detailLabel}>
//               Clock In & Out
//             </CustomText>
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//               <CustomText style={styles.clockInOutText}>
//                 {item.clockIn}
//               </CustomText>
//               <CustomText style={styles.divider}>—</CustomText>
//               <CustomText style={styles.clockInOutText}>
//                 {item.clockOut}
//               </CustomText>
//             </View>
//           </View>
//         </View>
//       ) : (
//         <View style={[styles.attendanceDetails, styles.leaveDetails]}>
//           <View style={styles.detailSection}>
//             <CustomText style={styles.detailLabel}>
//               Leave Type
//             </CustomText>
//             <CustomText style={styles.detailValue}>
//               {item.leaveType}
//             </CustomText>
//           </View>

//           <View style={styles.clockInOutSection}>
//             <CustomText style={styles.detailLabel}>
//               Status
//             </CustomText>
//             <CustomText style={[styles.detailValue, { color: '#ff6b6b' }]}>
//               On Leave
//             </CustomText>
//           </View>
//         </View>
//       )}

//       {item.type === 'Leave' && (
//         <View style={styles.leaveReasonContainer}>
//           <CustomText style={styles.leaveReasonLabel}>
//             Reason:
//           </CustomText>
//           <CustomText style={styles.leaveReasonText}>
//             {item.leaveReason}
//           </CustomText>
//         </View>
//       )}
//     </View>
//   )

//   if (loading) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <StatusBar backgroundColor={App_Primary_color} barStyle="light-content" />
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color={App_Primary_color} />
//           <CustomText style={{ marginTop: 10, color: isDarkMode ? white : '#333' }}>
//             Loading attendance data...
//           </CustomText>
//         </View>
//       </SafeAreaView>
//     )
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar backgroundColor={App_Primary_color} barStyle="light-content" />

//       {/* Orange Header */}
//       <View style={styles.orangeHeader}>
//         <View style={styles.headerContent}>
//           <View style={{ flex: 1 }}>
//             <CustomText style={styles.headerTitle}>
//               Let's Clock-In!
//             </CustomText>
//           </View>
//           <View style={styles.clockIcon}>
//             <Text style={{ fontSize: 30, color: white }}>🕐</Text>
//             <View style={{ position: 'absolute', top: 10, right: -10 }}>
//               <Text style={{ color: white, fontSize: 12 }}>✨</Text>
//             </View>
//             <View style={{ position: 'absolute', top: -5, right: 5 }}>
//               <Text style={{ color: white, fontSize: 8 }}>⭐</Text>
//             </View>
//             <View style={{ position: 'absolute', top: 15, left: -5 }}>
//               <Text style={{ color: white, fontSize: 10 }}>✨</Text>
//             </View>
//           </View>
//         </View>

//         <CustomText style={styles.headerSubtitle}>
//           Don't miss your clock in schedule
//         </CustomText>
//       </View>

//       {/* Working Summary Card */}
//       <View style={styles.workingSummaryCard}>
//         <CustomText style={styles.cardTitle}>
//           Total Working Hour
//         </CustomText>
//         <CustomText style={styles.payPeriod}>
//           Paid Period 1 Oct 2025 - 31 Oct 2025
//         </CustomText>

//         <View style={styles.hoursContainer}>
//           <View style={styles.hoursSection}>
//             <View style={styles.hoursLabel}>
//               <View style={styles.clockIconSmall}>
//                 <Text style={{ fontSize: 10 }}>🕐</Text>
//               </View>
//               <CustomText style={styles.hoursLabelText}>
//                 Today
//               </CustomText>
//             </View>
//             <CustomText style={styles.hoursValue}>
//               {totalHoursToday} Hrs
//             </CustomText>
//           </View>

//           <View style={styles.hoursSection}>
//             <View style={styles.hoursLabel}>
//               <View style={styles.clockIconSmall}>
//                 <Text style={{ fontSize: 10 }}>🕐</Text>
//               </View>
//               <CustomText style={styles.hoursLabelText}>
//                 This Pay Period
//               </CustomText>
//             </View>
//             <CustomText style={styles.hoursValue}>
//               {totalHoursPeriod} Hrs
//             </CustomText>
//           </View>
//         </View>
//         <SpaceBetweenRow>
//           <CustomButton
//             title={"Apply Leave"}
//             onPress={() => setApplyLeave(true)}
//             style={{width:'48%'}}
//           />
//           <CustomButton
//             title={"Clock In Now"}
//             onPress={() => navigation.navigate('ClockIn')}
//             style={{width:'48%'}}

//           />
//         </SpaceBetweenRow>
//       </View>

//       {/* Attendance History */}
//       <FlatList
//         style={styles.attendanceHistory}
//         data={attendanceData}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={renderAttendanceItem}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{ paddingBottom: 20 }}
//         ListEmptyComponent={
//           <View style={{ alignItems: 'center', marginTop: 20 }}>
//             <CustomText style={{ color: isDarkMode ? white : '#666' }}>
//               No attendance records found
//             </CustomText>
//           </View>
//         }
//       />
//       <ApplyLeaveModal
//       visible={openApplyLeave}
//       onSuccess={()=>{
//         setApplyLeave(false)
//         fetchAttendanceData()
//       }}
      
//       />
//       <View style={{ height: 90 }} />
//     </SafeAreaView>
//   )
// }

// export default EmployeeAttendanceScreen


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
import { useIsFocused } from '@react-navigation/native'
import { apiGet } from '../../../utils/Apis'
import SpaceBetweenRow from '../../../components/wrapper/spacebetween'
import ApplyLeaveModal from './ApplyLeaveModel'
import AttendanceScreenShimmer from '../../../components/Skeleton/AttendancescreenShimmer'

const { width } = Dimensions.get('window')

const EmployeeAttendanceScreen = ({ navigation }) => {
  const { isDarkMode } = useSelector(state => state.theme)
  const [currentTime, setCurrentTime] = useState('08:15')
  const [attendanceData, setAttendanceData] = useState([])
  const [loading, setLoading] = useState(true)
  const [totalHoursToday, setTotalHoursToday] = useState('00:00')
  const [totalHoursPeriod, setTotalHoursPeriod] = useState('00:00')
  const [payPeriodStart, setPayPeriodStart] = useState('')
  const [payPeriodEnd, setPayPeriodEnd] = useState('')
  const [openApplyLeave, setApplyLeave] = useState(false)

  const isFocused = useIsFocused()

  useEffect(() => {
    fetchAttendanceData()
  }, [isFocused])

  const fetchAttendanceData = async () => {
    try {
      setLoading(true)
      const currentDate = new Date()
      const month = currentDate.getMonth() + 1
      const year = currentDate.getFullYear()
      const day = currentDate.getDate()

      const response = await apiGet(`/api/employee/GetMyCheckInCheckOut?month=${month}&year=${year}&day=${day}`)

      if (response.statusCode === 200 && response.data) {
        const formattedData = formatAttendanceData(response.data)
        setAttendanceData(formattedData)
        calculateTotalHours(response.data)
      }
    } catch (error) {
      console.error('Error fetching attendance data:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const options = { day: 'numeric', month: 'long', year: 'numeric' }
    return date.toLocaleDateString('en-US', options)
  }

  const calculateWorkingHours = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return '00:00:00 hrs'

    try {
      const parseTime = (timeStr) => {
        const [time, period] = timeStr.split(' ')
        let [hours, minutes] = time.split(':').map(Number)

        if (period === 'PM' && hours !== 12) hours += 12
        if (period === 'AM' && hours === 12) hours = 0

        return hours * 60 + minutes
      }

      const checkInMinutes = parseTime(checkIn)
      const checkOutMinutes = parseTime(checkOut)
      const totalMinutes = checkOutMinutes - checkInMinutes

      const hours = Math.floor(totalMinutes / 60)
      const minutes = totalMinutes % 60

      return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00 hrs`
    } catch (error) {
      return '00:00:00 hrs'
    }
  }

  const calculateTotalHours = (data) => {
    if (!data || data.length === 0) {
      setPayPeriodStart('N/A')
      setPayPeriodEnd('N/A')
      return
    }

    const today = new Date().toISOString().split('T')[0]
    let todayHours = 0
    let periodHours = 0

    // Sort data by date to get first and last date
    const sortedData = [...data].sort((a, b) => new Date(a.Date) - new Date(b.Date))
    const firstDate = sortedData[0]?.Date
    const lastDate = sortedData[sortedData.length - 1]?.Date

    // Format pay period dates
    if (firstDate) {
      const startDate = new Date(firstDate)
      setPayPeriodStart(`${startDate.getDate()} ${startDate.toLocaleString('default', { month: 'short' })} ${startDate.getFullYear()}`)
    }
    if (lastDate) {
      const endDate = new Date(lastDate)
      setPayPeriodEnd(`${endDate.getDate()} ${endDate.toLocaleString('default', { month: 'short' })} ${endDate.getFullYear()}`)
    }

    data.forEach(record => {
      if (record.Type === 'Present' && record.CheckIn && record.CheckOut) {
        const hours = calculateHoursInMinutes(record.CheckIn.Time, record.CheckOut.Time)
        periodHours += hours

        if (record.Date === today) {
          todayHours += hours
        }
      }
    })

    setTotalHoursToday(formatMinutesToHours(todayHours))
    setTotalHoursPeriod(formatMinutesToHours(periodHours))
  }

  const calculateHoursInMinutes = (checkIn, checkOut) => {
    try {
      const parseTime = (timeStr) => {
        const [time, period] = timeStr.split(' ')
        let [hours, minutes] = time.split(':').map(Number)

        if (period === 'PM' && hours !== 12) hours += 12
        if (period === 'AM' && hours === 12) hours = 0

        return hours * 60 + minutes
      }

      return parseTime(checkOut) - parseTime(checkIn)
    } catch (error) {
      return 0
    }
  }

  const formatMinutesToHours = (minutes) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
  }

  const formatAttendanceData = (data) => {
    return data.map((record, index) => {
      if (record.Type === 'Present') {
        return {
          id: record._id || index,
          date: formatDate(record.Date),
          totalHours: calculateWorkingHours(record.CheckIn?.Time, record.CheckOut?.Time),
          clockIn: record.CheckIn?.Time || 'N/A',
          clockOut: record.CheckOut?.Time || 'N/A',
          location: record.CheckIn?.Location || 'N/A',
          type: record.Type
        }
      } else if (record.Type === 'Leave') {
        return {
          id: record._id || index,
          date: formatDate(record.Date),
          totalHours: 'Leave',
          clockIn: '-',
          clockOut: '-',
          leaveReason: record.Leave?.Reason || 'N/A',
          leaveType: record.Leave?.LeaveType || 'N/A',
          type: record.Type
        }
      }
      return null
    }).filter(Boolean)
  }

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
    },
    headerTitle: {
      fontSize: 20,
      fontFamily: FONTS_FAMILY.Poppins_Bold,
      color: white,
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
      gap: 8
    },
    hoursSection: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 10,
      backgroundColor: isDarkMode ? '#333' : '#f8f9fa',
      borderRadius: 15,
      borderWidth: 1,
      borderColor: 'lightgray'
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
    leaveItem: {
      backgroundColor: isDarkMode ? '#2a2a2a' : '#fff5f5',
      borderLeftWidth: 4,
      borderLeftColor: '#ff6b6b',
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
    leaveCalendarIcon: {
      backgroundColor: '#ff6b6b',
    },
    dateText: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: isDarkMode ? white : '#333'
    },
    attendanceDetails: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderWidth: 0.6,
      borderRadius: 12,
      padding: 7,
      backgroundColor: '#EAECF0',
      borderColor: 'rgba(192, 190, 192, 0.8)'
    },
    leaveDetails: {
      backgroundColor: '#ffe0e0',
      borderColor: '#ffcccc',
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
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    leaveReasonContainer: {
      marginTop: 10,
      padding: 10,
      backgroundColor: isDarkMode ? '#333' : '#fff',
      borderRadius: 8,
    },
    leaveReasonLabel: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#ccc' : '#666',
      marginBottom: 3,
    },
    leaveReasonText: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: isDarkMode ? white : '#333',
    },
  })

  const renderAttendanceItem = ({ item }) => (
    <View style={[
      styles.attendanceItem,
      item.type === 'Leave' && styles.leaveItem
    ]}>
      <View style={styles.dateHeader}>
        <View style={[
          styles.calendarIcon,
          item.type === 'Leave' && styles.leaveCalendarIcon
        ]}>
          <Text style={{ color: white, fontSize: 12 }}>
            {item.type === 'Leave' ? '🏖️' : '📅'}
          </Text>
        </View>
        <CustomText style={styles.dateText}>
          {item.date}
        </CustomText>
      </View>

      {item.type === 'Present' ? (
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
      ) : (
        <View style={[styles.attendanceDetails, styles.leaveDetails]}>
          <View style={styles.detailSection}>
            <CustomText style={styles.detailLabel}>
              Leave Type
            </CustomText>
            <CustomText style={styles.detailValue}>
              {item.leaveType}
            </CustomText>
          </View>

          <View style={styles.clockInOutSection}>
            <CustomText style={styles.detailLabel}>
              Status
            </CustomText>
            <CustomText style={[styles.detailValue, { color: '#ff6b6b' }]}>
              On Leave
            </CustomText>
          </View>
        </View>
      )}

      {item.type === 'Leave' && (
        <View style={styles.leaveReasonContainer}>
          <CustomText style={styles.leaveReasonLabel}>
            Reason:
          </CustomText>
          <CustomText style={styles.leaveReasonText}>
            {item.leaveReason}
          </CustomText>
        </View>
      )}
    </View>
  )

  if (loading) {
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
        
        <AttendanceScreenShimmer />
      </SafeAreaView>
    )
  }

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
          Paid Period 1 Oct 2025 - 31 Oct 2025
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
              {totalHoursToday} Hrs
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
              {totalHoursPeriod} Hrs
            </CustomText>
          </View>
        </View>
        <SpaceBetweenRow>
          <CustomButton
            title={"Apply Leave"}
            onPress={() => setApplyLeave(true)}
            style={{width:'48%'}}
          />
          <CustomButton
            title={"Clock In Now"}
            onPress={() => navigation.navigate('ClockIn')}
            style={{width:'48%'}}

          />
        </SpaceBetweenRow>
      </View>

      {/* Attendance History */}
      <FlatList
        style={styles.attendanceHistory}
        data={attendanceData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderAttendanceItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 20 }}>
            <CustomText style={{ color: isDarkMode ? white : '#666' }}>
              No attendance records found
            </CustomText>
          </View>
        }
      />
      <ApplyLeaveModal
        visible={openApplyLeave}
        onSuccess={()=>{
          setApplyLeave(false)
          fetchAttendanceData()
        }}
        onClose={()=>setApplyLeave(false)}
      />
      <View style={{ height: 90 }} />
    </SafeAreaView>
  )
}

export default EmployeeAttendanceScreen