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
import { FONTS_FAMILY } from '../../../assets/Fonts';
import { App_Primary_color, darkMode25, font_gray, white } from '../../../common/Colors/colors';
import CustomText from '../../../components/TextComponent';
import { useSelector } from 'react-redux';
import CommonSimpleHeader from '../../../components/CommonSImpleHeader';
import { NotificationPageIcon } from '../../../assets/SVGs';
import useLoader from '../../../utils/LoaderHook';
import { apiGet } from '../../../utils/Apis';
import urls from '../../../config/urls';
import CustomButton from '../../../components/Button';
import { useIsFocused } from '@react-navigation/native';
import NotificationShimmer from '../../../components/Skeleton/NotificationShimmer';

const AllEmployees = ({ navigation }) => {
    const { isDarkMode } = useSelector(state => state.theme);
    const [managerAllManagrsEmployee, setManagersEmployee] = useState([]);
    const { showLoader, hideLoader } = useLoader()
    const isFocused = useIsFocused()
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchManagerEmployees();
    }, [isFocused]);

    const fetchManagerEmployees = async () => {
        try {
            setLoading(true);
            const response = await apiGet(
                urls.getAllManagersEmployees
            );
            if (response?.data) {
                setManagersEmployee(response.data);
                // console.log('ManagerTask:::::::', response?.data);

            }

            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.error('Error fetching Employees:', error);
        }
    };




    const EmployeesCard = ({ item }) => (
        <TouchableOpacity style={styles.notificationCard}
            onPress={() => navigation.navigate('EmployeeDetail', { employeeData: item })}
        >
            <View style={styles.cardContent}>

                <NotificationPageIcon />

                <View style={styles.contentContainer}>
                    <View style={styles.headerRow}>
                        <CustomText style={styles.notificationTitle} numberOfLines={1}>
                            {item?.Name}
                        </CustomText>
                        <CustomText style={styles.timeText}>
                            {item?.DateOfJoining}
                        </CustomText>
                    </View>

                    <CustomText style={styles.notificationDescription} numberOfLines={3}>
                        {item?.Email}
                    </CustomText>
                    <CustomText style={styles.timeText}>
                        {item.JobRole}
                    </CustomText>
                </View>
            </View>
        </TouchableOpacity>
    );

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
            // marginBottom: 12,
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
    });

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={white} barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

            <CommonSimpleHeader title="All Employees"
                navigation={navigation}
            />
            {
                loading ? (
                    <NotificationShimmer />
                ) : (

                    <ScrollView
                        style={styles.contentContainer}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 20 }}
                    >
                        {managerAllManagrsEmployee.length > 0 ? (
                            managerAllManagrsEmployee.map((item) => (
                                <EmployeesCard key={item.id} item={item} />
                            ))
                        ) : (
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyIcon}>🔔</Text>
                                <CustomText style={styles.emptyTitle}>
                                    No Employees
                                </CustomText>
                                <CustomText style={styles.emptyDescription}>
                                    You're all caught up! New Employees will appear here when they arrive.
                                </CustomText>
                            </View>
                        )}
                    </ScrollView>
                )
            }


            <CustomButton
                title={'Add Employee'}
                style={{
                    position: 'absolute',
                    bottom: 10,
                    width: 200,
                    right: 10
                }}
                onPress={() => navigation.navigate('AddEmployee')}
            />
        </SafeAreaView>
    );
};

export default AllEmployees;