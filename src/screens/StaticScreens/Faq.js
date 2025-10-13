import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    Animated,
} from 'react-native';
import { useSelector } from 'react-redux';
import { App_Primary_color, darkBlue, white } from '../../common/Colors/colors';
import { FONTS_FAMILY } from '../../assets/Fonts';
import CustomText from '../../components/TextComponent';
import CommonSimpleHeader from '../../components/CommonSImpleHeader';

const FAQHelpScreen = ({ navigation }) => {
    const { isDarkMode } = useSelector(state => state.theme);
    const [selectedTab, setSelectedTab] = useState('FAQ');
    const [expandedItems, setExpandedItems] = useState({});

    const tabs = ['FAQ', 'Help'];

    const faqData = [
        {
            id: 1,
            category: 'Attendance',
            question: 'How do I clock in/out?',
            answer: 'To clock in or out, go to the Attendance screen and tap the "Clock In Now" button. Make sure your location services are enabled for accurate tracking.'
        },
        {
            id: 2,
            category: 'Attendance',
            question: 'What if I forget to clock in?',
            answer: 'If you forget to clock in, please contact your manager immediately. They can manually adjust your attendance record through the admin panel.'
        },
        {
            id: 3,
            category: 'Attendance',
            question: 'How do I apply for leave?',
            answer: 'Navigate to the Attendance screen and tap "Apply Leave" button. Fill in the required details including leave type, dates, and reason, then submit for approval.'
        },
        {
            id: 4,
            category: 'Orders',
            question: 'How do I track my assigned orders?',
            answer: 'Go to Order Management screen where you can see all your orders categorized as Pending, In-Transit, and Delivered. Each order shows complete details and status.'
        },
        {
            id: 5,
            category: 'Orders',
            question: 'How do I mark an order as delivered?',
            answer: 'Open the order from your list and tap "Mark Delivered" button. You need to be at the delivery location for this action to complete successfully.'
        },
        {
            id: 6,
            category: 'Reports',
            question: 'Where can I view my work reports?',
            answer: 'Access the Reports screen from the main menu. You can view your analytics, working hours, and weekly performance reports with detailed breakdowns.'
        },
        {
            id: 7,
            category: 'Tasks',
            question: 'How are tasks assigned to me?',
            answer: 'Your manager assigns tasks through the admin panel. You will receive notifications and can view all assigned tasks in the Tasks section with priorities and deadlines.'
        },
     
    ];

    const helpData = [
        {
            id: 1,
            title: 'Getting Started',
            icon: '🚀',
            description: 'Welcome to our employee management app! Here you can manage your attendance, track orders, view reports, and stay connected with your team.',
            points: [
                'Complete your profile setup',
                'Enable location and notification permissions',
                'Familiarize yourself with the main dashboard',
                'Set up your clock-in schedule'
            ]
        },
        {
            id: 2,
            title: 'Attendance Management',
            icon: '⏰',
            description: 'Efficiently manage your work hours and attendance records.',
            points: [
                'Clock in at the start of your shift',
                'Clock out at the end of your shift',
                'View your daily and monthly working hours',
                'Apply for leave when needed',
                'Track your attendance history'
            ]
        },
        {
            id: 3,
            title: 'Order Management',
            icon: '📦',
            description: 'Handle your delivery orders with ease.',
            points: [
                'View all assigned orders in one place',
                'Update order status (Pending, In-Transit, Delivered)',
                'Access customer information and delivery addresses',
                'Submit order completion reports',
                'Track your delivery performance'
            ]
        },
        {
            id: 4,
            title: 'Reports & Analytics',
            icon: '📊',
            description: 'Monitor your performance and productivity.',
            points: [
                'View weekly and monthly work reports',
                'Track your working hours trends',
                'See task completion rates',
                'Access performance analytics',
                'Download reports for your records'
            ]
        },
        {
            id: 5,
            title: 'Contact Support',
            icon: '💬',
            description: 'Need help? We\'re here for you!',
            points: [
                'Email: support@company.com',
                'Phone: +91 1234567890',
                'Working Hours: 9 AM - 6 PM (Mon-Fri)',
                'Emergency Support: 24/7 available',
                'Response Time: Within 24 hours'
            ]
        },
        {
            id: 6,
            title: 'App Features',
            icon: '✨',
            description: 'Explore all the powerful features available to you.',
            points: [
                'Real-time attendance tracking with GPS',
                'Push notifications for important updates',
                'Dark mode for comfortable viewing',
                'Offline data sync when connection is restored',
                'Multi-language support'
            ]
        }
    ];

    const toggleExpand = (id) => {
        setExpandedItems(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        },
        tabContainer: {
            flexDirection: 'row',
            paddingHorizontal: 20,
            paddingVertical: 10,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
            gap: 12,
        },
        tabButton: {
            flex: 1,
            paddingVertical: 5,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
        },
        tabButtonActive: {
            backgroundColor: darkBlue,
        },
        tabButtonInactive: {
            backgroundColor: isDarkMode ? '#333' : '#E5E7EB',
        },
        tabText: {
            fontSize: 15,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
        },
        tabTextActive: {
            color: white,
        },
        tabTextInactive: {
            color: isDarkMode ? '#ccc' : '#6B7280',
        },
        contentContainer: {
            paddingHorizontal: 20,
            paddingBottom: 100,
        },
        // FAQ Styles
        faqItem: {
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            borderRadius: 12,
            marginBottom: 12,
            overflow: 'hidden',
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        },
        faqHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            padding: 16,
        },
        categoryBadge: {
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
            backgroundColor: App_Primary_color,
            marginRight: 12,
        },
        categoryText: {
            fontSize: 11,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white,
        },
        questionContainer: {
            flex: 1,
        },
        questionText: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: isDarkMode ? white : '#333',
        },
        expandIcon: {
            fontSize: 20,
            color: isDarkMode ? white : '#333',
            marginLeft: 8,
        },
        answerContainer: {
            paddingHorizontal: 16,
            paddingBottom: 16,
            paddingTop: 8,
        },
        answerText: {
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666',
            lineHeight: 20,
        },
        // Help Styles
        helpCard: {
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        },
        helpHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
        },
        helpIcon: {
            fontSize: 32,
            marginRight: 12,
        },
        helpTitle: {
            fontSize: 18,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: isDarkMode ? white : '#333',
            flex: 1,
        },
        helpDescription: {
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666',
            lineHeight: 20,
            marginBottom: 12,
        },
        pointsContainer: {
            marginTop: 8,
        },
        pointItem: {
            flexDirection: 'row',
            alignItems: 'flex-start',
            marginBottom: 8,
        },
        bullet: {
            fontSize: 16,
            color: App_Primary_color,
            marginRight: 10,
            marginTop: 2,
        },
        pointText: {
            flex: 1,
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ddd' : '#555',
            lineHeight: 20,
        },
    });

    const renderFAQItem = ({ item }) => {
        const isExpanded = expandedItems[item.id];

        return (
            <TouchableOpacity
                style={styles.faqItem}
                onPress={() => toggleExpand(item.id)}
                activeOpacity={0.7}
            >
                <View style={styles.faqHeader}>
                    <View style={styles.categoryBadge}>
                        <CustomText style={styles.categoryText}>
                            {item.category}
                        </CustomText>
                    </View>
                    <View style={styles.questionContainer}>
                        <CustomText style={styles.questionText}>
                            {item.question}
                        </CustomText>
                    </View>
                    <Text style={styles.expandIcon}>
                        {isExpanded ? '−' : '+'}
                    </Text>
                </View>
                {isExpanded && (
                    <View style={styles.answerContainer}>
                        <CustomText style={styles.answerText}>
                            {item.answer}
                        </CustomText>
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    const renderHelpCard = ({ item }) => (
        <View style={styles.helpCard}>
            <View style={styles.helpHeader}>
                <Text style={styles.helpIcon}>{item.icon}</Text>
                <CustomText style={styles.helpTitle}>
                    {item.title}
                </CustomText>
            </View>
            <CustomText style={styles.helpDescription}>
                {item.description}
            </CustomText>
            <View style={styles.pointsContainer}>
                {item.points.map((point, index) => (
                    <View key={index} style={styles.pointItem}>
                        <Text style={styles.bullet}>•</Text>
                        <CustomText style={styles.pointText}>
                            {point}
                        </CustomText>
                    </View>
                ))}
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                backgroundColor={white}
                barStyle={'dark-content'}
            />
            <CommonSimpleHeader
                title={'FAQ & Help'}
                navigation={navigation}
            />

            {/* Tabs */}
            <View style={styles.tabContainer}>
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[
                            styles.tabButton,
                            selectedTab === tab
                                ? styles.tabButtonActive
                                : styles.tabButtonInactive,
                        ]}
                        onPress={() => setSelectedTab(tab)}
                    >
                        <CustomText
                            style={[
                                styles.tabText,
                                selectedTab === tab
                                    ? styles.tabTextActive
                                    : styles.tabTextInactive,
                            ]}
                        >
                            {tab}
                        </CustomText>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Content */}
            <ScrollView
                style={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {selectedTab === 'FAQ' ? (
                    <>
                        {faqData.map((item) => (
                            <View key={item.id}>
                                {renderFAQItem({ item })}
                            </View>
                        ))}
                    </>
                ) : (
                    <>
                        {helpData.map((item) => (
                            <View key={item.id}>
                                {renderHelpCard({ item })}
                            </View>
                        ))}
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

export default FAQHelpScreen;