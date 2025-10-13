import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    StatusBar,
    FlatList,
} from 'react-native';
import { FONTS_FAMILY } from '../../../assets/Fonts';
import { App_Primary_color, darkBlue, darkMode25, font_gray, red, white } from '../../../common/Colors/colors';
import CustomText from '../../../components/TextComponent';
import { useSelector } from 'react-redux';
import CommonSimpleHeader from '../../../components/CommonSImpleHeader';
import { NotificationPageIcon } from '../../../assets/SVGs';
import useLoader from '../../../utils/LoaderHook';
import { apiDelete, apiGet } from '../../../utils/Apis';
import urls from '../../../config/urls';
import Feather from 'react-native-vector-icons/Feather'
import AntDesign from 'react-native-vector-icons/AntDesign'
import CustomButton from '../../../components/Button';
import SpaceBetweenRow from '../../../components/wrapper/spacebetween';
import { useIsFocused } from '@react-navigation/native';
import ManagerHomeShimmer from '../../../components/Skeleton/HomeSkeleton';
import NotificationShimmer from '../../../components/Skeleton/NotificationShimmer';


const EmployeeDetail = ({ navigation, route }) => {
    const { isDarkMode } = useSelector(state => state.theme);
    const [managerAllManagrsEmployee, setManagersEmployee] = useState([]);
    const { showLoader, hideLoader } = useLoader()

    const { employeeData } = route?.params
    // console.log('Employee Dtaa', employeeData);
    const isFocused = useIsFocused()
    const [loading, setLoading] = useState(true);



    useEffect(() => {
        fetchAllTaskofEmployee();
    }, [isFocused]);

    const fetchAllTaskofEmployee = async () => {
        try {
            setLoading(true);
            const response = await apiGet(
                `${urls.getAEmployeeTask}/${employeeData?._id}`
            );
            if (response?.data) {
                setManagersEmployee(response?.data);
                // console.log('ManagerTask:::::::', response?.data);

            }
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.error('Error fetching Employees:', error);
        }
    };


    const deleteEmployeeTask = async (id) => {
        try {
            setLoading(true);
            const response = await apiDelete(
                `${urls.deleteTask}/${id}`
            );
            fetchAllTaskofEmployee()
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.error('Error fetching Employees:', error);
        }
    };


    
    const deleteEmployee = async (id) => {
        try {
            setLoading(true);
            const response = await apiDelete(
                `/api/admin/DeleteEmployee/${employeeData?._id}`
            );
            setLoading(false)
            navigation.goBack()
        } catch (error) {
            setLoading(false)
            console.error('Error fetching Employees:', error);
        }
    };




    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDarkMode ? darkMode25 : '#EAECF0',
        },
        contentContainer: {
            flex: 1,
            paddingHorizontal: 16,
            paddingTop: 8,
        },
        notificationCard: {
            // backgroundColor: isDarkMode ? '#333' : white,
            borderRadius: 12,
            // marginBottom: 12,
            padding: 10,
            // shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            // elevation: 2,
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
            color: App_Primary_color,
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
            // marginBottom: 8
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
            // marginHorizontal: 16,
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
    });


    const renderTaskItem = ({ item, index }) => (
        <TouchableOpacity style={styles.taskCard}
            onPress={() => navigation.navigate('ManagerTaskDetails', { id: item?._id })}

        >
            {/* <SpaceBetweenRow> */}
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

            <SpaceBetweenRow>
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
                <View style={{ gap: 20, right: 0, bottom: 20 }}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('AddUpdateTask', { taskData: item, employeeId: employeeData?._id })}
                    >
                        <Feather
                            name={'edit'}
                            size={20}
                            color={darkBlue}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => deleteEmployeeTask(item?._id)}
                    >
                        <AntDesign
                            name={'delete'}
                            size={20}
                            color={red}
                        />
                    </TouchableOpacity>
                </View>

            </SpaceBetweenRow>

            {/* </SpaceBetweenRow> */}


            <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${100}%` }
                        ]}
                    />
                </View>
            </View>


        </TouchableOpacity>
    )

    const renderEmptyComponent = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📋</Text>
            <CustomText style={styles.emptyTitle}>No Tasks Found</CustomText>
            <CustomText style={styles.emptyDescription}>
                No tasks have been assigned to this employee yet. Tasks will appear here once they are assigned.
            </CustomText>
        </View>
    )

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={white} barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

            <CommonSimpleHeader title="Employee Detail"
                navigation={navigation}
            />
            <View style={{
                backgroundColor: 'white',
                flexDirection: 'row',
                gap: 30,
                paddingVertical: 10,
                width: '100%'
            }}>
                <NotificationPageIcon />
                <View>
                    <CustomText style={styles.notificationTitle}>{employeeData?.Name}</CustomText>
                    <CustomText style={styles.timeText}>{employeeData?.Email}</CustomText>
                    <CustomText style={{ ...styles.timeText, color: darkBlue }}>{employeeData?.JobRole}</CustomText>
                </View>

                <View style={{ gap: 20, left: 20 }}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('AddEmployee', { employeeData: employeeData })}
                    >
                        <Feather
                            name={'edit'}
                            size={20}
                            color={darkBlue}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                    onPress={deleteEmployee}
                    >
                        <AntDesign
                            name={'delete'}
                            size={20}
                            color={red}
                        />
                    </TouchableOpacity>
                </View>

            </View>

            {
                loading ? <NotificationShimmer /> :
                    <FlatList
                        data={managerAllManagrsEmployee}
                        keyExtractor={(item) => item?._id.toString()}
                        showsVerticalScrollIndicator={false}
                        renderItem={renderTaskItem}
                        contentContainerStyle={{ paddingBottom: 100 }}
                        ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
                        ListEmptyComponent={renderEmptyComponent}
                    />}
            <CustomButton
                title={'Add Task'}
                style={{
                    position: 'absolute',
                    bottom: 10,
                    width: 200,
                    right: 10
                }}
                onPress={() => navigation.navigate('AddUpdateTask', { employeeId: employeeData?._id })}
            />
        </SafeAreaView>
    );
};

export default EmployeeDetail;