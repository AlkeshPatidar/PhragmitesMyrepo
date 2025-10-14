// import React, { useEffect, useState } from 'react'
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     Image,
//     Dimensions,
//     StatusBar,
//     FlatList,
//     SafeAreaView,
// } from 'react-native'
// import { useSelector } from 'react-redux'
// import { App_Primary_color, darkMode25, white } from '../../../common/Colors/colors'
// import CustomText from '../../../components/TextComponent'
// import { FONTS_FAMILY } from '../../../assets/Fonts'
// import { BellIcon, Cctv, Msg, Verified } from '../../../assets/SVGs'
// import { apiGet } from '../../../utils/Apis'
// import useLoader from '../../../utils/LoaderHook'
// import urls from '../../../config/urls'
// import AllMyTasks from '../../Employee/EmployeeTaskAssigned/AllmyTasks'

// const { width } = Dimensions.get('window')

// const ManagerHomeScreen = ({ navigation }) => {
//     const { isDarkMode } = useSelector(state => state.theme)
//     let selector = useSelector(state => state?.user?.userData);
//     if (Object.keys(selector).length != 0) {
//         selector = JSON.parse(selector);
//     }

//     const [managerAllTask, setManagerAllTask] = useState([]);
//     const { showLoader, hideLoader } = useLoader()

//     useEffect(() => {
//         fetchManagerTask();
//     }, []);

//     const fetchManagerTask = async () => {
//         try {
//             showLoader();
//             const response = await apiGet(
//                 urls.getManagerTask
//             );
//             if (response?.data) {
//                 setManagerAllTask(response.data);
//                 // console.log('ManagerTask:::::::', response?.data);
                
//             }
//             hideLoader();
//         } catch (error) {
//             hideLoader();
//             console.error('Error fetching notifications:', error);
//         }
//     };


   

//     const styles = StyleSheet.create({
//         container: {
//             flex: 1,
//             backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
//         },
//         header: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             paddingHorizontal: 20,
//             paddingVertical: 15,
//             backgroundColor: isDarkMode ? '#2a2a2a' : white,
//             elevation: 2,
//             shadowColor: '#000',
//             shadowOffset: { width: 0, height: 2 },
//             shadowOpacity: 0.1,
//             shadowRadius: 4,
//         },
//         profileImage: {
//             width: 40,
//             height: 40,
//             borderRadius: 25,
//             backgroundColor: '#ff9b73',
//             alignItems: 'center',
//             justifyContent: 'center',
//             marginRight: 12
//         },
//         profileText: {
//             fontSize: 20,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             color: white
//         },
//         userInfo: {
//             flex: 1,
//         },
//         userName: {
//             fontSize: 16,
//             fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//             color: isDarkMode ? white : '#333',
//             flexDirection: 'row',
//             alignItems: 'center'
//         },
//         verifiedBadge: {
//             width: 20,
//             height: 20,
//             backgroundColor: '#4285f4',
//             borderRadius: 10,
//             alignItems: 'center',
//             justifyContent: 'center',
//             marginLeft: 8
//         },
//         userRole: {
//             fontSize: 12,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             color: '#4285f4',
//             marginTop: 2
//         },
//         headerIcons: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             gap: 15
//         },
//         iconButton: {
//             width: 40,
//             height: 40,
//             borderRadius: 20,
//             backgroundColor: isDarkMode ? '#333' : '#f0f0f0',
//             alignItems: 'center',
//             justifyContent: 'center'
//         },
//         summaryCard: {
//             margin: 20,
//             marginBottom: 15,
//             backgroundColor: '#ff8c42',
//             borderRadius: 20,
//             padding: 20,
//             flexDirection: 'row',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             elevation: 3,
//             shadowColor: '#000',
//             shadowOffset: { width: 0, height: 2 },
//             shadowOpacity: 0.15,
//             shadowRadius: 6,
//         },
//         summaryContent: {
//             flex: 1,
//         },
//         summaryTitle: {
//             fontSize: 16,
//             fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//             color: white,
//             marginBottom: 0
//         },
//         summarySubtitle: {
//             fontSize: 13,
//             fontFamily: FONTS_FAMILY.Poppins_Regular,
//             color: white,
//             opacity: 0.9
//         },
//         summaryIcon: {
//             width: 80,
//             height: 80,
//             alignItems: 'center',
//             justifyContent: 'center'
//         },
//         todayTaskSection: {
//             paddingHorizontal: 20,
//             marginBottom: 20
//         },
//         sectionHeader: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             // marginBottom: 8
//         },
//         todayTaskTitle: {
//             fontSize: 14,
//             fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//             color: isDarkMode ? white : '#333',
//             marginRight: 8
//         },
//         taskCount: {
//             backgroundColor: '#e3f2fd',
//             paddingHorizontal: 8,
//             paddingVertical: 2,
//             borderRadius: 12,
//             minWidth: 24,
//             alignItems: 'center'
//         },
//         taskCountText: {
//             fontSize: 12,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             color: '#1976d2'
//         },
//         sectionSubtitle: {
//             fontSize: 12,
//             fontFamily: FONTS_FAMILY.Poppins_Regular,
//             color: isDarkMode ? '#ccc' : '#666',
//             marginBottom: 15
//         },
//         taskCard: {
//             backgroundColor: isDarkMode ? '#2a2a2a' : '#EAECF0',
//             marginHorizontal: 16,
//             marginBottom: 12,
//             borderRadius: 16,
//             padding: 16,
//             elevation: 1,
//             shadowColor: '#000',
//             shadowOffset: { width: 0, height: 2 },
//             shadowOpacity: 0.08,
//             shadowRadius: 4,
//         },
//         taskHeader: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginBottom: 5
//         },
//         taskIcon: {
//             width: 40,
//             height: 40,
//             borderRadius: 20,
//             backgroundColor: '#ff8c42',
//             alignItems: 'center',
//             justifyContent: 'center',
//             marginRight: 12
//         },
//         taskTitle: {
//             flex: 1,
//             fontSize: 14,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             color: isDarkMode ? white : '#333'
//         },
//         checkbox: {
//             width: 24,
//             height: 24,
//             borderRadius: 6,
//             borderWidth: 2,
//             alignItems: 'center',
//             justifyContent: 'center',
//         },
//         checkboxCompleted: {
//             backgroundColor: '#4caf50',
//             borderColor: '#4caf50',
//         },
//         checkboxUncompleted: {
//             backgroundColor: 'transparent',
//             borderColor: isDarkMode ? '#555' : '#ddd',
//         },
//         taskMeta: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginBottom: 12,
//             gap: 12
//         },
//         statusBadge: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             paddingHorizontal: 8,
//             paddingVertical: 4,
//             borderRadius: 12,
//             backgroundColor: isDarkMode ? '#444' : '#f5f5f5'
//         },
//         statusDot: {
//             width: 6,
//             height: 6,
//             borderRadius: 3,
//             backgroundColor: '#666',
//             marginRight: 6
//         },
//         statusText: {
//             fontSize: 12,
//             fontFamily: FONTS_FAMILY.Poppins_Regular,
//             color: isDarkMode ? '#ccc' : '#666'
//         },
//         priorityBadge: {
//             paddingHorizontal: 10,
//             paddingVertical: 4,
//             borderRadius: 12,
//             backgroundColor: '#ff5252'
//         },
//         priorityText: {
//             fontSize: 12,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             color: white
//         },
//         progressContainer: {
//             flexDirection: 'row',
//             alignItems: 'center',
//         },
//         progressBar: {
//             flex: 1,
//             height: 6,
//             backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
//             borderRadius: 3,
//             marginRight: 8
//         },
//         progressFill: {
//             height: '100%',
//             backgroundColor: '#ff8c42',
//             borderRadius: 3,
//         },

//     })

//     const renderTaskItem = ({ item, index }) => (
//         <TouchableOpacity style={styles.taskCard}
//         onPress={()=>navigation.navigate('ManagerTaskDetails', {id:item?._id})}
//         >
//             <View style={styles.taskHeader}>
//                 <View style={styles.taskIcon}>
//                     <Text style={{ color: white, fontSize: 16 }}>⚡</Text>
//                 </View>
//                 <CustomText style={styles.taskTitle}>
//                     {item?.TaskTitle}
//                 </CustomText>
//                 {item.Status=='Completed' &&<View style={[
//                     styles.checkbox,
//                     item.Status=='Completed' ? styles.checkboxCompleted : styles.checkboxUncompleted
//                 ]}>
//                     {item.Status=='Completed' && (
//                         <Text style={{ color: 'white', fontSize: 14 }}>✓</Text>
//                     )}
//                 </View>}
//             </View>

//             <View style={styles.taskMeta}>
//                 <View style={styles.statusBadge}>
//                     <View style={styles.statusDot} />
//                     <CustomText style={styles.statusText}>
//                         {item?.Status}
//                     </CustomText>
//                 </View>
//                 <View style={styles.priorityBadge}>
//                     <CustomText style={styles.priorityText}>
//                         🏃 {item?.Priority}
//                     </CustomText>
//                 </View>
//             </View>

//             <View style={styles.progressContainer}>
//                 {/* <View style={styles.progressBar}>
//                     <View
//                         style={[
//                             styles.progressFill,
//                             { width: `${item.progress}%` }
//                         ]}
//                     />
//                 </View> */}
//             </View>
//         </TouchableOpacity>
//     )

//     return (
//         <SafeAreaView style={styles.container}>
//             <StatusBar
//                 backgroundColor={isDarkMode ? '#2a2a2a' : white}
//                 barStyle={isDarkMode ? 'light-content' : 'dark-content'}
//             />

//             {/* Header */}
//             <View style={styles.header}>
//                 <View style={styles.profileImage}>
//                     <CustomText style={styles.profileText}>T</CustomText>
//                 </View>
//                 <View style={styles.userInfo}>
//                     <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
//                         <CustomText style={styles.userName}>
//                             {selector?.Name}
//                         </CustomText>
//                         <Verified />
//                     </View>
//                     <CustomText style={styles.userRole}>
//                         {selector?.JobRole}
//                     </CustomText>
//                 </View>
//                 <View style={styles.headerIcons}>
//                     {/* <TouchableOpacity style={styles.iconButton}>
//                         <Msg />
//                     </TouchableOpacity> */}
//                     <TouchableOpacity style={styles.iconButton}
//                         onPress={() => navigation.navigate('Notification')}
//                     >
//                         <BellIcon />
//                     </TouchableOpacity>
//                 </View>
//             </View>

//             <FlatList
//                 data={managerAllTask}
//                 keyExtractor={(item) => item?._id.toString()}
//                 showsVerticalScrollIndicator={false}
//                 ListHeaderComponent={() => (
//                     <>
//                         {/* Summary Card */}
//                         <View style={styles.summaryCard}>
//                             <View style={styles.summaryContent}>
//                                 <CustomText style={styles.summaryTitle}>
//                                     My Work Summary
//                                 </CustomText>
//                                 <CustomText style={styles.summarySubtitle}>
//                                     Today task & presence activity
//                                 </CustomText>
//                             </View>

//                             <Cctv style={{ position: 'absolute', right: -10 }} />
//                         </View>

//                         {/* Today Task Section */}
//                         <View style={styles.todayTaskSection}>
//                             <View style={styles.sectionHeader}>
//                                 <CustomText style={styles.todayTaskTitle}>
//                                     Today Task
//                                 </CustomText>
//                                 <View style={styles.taskCount}>
//                                     <CustomText style={styles.taskCountText}>
//                                         {managerAllTask?.length}
//                                     </CustomText>
//                                 </View>
//                             </View>
//                             <CustomText style={styles.sectionSubtitle}>
//                                 The tasks assigned to you for today
//                             </CustomText>
//                         </View>
//                     </>
//                 )}
//                 renderItem={renderTaskItem}
//                 contentContainerStyle={{ paddingBottom: 100 }}
//                 ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
//             />


//         </SafeAreaView>
//     )
// }

// export default ManagerHomeScreen


import React, { useEffect, useState } from 'react'
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Dimensions,
    StatusBar,
    FlatList,
    SafeAreaView,
} from 'react-native'
import { useSelector } from 'react-redux'
import { App_Primary_color, darkMode25, white } from '../../../common/Colors/colors'
import CustomText from '../../../components/TextComponent'
import { FONTS_FAMILY } from '../../../assets/Fonts'
import { BellIcon, Cctv, Msg, Verified } from '../../../assets/SVGs'
import { apiGet } from '../../../utils/Apis'
import useLoader from '../../../utils/LoaderHook'
import urls from '../../../config/urls'
import ManagerHomeShimmer from '../../../components/Skeleton/HomeSkeleton'
import { useLoginCheck } from '../../../utils/Context'

const { width } = Dimensions.get('window')

const ManagerHomeScreen = ({ navigation }) => {
    const { isDarkMode } = useSelector(state => state.theme)
    let selector = useSelector(state => state?.user?.userData);
    if (Object.keys(selector).length != 0) {
        selector = JSON.parse(selector);
    }
    const [notificationCount, setNotificationCount] = useState(0);

    const [managerAllTask, setManagerAllTask] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showLoader, hideLoader } = useLoader()
      const { loggedInby, setloggedInby } = useLoginCheck()

    useEffect(() => {
        fetchManagerTask();
    }, []);

      useEffect(() => {
            // Initial API calls
            fetchNotificationCount();
            const interval = setInterval(() => {
                fetchNotificationCount();
    
            }, 1000);
    
            return () => clearInterval(interval);
        }, []);
    
        const fetchNotificationCount = async () => {
            try {
                //   setLoading(true);
                const response = await apiGet(
                    loggedInby == 'Employee'
                        ? urls?.getEmployeeNotification
                        : urls?.getManagerNotification
                );
                if (response?.data) {
                    const unreadCount = response?.data.filter(item => item.IsRead === false).length;
    
                    setNotificationCount(unreadCount);
                }
                //   setLoading(false);
            } catch (error) {
                //   setLoading(false);
                console.error('Error fetching notifications:', error);
            }
        };

    const fetchManagerTask = async () => {
        try {
            setLoading(true);
            const response = await apiGet(
                urls.getManagerTask
            );
            if (response?.data) {
                setManagerAllTask(response.data);
            }
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.error('Error fetching notifications:', error);
        }
    };

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 15,
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        },
        profileImage: {
            width: 40,
            height: 40,
            borderRadius: 25,
            backgroundColor: '#ff9b73',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12
        },
        profileText: {
            fontSize: 20,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white
        },
        userInfo: {
            flex: 1,
        },
        userName: {
            fontSize: 16,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: isDarkMode ? white : '#333',
            flexDirection: 'row',
            alignItems: 'center'
        },
        verifiedBadge: {
            width: 20,
            height: 20,
            backgroundColor: '#4285f4',
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: 8
        },
        userRole: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: '#4285f4',
            marginTop: 2
        },
        headerIcons: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 15
        },
        iconButton: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: isDarkMode ? '#333' : '#f0f0f0',
            alignItems: 'center',
            justifyContent: 'center'
        },
        summaryCard: {
            margin: 20,
            marginBottom: 15,
            backgroundColor: '#ff8c42',
            borderRadius: 20,
            padding: 20,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 6,
        },
        summaryContent: {
            flex: 1,
        },
        summaryTitle: {
            fontSize: 16,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: white,
            marginBottom: 0
        },
        summarySubtitle: {
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: white,
            opacity: 0.9
        },
        summaryIcon: {
            width: 80,
            height: 80,
            alignItems: 'center',
            justifyContent: 'center'
        },
        todayTaskSection: {
            paddingHorizontal: 20,
            marginBottom: 20
        },
        sectionHeader: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        todayTaskTitle: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: isDarkMode ? white : '#333',
            marginRight: 8
        },
        taskCount: {
            backgroundColor: '#e3f2fd',
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 12,
            minWidth: 24,
            alignItems: 'center'
        },
        taskCountText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: '#1976d2'
        },
        sectionSubtitle: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666',
            marginBottom: 15
        },
        taskCard: {
            backgroundColor: isDarkMode ? '#2a2a2a' : '#EAECF0',
            marginHorizontal: 16,
            marginBottom: 12,
            borderRadius: 16,
            padding: 16,
            elevation: 1,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
        },
        taskHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 5
        },
        taskIcon: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: '#ff8c42',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12
        },
        taskTitle: {
            flex: 1,
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: isDarkMode ? white : '#333'
        },
        checkbox: {
            width: 24,
            height: 24,
            borderRadius: 6,
            borderWidth: 2,
            alignItems: 'center',
            justifyContent: 'center',
        },
        checkboxCompleted: {
            backgroundColor: '#4caf50',
            borderColor: '#4caf50',
        },
        checkboxUncompleted: {
            backgroundColor: 'transparent',
            borderColor: isDarkMode ? '#555' : '#ddd',
        },
        taskMeta: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
            gap: 12
        },
        statusBadge: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
            backgroundColor: isDarkMode ? '#444' : '#f5f5f5'
        },
        statusDot: {
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: '#666',
            marginRight: 6
        },
        statusText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666'
        },
        priorityBadge: {
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 12,
            backgroundColor: '#ff5252'
        },
        priorityText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white
        },
        progressContainer: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        progressBar: {
            flex: 1,
            height: 6,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            borderRadius: 3,
            marginRight: 8
        },
        progressFill: {
            height: '100%',
            backgroundColor: '#ff8c42',
            borderRadius: 3,
        },
    })

    const renderTaskItem = ({ item, index }) => (
        <TouchableOpacity style={styles.taskCard}
            onPress={() => navigation.navigate('ManagerTaskDetails', { id: item?._id })}
        >
            <View style={styles.taskHeader}>
                <View style={styles.taskIcon}>
                    <Text style={{ color: white, fontSize: 16 }}>⚡</Text>
                </View>
                <CustomText style={styles.taskTitle}>
                    {item?.TaskTitle}
                </CustomText>
                {item.Status == 'Completed' && <View style={[
                    styles.checkbox,
                    item.Status == 'Completed' ? styles.checkboxCompleted : styles.checkboxUncompleted
                ]}>
                    {item.Status == 'Completed' && (
                        <Text style={{ color: 'white', fontSize: 14 }}>✓</Text>
                    )}
                </View>}
            </View>

            <View style={styles.taskMeta}>
                <View style={styles.statusBadge}>
                    <View style={styles.statusDot} />
                    <CustomText style={styles.statusText}>
                        {item?.Status}
                    </CustomText>
                </View>
                <View style={styles.priorityBadge}>
                    <CustomText style={styles.priorityText}>
                        🏃 {item?.Priority}
                    </CustomText>
                </View>
            </View>

            <View style={styles.progressContainer}>
            </View>
        </TouchableOpacity>
    )

    if (loading) {
        return <ManagerHomeShimmer />;
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                backgroundColor={isDarkMode ? '#2a2a2a' : white}
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.profileImage}>
                    <CustomText style={styles.profileText}>T</CustomText>
                </View>
                <View style={styles.userInfo}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <CustomText style={styles.userName}>
                            {selector?.Name}
                        </CustomText>
                        <Verified />
                    </View>
                    <CustomText style={styles.userRole}>
                        {selector?.JobRole}
                    </CustomText>
                </View>
                <View style={styles.headerIcons}>
                    <TouchableOpacity style={styles.iconButton}
                        onPress={() => navigation.navigate('Notification')}
                    >
                        <BellIcon />
                      
                  
                     
                            {/* {notificationCount > 0 && ( */}
                            <View
                                style={{}}>
                                <CustomText style={{ color: App_Primary_color, fontSize: 13, fontWeight: 'bold', position: 'absolute', top: -40, right: -15}}>
                                    {notificationCount}
                                </CustomText>
                            </View>
                            {/* )} */}
                     
                    </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={managerAllTask}
                keyExtractor={(item) => item?._id.toString()}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={() => (
                    <>
                        {/* Summary Card */}
                        <View style={styles.summaryCard}>
                            <View style={styles.summaryContent}>
                                <CustomText style={styles.summaryTitle}>
                                    My Work Summary
                                </CustomText>
                                <CustomText style={styles.summarySubtitle}>
                                    Today task & presence activity
                                </CustomText>
                            </View>

                            <Cctv style={{ position: 'absolute', right: -10 }} />
                        </View>

                        {/* Today Task Section */}
                        <View style={styles.todayTaskSection}>
                            <View style={styles.sectionHeader}>
                                <CustomText style={styles.todayTaskTitle}>
                                    Today Task
                                </CustomText>
                                <View style={styles.taskCount}>
                                    <CustomText style={styles.taskCountText}>
                                        {managerAllTask?.length}
                                    </CustomText>
                                </View>
                            </View>
                            <CustomText style={styles.sectionSubtitle}>
                                The tasks assigned to you for today
                            </CustomText>
                        </View>
                    </>
                )}
                renderItem={renderTaskItem}
                contentContainerStyle={{ paddingBottom: 100 }}
                ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
            />
        </SafeAreaView>
    )
}

export default ManagerHomeScreen