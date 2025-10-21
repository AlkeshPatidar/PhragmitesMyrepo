



import React, { useEffect, useState, useCallback } from 'react'
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  RefreshControl,
} from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons'
import { FONTS_FAMILY } from '../../../assets/Fonts'
import { App_Primary_color, darkMode25, darkOfPrimary, white } from '../../../common/Colors/colors'
import SpaceBetweenRow from '../../../components/wrapper/spacebetween'
import Row from '../../../components/wrapper/row'
import IMG from '../../../assets/Images'
import { Badge, Doller, Notification, SearchIcons } from '../../../assets/SVGs'
import CustomText from '../../../components/TextComponent'
import CustomButton from '../../../components/Button'
import { apiGet } from '../../../utils/Apis'
import urls from '../../../config/urls'
import useLoader from '../../../utils/LoaderHook'
import { useSelector } from 'react-redux'
import { CampaignCardShimmer, StatisticsCardShimmer } from '../../../components/ShimmerLoader/ShimmereLoaderHome'
import { useLoginCheck } from '../../../utils/Context'

const BrandHome = ({ navigation }) => {
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Current Campaign')
  const [myCampaigns, setMyCampaigns] = useState([])
  const [statusCount, setStatusCount] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const [searchTimeout, setSearchTimeout] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isStatsLoading, setIsStatsLoading] = useState(true)

  const categories = ['Current Campaign', 'Future Campaign', 'Past Campaign']
  const { showLoader, hideLoader } = useLoader()
  const { isDarkMode } = useSelector(state => state.theme)

  let selector = useSelector(state => state?.user?.userData)
  if (Object.keys(selector).length != 0) {
    selector = JSON.parse(selector)
  }

    const { loggedInby, setloggedInby } = useLoginCheck()
  

  const [notification, setNotification] = useState([])

useEffect(() => {
  const interval = setInterval(() => {
    GetNotification();
  }, 3000); // har 3 second me call hoga

  return () => clearInterval(interval); // cleanup jab component unmount ho
}, []);


  const GetNotification = async () => {
    try {
      const url =
        loggedInby == 'Influencers'
          ? urls?.influencerNotification
          : urls?.brandNotification
      // setsLoading(true)
      const res = await apiGet(url)
      // console.log('Notification data:::::::::::::::::::::::::::::::::::::::::::::::::::', res)
      // setNotification(res?.data)
      const unreadIds = res.data
        .filter(item => item.IsRead === false) // sirf unread
        .map(item => item._id);                // unki IDs

      setNotification(unreadIds);
      // setNotification(unreadIds);


      // setsLoading(false)

    } catch (error) {
      console.log('Error')
      // setsLoading(false)
    }
  }

  // Initial data load
  useEffect(() => {
    initializeData()
  }, [])

  // Handle search text changes with debounce
  useEffect(() => {
    // Clear previous timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout)
    }

    // Set new timeout for search
    const timeoutId = setTimeout(() => {
      fetchCampaigns()
    }, 500) // 500ms debounce

    setSearchTimeout(timeoutId)

    // Cleanup timeout on unmount
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [searchText, selectedCategory])

  const initializeData = async () => {
    setIsLoading(true)
    setIsStatsLoading(true)
    await Promise.all([getCampaignStatus(), fetchCampaigns(false)])
    setIsLoading(false)
  }

  const getCategoryFilter = category => {
    switch (category) {
      case 'Current Campaign':
        return 'current'
      case 'Future Campaign':
        return 'future'
      case 'Past Campaign':
        return 'past'
      default:
        return 'current'
    }
  }

  const getCampaignStatus = async () => {
    try {
      setIsStatsLoading(true)
      const res = await apiGet('/api/brand/GetCampaignStatusCount')
      // console.log('Campaign Status Count:', res)
      setStatusCount(res?.data || res)
      setIsStatsLoading(false)
    } catch (error) {
      console.log('Error fetching status count:', error)
      setStatusCount({})
      setIsStatsLoading(false)
    }
  }

  const fetchCampaigns = async (showLoading = false) => {
    try {
      if (showLoading) {
        setIsLoading(true)
      }
console.log(selectedCategory,'selectedCategoryselectedCategoryselectedCategory');

      const filter = getCategoryFilter(selectedCategory)
      let baseUrl = '/api/brand/GetAllMyCampaign'

      // Build query parameters
      const params = []
      params.push(`dateFilter=${encodeURIComponent(filter)}`)

      if (searchText && searchText.trim()) {
        params.push(`search=${encodeURIComponent(searchText.trim())}`)
      }

      // Construct final URL
      const finalUrl =
        params.length > 0 ? `${baseUrl}?${params.join('&')}` : baseUrl

      console.log('Fetching campaigns with URL:', finalUrl)
      console.log('Filter:', filter, 'Search:', searchText)

      const res = await apiGet(finalUrl)
      console.log('API Response:', res)

      // Handle different response structures
      let campaignsData = []
      if (res?.success && Array.isArray(res?.data)) {
        campaignsData = res.data
      } else if (Array.isArray(res?.data)) {
        campaignsData = res.data
      } else if (Array.isArray(res)) {
        campaignsData = res
      } else if (res?.data && Array.isArray(res.data.campaigns)) {
        campaignsData = res.data.campaigns
      }

      setMyCampaigns(campaignsData)
      setIsLoading(false)
    } catch (error) {
      console.log('Error fetching campaigns:', error)
      setMyCampaigns([])
      setIsLoading(false)
    }
  }

  const handleCategoryPress = category => {
    console.log('Selected category:', category)
    setSelectedCategory(category)
    setIsLoading(true)
  }

  const handleSearchTextChange = text => {
    setSearchText(text)
    setIsLoading(true)
  }

  const handleClearSearch = () => {
    setSearchText('')
  }

  const handleManualSearch = () => {
    setIsLoading(true)
    fetchCampaigns(false)
  }

  // Pull to refresh handler
  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await initializeData()
    setRefreshing(false)
  }, [])

  const formatNumber = num => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num?.toString() || '0'
  }

  const StatisticsCard = () => {
    if (isStatsLoading) {
      // return <StatisticsCardShimmer isDarkMode={isDarkMode} />
    }

    return (
      <View style={styles.statisticsCard}>
        {/* Header Section */}
        <View style={styles.cardHeader}>
          <Text style={styles.cardHeaderText}>Campaign</Text>
          <Icon name='calendar-outline' size={18} color='#fff' />
        </View>

        {/* Main Stats */}
        <View style={styles.mainStats}>
          <Text style={styles.mainNumber}>
            {statusCount?.Active || statusCount?.active || 0}
          </Text>
          <Text style={styles.mainLabel}>Active</Text>
        </View>

        {/* Bottom Stats Row */}
        <View style={styles.bottomStats}>
          <View style={styles.bottomStatItem}>
            <View style={styles.statDot} />
            <Text style={styles.bottomStatNumber}>
              {statusCount?.Current || statusCount?.current || 0}
            </Text>
          </View>
          <View style={styles.bottomStatItem}>
            <View style={[styles.statDot, { backgroundColor: '#FFA100' }]} />
            <Text style={styles.bottomStatNumber}>
              {statusCount?.Future || statusCount?.future || 0}
            </Text>
          </View>
          <View style={styles.bottomStatItem}>
            <View
              style={[styles.statDot, { backgroundColor: App_Primary_color }]}
            />
            <Text style={styles.bottomStatNumber}>
              {statusCount?.Past || statusCount?.past || 0}
            </Text>
          </View>
          <View style={styles.bottomStatItem}>
            <View style={[styles.statDot, { backgroundColor: '#9CA3AF' }]} />
            <Text style={styles.bottomStatNumber}>
              {statusCount?.Total || statusCount?.total || 0}
            </Text>
          </View>
        </View>
      </View>
    )
  }

  const CategoryButton = ({ title, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        isSelected && styles.selectedCategoryButton,
      ]}
      onPress={onPress}>
      <Text
        style={[
          styles.categoryText,
          isSelected && styles.selectedCategoryText,
        ]}>
        {title}
      </Text>
    </TouchableOpacity>
  )

  const CampaignCard = ({ item, index }) => (
    <TouchableOpacity
      style={styles.campaignCard}
      onPress={() =>
        navigation.navigate('BrandCapmaignDetail', { campaignId: item?._id })
      }>
      {/* Card Image */}
      <View style={styles.cardImageContainer}>
        <Image
          source={item?.Assets ? { uri: item.Assets } : IMG.AvatorImage}
          style={styles.cardImage}
        />
      </View>

      {/* Card Content */}
      <View style={styles.cardContent}>
        <Text style={styles.hubName}>{item?.Title || 'Campaign Title'}</Text>
        <Text style={styles.categoryName}>
          {item?.Description || 'Campaign Description'}
        </Text>

        <SpaceBetweenRow style={styles.cardFooter}>
          <View>
            <Text style={styles.attendeesText}>Attendees</Text>
          </View>
          <View style={styles.attendeesContainer}>
            <View style={styles.avatarContainer}>
              <Image source={IMG.AvatorImage} style={styles.avatarImage} />
            </View>
            <Text style={styles.attendeesCount}>{item?.attendees || 12}</Text>
          </View>
        </SpaceBetweenRow>

        {/* Status Badge */}
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, { backgroundColor: '#00CD52' }]}>
            <Text style={styles.statusText}>{item?.Status || 'Active'}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
    },
    header: {
      backgroundColor: App_Primary_color,
      paddingHorizontal: 16,
      paddingVertical: 18,
      gap: 10,
      height: 280,
    },
    profileImage: {
      height: 30,
      width: 30,
      borderRadius: 100,
    },
    welcomeText: {
      color: 'white',
      fontSize: 24,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    searchContainer: {
      backgroundColor: isDarkMode ? '#333' : 'white',
      borderRadius: 12,
      padding: 20,
      position: 'absolute',
      alignSelf: 'center',
      width: '100%',
      bottom: -110,
      zIndex: 1000,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 6,
      borderWidth: 0.5,
      borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
      marginBottom: 5,
    },
    searchInputContainer: {
      borderWidth: 1,
      borderColor: isDarkMode ? '#555' : '#D1D5DB',
      paddingHorizontal: 5,
      borderRadius: 8,
    },
    searchInput: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      flex: 1,
      color: isDarkMode ? 'white' : 'black',
    },
    clearButton: {
      paddingHorizontal: 5,
    },
    searchButton: {
      marginTop: 16,
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 130,
      backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
      zIndex: -1000,
    },

    // Statistics Card Styles
    statisticsCard: {
      backgroundColor: '#FFFFFF26',
      borderRadius: 12,
      padding: 10,
      width: '100%',
      height: 112,
      justifyContent: 'space-between',
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    cardHeaderText: {
      fontSize: 10,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: '#fff',
    },
    mainStats: {
      alignItems: 'flex-start',
      flexDirection: 'row',
    },
    mainNumber: {
      fontSize: 24,
      fontFamily: FONTS_FAMILY.Poppins_Bold,
      color: '#fff',
    },
    mainLabel: {
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: '#fff',
      marginTop: 8,
    },
    bottomStats: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    bottomStatItem: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 3,
    },
    statDot: {
      height: 6,
      width: 6,
      borderRadius: 100,
      backgroundColor: '#3170FA',
    },
    bottomStatNumber: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Comfortaa_Medium,
      color: '#fff',
    },

    // Filter Buttons
    filterContainer: {
      marginBottom: 20,
    },
    categoryButton: {
      backgroundColor: isDarkMode ? '#444' : '#fff',
      paddingHorizontal: 5,
      paddingVertical: 5,
      borderRadius: 6,
      marginRight: 12,
      borderWidth: 1,
      borderColor: App_Primary_color,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: isDarkMode ? 0 : 0.1,
      shadowRadius: 4,
      elevation: isDarkMode ? 0 : 2,
    },
    selectedCategoryButton: {
      backgroundColor: darkOfPrimary,
      borderColor: darkOfPrimary,
    },
    categoryText: {
      fontSize: 12,
      color: isDarkMode ? white : App_Primary_color,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    selectedCategoryText: {
      color: '#fff',
    },

    // Section Header
    sectionHeader: {
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      color: isDarkMode ? 'white' : '#1F2937',
    },
    searchResultsText: {
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#aaa' : '#6B7280',
    },
    seeAllText: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: App_Primary_color,
    },

    // No Results Styles
    noResultsContainer: {
      alignItems: 'center',
      paddingVertical: 40,
    },
    noResultsText: {
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: isDarkMode ? '#aaa' : '#6B7280',
      textAlign: 'center',
      marginTop: 16,
      marginBottom: 20,
    },
    clearSearchButton: {
      backgroundColor: App_Primary_color,
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 8,
    },
    clearSearchText: {
      color: '#fff',
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },

    // Cards Container
    cardsContainer: {
      gap: 16,
    },

    // Campaign Card Styles
    campaignCard: {
      backgroundColor: isDarkMode ? '#2a2a2a' : '#fff',
      borderRadius: 12,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: isDarkMode ? 0.3 : 0.12,
      shadowRadius: 8,
      elevation: 6,
      borderWidth: 0.5,
      borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
      marginBottom: 5,
      marginHorizontal: 5,
      padding: 10,
    },

    // Card Image
    cardImageContainer: {
      height: 160,
    },
    cardImage: {
      width: '100%',
      height: '95%',
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },

    // Card Content
    cardContent: {
      // Removed padding since it's already on parent
    },
    hubName: {
      fontSize: 16,
      fontWeight: '600',
      color: isDarkMode ? 'white' : '#1F2937',
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      marginBottom: 4,
    },
    categoryName: {
      fontSize: 12,
      color: isDarkMode ? '#bbb' : '#6B7280',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      marginBottom: 12,
    },

    // Card Footer
    cardFooter: {
      alignItems: 'center',
      backgroundColor: isDarkMode ? 'rgba(212, 60, 49, 0.2)' : '#D43C3114',
      paddingHorizontal: 8,
      borderRadius: 20,
      paddingVertical: 5,
    },
    attendeesText: {
      fontSize: 13,
      color: isDarkMode ? 'white' : 'black',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    attendeesContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    avatarContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    avatarImage: {
      height: 22,
      width: 22,
    },
    attendeesCount: {
      fontSize: 14,
      fontWeight: '600',
      color: isDarkMode ? 'white' : '#1F2937',
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
    },

    // Status Badge
    statusContainer: {
      position: 'absolute',
      top: 16,
      right: 16,
    },
    statusBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 18,
    },
    statusText: {
      fontSize: 10,
      fontWeight: '600',
      color: '#fff',
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
    },

    // Floating Button
    floatingButton: {
      position: 'absolute',
      bottom: 100,
      right: 20,
      backgroundColor: darkOfPrimary,
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },

    // Extra padding at bottom
    bottomPadding: {
      height: 100,
    },
  });

  return (
    <>
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[App_Primary_color]}
            tintColor={App_Primary_color}
          />
        }>
        <StatusBar
          backgroundColor={App_Primary_color}
          barStyle='light-content'
          translucent={false}
        />

        <View style={styles.header}>
          <SpaceBetweenRow>
            <Row>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('TabBrand', {
                    screen: 'Profile',
                  })
                }>
                <Image
                  source={
                    selector?.Image
                      ? { uri: selector?.Image }
                      : IMG.userProfileImage
                  }
                  style={styles.profileImage}
                />
              </TouchableOpacity>
            </Row>
            <TouchableOpacity
              onPress={() => navigation.navigate('Notification')}>
              <Notification />
            {notification?.length>0 &&  <View style={{
                height: 20,
                width: 20,
                backgroundColor: 'red',
                borderRadius: 100,
                position: 'absolute',
                right: 0,
                top: -10,
                left:15,
                // bottom:10,
                alignItems: 'center',
                justifyContent: 'center',
              }} >
                <CustomText style={{
                  fontSize:13
                }}>{notification?.length}</CustomText>
                </View>}
            </TouchableOpacity>
          </SpaceBetweenRow>

          <CustomText style={styles.welcomeText}>
            Welcome {selector?.FirstName || 'User'}
          </CustomText>

          <SpaceBetweenRow>
            <StatisticsCard />
          </SpaceBetweenRow>

          <View style={styles.searchContainer}>
            <Row style={styles.searchInputContainer}>
              <SearchIcons />
              <TextInput
                placeholderTextColor={'gray'}
                placeholder='Search by campaign name, category or status'
                style={styles.searchInput}
                value={searchText}
                onChangeText={handleSearchTextChange}
                onSubmitEditing={handleManualSearch}
              />
              {searchText.length > 0 && (
                <TouchableOpacity
                  onPress={handleClearSearch}
                  style={styles.clearButton}>
                  <Icon name='close-circle' size={20} color='gray' />
                </TouchableOpacity>
              )}
            </Row>
            <CustomButton
              title={'Search Campaign'}
              style={styles.searchButton}
              onPress={handleManualSearch}
            />
          </View>
        </View>

        {/* Content Container */}
        <ScrollView
          style={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={true}>
          {/* Filter Buttons */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterContainer}>
            {categories.map(category => (
              <CategoryButton
                key={category}
                title={category}
                isSelected={selectedCategory === category}
                onPress={() => handleCategoryPress(category)}
              />
            ))}
          </ScrollView>

          {/* Section Header */}
          <SpaceBetweenRow style={styles.sectionHeader}>
            <CustomText style={styles.sectionTitle}>
              {selectedCategory}
              {searchText.trim() && (
                <Text style={styles.searchResultsText}>
                  {` (${myCampaigns.length} results for "${searchText}")`}
                </Text>
              )}
            </CustomText>
            <TouchableOpacity
              onPress={() => navigation.navigate('BrandBokingList')}>
              <CustomText style={styles.seeAllText}>
                See All <Text>{'>'}</Text>
              </CustomText>
            </TouchableOpacity>
          </SpaceBetweenRow>

          {/* Campaign Cards */}
          <View style={styles.cardsContainer}>
            {isLoading ? (
              // Show shimmer loaders while loading
              <>
                <CampaignCardShimmer isDarkMode={isDarkMode} />
                <CampaignCardShimmer isDarkMode={isDarkMode} />
                <CampaignCardShimmer isDarkMode={isDarkMode} />
              </>
            ) : myCampaigns.length > 0 ? (
              myCampaigns.map((item, index) => (
                <CampaignCard
                  key={item._id || item.id || index}
                  item={item}
                  index={index}
                />
              ))
            ) : (
              <View style={styles.noResultsContainer}>
                <Icon name='search' size={50} color='#9CA3AF' />
                <Text style={styles.noResultsText}>
                  {searchText.trim()
                    ? `No campaigns found for "${searchText}" in ${selectedCategory}`
                    : `No ${selectedCategory.toLowerCase()} available`}
                </Text>
                {searchText.trim() && (
                  <TouchableOpacity
                    onPress={handleClearSearch}
                    style={styles.clearSearchButton}>
                    <Text style={styles.clearSearchText}>Clear Search</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>

          <View style={styles.bottomPadding} />
        </ScrollView>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('CreateCampaign')}>
        <Icon name='add' size={24} color='#fff' />
      </TouchableOpacity>
    </>
  )
}

export default BrandHome