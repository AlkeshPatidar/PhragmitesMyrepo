import React, { useEffect, useRef } from 'react';
import {
    View,
    StyleSheet,
    Animated,
    ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';
import { white } from '../../common/Colors/colors';

const OrderManagementShimmer = () => {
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
            backgroundColor: '#f8f9fa',
        },
        tabContainer: {
            flexDirection: 'row',
            paddingHorizontal: 10,
            paddingVertical: 10,
            backgroundColor: '#f8f9fa',
            gap: 8,
            marginVertical: 10,
        },
        tabShimmer: {
            width: 100,
            height: 32,
            borderRadius: 20,
            backgroundColor: isDarkMode ? '#333' : '#E5E7EB',
        },
        taskCard: {
            backgroundColor: white,
            marginHorizontal: 16,
            marginBottom: 10,
            borderRadius: 16,
            paddingHorizontal: 13,
            paddingVertical: 12,
            elevation: 1,
        },
        taskHeaderRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
            gap: 10,
        },
        iconShimmer: {
            width: 24,
            height: 24,
            borderRadius: 6,
            backgroundColor: '#e0e0e0',
        },
        taskTitleShimmer: {
            flex: 1,
            height: 14,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        taskMeta: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
            gap: 12,
            justifyContent: 'space-between',
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '#EAECF0',
            padding: 16,
            backgroundColor: '#F9FAFB',
        },
        orderInfo: {
            flex: 1,
        },
        labelShimmer: {
            width: 80,
            height: 12,
            borderRadius: 4,
            backgroundColor: '#d0d0d0',
            marginBottom: 6,
        },
        valueShimmer: {
            width: 100,
            height: 14,
            borderRadius: 4,
            backgroundColor: '#d0d0d0',
        },
        bottomRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
        },
        typeShimmer: {
            width: 60,
            height: 14,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        quantityShimmer: {
            width: 50,
            height: 14,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        statusShimmer: {
            width: 70,
            height: 24,
            borderRadius: 12,
            backgroundColor: '#e0e0e0',
        },
        buttonShimmer: {
            width: '80%',
            height: 38,
            borderRadius: 12,
            backgroundColor: '#e0e0e0',
        },
    });

    return (
        <View style={styles.container}>
            {/* Tabs Shimmer */}
            <ScrollView
                contentContainerStyle={styles.tabContainer}
                horizontal
                showsHorizontalScrollIndicator={false}
            >
                {[1, 2, 3, 4].map((item) => (
                    <Animated.View key={item} style={[styles.tabShimmer, { opacity }]} />
                ))}
            </ScrollView>

            {/* Order Cards Shimmer */}
            <ScrollView showsVerticalScrollIndicator={false}>
                {[1, 2, 3, 4, 5].map((item) => (
                    <View key={item} style={styles.taskCard}>
                        {/* Task Header */}
                        <View style={styles.taskHeaderRow}>
                            <Animated.View style={[styles.iconShimmer, { opacity }]} />
                            <Animated.View style={[styles.taskTitleShimmer, { opacity }]} />
                        </View>

                        {/* Task Meta (Order Info) */}
                        <View style={styles.taskMeta}>
                            <View style={styles.orderInfo}>
                                <Animated.View style={[styles.labelShimmer, { opacity }]} />
                                <Animated.View style={[styles.valueShimmer, { opacity }]} />
                            </View>

                            <View style={styles.orderInfo}>
                                <Animated.View style={[styles.labelShimmer, { opacity }]} />
                                <Animated.View style={[styles.valueShimmer, { opacity }]} />
                            </View>
                        </View>

                        {/* Bottom Row (Type, Quantity, Status) */}
                        <View style={styles.bottomRow}>
                            <View>
                                <Animated.View style={[styles.labelShimmer, { opacity, width: 40, marginBottom: 6 }]} />
                                <Animated.View style={[styles.typeShimmer, { opacity }]} />
                            </View>

                            <View>
                                <Animated.View style={[styles.labelShimmer, { opacity, width: 50, marginBottom: 6 }]} />
                                <Animated.View style={[styles.quantityShimmer, { opacity }]} />
                            </View>

                            <Animated.View style={[styles.statusShimmer, { opacity }]} />
                        </View>

                        {/* Button Shimmer */}
                        <Animated.View style={[styles.buttonShimmer, { opacity }]} />
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

export default OrderManagementShimmer;