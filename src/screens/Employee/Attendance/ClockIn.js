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


import React, { useState, useEffect } from "react";
import { 
    ImageBackground, 
    StatusBar, 
    StyleSheet, 
    TouchableOpacity, 
    View, 
    Dimensions,
    Alert,
    ActivityIndicator
} from "react-native";
import IMG from "../../../assets/Images";
import Row from "../../../components/wrapper/row";
import { ArrowBack } from "../../../assets/SVGs";
import CustomText from "../../../components/TextComponent";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomButton from "../../../components/Button";
import { white, App_Primary_color } from "../../../common/Colors/colors";
import { apiPost } from "../../../utils/Apis";
import { ToastMsg } from "../../../utils/helperFunctions";

const { width, height } = Dimensions.get('window');

const ClockIn = ({ navigation }) => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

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
                                    "Location": "Office Gate A",
                                    "latitude": "23.4567",
                                    "longitude": "72.6789",
                                    "Time": currentTimeFormatted
                                }
                            };

                            console.log('Clock In Payload:', payload);
                            
                            const response = await apiPost('/api/employee/AddCheckIn', payload);
                            
                            if (response.statusCode === 200 || response.statusCode === 201) {
                                // Alert.alert(
                                //     "Success",
                                //     "You have successfully clocked in!",
                                //     [
                                //         { 
                                //             text: "OK", 
                                //             onPress: () => navigation.goBack() 
                                //         }
                                //     ]
                                // );
                                ToastMsg("You have successfully clocked in!");
                                navigation.goBack();
                            } else {
                               ToastMsg("Error", response.message || "Failed to clock in. Please try again.");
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

    return (
        <ImageBackground style={styles.container} source={IMG.MapImage}>
            <StatusBar translucent backgroundColor={'transparent'} barStyle={'dark-content'} />
            
            {/* Header */}
            <Row style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowBack />
                </TouchableOpacity>
                <CustomText style={styles.headerTitle}>Clock In Area</CustomText>
            </Row>

            {/* Clock In Area Circle */}
            <View style={styles.clockInAreaContainer}>
                <View style={styles.outerCircle}>
                    <View style={styles.innerCircle}>
                        {/* User Avatar */}
                        <View style={styles.avatar}>
                            <View style={styles.avatarInner}>
                                <CustomText style={styles.avatarText}>👨‍💼</CustomText>
                            </View>
                        </View>
                    </View>
                </View>
            </View>

            {/* Bottom Sheet */}
            <View style={styles.bottomSheet}>
                {/* Success Message */}
                <View style={styles.successCard}>
                    <View style={styles.successContent}>
                        <View style={styles.successTextContainer}>
                            <CustomText style={styles.successTitle}>
                                You are in the clock-in area!
                            </CustomText>
                            <CustomText style={styles.successSubtitle}>
                                Now you can press clock in in this area
                            </CustomText>
                        </View>
                        <View style={styles.successIcon}>
                            <CustomText style={styles.clockIcon}>⏰</CustomText>
                            <View style={styles.sparkles}>
                                <CustomText style={styles.sparkle}>✨</CustomText>
                                <CustomText style={styles.sparkle}>⭐</CustomText>
                                <CustomText style={styles.sparkle}>✨</CustomText>
                            </View>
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
                                    Office Gate A
                                </CustomText>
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
                        style={styles.clockInButton}
                        textStyle={styles.clockInButtonText}
                        disabled={loading}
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
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    header: {
        paddingHorizontal: 30,
        marginTop: 40,
        gap: 60,
        alignItems: 'center'
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: FONTS_FAMILY.Poppins_Medium,
        color: '#1F2937'
    },
    clockInAreaContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 400
    },
    outerCircle: {
        width: 200,
        height: 200,
        borderRadius: 140,
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        borderWidth: 2,
        borderColor: '#8B5CF6',
        justifyContent: 'center',
        alignItems: 'center' 
    },
    innerCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#8B5CF6',
        justifyContent: 'center',
        alignItems: 'center'
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: white,
        justifyContent: 'center',
        alignItems: 'center'
    },
    avatarInner: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F3E8FF',
        justifyContent: 'center',
        alignItems: 'center'
    },
    avatarText: {
        fontSize: 20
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
        backgroundColor: '#FB923C',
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
        gap: 4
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
        backgroundColor: '#1E40AF',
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