import React, { useEffect, useRef } from 'react';
import {
    View,
    StyleSheet,
    Animated,
    Dimensions,
} from 'react-native';
import { useSelector } from 'react-redux';
import { white } from '../../common/Colors/colors';

const { width } = Dimensions.get('window');

const ManagerHomeShimmer = () => {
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
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 15,
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            elevation: 2,
        },
        shimmerBox: {
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
            borderRadius: 8,
        },
        profileShimmer: {
            width: 40,
            height: 40,
            borderRadius: 25,
            marginRight: 12,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        userInfoShimmer: {
            flex: 1,
        },
        nameShimmer: {
            width: 120,
            height: 16,
            borderRadius: 4,
            marginBottom: 8,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        roleShimmer: {
            width: 80,
            height: 12,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        iconShimmer: {
            width: 40,
            height: 40,
            borderRadius: 20,
            marginLeft: 10,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        summaryCard: {
            margin: 20,
            marginBottom: 15,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
            borderRadius: 20,
            padding: 20,
            height: 100,
        },
        todayTaskSection: {
            paddingHorizontal: 20,
            marginBottom: 20,
        },
        sectionTitleShimmer: {
            width: 150,
            height: 14,
            borderRadius: 4,
            marginBottom: 8,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        sectionSubtitleShimmer: {
            width: 200,
            height: 12,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        taskCard: {
            backgroundColor: isDarkMode ? '#2a2a2a' : '#EAECF0',
            marginHorizontal: 16,
            marginBottom: 12,
            borderRadius: 16,
            padding: 16,
        },
        taskHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
        },
        taskIconShimmer: {
            width: 40,
            height: 40,
            borderRadius: 20,
            marginRight: 12,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        taskTitleShimmer: {
            flex: 1,
            height: 14,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        taskMeta: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
            gap: 12,
        },
        statusBadgeShimmer: {
            width: 80,
            height: 24,
            borderRadius: 12,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
        priorityBadgeShimmer: {
            width: 60,
            height: 24,
            borderRadius: 12,
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
        },
    });

    return (
        <View style={styles.container}>
            {/* Header Shimmer */}
            <View style={styles.header}>
                <Animated.View style={[styles.profileShimmer, { opacity }]} />
                <View style={styles.userInfoShimmer}>
                    <Animated.View style={[styles.nameShimmer, { opacity }]} />
                    <Animated.View style={[styles.roleShimmer, { opacity }]} />
                </View>
                <Animated.View style={[styles.iconShimmer, { opacity }]} />
            </View>

            {/* Summary Card Shimmer */}
            <Animated.View style={[styles.summaryCard, { opacity }]} />

            {/* Today Task Section Shimmer */}
            <View style={styles.todayTaskSection}>
                <Animated.View style={[styles.sectionTitleShimmer, { opacity }]} />
                <Animated.View style={[styles.sectionSubtitleShimmer, { opacity }]} />
            </View>

            {/* Task Cards Shimmer */}
            {[1, 2, 3, 4].map((item) => (
                <View key={item} style={styles.taskCard}>
                    <View style={styles.taskHeader}>
                        <Animated.View style={[styles.taskIconShimmer, { opacity }]} />
                        <Animated.View style={[styles.taskTitleShimmer, { opacity }]} />
                    </View>
                    <View style={styles.taskMeta}>
                        <Animated.View style={[styles.statusBadgeShimmer, { opacity }]} />
                        <Animated.View style={[styles.priorityBadgeShimmer, { opacity }]} />
                    </View>
                </View>
            ))}
        </View>
    );
};

export default ManagerHomeShimmer;