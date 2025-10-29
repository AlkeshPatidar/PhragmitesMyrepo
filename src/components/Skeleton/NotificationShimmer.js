import React, { useEffect, useRef } from 'react';
import {
    View,
    StyleSheet,
    Animated,
    ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';
import { darkMode25, white } from '../../common/Colors/colors';

const NotificationShimmer = () => {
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
            backgroundColor: isDarkMode ? darkMode25 : '#F8F9FA',
            paddingHorizontal: 16,
            paddingTop: 8,
        },
        notificationCard: {
            backgroundColor: isDarkMode ? '#333' : white,
            borderRadius: 12,
            marginBottom: 12,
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
        iconShimmer: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            marginTop: 2,
        },
        contentContainer: {
            flex: 1,
        },
        headerRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 8,
        },
        titleShimmer: {
            width: '60%',
            height: 14,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
        },
        timeShimmer: {
            width: 40,
            height: 12,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
        },
        descriptionLine: {
            height: 12,
            borderRadius: 4,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            marginBottom: 6,
        },
    });

    const ShimmerCard = () => (
        <View style={styles.notificationCard}>
            <View style={styles.cardContent}>
                <Animated.View style={[styles.iconShimmer, { opacity }]} />

                <View style={styles.contentContainer}>
                    <View style={styles.headerRow}>
                        <Animated.View style={[styles.titleShimmer, { opacity }]} />
                        <Animated.View style={[styles.timeShimmer, { opacity }]} />
                    </View>

                    <Animated.View style={[styles.descriptionLine, { opacity, width: '100%' }]} />
                    <Animated.View style={[styles.descriptionLine, { opacity, width: '90%' }]} />
                    <Animated.View style={[styles.descriptionLine, { opacity, width: '70%' }]} />
                </View>
            </View>
        </View>
    );

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
        >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <ShimmerCard key={item} />
            ))}
        </ScrollView>
    );
};

export default NotificationShimmer;