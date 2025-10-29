// import React, { useState } from 'react'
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
//     ScrollView,
// } from 'react-native'
// import { useSelector } from 'react-redux'
// import { App_Primary_color, darkMode25, white } from '../../../common/Colors/colors'
// import CustomText from '../../../components/TextComponent'
// import { FONTS_FAMILY } from '../../../assets/Fonts'
// import { BellIcon, Cctv, Msg, Verified } from '../../../assets/SVGs'

// const { width } = Dimensions.get('window')

// const EmployeeTaskAssigned = ({ navigation }) => {
//     const { isDarkMode } = useSelector(state => state.theme)
//     const [selectedTab, setSelectedTab] = useState('In Progress')

//     // Tab data
//     const tabs = [
//         { name: 'All', count: 3 },
//         { name: 'In Progress', count: 2 },
//         { name: 'Pending', count: 2 },
//         { name: 'Finish', count: 2 }
//     ]



//     // Task data
//     const taskData = [
//         {
//             id: 1,
//             title: "Wiring Dashboard Analytics",
//             status: "In Progress",
//             priority: "High",
//             isCompleted: true,
//             progress: 85
//         },
//         {
//             id: 2,
//             title: "Wiring Dashboard Analytics",
//             status: "In Progress",
//             priority: "High",
//             isCompleted: false,
//             progress: 65
//         },
//         {
//             id: 3,
//             title: "Wiring Dashboard Analytics",
//             status: "In Progress",
//             priority: "High",
//             isCompleted: false,
//             progress: 45
//         },
//         {
//             id: 4,
//             title: "Wiring Dashboard Analytics",
//             status: "In Progress",
//             priority: "High",
//             isCompleted: false,
//             progress: 75
//         },
//     ]

//     const styles = StyleSheet.create({
//         container: {
//             flex: 1,
//             backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
//         },
//         header: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             paddingHorizontal: 20,
//             paddingVertical: 25,
//             backgroundColor: App_Primary_color,
//             elevation: 2,
//             shadowColor: '#000',
//             shadowOffset: { width: 0, height: 2 },
//             shadowOpacity: 0.1,
//             shadowRadius: 4,
//             marginBottom: 0,
//             borderBottomLeftRadius: 30,
//             borderBottomRightRadius: 30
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
//             fontSize: 19,
//             fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//             color: white,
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
//             fontSize: 13,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             color: white,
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
//         // Tab Styles
//         tabContainer: {
//             flexDirection: 'row',
//             paddingHorizontal: 20,
//             paddingVertical: 20,
//             backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
//             gap: 8,
//             height:74,
//         },
//         tabButton: {
//             paddingHorizontal: 16,
//             paddingVertical: 8,
//             borderRadius: 20,
//             flexDirection: 'row',
//             alignItems: 'center',
//             gap: 6
//         },
//         tabButtonActive: {
//             backgroundColor: '#0F5B7A',
//         },
//         tabButtonInactive: {
//             backgroundColor: isDarkMode ? '#333' : '#E5E7EB',
//         },
//         tabText: {
//             fontSize: 12,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//         },
//         tabTextActive: {
//             color: white,
//         },
//         tabTextInactive: {
//             color: isDarkMode ? '#ccc' : '#6B7280',
//         },
//         tabCount: {
//             backgroundColor: App_Primary_color,
//             minWidth: 20,
//             height: 20,
//             borderRadius: 10,
//             alignItems: 'center',
//             justifyContent: 'center',
//             paddingHorizontal: 6
//         },
//         tabCountInactive: {
//             backgroundColor: isDarkMode ? '#555' : '#9CA3AF',
//         },
//         tabCountText: {
//             fontSize: 12,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             color: white,
//         },
//         tabCountTextInactive: {
//             color: white,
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
//             justifyContent: 'center'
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

//     const renderTabButton = (tab) => {
//         const isActive = selectedTab === tab.name
//         return (
//             <TouchableOpacity
//                 key={tab.name}
//                 style={[
//                     styles.tabButton,
//                     isActive ? styles.tabButtonActive : styles.tabButtonInactive
//                 ]}
//                 onPress={() => setSelectedTab(tab.name)}
//             >
//                 <CustomText style={[
//                     styles.tabText,
//                     isActive ? styles.tabTextActive : styles.tabTextInactive
//                 ]}>
//                     {tab.name}
//                 </CustomText>
//                 <View style={[
//                     styles.tabCount,
//                     !isActive && styles.tabCountInactive
//                 ]}>
//                     <CustomText style={[
//                         styles.tabCountText,
//                         !isActive && styles.tabCountTextInactive
//                     ]}>
//                         {tab.count}
//                     </CustomText>
//                 </View>
//             </TouchableOpacity>
//         )
//     }

//     const renderTaskItem = ({ item, index }) => (
//         <TouchableOpacity style={styles.taskCard}
//         onPress={()=>navigation.navigate('TaskDetails')}
//         >
//             <View style={styles.taskHeader}>
//                 <View style={styles.taskIcon}>
//                     <Text style={{ color: white, fontSize: 16 }}>⚡</Text>
//                 </View>
//                 <CustomText style={styles.taskTitle}>
//                     {item.title}
//                 </CustomText>
//                 <View style={[
//                     styles.checkbox,
//                     item.isCompleted ? styles.checkboxCompleted : styles.checkboxUncompleted
//                 ]}>
//                     {item.isCompleted && (
//                         <Text style={{ color: white, fontSize: 14 }}>✓</Text>
//                     )}
//                 </View>
//             </View>

//             <View style={styles.taskMeta}>
//                 <View style={styles.statusBadge}>
//                     <View style={styles.statusDot} />
//                     <CustomText style={styles.statusText}>
//                         {item.status}
//                     </CustomText>
//                 </View>
//                 <View style={styles.priorityBadge}>
//                     <CustomText style={styles.priorityText}>
//                         🏃 {item.priority}
//                     </CustomText>
//                 </View>
//             </View>

//             <View style={styles.progressContainer}>
//                 <View style={styles.progressBar}>
//                     <View
//                         style={[
//                             styles.progressFill,
//                             { width: `${item.progress}%` }
//                         ]}
//                     />
//                 </View>
//             </View>
//         </TouchableOpacity>
//     )

//     return (
//         <SafeAreaView style={styles.container}>
//             <StatusBar
//                 backgroundColor={App_Primary_color}
//                 barStyle={isDarkMode ? 'light-content' : 'dark-content'}
//             />

//             {/* Header */}
//             <View style={styles.header}>
//                 <View style={styles.userInfo}>
//                     <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
//                         <CustomText style={styles.userName}>
//                             Task Assigned
//                         </CustomText>
//                     </View>
//                     <CustomText style={styles.userRole}>
//                         Let's tackle your to do list
//                     </CustomText>
//                 </View>
//             </View>

//             {/* Tabs */}
//             <ScrollView horizontal  contentContainerStyle={styles.tabContainer}>
//                 {tabs.map(renderTabButton)}
//             </ScrollView>

//             <FlatList
//                 data={taskData}
//                 keyExtractor={(item) => item.id.toString()}
//                 showsVerticalScrollIndicator={false}
//                 renderItem={renderTaskItem}
//                 contentContainerStyle={{ paddingBottom: 100 }}
//                 ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
//             />

//         </SafeAreaView>
//     )
// }

// export default EmployeeTaskAssigned




import React, { useState, useEffect } from 'react'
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
    ScrollView,
} from 'react-native'
import { useSelector } from 'react-redux'
import { App_Primary_color, darkMode25, white } from '../../../common/Colors/colors'
import CustomText from '../../../components/TextComponent'
import { FONTS_FAMILY } from '../../../assets/Fonts'
import { BellIcon, Cctv, Msg, Verified } from '../../../assets/SVGs'
import useLoader from '../../../utils/LoaderHook'
import urls from '../../../config/urls'
import { apiGet } from '../../../utils/Apis'
import ManagerHomeShimmer from '../../../components/Skeleton/HomeSkeleton'

const { width } = Dimensions.get('window')

const EmployeeTaskAssigned = ({ navigation }) => {
    const { isDarkMode } = useSelector(state => state.theme)
    const { showLoader, hideLoader } = useLoader()
        const [loading, setLoading] = useState(true);


    const [selectedTab, setSelectedTab] = useState('All')
    const [taskData, setTaskData] = useState([])
    const [tabCounts, setTabCounts] = useState({
        All: 0,
        'In Progress': 0,
        Pending: 0,
        Completed: 0
    })

    // Tab data with dynamic counts
    const tabs = [
        { name: 'All', count: tabCounts.All, status: '' },
        { name: 'In Progress', count: tabCounts['In Progress'], status: 'InProgress' },
        { name: 'Pending', count: tabCounts.Pending, status: 'Pending' },
        { name: 'Completed', count: tabCounts.Completed, status: 'Completed' }
    ]

    // Get tasks on component mount
    useEffect(() => {
        getTasks('All', '')
    }, [])

    // Get tasks when tab changes
    useEffect(() => {
        const currentTab = tabs.find(tab => tab.name === selectedTab)
        if (currentTab) {
            getTasks(selectedTab, currentTab.status)
        }
    }, [selectedTab])

   

    const getTasks = async (tabName, status) => {
        try {
          setLoading(true);

            // API endpoint based on tab selection
            let endpoint = ''

            if (tabName === 'All') {
                endpoint = `${urls.getAllEmployeeTask}` // All tasks endpoint
            } else if (tabName === 'In Progress') {
                endpoint = `${urls.getEmployeeProgressTask}` // In Progress tasks endpoint
            } else if (tabName === 'Pending') {
                endpoint = `${urls.getEmployeePendingTask}` // Pending tasks endpoint
            } else if (tabName === 'Completed') {
                endpoint = `${urls.getEmployeeCompletedTask}` // Completed tasks endpoint
            }

            const res = await apiGet(endpoint)

            if (res?.data) {
                setTaskData(res.data)
                if (tabName === 'All') {
                    updateTabCounts(res.data)
                }
            }

            setLoading(false);

        } catch (error) {
            console.log('Error fetching tasks:', error)
            setLoading(false);
        }
    }

    const updateTabCounts = (allTasks) => {
        const counts = {
            All: allTasks.length,
            'In Progress': allTasks.filter(task => task.Status === 'InProgress').length,
            Pending: allTasks.filter(task => task.Status === 'Pending').length,
            Completed: allTasks.filter(task => task.Status === 'Completed').length
        }
        setTabCounts(counts)
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed':
                return '#4CAF50'
            case 'Pending':
                return '#FF9800'
            case 'InProgress':
                return '#2196F3'
            default:
                return '#666'
        }
    }

    const getStatusText = (status) => {
        switch (status) {
            case 'InProgress':
                return 'In Progress'
            default:
                return status
        }
    }

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High':
                return '#ff5252'
            case 'Medium':
                return '#ff9800'
            case 'Low':
                return '#4caf50'
            default:
                return '#666'
        }
    }

    const getDifficultyProgress = (difficulty) => {
        switch (difficulty) {
            case 'Easy':
                return 33
            case 'Medium':
                return 66
            case 'Hard':
                return 100
            default:
                return 50
        }
    }

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 25,
            backgroundColor: App_Primary_color,
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            marginBottom: 0,
            borderBottomLeftRadius: 30,
            borderBottomRightRadius: 30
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
            fontSize: 19,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: white,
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
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white,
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
        // Tab Styles
        tabContainer: {
            flexDirection: 'row',
            paddingHorizontal: 20,
            paddingVertical: 20,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
            gap: 8,
            height: 74,
        },
        tabButton: {
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 20,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6
        },
        tabButtonActive: {
            backgroundColor: '#0F5B7A',
        },
        tabButtonInactive: {
            backgroundColor: isDarkMode ? '#333' : '#E5E7EB',
        },
        tabText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
        },
        tabTextActive: {
            color: white,
        },
        tabTextInactive: {
            color: isDarkMode ? '#ccc' : '#6B7280',
        },
        tabCount: {
            backgroundColor: App_Primary_color,
            minWidth: 20,
            height: 20,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 6
        },
        tabCountInactive: {
            backgroundColor: isDarkMode ? '#555' : '#9CA3AF',
        },
        tabCountText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white,
        },
        tabCountTextInactive: {
            color: white,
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
            justifyContent: 'center'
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
            paddingHorizontal: 6,
            paddingVertical: 4,
            borderRadius: 12,
        },
        statusDot: {
            width: 6,
            height: 6,
            borderRadius: 3,
            marginRight: 6
        },
        statusText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: white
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
        emptyContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 50
        },
        emptyText: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: '#666',
            marginTop: 10
        }
    })

      if (loading) {
        return <ManagerHomeShimmer />;
    }

    const renderTabButton = (tab) => {
        const isActive = selectedTab === tab.name
        return (
            <TouchableOpacity
                key={tab.name}
                style={[
                    styles.tabButton,
                    isActive ? styles.tabButtonActive : styles.tabButtonInactive
                ]}
                onPress={() => setSelectedTab(tab.name)}
            >
                <CustomText style={[
                    styles.tabText,
                    isActive ? styles.tabTextActive : styles.tabTextInactive
                ]}>
                    {tab.name}
                </CustomText>
                <View style={[
                    styles.tabCount,
                    !isActive && styles.tabCountInactive
                ]}>
                    <CustomText style={[
                        styles.tabCountText,
                        !isActive && styles.tabCountTextInactive
                    ]}>
                        {tab.count}
                    </CustomText>
                </View>
            </TouchableOpacity>
        )
    }

    const renderTaskItem = ({ item, index }) => {
        const isCompleted = item.Status === 'Completed'
        const progress = getDifficultyProgress(item.Difficulty)

        return (
            <TouchableOpacity
                style={styles.taskCard}
                onPress={() => navigation.navigate('TaskDetails', { id: item._id })}
            >
                <View style={styles.taskHeader}>
                    <View style={styles.taskIcon}>
                        <Text style={{ color: white, fontSize: 16 }}>⚡</Text>
                    </View>
                    <CustomText style={styles.taskTitle}>
                        {item.TaskTitle}
                    </CustomText>
                    <View style={[
                        styles.checkbox,
                        isCompleted ? styles.checkboxCompleted : styles.checkboxUncompleted
                    ]}>
                        {isCompleted && (
                            <Text style={{ color: white, fontSize: 14 }}>✓</Text>
                        )}
                    </View>
                </View>

                <View style={styles.taskMeta}>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.Status) }]}>
                        <View style={[styles.statusDot, { backgroundColor: white }]} />
                        <CustomText style={styles.statusText}>
                            {getStatusText(item.Status)}
                        </CustomText>
                    </View>
                    <View style={[styles.priorityBadge]}>
                        <CustomText style={styles.priorityText}>
                            🏃 {item.Priority}
                        </CustomText>
                    </View>
                </View>

                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                { width: `${progress}%` }
                            ]}
                        />
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    const renderEmptyList = () => (
        <View style={styles.emptyContainer}>
            <Text style={{ fontSize: 40 }}>📋</Text>
            <CustomText style={styles.emptyText}>
                No tasks found for {selectedTab}
            </CustomText>
        </View>
    )

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                backgroundColor={App_Primary_color}
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.userInfo}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <CustomText style={styles.userName}>
                            Task Assigned
                        </CustomText>
                    </View>
                    <CustomText style={styles.userRole}>
                        Let's tackle your to do list
                    </CustomText>
                </View>
            </View>

            {/* Tabs */}
            <ScrollView
                horizontal
                contentContainerStyle={styles.tabContainer}
                showsHorizontalScrollIndicator={false}
            >
                {tabs.map(renderTabButton)}
            </ScrollView>

            <FlatList
                data={taskData}
                keyExtractor={(item) => item._id}
                showsVerticalScrollIndicator={false}
                renderItem={renderTaskItem}
                contentContainerStyle={{ paddingBottom: 100 }}
                ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
                ListEmptyComponent={renderEmptyList}
            />

        </SafeAreaView>
    )
}

export default EmployeeTaskAssigned