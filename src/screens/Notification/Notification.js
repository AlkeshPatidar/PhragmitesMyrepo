// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   StatusBar,
// } from 'react-native';
// import { FONTS_FAMILY } from '../../assets/Fonts';
// import { App_Primary_color, darkMode25, font_gray, white } from '../../common/Colors/colors';
// import CustomText from '../../components/TextComponent';
// import { useSelector } from 'react-redux';
// import CommonSimpleHeader from '../../components/CommonSImpleHeader';
// import { NotificationPageIcon } from '../../assets/SVGs';
// import { apiGet } from '../../utils/Apis';
// import urls from '../../config/urls';
// import useLoader from '../../utils/LoaderHook';
// import { useLoginCheck } from '../../utils/Context';
// import NotificationShimmer from '../../components/Skeleton/NotificationShimmer';

// const Notification = ({ navigation }) => {
//   const { isDarkMode } = useSelector(state => state.theme);
//   const { showLoader, hideLoader } = useLoader();
//   const { loggedInby, setloggedInby } = useLoginCheck();
//   const [notification, setNotification] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchNotification();
//   }, []);

//   const fetchNotification = async () => {
//     try {
//       setLoading(true);
//       const response = await apiGet(
//         loggedInby == 'Employee' 
//           ? urls?.getEmployeeNotification 
//           : urls?.getManagerNotification
//       );
//       if (response?.data) {
//         console.log('+++++++++++++++', response?.data);
        
//         setNotification(response.data);
//       }
//       setLoading(false);
//     } catch (error) {
//       setLoading(false);
//       console.error('Error fetching notifications:', error);
//     }
//   };

//   // Helper function to format date/time
//   const formatTime = (dateString) => {
//     const date = new Date(dateString);
//     const hours = date.getHours().toString().padStart(2, '0');
//     const minutes = date.getMinutes().toString().padStart(2, '0');
//     return `${hours}:${minutes}`;
//   };

//   // Helper function to get icon based on notification type
//   const getIconForNotification = (heading) => {
//     if (heading.toLowerCase().includes('task')) {
//       return { icon: '📋', bg: '#E8E5FF' };
//     } else if (heading.toLowerCase().includes('expense')) {
//       return { icon: '✅', bg: '#E8F5E8' };
//     } else if (heading.toLowerCase().includes('meeting')) {
//       return { icon: '👥', bg: '#E5F3FF' };
//     } else if (heading.toLowerCase().includes('leave')) {
//       return { icon: '🏖️', bg: '#FFF4E5' };
//     } else {
//       return { icon: '🔔', bg: '#F3F4F6' };
//     }
//   };

//   const NotificationCard = ({ item }) => {
//     const iconData = getIconForNotification(item.Heading);
    
//     return (
//       <TouchableOpacity style={styles.notificationCard}>
//         <View style={styles.cardContent}>
//           <NotificationPageIcon />

//           <View style={styles.contentContainer}>
//             <View style={styles.headerRow}>
//               <CustomText style={styles.notificationTitle} numberOfLines={1}>
//                 {item.Heading}
//               </CustomText>
//               <CustomText style={styles.timeText}>
//                 {formatTime(item.createdAt)}
//               </CustomText>
//             </View>

//             <CustomText style={styles.notificationDescription} numberOfLines={3}>
//               {item.Text}
//             </CustomText>
//           </View>
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: isDarkMode ? darkMode25 : '#F8F9FA',
//     },
//     contentContainer: {
//       flex: 1,
//       paddingHorizontal: 16,
//       paddingTop: 8,
//     },
//     notificationCard: {
//       backgroundColor: isDarkMode ? '#333' : white,
//       borderRadius: 12,
//       marginBottom: 12,
//       padding: 10,
//       shadowColor: '#000',
//       shadowOffset: { width: 0, height: 2 },
//       shadowOpacity: 0.05,
//       shadowRadius: 8,
//       elevation: 2,
//     },
//     cardContent: {
//       flexDirection: 'row',
//       alignItems: 'flex-start',
//       gap: 12,
//     },
//     iconContainer: {
//       width: 40,
//       height: 40,
//       borderRadius: 20,
//       justifyContent: 'center',
//       alignItems: 'center',
//       marginTop: 2,
//     },
//     iconText: {
//       fontSize: 18,
//     },
//     contentContainer: {
//       flex: 1,
//     },
//     headerRow: {
//       flexDirection: 'row',
//       justifyContent: 'space-between',
//       alignItems: 'flex-start',
//       marginBottom: 6,
//     },
//     notificationTitle: {
//       fontSize: 14,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//       color: isDarkMode ? white : '#1F2937',
//       flex: 1,
//       marginRight: 8,
//     },
//     timeText: {
//       fontSize: 12,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: isDarkMode ? '#9CA3AF' : '#6B7280',
//     },
//     notificationDescription: {
//       fontSize: 12,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: isDarkMode ? '#D1D5DB' : '#6B7280',
//       lineHeight: 18,
//     },
//     emptyContainer: {
//       flex: 1,
//       justifyContent: 'center',
//       alignItems: 'center',
//       paddingHorizontal: 32,
//     },
//     emptyIcon: {
//       fontSize: 64,
//       marginBottom: 16,
//     },
//     emptyTitle: {
//       fontSize: 18,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//       color: isDarkMode ? white : '#1F2937',
//       marginBottom: 8,
//       textAlign: 'center',
//     },
//     emptyDescription: {
//       fontSize: 14,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: isDarkMode ? '#9CA3AF' : '#6B7280',
//       textAlign: 'center',
//       lineHeight: 20,
//     },
//   });

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar 
//         backgroundColor={white} 
//         barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
//       />

//       <CommonSimpleHeader 
//         title="Notification"
//         navigation={navigation}
//       />

//       {loading ? (
//         <NotificationShimmer />
//       ) : (
//         <ScrollView
//           style={styles.contentContainer}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{ paddingBottom: 20 }}
//         >
//           {notification?.length > 0 ? (
//             notification?.map((item) => (
//               <NotificationCard key={item._id} item={item} />
//             ))
//           ) : (
//             <View style={styles.emptyContainer}>
//               <Text style={styles.emptyIcon}>🔔</Text>
//               <CustomText style={styles.emptyTitle}>
//                 No Notifications
//               </CustomText>
//               <CustomText style={styles.emptyDescription}>
//                 You're all caught up! New notifications will appear here when they arrive.
//               </CustomText>
//             </View>
//           )}
//         </ScrollView>
//       )}
//     </SafeAreaView>
//   );
// };

// export default Notification;

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { FONTS_FAMILY } from '../../assets/Fonts';
import { App_Primary_color, darkMode25, font_gray, white } from '../../common/Colors/colors';
import CustomText from '../../components/TextComponent';
import { useSelector } from 'react-redux';
import CommonSimpleHeader from '../../components/CommonSImpleHeader';
import { NotificationPageIcon } from '../../assets/SVGs';
import { apiGet, apiPut } from '../../utils/Apis';
import urls from '../../config/urls';
import useLoader from '../../utils/LoaderHook';
import { useLoginCheck } from '../../utils/Context';
import NotificationShimmer from '../../components/Skeleton/NotificationShimmer';

const Notification = ({ navigation }) => {
  const { isDarkMode } = useSelector(state => state.theme);
  const { showLoader, hideLoader } = useLoader();
  const { loggedInby, setloggedInby } = useLoginCheck();
  const [notification, setNotification] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotification();
  }, []);

  const fetchNotification = async () => {
    try {
      setLoading(true);
      const response = await apiGet(
        loggedInby == 'Employee' 
          ? urls?.getEmployeeNotification 
          : urls?.getManagerNotification
      );
      if (response?.data) {
        console.log('+++++++++++++++', response?.data);
        
        setNotification(response.data);
        
        // Mark unread notifications as read
        markNotificationsAsRead(response.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Error fetching notifications:', error);
    }
  };

  const markNotificationsAsRead = async (notifications) => {
    try {
      // Filter notifications where IsRead is false and extract their IDs
      const unreadIds = notifications
        .filter(item => item.IsRead === false)
        .map(item => item._id);

      // If there are unread notifications, mark them as read
      if (unreadIds.length > 0) {
        console.log('Marking as read:', unreadIds);
        
        const response = await apiPut(
          loggedInby == 'Employee'
            ? urls?.MarkEmployeeNotificationsAsRead
            : urls?.MarkNotificationsAsRead,
          { ids: unreadIds }
        );
        
        console.log('Mark as read response:', response);
      }
    } catch (error) {
      console.error('Error marking notifications as read:', error);
    }
  };

  // Helper function to format date/time
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  // Helper function to get icon based on notification type
  const getIconForNotification = (heading) => {
    if (heading.toLowerCase().includes('task')) {
      return { icon: '📋', bg: '#E8E5FF' };
    } else if (heading.toLowerCase().includes('expense')) {
      return { icon: '✅', bg: '#E8F5E8' };
    } else if (heading.toLowerCase().includes('meeting')) {
      return { icon: '👥', bg: '#E5F3FF' };
    } else if (heading.toLowerCase().includes('leave')) {
      return { icon: '🏖️', bg: '#FFF4E5' };
    } else {
      return { icon: '🔔', bg: '#F3F4F6' };
    }
  };

  const NotificationCard = ({ item }) => {
    const iconData = getIconForNotification(item.Heading);
    
    return (
      <TouchableOpacity style={styles.notificationCard}>
        <View style={styles.cardContent}>
          <NotificationPageIcon />

          <View style={styles.contentContainer}>
            <View style={styles.headerRow}>
              <CustomText style={styles.notificationTitle} numberOfLines={1}>
                {item.Heading}
              </CustomText>
              <CustomText style={styles.timeText}>
                {formatTime(item.createdAt)}
              </CustomText>
            </View>

            <CustomText style={styles.notificationDescription} numberOfLines={3}>
              {item.Text}
            </CustomText>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? darkMode25 : '#F8F9FA',
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 8,
    },
    notificationCard: {
      backgroundColor: isDarkMode ? '#333' : white,
      borderRadius: 12,
      marginBottom: 12,
      padding: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    cardContent: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 2,
    },
    iconText: {
      fontSize: 18,
    },
    contentContainer: {
      flex: 1,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 6,
    },
    notificationTitle: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: isDarkMode ? white : '#1F2937',
      flex: 1,
      marginRight: 8,
    },
    timeText: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#9CA3AF' : '#6B7280',
    },
    notificationDescription: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#D1D5DB' : '#6B7280',
      lineHeight: 18,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
    },
    emptyIcon: {
      fontSize: 64,
      marginBottom: 16,
    },
    emptyTitle: {
      fontSize: 18,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: isDarkMode ? white : '#1F2937',
      marginBottom: 8,
      textAlign: 'center',
    },
    emptyDescription: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#9CA3AF' : '#6B7280',
      textAlign: 'center',
      lineHeight: 20,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        backgroundColor={white} 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
      />

      <CommonSimpleHeader 
        title="Notification"
        navigation={navigation}
      />

      {loading ? (
        <NotificationShimmer />
      ) : (
        <ScrollView
          style={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {notification?.length > 0 ? (
            notification?.map((item) => (
              <NotificationCard key={item._id} item={item} />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🔔</Text>
              <CustomText style={styles.emptyTitle}>
                No Notifications
              </CustomText>
              <CustomText style={styles.emptyDescription}>
                You're all caught up! New notifications will appear here when they arrive.
              </CustomText>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default Notification;