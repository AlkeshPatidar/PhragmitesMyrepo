import React, { useRef, useState } from 'react';
import { 
  View, 
  StyleSheet, 
  StatusBar, 
  ScrollView, 
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import { useSelector } from 'react-redux';
import CommonSimpleHeader from "../../../components/CommonSImpleHeader";
import CustomText from "../../../components/TextComponent";
import { white, font_gray } from "../../../common/Colors/colors";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import SpaceBetweenRow from '../../../components/wrapper/spacebetween';

const { width: screenWidth } = Dimensions.get('window');

const ManagerTaskDetails = ({ navigation, route }) => {
  const { isDarkMode } = useSelector(state => state.theme);
  const carouselRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Sample carousel data - replace with actual data from props/API
  const carouselData = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop'
    }
  ];

  const renderCarouselItem = ({ item }) => (
    <View style={styles.carouselItem}>
      <Image source={{ uri: item.image }} style={styles.carouselImage} />
    </View>
  );

  const StatusBadge = ({ status }) => {
    const getStatusStyle = () => {
      switch (status.toLowerCase()) {
        case 'in progress':
          return { backgroundColor: '#FEF3C7', color: '#D97706' };
        case 'completed':
          return { backgroundColor: '#D1FAE5', color: '#059669' };
        case 'pending':
          return { backgroundColor: '#FEE2E2', color: '#DC2626' };
        default:
          return { backgroundColor: '#F3F4F6', color: '#6B7280' };
      }
    };

    return (
      <View style={[styles.statusBadge, { backgroundColor: getStatusStyle().backgroundColor }]}>
        <CustomText style={[styles.statusText, { color: getStatusStyle().color }]}>
          {status}
        </CustomText>
      </View>
    );
  };

  const PriorityBadge = ({ priority }) => {
    const getPriorityStyle = () => {
      switch (priority.toLowerCase()) {
        case 'high':
          return { backgroundColor: '#FEE2E2', color: '#DC2626' };
        case 'medium':
          return { backgroundColor: '#FEF3C7', color: '#D97706' };
        case 'low':
          return { backgroundColor: '#D1FAE5', color: '#059669' };
        default:
          return { backgroundColor: '#F3F4F6', color: '#6B7280' };
      }
    };

    return (
      <View style={[styles.priorityBadge, { backgroundColor: getPriorityStyle().backgroundColor }]}>
        <CustomText style={[styles.priorityText, { color: getPriorityStyle().color }]}>
          {priority}
        </CustomText>
      </View>
    );
  };

  const DifficultyIndicator = ({ difficulty, timeframe }) => (
    <View style={styles.difficultyContainer}>
      <View style={styles.difficultyIcon}>
        <CustomText style={styles.difficultyEmoji}>✅</CustomText>
      </View>
      <View>
        <CustomText style={styles.difficultyLabel}>Difficulty</CustomText>
        <CustomText style={styles.difficultyText}>{difficulty}</CustomText>
        <CustomText style={styles.timeframeText}>{timeframe}</CustomText>
      </View>
    </View>
  );

  const AssigneeCard = ({ assignee }) => (
    <View style={styles.assigneeContainer}>
      <View style={styles.assigneeInfo}>
        <View style={styles.avatarContainer}>
          <Image 
            source={{ uri: assignee.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face' }} 
            style={styles.avatar}
          />
        </View>
        <View>
          <CustomText style={styles.assigneeName}>{assignee.name}</CustomText>
          <CustomText style={styles.assigneeRole}>{assignee.role}</CustomText>
        </View>
      </View>
    </View>
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F9FAFB'
    },
    contentContainer: {
      flex: 1,
      margin: 16,
      backgroundColor: white,
      borderRadius: 8,
      elevation: 1,
      padding: 16
    },
    taskHeader: {
      marginBottom: 16,
    //   flexDirection:'row',
    //   justifyContent:'space-between'
    },
    taskTitle: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: '#111827',
      marginBottom: 0
    },
    taskDate: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: font_gray
    },
    statusContainer: {
      alignSelf: 'flex-start',
      marginBottom: 16
    },
    statusBadge: {
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 20,
      alignSelf: 'flex-start'
    },
    statusText: {
      fontSize: 10,
      fontFamily: FONTS_FAMILY.Poppins_Medium
    },
    carouselContainer: {
      marginBottom: 20
    },
    carouselItem: {
      borderRadius: 4,
      overflow: 'hidden',
      elevation: 2
    },
    carouselImage: {
      width: '100%',
      height: 200,
      resizeMode: 'cover'
    },
    paginationContainer: {
      paddingTop: 10,
      paddingBottom: 0
    },
    dotStyle: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#D97706'
    },
    inactiveDotStyle: {
      backgroundColor: '#D1D5DB'
    },
    sectionContainer: {
      marginBottom: 20
    },
    sectionTitle: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: '#111827',
      marginBottom: 8
    },
    descriptionText: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: '#6B7280',
      lineHeight: 20
    },
    metaContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 20
    },
    priorityContainer: {
      alignItems: 'flex-start'
    },
    priorityLabel: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: font_gray,
      marginBottom: 4
    },
    priorityBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 16
    },
    priorityText: {
      fontSize: 11,
      fontFamily: FONTS_FAMILY.Poppins_Medium
    },
    difficultyContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8
    },
    difficultyIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: '#D1FAE5',
      justifyContent: 'center',
      alignItems: 'center'
    },
    difficultyEmoji: {
      fontSize: 16
    },
    difficultyLabel: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: font_gray
    },
    difficultyText: {
      fontSize: 13,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: '#111827'
    },
    timeframeText: {
      fontSize: 11,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: '#6B7280'
    },
    assigneeContainer: {
      marginTop: 10
    },
    assigneeInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12
    },
    avatarContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      overflow: 'hidden'
    },
    avatar: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover'
    },
    assigneeName: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      color: '#111827'
    },
    assigneeRole: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: '#D97706'
    }
  });

  // Sample task data - replace with actual data from props/route params
  const taskData = {
    title: 'Wiring Dashboard Analytics',
    date: 'Created 27 Sept 2024',
    status: 'In Progress',
    description: 'Create on boarding page based on pic, pixel perfect, with the user story of i want to know what kind of apps is this so i need to view onboarding screen to leverage my knowledge so that i know what kind of apps is this',
    priority: 'High',
    difficulty: 'Very Easy (Less Than a Day)',
    assignee: {
      name: 'Alice',
      role: 'Sr Front End Developer',
      avatar: null
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={white}
        barStyle={'dark-content'}
      />
      <CommonSimpleHeader title={'Task Details'}
      navigation={navigation}
      />
      
      <ScrollView style={styles.contentContainer}>
        <SpaceBetweenRow>
        <View style={styles.taskHeader}>
          <CustomText style={styles.taskTitle}>
            {taskData.title}
          </CustomText>
          <CustomText style={styles.taskDate}>
            {taskData.date}
          </CustomText>
        </View>

        <View style={styles.statusContainer}>
          <StatusBadge status={taskData.status} />
        </View>
        </SpaceBetweenRow>


        <View style={styles.carouselContainer}>
          <Carousel
            ref={carouselRef}
            data={carouselData}
            renderItem={renderCarouselItem}
            sliderWidth={screenWidth - 64}
            itemWidth={screenWidth - 64}
            onSnapToItem={setActiveSlide}
            autoplay={true}
            loop={true}
          />
          <Pagination
            dotsLength={carouselData.length}
            activeDotIndex={activeSlide}
            containerStyle={styles.paginationContainer}
            dotStyle={styles.dotStyle}
            inactiveDotStyle={styles.inactiveDotStyle}
            inactiveDotOpacity={0.4}
            inactiveDotScale={0.8}
          />
        </View>

        <View style={styles.sectionContainer}>
          <CustomText style={styles.sectionTitle}>
            Description
          </CustomText>
          <CustomText style={styles.descriptionText}>
            {taskData.description}
          </CustomText>
        </View>

        <View style={styles.metaContainer}>
          <View style={styles.priorityContainer}>
            <CustomText style={styles.priorityLabel}>
              Priority
            </CustomText>
            <PriorityBadge priority={taskData.priority} />
          </View>
          
          <DifficultyIndicator 
            difficulty={taskData.difficulty.split(' (')[0]}
            timeframe={`(${taskData.difficulty.split('(')[1]}`}
          />
        </View>

        <View style={styles.sectionContainer}>
          <CustomText style={styles.sectionTitle}>
            Assignee
          </CustomText>
          <AssigneeCard assignee={taskData.assignee} />
        </View>
      </ScrollView>
    </View>
  );
};

export default ManagerTaskDetails;