import React, { useEffect, useRef } from 'react';
import {
    View,
    StyleSheet,
    Animated,
    ScrollView,
    Dimensions,
} from 'react-native';
import { useSelector } from 'react-redux';
import { white } from '../../common/Colors/colors';

const { width } = Dimensions.get('window');

const AttendanceScreenShimmer = () => {
    const { isDarkMode } = useSelector(state => state.theme);
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(shimmerAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(shimmerAnim, {
                    toValue: 0,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    const opacity = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 0.7],
    });

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        },
        workingSummaryCard: {
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            margin: 16,
            marginTop: -90,
            borderRadius: 20,
            padding: 20,
            elevation: 8,
        },
        cardTitleShimmer: {
            width: 150,
            height: 18,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            marginBottom: 10,
        },
        payPeriodShimmer: {
            width: 200,
            height: 12,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            marginBottom: 16,
        },
        hoursContainer: {
            flexDirection: 'row',
            marginBottom: 17,
            gap: 8,
        },
        hoursSection: {
            flex: 1,
            alignItems: 'center',
            paddingVertical: 10,
            backgroundColor: isDarkMode ? '#333' : '#f8f9fa',
            borderRadius: 15,
            borderWidth: 1,
            borderColor: 'lightgray',
        },
        hoursLabelShimmer: {
            width: 80,
            height: 13,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            marginBottom: 8,
        },
        hoursValueShimmer: {
            width: 60,
            height: 20,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
        },
        buttonsRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            gap: 10,
        },
        buttonShimmer: {
            flex: 1,
            height: 48,
            borderRadius: 12,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
        },
        attendanceHistory: {
            paddingHorizontal: 20,
            flex: 1,
        },
        attendanceItem: {
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            borderRadius: 16,
            padding: 20,
            marginBottom: 15,
            elevation: 1,
        },
        dateHeaderRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 15,
        },
        calendarIconShimmer: {
            width: 24,
            height: 24,
            borderRadius: 6,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            marginRight: 10,
        },
        dateTextShimmer: {
            width: 150,
            height: 13,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
        },
        attendanceDetails: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 0.6,
            borderRadius: 12,
            padding: 10,
            backgroundColor: isDarkMode ? '#333' : '#EAECF0',
            borderColor: isDarkMode ? '#555' : 'rgba(192, 190, 192, 0.8)',
        },
        detailSection: {
            flex: 1,
        },
        detailLabelShimmer: {
            width: 70,
            height: 13,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#d0d0d0',
            marginBottom: 8,
        },
        detailValueShimmer: {
            width: 90,
            height: 14,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#d0d0d0',
        },
        clockInOutSection: {
            flex: 1.5,
            alignItems: 'flex-end',
        },
        clockInOutShimmer: {
            width: 120,
            height: 14,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#d0d0d0',
        },
    });

    return (
        <View style={styles.container}>
            {/* Working Summary Card Shimmer */}
            <View style={styles.workingSummaryCard}>
                <Animated.View style={[styles.cardTitleShimmer, { opacity }]} />
                <Animated.View style={[styles.payPeriodShimmer, { opacity }]} />

                <View style={styles.hoursContainer}>
                    <View style={styles.hoursSection}>
                        <Animated.View style={[styles.hoursLabelShimmer, { opacity }]} />
                        <Animated.View style={[styles.hoursValueShimmer, { opacity }]} />
                    </View>

                    <View style={styles.hoursSection}>
                        <Animated.View style={[styles.hoursLabelShimmer, { opacity }]} />
                        <Animated.View style={[styles.hoursValueShimmer, { opacity }]} />
                    </View>
                </View>

                <View style={styles.buttonsRow}>
                    <Animated.View style={[styles.buttonShimmer, { opacity }]} />
                    <Animated.View style={[styles.buttonShimmer, { opacity }]} />
                </View>
            </View>

            {/* Attendance History Shimmer */}
            <ScrollView 
                style={styles.attendanceHistory}
                showsVerticalScrollIndicator={false}
            >
                {[1, 2, 3, 4, 5].map((item) => (
                    <View key={item} style={styles.attendanceItem}>
                        {/* Date Header */}
                        <View style={styles.dateHeaderRow}>
                            <Animated.View style={[styles.calendarIconShimmer, { opacity }]} />
                            <Animated.View style={[styles.dateTextShimmer, { opacity }]} />
                        </View>

                        {/* Attendance Details */}
                        <View style={styles.attendanceDetails}>
                            <View style={styles.detailSection}>
                                <Animated.View style={[styles.detailLabelShimmer, { opacity }]} />
                                <Animated.View style={[styles.detailValueShimmer, { opacity }]} />
                            </View>

                            <View style={styles.clockInOutSection}>
                                <Animated.View style={[styles.detailLabelShimmer, { opacity }]} />
                                <Animated.View style={[styles.clockInOutShimmer, { opacity }]} />
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

export default AttendanceScreenShimmer;