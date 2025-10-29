import React, { useEffect, useRef } from 'react';
import {
    View,
    StyleSheet,
    Animated,
    ScrollView,
    Dimensions,
} from 'react-native';
import { useSelector } from 'react-redux';
import { App_Primary_color, white } from '../../common/Colors/colors';

const { width } = Dimensions.get('window');

const ReportsScreenShimmer = () => {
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
        summaryContainer: {
            paddingHorizontal: 20,
            marginTop: -90,
        },
        summaryCard: {
            backgroundColor: white,
            borderRadius: 20,
            padding: 20,
            marginBottom: 15,
            elevation: 3,
        },
        summaryTitleShimmer: {
            width: 150,
            height: 16,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            marginBottom: 8,
        },
        summarySubtitleShimmer: {
            width: 180,
            height: 13,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            marginBottom: 15,
        },
        summaryStats: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        statItem: {
            borderWidth: 1,
            paddingHorizontal: 10,
            paddingRight: 55,
            borderRadius: 7,
            borderColor: 'lightgray',
            backgroundColor: '#F9F9F9',
            paddingVertical: 9,
        },
        statNumberShimmer: {
            width: 40,
            height: 20,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            marginBottom: 4,
        },
        statLabelShimmer: {
            width: 60,
            height: 12,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        tabContainer: {
            flexDirection: 'row',
            paddingHorizontal: 20,
            paddingVertical: 20,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
            gap: 12,
        },
        tabShimmer: {
            flex: 1,
            height: 40,
            borderRadius: 25,
            backgroundColor: isDarkMode ? '#333' : '#E5E7EB',
        },
        chartSection: {
            paddingHorizontal: 20,
            marginBottom: 20,
        },
        sectionTitleShimmer: {
            width: 120,
            height: 16,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
            marginBottom: 15,
        },
        chartCard: {
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            borderRadius: 16,
            padding: 20,
            elevation: 2,
        },
        chartTitleShimmer: {
            width: 180,
            height: 14,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            marginBottom: 10,
        },
        chartSubtitleShimmer: {
            width: 80,
            height: 12,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            marginBottom: 15,
        },
        chartShimmer: {
            width: '100%',
            height: 200,
            borderRadius: 16,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
        },
        reportsSection: {
            paddingHorizontal: 20,
        },
        reportHeaderRow: {
            flexDirection: 'row',
            gap: 10,
            marginBottom: 10,
        },
        weekTitleShimmer: {
            width: 80,
            height: 14,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        weekDateShimmer: {
            width: 100,
            height: 12,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        reportItem: {
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            borderRadius: 12,
            padding: 16,
            marginBottom: 20,
            elevation: 1,
        },
        reportStatsRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        statItemSmallShimmer: {
            flexDirection: 'row',
            gap: 10,
        },
        statLabelSmallShimmer: {
            width: 70,
            height: 12,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
        },
        statValueSmallShimmer: {
            width: 50,
            height: 14,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
        },
    });

    return (
        <View style={styles.container}>
            {/* Summary Card Shimmer */}
            <View style={styles.summaryContainer}>
                <View style={styles.summaryCard}>
                    <Animated.View style={[styles.summaryTitleShimmer, { opacity }]} />
                    <Animated.View style={[styles.summarySubtitleShimmer, { opacity }]} />
                    <View style={styles.summaryStats}>
                        <View style={styles.statItem}>
                            <Animated.View style={[styles.statNumberShimmer, { opacity }]} />
                            <Animated.View style={[styles.statLabelShimmer, { opacity }]} />
                        </View>
                        <View style={styles.statItem}>
                            <Animated.View style={[styles.statNumberShimmer, { opacity }]} />
                            <Animated.View style={[styles.statLabelShimmer, { opacity }]} />
                        </View>
                    </View>
                </View>
            </View>

            {/* Tabs Shimmer */}
            <View style={styles.tabContainer}>
                <Animated.View style={[styles.tabShimmer, { opacity }]} />
                <Animated.View style={[styles.tabShimmer, { opacity }]} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Chart Section 1 */}
                <View style={styles.chartSection}>
                    <Animated.View style={[styles.sectionTitleShimmer, { opacity }]} />
                    <View style={styles.chartCard}>
                        <Animated.View style={[styles.chartTitleShimmer, { opacity }]} />
                        <Animated.View style={[styles.chartSubtitleShimmer, { opacity }]} />
                        <Animated.View style={[styles.chartShimmer, { opacity }]} />
                    </View>
                </View>

                {/* Chart Section 2 */}
                <View style={styles.chartSection}>
                    <Animated.View style={[styles.sectionTitleShimmer, { opacity }]} />
                    <View style={styles.chartCard}>
                        <Animated.View style={[styles.chartTitleShimmer, { opacity }]} />
                        <Animated.View style={[styles.chartSubtitleShimmer, { opacity }]} />
                        <Animated.View style={[styles.chartShimmer, { opacity }]} />
                    </View>
                </View>

                {/* Reports List Shimmer */}
                <View style={styles.reportsSection}>
                    {[1, 2, 3, 4].map((item) => (
                        <View key={item}>
                            <View style={styles.reportHeaderRow}>
                                <Animated.View style={[styles.weekTitleShimmer, { opacity }]} />
                                <Animated.View style={[styles.weekDateShimmer, { opacity }]} />
                            </View>
                            <View style={styles.reportItem}>
                                <View style={styles.reportStatsRow}>
                                    <View style={styles.statItemSmallShimmer}>
                                        <Animated.View style={[styles.statLabelSmallShimmer, { opacity }]} />
                                        <Animated.View style={[styles.statValueSmallShimmer, { opacity }]} />
                                    </View>
                                    <View style={styles.statItemSmallShimmer}>
                                        <Animated.View style={[styles.statLabelSmallShimmer, { opacity }]} />
                                        <Animated.View style={[styles.statValueSmallShimmer, { opacity }]} />
                                    </View>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

export default ReportsScreenShimmer;