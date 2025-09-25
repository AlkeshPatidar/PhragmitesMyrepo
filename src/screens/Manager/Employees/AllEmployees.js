import React, { useState } from 'react';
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

const AllEmployees = ({ navigation }) => {
    const { isDarkMode } = useSelector(state => state.theme);

    // Static notification data
    const notifications = [
        {
            id: 1,
            title: 'Alicia Rochefort',
            description: 'You have new task in the current new design. We have to new check new task. ',
            time: '09:10',
            icon: '📋',
            iconBg: '#E8E5FF',
            type: 'task'
        },
        {
            id: 2,
            title: 'Alicia Rochefort',
            description: 'Your expense request has been approved by admin. ',
            time: '09:10',
            icon: '✅',
            iconBg: '#E8F5E8',
            type: 'expense'
        },
        {
            id: 3,
            title: 'Alicia Rochefort',
            description: 'You have been invited to a meeting.',
            time: '09:10',
            icon: '👥',
            iconBg: '#E5F3FF',
            type: 'meeting'
        }
    ];

    const EmployeesCard = ({ item }) => (
        <TouchableOpacity style={styles.notificationCard}>
            <View style={styles.cardContent}>
                {/* <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
          <Text style={styles.iconText}>{item.icon}</Text>
        </View> */}
                <NotificationPageIcon />

                <View style={styles.contentContainer}>
                    <View style={styles.headerRow}>
                        <CustomText style={styles.notificationTitle} numberOfLines={1}>
                            {item.title}
                        </CustomText>
                        <CustomText style={styles.timeText}>
                            {item.time}
                        </CustomText>
                    </View>

                    <CustomText style={styles.notificationDescription} numberOfLines={3}>
                        {'Alicia@gmail.com1'}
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
            <StatusBar backgroundColor={white} barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

            <CommonSimpleHeader title="All Employees"
                navigation={navigation}
            />

            <ScrollView
                style={styles.contentContainer}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
            >
                {notifications.length > 0 ? (
                    notifications.map((item) => (
                        <EmployeesCard key={item.id} item={item} />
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
        </SafeAreaView>
    );
};

export default AllEmployees;