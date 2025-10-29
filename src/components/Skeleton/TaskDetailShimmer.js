import React, { useEffect, useRef } from 'react';
import {
    View,
    StyleSheet,
    Animated,
    Dimensions,
    ScrollView,
} from 'react-native';
import { white } from '../../common/Colors/colors';

const { width: screenWidth } = Dimensions.get('window');

const ManagerTaskDetailShimmer = () => {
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
            backgroundColor: '#F9FAFB',
        },
        contentContainer: {
            flex: 1,
            margin: 16,
            backgroundColor: white,
            borderRadius: 8,
            elevation: 1,
            padding: 16,
        },
        shimmerBox: {
            backgroundColor: '#e0e0e0',
            borderRadius: 8,
        },
        headerRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 16,
        },
        titleContainer: {
            flex: 1,
            marginRight: 12,
        },
        titleShimmer: {
            width: '80%',
            height: 16,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            marginBottom: 8,
        },
        dateShimmer: {
            width: '50%',
            height: 12,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        statusShimmer: {
            width: 80,
            height: 24,
            borderRadius: 20,
            backgroundColor: '#e0e0e0',
        },
        carouselShimmer: {
            width: '100%',
            height: 200,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            marginBottom: 20,
        },
        dotsShimmer: {
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 8,
            marginTop: 10,
        },
        dotShimmer: {
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        sectionTitleShimmer: {
            width: 100,
            height: 14,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            marginBottom: 8,
        },
        descriptionContainer: {
            marginBottom: 20,
        },
        descriptionLineShimmer: {
            width: '100%',
            height: 12,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            marginBottom: 6,
        },
        metaContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 20,
        },
        priorityContainer: {
            alignItems: 'flex-start',
        },
        priorityLabelShimmer: {
            width: 60,
            height: 12,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
            marginBottom: 8,
        },
        priorityBadgeShimmer: {
            width: 70,
            height: 24,
            borderRadius: 16,
            backgroundColor: '#e0e0e0',
        },
        difficultyContainer: {
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: 8,
        },
        difficultyIconShimmer: {
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: '#e0e0e0',
        },
        difficultyTextContainer: {
            gap: 4,
        },
        difficultyLabelShimmer: {
            width: 60,
            height: 12,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        difficultyValueShimmer: {
            width: 80,
            height: 13,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        assigneeContainer: {
            marginTop: 10,
        },
        assigneeRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },
        avatarShimmer: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: '#e0e0e0',
        },
        assigneeTextContainer: {
            gap: 4,
        },
        assigneeNameShimmer: {
            width: 120,
            height: 14,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
        assigneeRoleShimmer: {
            width: 80,
            height: 12,
            borderRadius: 4,
            backgroundColor: '#e0e0e0',
        },
    });

    return (
        <ScrollView style={styles.container}>
            <View style={styles.contentContainer}>
                {/* Header Section */}
                <View style={styles.headerRow}>
                    <View style={styles.titleContainer}>
                        <Animated.View style={[styles.titleShimmer, { opacity }]} />
                        <Animated.View style={[styles.dateShimmer, { opacity }]} />
                    </View>
                    <Animated.View style={[styles.statusShimmer, { opacity }]} />
                </View>

                {/* Carousel Section */}
                <Animated.View style={[styles.carouselShimmer, { opacity }]} />
                <View style={styles.dotsShimmer}>
                    <Animated.View style={[styles.dotShimmer, { opacity }]} />
                    <Animated.View style={[styles.dotShimmer, { opacity }]} />
                    <Animated.View style={[styles.dotShimmer, { opacity }]} />
                </View>

                {/* Description Section */}
                <View style={styles.descriptionContainer}>
                    <Animated.View style={[styles.sectionTitleShimmer, { opacity }]} />
                    <Animated.View style={[styles.descriptionLineShimmer, { opacity }]} />
                    <Animated.View style={[styles.descriptionLineShimmer, { opacity, width: '95%' }]} />
                    <Animated.View style={[styles.descriptionLineShimmer, { opacity, width: '80%' }]} />
                </View>

                {/* Meta Section (Priority & Difficulty) */}
                <View style={styles.metaContainer}>
                    <View style={styles.priorityContainer}>
                        <Animated.View style={[styles.priorityLabelShimmer, { opacity }]} />
                        <Animated.View style={[styles.priorityBadgeShimmer, { opacity }]} />
                    </View>

                    <View style={styles.difficultyContainer}>
                        <Animated.View style={[styles.difficultyIconShimmer, { opacity }]} />
                        <View style={styles.difficultyTextContainer}>
                            <Animated.View style={[styles.difficultyLabelShimmer, { opacity }]} />
                            <Animated.View style={[styles.difficultyValueShimmer, { opacity }]} />
                        </View>
                    </View>
                </View>

                {/* Assignee Section */}
                <View style={styles.descriptionContainer}>
                    <Animated.View style={[styles.sectionTitleShimmer, { opacity }]} />
                    <View style={styles.assigneeContainer}>
                        <View style={styles.assigneeRow}>
                            <Animated.View style={[styles.avatarShimmer, { opacity }]} />
                            <View style={styles.assigneeTextContainer}>
                                <Animated.View style={[styles.assigneeNameShimmer, { opacity }]} />
                                <Animated.View style={[styles.assigneeRoleShimmer, { opacity }]} />
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

export default ManagerTaskDetailShimmer;