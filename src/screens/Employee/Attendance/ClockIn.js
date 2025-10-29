// import React, { useState, useEffect } from "react";
// import { 
//     ImageBackground, 
//     StatusBar, 
//     StyleSheet, 
//     TouchableOpacity, 
//     View, 
//     Dimensions,
//     Alert 
// } from "react-native";
// import IMG from "../../../assets/Images";
// import Row from "../../../components/wrapper/row";
// import { ArrowBack } from "../../../assets/SVGs";
// import CustomText from "../../../components/TextComponent";
// import { FONTS_FAMILY } from "../../../assets/Fonts";
// import CustomButton from "../../../components/Button";
// import { white, App_Primary_color } from "../../../common/Colors/colors";

// const { width, height } = Dimensions.get('window');

// const ClockIn = ({ navigation }) => {
//     const [currentTime, setCurrentTime] = useState(new Date());

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrentTime(new Date());
//         }, 1000);

//         return () => clearInterval(timer);
//     }, []);

//     const formatTime = (date) => {
//         return date.toLocaleTimeString('en-US', { 
//             hour12: false, 
//             hour: '2-digit', 
//             minute: '2-digit' 
//         });
//     };

//     const formatDate = (date) => {
//         return date.toLocaleDateString('en-GB', {
//             day: '2-digit',
//             month: 'long',
//             year: 'numeric'
//         });
//     };

//     const handleClockIn = () => {
//         Alert.alert(
//             "Clock In",
//             "Are you sure you want to clock in?",
//             [
//                 { text: "Cancel", style: "cancel" },
//                 { text: "Confirm", onPress: () => console.log("Clocked In!") }
//             ]
//         );
//     };

//     return (
//         <ImageBackground style={styles.container} source={IMG.MapImage}>
//             <StatusBar translucent backgroundColor={'transparent'} barStyle={'dark-content'} />
            
//             {/* Header */}
//             <Row style={styles.header}>
//                 <TouchableOpacity onPress={() => navigation.goBack()}>
//                     <ArrowBack />
//                 </TouchableOpacity>
//                 <CustomText style={styles.headerTitle}>Clock In Area</CustomText>
//             </Row>

//             {/* Clock In Area Circle */}
//             <View style={styles.clockInAreaContainer}>
//                 <View style={styles.outerCircle}>
//                     <View style={styles.innerCircle}>
//                         {/* User Avatar */}
//                         <View style={styles.avatar}>
//                             <View style={styles.avatarInner}>
//                                 <CustomText style={styles.avatarText}>👨‍💼</CustomText>
//                             </View>
//                         </View>
//                     </View>
//                 </View>
//             </View>

//             {/* Bottom Sheet */}
//             <View style={styles.bottomSheet}>
//                 {/* Success Message */}
//                 <View style={styles.successCard}>
//                     <View style={styles.successContent}>
//                         <View style={styles.successTextContainer}>
//                             <CustomText style={styles.successTitle}>
//                                 You are in the clock-in area!
//                             </CustomText>
//                             <CustomText style={styles.successSubtitle}>
//                                 Now you can press clock in in this area
//                             </CustomText>
//                         </View>
//                         <View style={styles.successIcon}>
//                             <CustomText style={styles.clockIcon}>⏰</CustomText>
//                             <View style={styles.sparkles}>
//                                 <CustomText style={styles.sparkle}>✨</CustomText>
//                                 <CustomText style={styles.sparkle}>⭐</CustomText>
//                                 <CustomText style={styles.sparkle}>✨</CustomText>
//                             </View>
//                         </View>
//                     </View>
//                 </View>

//                 {/* My Profile Section */}
//                 <View style={styles.profileSection}>
//                     <CustomText style={styles.sectionTitle}>MY PROFILE</CustomText>
                    
//                     <View style={styles.profileCard}>
//                         <View style={styles.profileAvatar}>
//                             <CustomText style={styles.profileAvatarText}>👨‍💼</CustomText>
//                         </View>
//                         <View style={styles.profileInfo}>
//                             <Row style={styles.profileNameRow}>
//                                 <CustomText style={styles.profileName}>Tonald Drump</CustomText>
//                                 <View style={styles.verificationBadge}>
//                                     <CustomText style={styles.checkMark}>✓</CustomText>
//                                 </View>
//                             </Row>
//                             <CustomText style={styles.profileDate}>
//                                 {formatDate(currentTime)}
//                             </CustomText>
//                             <Row style={styles.locationRow}>
//                                 <CustomText style={styles.locationIcon}>📍</CustomText>
//                                 <CustomText style={styles.locationText}>
//                                     Lat 45.43534 Long 97897.576
//                                 </CustomText>
//                             </Row>
//                         </View>
//                     </View>
//                 </View>

//                 {/* Schedule Section */}
//                 <View style={styles.scheduleSection}>
//                     <CustomText style={styles.sectionTitle}>SCHEDULE</CustomText>
                    
//                     <Row style={styles.scheduleRow}>
//                         <View style={styles.scheduleItem}>
//                             <CustomText style={styles.scheduleLabel}>CLOCK IN</CustomText>
//                             <CustomText style={styles.scheduleTime}>09:00</CustomText>
//                         </View>
//                         <View style={styles.scheduleItem}>
//                             <CustomText style={styles.scheduleLabel}>CLOCK OUT</CustomText>
//                             <CustomText style={styles.scheduleTime}>05:00</CustomText>
//                         </View>
//                     </Row>
//                 </View>

//                 {/* Clock In Button */}
//                 <View style={styles.buttonContainer}>
//                     <CustomButton
//                         title="Clock In"
//                         onPress={handleClockIn}
//                         style={styles.clockInButton}
//                         textStyle={styles.clockInButtonText}
//                     />
//                 </View>
//             </View>
//         </ImageBackground>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1
//     },
//     header: {
//         paddingHorizontal: 30,
//         marginTop: 40,
//         gap: 60,
//         alignItems: 'center'
//     },
//     headerTitle: {
//         fontSize: 18,
//         fontFamily: FONTS_FAMILY.Poppins_Medium,
//         color: '#1F2937'
//     },
//     clockInAreaContainer: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         paddingBottom: 400
//     },
//     outerCircle: {
//         width: 200,
//         height: 200,
//         borderRadius: 140,
//         backgroundColor: 'rgba(139, 92, 246, 0.1)',
//         borderWidth: 2,
//         borderColor: '#8B5CF6',
//         justifyContent: 'center',
//         alignItems: 'center' 
//     },
//     innerCircle: {
//         width: 80,
//         height: 80,
//         borderRadius: 40,
//         backgroundColor: '#8B5CF6',
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     avatar: {
//         width: 60,
//         height: 60,
//         borderRadius: 30,
//         backgroundColor: white,
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     avatarInner: {
//         width: 50,
//         height: 50,
//         borderRadius: 25,
//         backgroundColor: '#F3E8FF',
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     avatarText: {
//         fontSize: 20
//     },
//     bottomSheet: {
//         backgroundColor: white,
//         height: 420,
//         bottom: 0,
//         position: 'absolute',
//         width: '100%',
//         borderTopLeftRadius: 20,
//         borderTopRightRadius: 20,
//         paddingHorizontal: 20,
//         paddingTop: 20,
//         elevation: 10,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: -2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 10
//     },
//     successCard: {
//         backgroundColor: '#FB923C',
//         borderRadius: 16,
//         padding: 16,
//         marginBottom: 20
//     },
//     successContent: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between'
//     },
//     successTextContainer: {
//         flex: 1
//     },
//     successTitle: {
//         fontSize: 14,
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//         color: white,
//         marginBottom: 4
//     },
//     successSubtitle: {
//         fontSize: 12,
//         fontFamily: FONTS_FAMILY.Poppins_Regular,
//         color: white,
//         opacity: 0.9
//     },
//     successIcon: {
//         position: 'relative',
//         alignItems: 'center'
//     },
//     clockIcon: {
//         fontSize: 32
//     },
//     sparkles: {
//         position: 'absolute',
//         top: -10,
//         right: -20,
//         flexDirection: 'row',
//         gap: 5
//     },
//     sparkle: {
//         fontSize: 12
//     },
//     profileSection: {
//         marginBottom: 20
//     },
//     sectionTitle: {
//         fontSize: 12,
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//         color: '#6B7280',
//         marginBottom: 12,
//         letterSpacing: 0.5
//     },
//     profileCard: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 15
//     },
//     profileAvatar: {
//         width: 50,
//         height: 50,
//         borderRadius: 30,
//         backgroundColor: '#F3E8FF',
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     profileAvatarText: {
//         fontSize: 24
//     },
//     profileInfo: {
//         flex: 1
//     },
//     profileNameRow: {
//         alignItems: 'center',
//         gap: 8,
//         marginBottom: 4
//     },
//     profileName: {
//         fontSize: 14,
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//         color: '#1F2937'
//     },
//     verificationBadge: {
//         width: 20,
//         height: 20,
//         borderRadius: 10,
//         backgroundColor: '#8B5CF6',
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     checkMark: {
//         fontSize: 12,
//         color: white,
//         fontWeight: 'bold'
//     },
//     profileDate: {
//         fontSize: 10,
//         fontFamily: FONTS_FAMILY.Poppins_Regular,
//         color: '#8B5CF6',
//         // marginBottom: 4
//     },
//     locationRow: {
//         alignItems: 'center',
//         gap: 4
//     },
//     locationIcon: {
//         fontSize: 12
//     },
//     locationText: {
//         fontSize: 10,
//         fontFamily: FONTS_FAMILY.Poppins_Regular,
//         color: '#6B7280'
//     },
//     scheduleSection: {
//         marginBottom: 30
//     },
//     scheduleRow: {
//         justifyContent: 'space-between',
//         paddingHorizontal: 20
//     },
//     scheduleItem: {
//         alignItems: 'center'
//     },
//     scheduleLabel: {
//         fontSize: 12,
//         fontFamily: FONTS_FAMILY.Poppins_Medium,
//         color: '#6B7280',
//         marginBottom: 8
//     },
//     scheduleTime: {
//         fontSize: 20,
//         fontFamily: FONTS_FAMILY.Comfortaa_SemiBold,
//         color: '#1F2937'
//     },
//     buttonContainer: {
//         paddingBottom: 0
//     },
//     clockInButton: {
//         backgroundColor: '#1E40AF',
//         borderRadius: 25,
//         // height: 50
//     },
//     clockInButtonText: {
//         fontSize: 16,
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold
//     }
// });

// export default ClockIn;


// import React, { useState, useEffect } from "react";
// import { 
//     ImageBackground, 
//     StatusBar, 
//     StyleSheet, 
//     TouchableOpacity, 
//     View, 
//     Dimensions,
//     Alert,
//     ActivityIndicator
// } from "react-native";
// import IMG from "../../../assets/Images";
// import Row from "../../../components/wrapper/row";
// import { ArrowBack } from "../../../assets/SVGs";
// import CustomText from "../../../components/TextComponent";
// import { FONTS_FAMILY } from "../../../assets/Fonts";
// import CustomButton from "../../../components/Button";
// import { white, App_Primary_color } from "../../../common/Colors/colors";
// import { apiPost } from "../../../utils/Apis";
// import { ToastMsg } from "../../../utils/helperFunctions";

// const { width, height } = Dimensions.get('window');

// const ClockIn = ({ navigation }) => {
//     const [currentTime, setCurrentTime] = useState(new Date());
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrentTime(new Date());
//         }, 1000);

//         return () => clearInterval(timer);
//     }, []);

//     const formatTime = (date) => {
//         return date.toLocaleTimeString('en-US', { 
//             hour12: false, 
//             hour: '2-digit', 
//             minute: '2-digit' 
//         });
//     };

//     const formatTime12Hour = (date) => {
//         return date.toLocaleTimeString('en-US', { 
//             hour12: true, 
//             hour: '2-digit', 
//             minute: '2-digit'
//         });
//     };

//     const formatDate = (date) => {
//         return date.toLocaleDateString('en-GB', {
//             day: '2-digit',
//             month: 'long',
//             year: 'numeric'
//         });
//     };

//     const getClockOutTime = () => {
//         const clockOutDate = new Date(currentTime);
//         clockOutDate.setHours(clockOutDate.getHours() + 8);
//         return formatTime12Hour(clockOutDate);
//     };

//     const handleClockIn = async () => {
//         Alert.alert(
//             "Clock In",
//             "Are you sure you want to clock in?",
//             [
//                 { text: "Cancel", style: "cancel" },
//                 { 
//                     text: "Confirm", 
//                     onPress: async () => {
//                         try {
//                             setLoading(true);
                            
//                             const today = new Date();
//                             const formattedDate = today.toISOString().split('T')[0];
//                             const currentTimeFormatted = formatTime12Hour(currentTime);
                            
//                             const payload = {
//                                 "Date": formattedDate,
//                                 "CheckIn": {
//                                     "Location": "Office Gate A",
//                                     "latitude": "23.4567",
//                                     "longitude": "72.6789",
//                                     "Time": currentTimeFormatted
//                                 }
//                             };

//                             console.log('Clock In Payload:', payload);
                            
//                             const response = await apiPost('/api/employee/AddCheckIn', payload);
                            
//                             if (response.statusCode === 200 || response.statusCode === 201) {
//                                 // Alert.alert(
//                                 //     "Success",
//                                 //     "You have successfully clocked in!",
//                                 //     [
//                                 //         { 
//                                 //             text: "OK", 
//                                 //             onPress: () => navigation.goBack() 
//                                 //         }
//                                 //     ]
//                                 // );
//                                 ToastMsg("You have successfully clocked in!");
//                                 navigation.goBack();
//                             } else {
//                                ToastMsg("Error", response.message || "Failed to clock in. Please try again.");
//                             }
//                         } catch (error) {
//                             console.error('Clock In Error:', error);
//                            ToastMsg(error?.message || "An unexpected error occurred. Please try again.");
//                         } finally {
//                             setLoading(false);
//                         }
//                     }
//                 }
//             ]
//         );
//     };

//     return (
//         <ImageBackground style={styles.container} source={IMG.MapImage}>
//             <StatusBar translucent backgroundColor={'transparent'} barStyle={'dark-content'} />
            
//             {/* Header */}
//             <Row style={styles.header}>
//                 <TouchableOpacity onPress={() => navigation.goBack()}>
//                     <ArrowBack />
//                 </TouchableOpacity>
//                 <CustomText style={styles.headerTitle}>Clock In Area</CustomText>
//             </Row>

//             {/* Clock In Area Circle */}
//             <View style={styles.clockInAreaContainer}>
//                 <View style={styles.outerCircle}>
//                     <View style={styles.innerCircle}>
//                         {/* User Avatar */}
//                         <View style={styles.avatar}>
//                             <View style={styles.avatarInner}>
//                                 <CustomText style={styles.avatarText}>👨‍💼</CustomText>
//                             </View>
//                         </View>
//                     </View>
//                 </View>
//             </View>

//             {/* Bottom Sheet */}
//             <View style={styles.bottomSheet}>
//                 {/* Success Message */}
//                 <View style={styles.successCard}>
//                     <View style={styles.successContent}>
//                         <View style={styles.successTextContainer}>
//                             <CustomText style={styles.successTitle}>
//                                 You are in the clock-in area!
//                             </CustomText>
//                             <CustomText style={styles.successSubtitle}>
//                                 Now you can press clock in in this area
//                             </CustomText>
//                         </View>
//                         <View style={styles.successIcon}>
//                             <CustomText style={styles.clockIcon}>⏰</CustomText>
//                             <View style={styles.sparkles}>
//                                 <CustomText style={styles.sparkle}>✨</CustomText>
//                                 <CustomText style={styles.sparkle}>⭐</CustomText>
//                                 <CustomText style={styles.sparkle}>✨</CustomText>
//                             </View>
//                         </View>
//                     </View>
//                 </View>

//                 {/* My Profile Section */}
//                 <View style={styles.profileSection}>
//                     <CustomText style={styles.sectionTitle}>MY PROFILE</CustomText>
                    
//                     <View style={styles.profileCard}>
//                         <View style={styles.profileAvatar}>
//                             <CustomText style={styles.profileAvatarText}>👨‍💼</CustomText>
//                         </View>
//                         <View style={styles.profileInfo}>
//                             <Row style={styles.profileNameRow}>
//                                 <CustomText style={styles.profileName}>Tonald Drump</CustomText>
//                                 <View style={styles.verificationBadge}>
//                                     <CustomText style={styles.checkMark}>✓</CustomText>
//                                 </View>
//                             </Row>
//                             <CustomText style={styles.profileDate}>
//                                 {formatDate(currentTime)}
//                             </CustomText>
//                             <Row style={styles.locationRow}>
//                                 <CustomText style={styles.locationIcon}>📍</CustomText>
//                                 <CustomText style={styles.locationText}>
//                                     Office Gate A
//                                 </CustomText>
//                             </Row>
//                         </View>
//                     </View>
//                 </View>

//                 {/* Schedule Section */}
//                 <View style={styles.scheduleSection}>
//                     <CustomText style={styles.sectionTitle}>SCHEDULE</CustomText>
                    
//                     <Row style={styles.scheduleRow}>
//                         <View style={styles.scheduleItem}>
//                             <CustomText style={styles.scheduleLabel}>CLOCK IN</CustomText>
//                             <CustomText style={styles.scheduleTime}>
//                                 {formatTime(currentTime)}
//                             </CustomText>
//                         </View>
//                         <View style={styles.scheduleItem}>
//                             <CustomText style={styles.scheduleLabel}>CLOCK OUT (Expected)</CustomText>
//                             <CustomText style={styles.scheduleTime}>
//                                 {getClockOutTime()}
//                             </CustomText>
//                         </View>
//                     </Row>
//                 </View>

//                 {/* Clock In Button */}
//                 <View style={styles.buttonContainer}>
//                     <CustomButton
//                         title={loading ? "Clocking In..." : "Clock In"}
//                         onPress={handleClockIn}
//                         style={styles.clockInButton}
//                         textStyle={styles.clockInButtonText}
//                         disabled={loading}
//                     />
//                     {loading && (
//                         <ActivityIndicator 
//                             size="small" 
//                             color={white} 
//                             style={styles.loader}
//                         />
//                     )}
//                 </View>
//             </View>
//         </ImageBackground>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1
//     },
//     header: {
//         paddingHorizontal: 30,
//         marginTop: 40,
//         gap: 60,
//         alignItems: 'center'
//     },
//     headerTitle: {
//         fontSize: 18,
//         fontFamily: FONTS_FAMILY.Poppins_Medium,
//         color: '#1F2937'
//     },
//     clockInAreaContainer: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         paddingBottom: 400
//     },
//     outerCircle: {
//         width: 200,
//         height: 200,
//         borderRadius: 140,
//         backgroundColor: 'rgba(139, 92, 246, 0.1)',
//         borderWidth: 2,
//         borderColor: '#8B5CF6',
//         justifyContent: 'center',
//         alignItems: 'center' 
//     },
//     innerCircle: {
//         width: 80,
//         height: 80,
//         borderRadius: 40,
//         backgroundColor: '#8B5CF6',
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     avatar: {
//         width: 60,
//         height: 60,
//         borderRadius: 30,
//         backgroundColor: white,
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     avatarInner: {
//         width: 50,
//         height: 50,
//         borderRadius: 25,
//         backgroundColor: '#F3E8FF',
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     avatarText: {
//         fontSize: 20
//     },
//     bottomSheet: {
//         backgroundColor: white,
//         height: 420,
//         bottom: 0,
//         position: 'absolute',
//         width: '100%',
//         borderTopLeftRadius: 20,
//         borderTopRightRadius: 20,
//         paddingHorizontal: 20,
//         paddingTop: 20,
//         elevation: 10,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: -2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 10
//     },
//     successCard: {
//         backgroundColor: '#FB923C',
//         borderRadius: 16,
//         padding: 16,
//         marginBottom: 20
//     },
//     successContent: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between'
//     },
//     successTextContainer: {
//         flex: 1
//     },
//     successTitle: {
//         fontSize: 14,
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//         color: white,
//         marginBottom: 4
//     },
//     successSubtitle: {
//         fontSize: 12,
//         fontFamily: FONTS_FAMILY.Poppins_Regular,
//         color: white,
//         opacity: 0.9
//     },
//     successIcon: {
//         position: 'relative',
//         alignItems: 'center'
//     },
//     clockIcon: {
//         fontSize: 32
//     },
//     sparkles: {
//         position: 'absolute',
//         top: -10,
//         right: -20,
//         flexDirection: 'row',
//         gap: 5
//     },
//     sparkle: {
//         fontSize: 12
//     },
//     profileSection: {
//         marginBottom: 20
//     },
//     sectionTitle: {
//         fontSize: 12,
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//         color: '#6B7280',
//         marginBottom: 12,
//         letterSpacing: 0.5
//     },
//     profileCard: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 15
//     },
//     profileAvatar: {
//         width: 50,
//         height: 50,
//         borderRadius: 30,
//         backgroundColor: '#F3E8FF',
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     profileAvatarText: {
//         fontSize: 24
//     },
//     profileInfo: {
//         flex: 1
//     },
//     profileNameRow: {
//         alignItems: 'center',
//         gap: 8,
//         marginBottom: 4
//     },
//     profileName: {
//         fontSize: 14,
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//         color: '#1F2937'
//     },
//     verificationBadge: {
//         width: 20,
//         height: 20,
//         borderRadius: 10,
//         backgroundColor: '#8B5CF6',
//         justifyContent: 'center',
//         alignItems: 'center'
//     },
//     checkMark: {
//         fontSize: 12,
//         color: white,
//         fontWeight: 'bold'
//     },
//     profileDate: {
//         fontSize: 10,
//         fontFamily: FONTS_FAMILY.Poppins_Regular,
//         color: '#8B5CF6',
//     },
//     locationRow: {
//         alignItems: 'center',
//         gap: 4
//     },
//     locationIcon: {
//         fontSize: 12
//     },
//     locationText: {
//         fontSize: 10,
//         fontFamily: FONTS_FAMILY.Poppins_Regular,
//         color: '#6B7280'
//     },
//     scheduleSection: {
//         marginBottom: 30
//     },
//     scheduleRow: {
//         justifyContent: 'space-between',
//         paddingHorizontal: 20
//     },
//     scheduleItem: {
//         alignItems: 'center'
//     },
//     scheduleLabel: {
//         fontSize: 12,
//         fontFamily: FONTS_FAMILY.Poppins_Medium,
//         color: '#6B7280',
//         marginBottom: 8
//     },
//     scheduleTime: {
//         fontSize: 20,
//         fontFamily: FONTS_FAMILY.Comfortaa_SemiBold,
//         color: '#1F2937'
//     },
//     buttonContainer: {
//         paddingBottom: 0,
//         position: 'relative'
//     },
//     clockInButton: {
//         backgroundColor: '#1E40AF',
//         borderRadius: 25,
//     },
//     clockInButtonText: {
//         fontSize: 16,
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold
//     },
//     loader: {
//         position: 'absolute',
//         right: 20,
//         top: '50%',
//         transform: [{ translateY: -10 }]
//     }
// });

// export default ClockIn;


import React, { useState, useEffect } from "react";
import { 
    StatusBar, 
    StyleSheet, 
    TouchableOpacity, 
    View, 
    Dimensions,
    Alert,
    ActivityIndicator,
    PermissionsAndroid,
    Platform
} from "react-native";
import MapView, { Marker, Circle, PROVIDER_GOOGLE } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import Row from "../../../components/wrapper/row";
import { ArrowBack } from "../../../assets/SVGs";
import CustomText from "../../../components/TextComponent";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomButton from "../../../components/Button";
import { white, App_Primary_color } from "../../../common/Colors/colors";
import { apiPost } from "../../../utils/Apis";
import { ToastMsg } from "../../../utils/helperFunctions";

const { width, height } = Dimensions.get('window');

// Office location (Gate A coordinates)
const OFFICE_LOCATION = {
    latitude: 22.7196,
    longitude: 75.8577,
    name: "Office Gate A"
};

// Clock-in radius in meters (100 meters)
const CLOCK_IN_RADIUS = 100;

const ClockIn = ({ navigation }) => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [loading, setLoading] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const [isInClockInArea, setIsInClockInArea] = useState(false);
    const [locationLoading, setLocationLoading] = useState(true);
    const [distance, setDistance] = useState(null);
    const [watchId, setWatchId] = useState(null);
    const [mapRegion, setMapRegion] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        requestLocationPermission();

        return () => {
            if (watchId !== null) {
                Geolocation.clearWatch(watchId);
            }
        };
    }, []);

    // Calculate distance between two coordinates (Haversine formula)
    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371e3; // Earth radius in meters
        const φ1 = lat1 * Math.PI / 180;
        const φ2 = lat2 * Math.PI / 180;
        const Δφ = (lat2 - lat1) * Math.PI / 180;
        const Δλ = (lon2 - lon1) * Math.PI / 180;

        const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
                Math.cos(φ1) * Math.cos(φ2) *
                Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c; // Distance in meters
    };

    const requestLocationPermission = async () => {
        try {
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    {
                        title: 'Location Permission',
                        message: 'This app needs access to your location for clock-in.',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    }
                );
                
                if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                    getCurrentLocation();
                } else {
                    setLocationLoading(false);
                    ToastMsg('Location permission denied');
                }
            } else {
                getCurrentLocation();
            }
        } catch (err) {
            console.warn(err);
            setLocationLoading(false);
        }
    };

    const getCurrentLocation = () => {
        Geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setUserLocation({ latitude, longitude });
                
                // Set initial map region
                setMapRegion({
                    latitude: latitude,
                    longitude: longitude,
                    latitudeDelta: 0.005,
                    longitudeDelta: 0.005,
                });
                
                // Calculate distance from office
                const dist = calculateDistance(
                    latitude,
                    longitude,
                    OFFICE_LOCATION.latitude,
                    OFFICE_LOCATION.longitude
                );
                
                setDistance(dist);
                setIsInClockInArea(dist <= CLOCK_IN_RADIUS);
                setLocationLoading(false);

                // Watch position for continuous updates
                watchPosition();
            },
            (error) => {
                console.log('Location Error:', error);
                setLocationLoading(false);
                
                // Fallback to office location if user location not available
                setMapRegion({
                    latitude: OFFICE_LOCATION.latitude,
                    longitude: OFFICE_LOCATION.longitude,
                    latitudeDelta: 0.005,
                    longitudeDelta: 0.005,
                });
                
                ToastMsg('Unable to get location. Please enable GPS.');
            },
            { 
                enableHighAccuracy: true, 
                timeout: 15000, 
                maximumAge: 10000 
            }
        );
    };

    const watchPosition = () => {
        const id = Geolocation.watchPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setUserLocation({ latitude, longitude });
                
                const dist = calculateDistance(
                    latitude,
                    longitude,
                    OFFICE_LOCATION.latitude,
                    OFFICE_LOCATION.longitude
                );
                
                setDistance(dist);
                setIsInClockInArea(dist <= CLOCK_IN_RADIUS);
            },
            (error) => {
                console.log('Watch Position Error:', error);
            },
            { 
                enableHighAccuracy: true,
                distanceFilter: 10,
                interval: 5000,
                fastestInterval: 2000
            }
        );
        setWatchId(id);
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    };

    const formatTime12Hour = (date) => {
        return date.toLocaleTimeString('en-US', { 
            hour12: true, 
            hour: '2-digit', 
            minute: '2-digit'
        });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    };

    const getClockOutTime = () => {
        const clockOutDate = new Date(currentTime);
        clockOutDate.setHours(clockOutDate.getHours() + 8);
        return formatTime12Hour(clockOutDate);
    };

    const handleClockIn = async () => {
        if (!isInClockInArea) {
            Alert.alert(
                "Out of Range",
                `You are ${Math.round(distance)}m away from the clock-in area. Please move closer to ${OFFICE_LOCATION.name}.`
            );
            return;
        }

        Alert.alert(
            "Clock In",
            "Are you sure you want to clock in?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Confirm", 
                    onPress: async () => {
                        try {
                            setLoading(true);
                            
                            const today = new Date();
                            const formattedDate = today.toISOString().split('T')[0];
                            const currentTimeFormatted = formatTime12Hour(currentTime);
                            
                            const payload = {
                                "Date": formattedDate,
                                "CheckIn": {
                                    "Location": OFFICE_LOCATION.name,
                                    "latitude": userLocation.latitude.toString(),
                                    "longitude": userLocation.longitude.toString(),
                                    "Time": currentTimeFormatted
                                }
                            };

                            console.log('Clock In Payload:', payload);
                            
                            const response = await apiPost('/api/employee/AddCheckIn', payload);
                            
                            if (response.statusCode === 200 || response.statusCode === 201) {
                                ToastMsg("You have successfully clocked in!");
                                navigation.goBack();
                            } else {
                                ToastMsg(response.message || "Failed to clock in. Please try again.");
                            }
                        } catch (error) {
                            console.error('Clock In Error:', error);
                            ToastMsg(error?.message || "An unexpected error occurred. Please try again.");
                        } finally {
                            setLoading(false);
                        }
                    }
                }
            ]
        );
    };

    if (locationLoading) {
        return (
            <View style={[styles.container, styles.centerContent]}>
                <StatusBar translucent backgroundColor={'transparent'} barStyle={'dark-content'} />
                <ActivityIndicator size="large" color="#8B5CF6" />
                <CustomText style={styles.loadingText}>Getting your location...</CustomText>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar translucent backgroundColor={'transparent'} barStyle={'dark-content'} />
            
            {/* Map View */}
            {mapRegion && (
                <MapView
                    provider={PROVIDER_GOOGLE}
                    style={styles.map}
                    initialRegion={mapRegion}
                    region={mapRegion}
                    showsUserLocation={true}
                    showsMyLocationButton={false}
                    showsCompass={true}
                    followsUserLocation={true}
                    loadingEnabled={true}
                    mapType="standard"
                >
                    {/* Office Location Marker */}
                    <Marker
                        coordinate={OFFICE_LOCATION}
                        title={OFFICE_LOCATION.name}
                        description="Clock-in area"
                    >
                        <View style={styles.markerContainer}>
                            <View style={styles.markerPin}>
                                <CustomText style={styles.markerText}>🏢</CustomText>
                            </View>
                        </View>
                    </Marker>
                    
                    {/* Clock-in Area Circle */}
                    <Circle
                        center={OFFICE_LOCATION}
                        radius={CLOCK_IN_RADIUS}
                        fillColor={isInClockInArea ? "rgba(16, 185, 129, 0.2)" : "rgba(139, 92, 246, 0.2)"}
                        strokeColor={isInClockInArea ? "#10B981" : "#8B5CF6"}
                        strokeWidth={2}
                    />

                    {/* User Location Marker (if available) */}
                    {userLocation && (
                        <Marker
                            coordinate={userLocation}
                            anchor={{ x: 0.5, y: 0.5 }}
                        >
                            <View style={styles.userMarkerContainer}>
                                <View style={[
                                    styles.userMarkerDot,
                                    { backgroundColor: isInClockInArea ? '#10B981' : '#EF4444' }
                                ]}>
                                    <View style={styles.userMarkerCenter} />
                                </View>
                            </View>
                        </Marker>
                    )}
                </MapView>
            )}

            {/* Header */}
            <View style={styles.headerContainer}>
                <Row style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <ArrowBack />
                    </TouchableOpacity>
                    <CustomText style={styles.headerTitle}>Clock In Area</CustomText>
                </Row>
            </View>

            {/* Bottom Sheet */}
            <View style={styles.bottomSheet}>
                {/* Status Message */}
                <View style={[
                    styles.successCard,
                    { backgroundColor: isInClockInArea ? '#FB923C' : '#EF4444' }
                ]}>
                    <View style={styles.successContent}>
                        <View style={styles.successTextContainer}>
                            <CustomText style={styles.successTitle}>
                                {isInClockInArea 
                                    ? 'You are in the clock-in area!' 
                                    : 'You are outside the clock-in area'}
                            </CustomText>
                            <CustomText style={styles.successSubtitle}>
                                {isInClockInArea 
                                    ? 'Now you can press clock in' 
                                    : `Move ${Math.round(distance - CLOCK_IN_RADIUS)}m closer to ${OFFICE_LOCATION.name}`}
                            </CustomText>
                        </View>
                        <View style={styles.successIcon}>
                            <CustomText style={styles.clockIcon}>
                                {isInClockInArea ? '⏰' : '📍'}
                            </CustomText>
                            {isInClockInArea && (
                                <View style={styles.sparkles}>
                                    <CustomText style={styles.sparkle}>✨</CustomText>
                                    <CustomText style={styles.sparkle}>⭐</CustomText>
                                    <CustomText style={styles.sparkle}>✨</CustomText>
                                </View>
                            )}
                        </View>
                    </View>
                </View>

                {/* My Profile Section */}
                <View style={styles.profileSection}>
                    <CustomText style={styles.sectionTitle}>MY PROFILE</CustomText>
                    
                    <View style={styles.profileCard}>
                        <View style={styles.profileAvatar}>
                            <CustomText style={styles.profileAvatarText}>👨‍💼</CustomText>
                        </View>
                        <View style={styles.profileInfo}>
                            <Row style={styles.profileNameRow}>
                                <CustomText style={styles.profileName}>Tonald Drump</CustomText>
                                <View style={styles.verificationBadge}>
                                    <CustomText style={styles.checkMark}>✓</CustomText>
                                </View>
                            </Row>
                            <CustomText style={styles.profileDate}>
                                {formatDate(currentTime)}
                            </CustomText>
                            <Row style={styles.locationRow}>
                                <CustomText style={styles.locationIcon}>📍</CustomText>
                                <CustomText style={styles.locationText}>
                                    {OFFICE_LOCATION.name}
                                </CustomText>
                                {distance && (
                                    <CustomText style={[styles.locationText, { marginLeft: 5, color: isInClockInArea ? '#10B981' : '#EF4444', fontFamily: FONTS_FAMILY.Poppins_SemiBold }]}>
                                        ({Math.round(distance)}m away)
                                    </CustomText>
                                )}
                            </Row>
                        </View>
                    </View>
                </View>

                {/* Schedule Section */}
                <View style={styles.scheduleSection}>
                    <CustomText style={styles.sectionTitle}>SCHEDULE</CustomText>
                    
                    <Row style={styles.scheduleRow}>
                        <View style={styles.scheduleItem}>
                            <CustomText style={styles.scheduleLabel}>CLOCK IN</CustomText>
                            <CustomText style={styles.scheduleTime}>
                                {formatTime(currentTime)}
                            </CustomText>
                        </View>
                        <View style={styles.scheduleItem}>
                            <CustomText style={styles.scheduleLabel}>CLOCK OUT (Expected)</CustomText>
                            <CustomText style={styles.scheduleTime}>
                                {getClockOutTime()}
                            </CustomText>
                        </View>
                    </Row>
                </View>

                {/* Clock In Button */}
                <View style={styles.buttonContainer}>
                    <CustomButton
                        title={loading ? "Clocking In..." : "Clock In"}
                        onPress={handleClockIn}
                        style={[
                            styles.clockInButton,
                            { backgroundColor: isInClockInArea ? '#1E40AF' : '#9CA3AF' }
                        ]}
                        textStyle={styles.clockInButtonText}
                        disabled={loading || !isInClockInArea}
                    />
                    {loading && (
                        <ActivityIndicator 
                            size="small" 
                            color={white} 
                            style={styles.loader}
                        />
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    centerContent: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: white
    },
    loadingText: {
        marginTop: 10,
        fontSize: 14,
        fontFamily: FONTS_FAMILY.Poppins_Regular,
        color: '#6B7280'
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    markerContainer: {
        alignItems: 'center',
    },
    markerPin: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#8B5CF6',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: white,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3
    },
    markerText: {
        fontSize: 20
    },
    userMarkerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    userMarkerDot: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: white,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3
    },
    userMarkerCenter: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: white
    },
    headerContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingTop: 40,
        paddingBottom: 10,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5
    },
    header: {
        paddingHorizontal: 30,
        gap: 60,
        alignItems: 'center'
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: FONTS_FAMILY.Poppins_Medium,
        color: '#1F2937'
    },
    bottomSheet: {
        backgroundColor: white,
        height: 420,
        bottom: 0,
        position: 'absolute',
        width: '100%',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 20,
        paddingTop: 20,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10
    },
    successCard: {
        borderRadius: 16,
        padding: 16,
        marginBottom: 20
    },
    successContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    successTextContainer: {
        flex: 1
    },
    successTitle: {
        fontSize: 14,
        fontFamily: FONTS_FAMILY.Poppins_SemiBold,
        color: white,
        marginBottom: 4
    },
    successSubtitle: {
        fontSize: 12,
        fontFamily: FONTS_FAMILY.Poppins_Regular,
        color: white,
        opacity: 0.9
    },
    successIcon: {
        position: 'relative',
        alignItems: 'center'
    },
    clockIcon: {
        fontSize: 32
    },
    sparkles: {
        position: 'absolute',
        top: -10,
        right: -20,
        flexDirection: 'row',
        gap: 5
    },
    sparkle: {
        fontSize: 12
    },
    profileSection: {
        marginBottom: 20
    },
    sectionTitle: {
        fontSize: 12,
        fontFamily: FONTS_FAMILY.Poppins_SemiBold,
        color: '#6B7280',
        marginBottom: 12,
        letterSpacing: 0.5
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15
    },
    profileAvatar: {
        width: 50,
        height: 50,
        borderRadius: 30,
        backgroundColor: '#F3E8FF',
        justifyContent: 'center',
        alignItems: 'center'
    },
    profileAvatarText: {
        fontSize: 24
    },
    profileInfo: {
        flex: 1
    },
    profileNameRow: {
        alignItems: 'center',
        gap: 8,
        marginBottom: 4
    },
    profileName: {
        fontSize: 14,
        fontFamily: FONTS_FAMILY.Poppins_SemiBold,
        color: '#1F2937'
    },
    verificationBadge: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#8B5CF6',
        justifyContent: 'center',
        alignItems: 'center'
    },
    checkMark: {
        fontSize: 12,
        color: white,
        fontWeight: 'bold'
    },
    profileDate: {
        fontSize: 10,
        fontFamily: FONTS_FAMILY.Poppins_Regular,
        color: '#8B5CF6',
    },
    locationRow: {
        alignItems: 'center',
        gap: 4,
        flexWrap: 'wrap'
    },
    locationIcon: {
        fontSize: 12
    },
    locationText: {
        fontSize: 10,
        fontFamily: FONTS_FAMILY.Poppins_Regular,
        color: '#6B7280'
    },
    scheduleSection: {
        marginBottom: 30
    },
    scheduleRow: {
        justifyContent: 'space-between',
        paddingHorizontal: 20
    },
    scheduleItem: {
        alignItems: 'center'
    },
    scheduleLabel: {
        fontSize: 12,
        fontFamily: FONTS_FAMILY.Poppins_Medium,
        color: '#6B7280',
        marginBottom: 8
    },
    scheduleTime: {
        fontSize: 20,
        fontFamily: FONTS_FAMILY.Comfortaa_SemiBold,
        color: '#1F2937'
    },
    buttonContainer: {
        paddingBottom: 0,
        position: 'relative'
    },
    clockInButton: {
        borderRadius: 25,
    },
    clockInButtonText: {
        fontSize: 16,
        fontFamily: FONTS_FAMILY.Poppins_SemiBold
    },
    loader: {
        position: 'absolute',
        right: 20,
        top: '50%',
        transform: [{ translateY: -10 }]
    }
});

export default ClockIn;