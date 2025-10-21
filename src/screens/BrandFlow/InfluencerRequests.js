import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  RefreshControl,
} from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons'
import { FONTS_FAMILY } from '../../assets/Fonts'
import { App_Primary_color, darkMode25 } from '../../common/Colors/colors'
import CustomText from '../../components/TextComponent'
import { BackArrow } from '../../assets/SVGs'
import Row from '../../components/wrapper/row'
import { apiGet, apiPut, getItem } from '../../utils/Apis'
import moment from 'moment'
import useLoader from '../../utils/LoaderHook'
import { ToastMsg } from '../../utils/helperFunctions'
import { useSelector } from 'react-redux'
import LinearGradient from 'react-native-linear-gradient'
import { MessageCardShimmer } from '../../components/ShimmerLoader/MessaglistShimmer'

const CampaignInfluencersScreen = ({ navigation, route }) => {
  const [selectedTab, setSelectedTab] = useState('Accepted')
  const [influencers, setInfluencers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [updatingInfluencer, setUpdatingInfluencer] = useState(null)

  const { showLoader, hideLoader } = useLoader()
  const { isDarkMode } = useSelector(state => state.theme)

  const campaignId = route?.params?.campaignId

  useEffect(() => {
    getCampaignInfluencers()
  }, [selectedTab])

  const getCampaignInfluencers = async () => {
    try {
      setIsLoading(true)
      const authToken = await getItem('token')

      // API endpoint based on selected tab
      const endpoint = selectedTab === 'Accepted'
        ? `/api/brand/GetAllAcceptedCollaborationRequest`
        : `/api/brand/GetAllRejectedCollaborationRequest`

      const res = await apiGet(endpoint, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      })

      console.log('Campaign Influencers Response:', res)
      
      // Process the data
      let processedData = res?.data || []
      
      // Filter by campaignId if provided
      if (campaignId) {
        processedData = processedData.filter(item => item.Campaign === campaignId)
      }

      setInfluencers(processedData)
      setIsLoading(false)
    } catch (error) {
      console.log('Error fetching campaign influencers:', error)
      setInfluencers([])
      setIsLoading(false)
    }
  }

  const onRefresh = async () => {
    setRefreshing(true)
    await getCampaignInfluencers()
    setRefreshing(false)
  }

  const handleStatusChange = async (collaborationId, currentStatus) => {
    const newStatus = currentStatus === 'Accepted' ? 'Rejected' : 'Accepted'
    
    Alert.alert(
      'Confirm Status Change',
      `Are you sure you want to change status to ${newStatus}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Confirm',
          onPress: () => updateInfluencerStatus(collaborationId, newStatus)
        }
      ]
    )
  }

  const updateInfluencerStatus = async (collaborationId, newStatus) => {
    try {
      setUpdatingInfluencer(collaborationId)
      const authToken = await getItem('token')

      const endpoint = `/api/brand/AccepteRejectCollaborationRequest/${collaborationId}`
      const data = {
        Status: newStatus
      }

      const res = await apiPut(endpoint, data, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      })

      console.log('Update Status Response:', res)

      if (res?.statusCode === 200 || res?.success) {
        ToastMsg(`Status updated to ${newStatus} successfully`)
        // Refresh the list
        await getCampaignInfluencers()
      } else {
        throw new Error('Failed to update status')
      }
    } catch (error) {
      console.log('Error updating status:', error)
      ToastMsg('Failed to update status')
    } finally {
      setUpdatingInfluencer(null)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Accepted':
        return '#10B981'
      case 'Rejected':
        return '#EF4444'
      case 'Pending':
        return '#F59E0B'
      default:
        return '#6B7280'
    }
  }

  const getCollaborationType = (type) => {
    return type === 'Paid' ? '💰 Paid' : '🤝 Barter'
  }

  const InfluencerCard = ({ item }) => {
    const isUpdating = updatingInfluencer === item._id
    const status = item.Status || selectedTab
    const influencer = item.Influencer || {}

    return (
      <TouchableOpacity style={styles.influencerCard}>
        <View style={styles.cardHeader}>
          <Row style={{ gap: 10, alignItems: 'center', flex: 1 }}>
            <Image
              source={{
                uri: influencer.Image || 
                  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face',
              }}
              style={styles.profileImage}
            />
            <View style={styles.influencerInfo}>
              <Text style={styles.influencerName} numberOfLines={1}>
                {influencer.FirstName} {influencer.LastName}
              </Text>
              <Text style={styles.influencerCategory} numberOfLines={1}>
                {influencer.NicheInput || 'No niche'}
              </Text>
              <Text style={styles.collaborationType}>
                {getCollaborationType(item.Type)}
              </Text>
            </View>
          </Row>
          <View style={styles.headerRight}>
            <Text style={styles.dateText}>
              {moment(item.Date).format('DD MMM')}
            </Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: getStatusColor(status) }
              ]}>
              <Text style={styles.statusBadgeText}>{status}</Text>
            </View>
          </View>
        </View>

        {/* Collaboration Details */}
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Icon name="time-outline" size={14} color={isDarkMode ? '#bbb' : '#666'} />
            <Text style={styles.detailText}>
              {moment(item.Date).format('DD MMM YYYY')} at {item.Time}
            </Text>
          </View>

          {item.Type === 'Paid' && item.PaymentAmount > 0 && (
            <View style={styles.detailRow}>
              <Icon name="cash-outline" size={14} color={isDarkMode ? '#bbb' : '#666'} />
              <Text style={styles.detailText}>
                ₹{item.PaymentAmount}
              </Text>
            </View>
          )}

          {item.Type === 'Barter' && item.ProductDetails && (
            <View style={styles.detailRow}>
              <Icon name="gift-outline" size={14} color={isDarkMode ? '#bbb' : '#666'} />
              <Text style={styles.detailText} numberOfLines={2}>
                {item.ProductDetails}
              </Text>
            </View>
          )}

          {item.IsRescheduled && (
            <View style={[styles.detailRow, styles.rescheduleRow]}>
              <Icon name="refresh-outline" size={14} color="#F59E0B" />
              <Text style={[styles.detailText, { color: '#F59E0B' }]}>
                Rescheduled {item.RescheduleHistory?.length || 0} time(s)
              </Text>
            </View>
          )}
        </View>

        {/* Influencer Stats */}
        <View style={styles.statsContainer}>
          {influencer.AudienceSize && (
            <View style={styles.statItem}>
              <Icon name="people-outline" size={14} color={isDarkMode ? '#bbb' : '#666'} />
              <Text style={styles.statText}>{influencer.AudienceSize}</Text>
            </View>
          )}
          <View style={styles.statItem}>
            <Icon name="mail-outline" size={14} color={isDarkMode ? '#bbb' : '#666'} />
            <Text style={styles.statText} numberOfLines={1}>
              {influencer.Email}
            </Text>
          </View>
        </View>

        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              status === 'Accepted' ? styles.rejectButton : styles.acceptButton,
              isUpdating && styles.disabledButton
            ]}
            onPress={() => handleStatusChange(item._id, status)}
            disabled={isUpdating}>
            <Icon
              name={status === 'Accepted' ? 'close-circle-outline' : 'checkmark-circle-outline'}
              size={16}
              color="white"
              style={styles.buttonIcon}
            />
            <Text style={styles.actionButtonText}>
              {isUpdating
                ? 'Updating...'
                : status === 'Accepted'
                ? 'Reject'
                : 'Accept'}
            </Text>
          </TouchableOpacity>

          {/* <TouchableOpacity
            style={[styles.actionButton, styles.viewButton]}
            onPress={() => navigation.navigate('InfluencerProfile', { 
              influencerId: influencer._id 
            })}>
            <Icon name="eye-outline" size={16} color="white" style={styles.buttonIcon} />
            <Text style={styles.actionButtonText}>View Profile</Text>
          </TouchableOpacity> */}
        </View>
      </TouchableOpacity>
    )
  }

  const tabs = ['Accepted', 'Rejected']

  const TabButton = ({ title, isActive, onPress }) => (
    <TouchableOpacity
      style={[styles.tabButton, isActive && styles.activeTabButton]}
      onPress={onPress}>
      <Text style={[styles.tabText, isActive && styles.activeTabText]}>
        {title}
      </Text>
      {influencers.length > 0 && isActive && (
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{influencers.length}</Text>
        </View>
      )}
    </TouchableOpacity>
  )

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
    },
    header: {
      backgroundColor: App_Primary_color,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 18,
      paddingTop: 40,
      gap: 20,
    },
    headerTitle: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '500',
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      flex: 1,
    },
    tabsContainer: {
      paddingHorizontal: 16,
      paddingVertical: 16,
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      borderBottomWidth: 1,
      borderBottomColor: isDarkMode ? '#555' : '#e0e0e0',
    },
    tabsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    tabButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 8,
      borderRadius: 20,
      backgroundColor: isDarkMode ? '#444' : '#f0f0f0',
      gap: 8,
    },
    activeTabButton: {
      backgroundColor: App_Primary_color,
    },
    tabText: {
      fontSize: 14,
      color: isDarkMode ? '#bbb' : '#666',
      fontWeight: '500',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    activeTabText: {
      color: '#fff',
      fontWeight: '600',
    },
    countBadge: {
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 10,
      minWidth: 24,
      alignItems: 'center',
    },
    countText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '600',
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 16,
      backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
    },
    listContainer: {
      paddingBottom: 20,
    },
    influencerCard: {
      backgroundColor: isDarkMode ? '#333' : 'white',
      borderRadius: 12,
      padding: 14,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 12,
    },
    profileImage: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: isDarkMode ? '#555' : '#f0f0f0',
    },
    influencerInfo: {
      flex: 1,
    },
    influencerName: {
      fontSize: 16,
      fontWeight: '600',
      color: isDarkMode ? 'white' : '#2B2B2B',
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      marginBottom: 2,
    },
    influencerCategory: {
      fontSize: 12,
      color: isDarkMode ? '#bbb' : '#666',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      marginBottom: 2,
    },
    collaborationType: {
      fontSize: 11,
      color: isDarkMode ? '#bbb' : '#666',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    headerRight: {
      alignItems: 'flex-end',
      gap: 6,
    },
    dateText: {
      fontSize: 11,
      color: isDarkMode ? '#bbb' : '#4B5563',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    statusBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
      minWidth: 70,
      alignItems: 'center',
    },
    statusBadgeText: {
      color: 'white',
      fontSize: 11,
      fontWeight: '600',
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    detailsContainer: {
      gap: 8,
      marginBottom: 10,
      paddingVertical: 8,
      borderTopWidth: 1,
      borderTopColor: isDarkMode ? '#444' : '#f0f0f0',
    },
    detailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    rescheduleRow: {
      backgroundColor: isDarkMode ? '#44390f' : '#fef3c7',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
      marginTop: 4,
    },
    detailText: {
      fontSize: 12,
      color: isDarkMode ? '#bbb' : '#666',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      flex: 1,
    },
    statsContainer: {
      flexDirection: 'row',
      gap: 16,
      marginBottom: 12,
      paddingVertical: 8,
      borderTopWidth: 1,
      borderTopColor: isDarkMode ? '#444' : '#f0f0f0',
    },
    statItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      flex: 1,
    },
    statText: {
      fontSize: 11,
      color: isDarkMode ? '#bbb' : '#666',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      flex: 1,
    },
    actionButtonsContainer: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 8,
    },
    actionButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 10,
      borderRadius: 8,
      gap: 6,
    },
    acceptButton: {
      backgroundColor: '#10B981',
    },
    rejectButton: {
      backgroundColor: '#EF4444',
    },
    viewButton: {
      backgroundColor: '#6366F1',
    },
    disabledButton: {
      opacity: 0.6,
    },
    buttonIcon: {
      marginRight: 4,
    },
    actionButtonText: {
      color: 'white',
      fontSize: 13,
      fontWeight: '600',
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    emptyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 60,
    },
    emptyIcon: {
      marginBottom: 16,
    },
    emptyText: {
      fontSize: 16,
      color: isDarkMode ? '#bbb' : '#666',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      textAlign: 'center',
    },
    emptySubtext: {
      fontSize: 13,
      color: isDarkMode ? '#999' : '#888',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      textAlign: 'center',
      marginTop: 8,
    },
  })

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={App_Primary_color} barStyle='light-content' />

      <LinearGradient
        colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Campaign Requests</Text>
      </LinearGradient>

      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsRow}>
          {tabs.map((tab) => (
            <TabButton
              key={tab}
              title={tab}
              isActive={selectedTab === tab}
              onPress={() => setSelectedTab(tab)}
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View style={styles.listContainer}>
          {isLoading ? (
            <MessageCardShimmer isDarkMode={isDarkMode} />
          ) : influencers.length > 0 ? (
            influencers.map((item, index) => (
              <InfluencerCard key={item._id || index} item={item} />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Icon
                name={selectedTab === 'Accepted' ? 'checkmark-circle-outline' : 'close-circle-outline'}
                size={60}
                color={isDarkMode ? '#555' : '#d0d0d0'}
                style={styles.emptyIcon}
              />
              <Text style={styles.emptyText}>
                No {selectedTab.toLowerCase()} influencers found
              </Text>
              <Text style={styles.emptySubtext}>
                {selectedTab === 'Accepted'
                  ? 'Accept collaboration requests to see them here'
                  : 'Rejected influencers will appear here'}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default CampaignInfluencersScreen