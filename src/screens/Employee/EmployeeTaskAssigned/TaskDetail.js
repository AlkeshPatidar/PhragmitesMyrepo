import React, { useEffect, useRef, useState } from 'react';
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
import useLoader from '../../../utils/LoaderHook';
import { apiGet } from '../../../utils/Apis';
import urls from '../../../config/urls';
import ManagerTaskDetailShimmer from '../../../components/Skeleton/TaskDetailShimmer';

const { width: screenWidth } = Dimensions.get('window');

const ManagerTaskDetails = ({ navigation, route }) => {
  const { isDarkMode } = useSelector(state => state.theme);
  const carouselRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const { showLoader, hideLoader } = useLoader();
  const [loading, setLoading] = useState(true);
  const [taskDetail, setTaskDetail] = useState(null);

  useEffect(() => {
    getTaskDetail();
  }, []);

  const getTaskDetail = async () => {
    try {
      setLoading(true);
      const res = await apiGet(`${urls.getEmployeeTaskDetail}/${route?.params?.id}`);
      setTaskDetail(res?.data);
      console.log('Task Details::::', res.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Error fetching task details:', error);
    }
  };

  const renderCarouselItem = ({ item }) => (
    <View style={styles.carouselItem}>
      <Image source={{ uri: item }} style={styles.carouselImage} />
    </View>
  );

  const StatusBadge = ({ status }) => {
    const getStatusStyle = () => {
      switch (status?.toLowerCase()) {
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
      switch (priority?.toLowerCase()) {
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
        {timeframe && <CustomText style={styles.timeframeText}>{timeframe}</CustomText>}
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

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={white}
        barStyle={'dark-content'}
      />
      <CommonSimpleHeader 
        title={'Task Details'}
        navigation={navigation}
      />
      
      {loading ? (
        <ManagerTaskDetailShimmer />
      ) : (
        <ScrollView style={styles.contentContainer}>
          {taskDetail && (
            <>
              <SpaceBetweenRow>
                <View style={styles.taskHeader}>
                  <CustomText style={styles.taskTitle}>
                    {taskDetail?.TaskTitle}
                  </CustomText>
                  <CustomText style={styles.taskDate}>
                    Created {new Date(taskDetail?.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </CustomText>
                </View>

                <View style={styles.statusContainer}>
                  <StatusBadge status={taskDetail?.Status} />
                </View>
              </SpaceBetweenRow>

              {taskDetail?.Attechment && taskDetail?.Attechment.length > 0 && (
                <View style={styles.carouselContainer}>
                  <Carousel
                    ref={carouselRef}
                    data={taskDetail?.Attechment}
                    renderItem={renderCarouselItem}
                    sliderWidth={screenWidth - 64}
                    itemWidth={screenWidth - 64}
                    onSnapToItem={setActiveSlide}
                    autoplay={true}
                    loop={true}
                  />
                  <Pagination
                    dotsLength={taskDetail?.Attechment?.length}
                    activeDotIndex={activeSlide}
                    containerStyle={styles.paginationContainer}
                    dotStyle={styles.dotStyle}
                    inactiveDotStyle={styles.inactiveDotStyle}
                    inactiveDotOpacity={0.4}
                    inactiveDotScale={0.8}
                  />
                </View>
              )}

              <View style={styles.sectionContainer}>
                <CustomText style={styles.sectionTitle}>
                  Description
                </CustomText>
                <CustomText style={styles.descriptionText}>
                  {taskDetail?.TaskDescription}
                </CustomText>
              </View>

              <View style={styles.metaContainer}>
                <View style={styles.priorityContainer}>
                  <CustomText style={styles.priorityLabel}>
                    Priority
                  </CustomText>
                  <PriorityBadge priority={taskDetail?.Priority} />
                </View>
                
                <DifficultyIndicator 
                  difficulty={taskDetail?.Difficulty}
                  timeframe=""
                />
              </View>

              <View style={styles.sectionContainer}>
                <CustomText style={styles.sectionTitle}>
                  Assignee
                </CustomText>
                <AssigneeCard assignee={{
                  name: taskDetail?.Employee?.Name,
                  role: taskDetail?.Employee?.JobRole,
                  avatar: null
                }} />
              </View>
            </>
          )}
        </ScrollView>
      )}
    </View>
  );
};

export default ManagerTaskDetails;