

// import React, { useEffect, useState } from 'react'
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   SafeAreaView,
//   StatusBar,
//   Modal,
//   FlatList,
//   Alert,
// } from 'react-native'
// import Icon from 'react-native-vector-icons/Ionicons'
// import { FONTS_FAMILY } from '../../assets/Fonts'
// import color, { App_Primary_color, darkMode25 } from '../../common/Colors/colors'
// import CustomText from '../../components/TextComponent'
// import useLoader from '../../utils/LoaderHook'
// import { apiGet, apiPost, getItem } from '../../utils/Apis'
// import urls from '../../config/urls'
// import { useSelector, useDispatch } from 'react-redux'
// import LinearGradient from 'react-native-linear-gradient'
// import { InfluencerCardShimmer } from '../../components/ShimmerLoader/InfluencerPageShimmer'
// import { ToastMsg } from '../../utils/helperFunctions'
// import { useLoginCheck } from '../../utils/Context'
// import { setUser } from '../../redux/reducer/user'

// const InfluencersScreen = ({ navigation }) => {
//   const [allInfluencers, setAllInfluencers] = useState([])
//   const [activeTab, setActiveTab] = useState('All')
//   const [campaigns, setCampaigns] = useState([])
//   const [selectedCampaign, setSelectedCampaign] = useState(null)
//   const [showCampaignDropdown, setShowCampaignDropdown] = useState(false)
//   const [isLoading, setIsLoading] = useState(true)
//   const [blockingInfluencer, setBlockingInfluencer] = useState(null)
//   const { showLoader, hideLoader } = useLoader()

//   const { isDarkMode } = useSelector(state => state.theme)
//   const dispatch = useDispatch()
//   const { loggedInby } = useLoginCheck()

//   let selector = useSelector(state => state?.user?.userData)
//   if (Object.keys(selector).length != 0) {
//     selector = JSON.parse(selector)
//   }

//   // console.log(selector, 'SELECTOR DATA WITH BLOCKED INFLUENCERS')

//   useEffect(() => {
//     initializeData()
//   }, [])

//   useEffect(() => {
//     getAllInfluencers()
//   }, [activeTab, selectedCampaign])

//   const initializeData = async () => {
//     setIsLoading(true)
//     await Promise.all([getAllInfluencers(), getAllCampaigns()])
//   }

//   const getAllInfluencers = async () => {
//     const authToken = await getItem('token')
//     try {
//       setIsLoading(true)
//       let apiUrl = '/api/brand/GetCollaborationAttendanceList'

//       if (selectedCampaign && selectedCampaign.id !== 'all') {
//         apiUrl = `/api/brand/GetCollaborationAttendanceListFilter?campaignId=${selectedCampaign.id}`
//       }

//       console.log('Fetching influencers from:', apiUrl)

//       const res = await apiGet(apiUrl, {
//         headers: {
//           'Authorization': `Bearer ${authToken}`
//         }
//       })

//       console.log('Influencers response:', res?.data)
//       setAllInfluencers(res?.data || [])
//       setIsLoading(false)
//     } catch (error) {
//       console.log('Error fetching influencers:', error)
//       setIsLoading(false)
//     }
//   }

//   const getAllCampaigns = async () => {
//     const authToken = await getItem('token')

//     try {
//       const res = await apiGet('/api/brand/GetAllMyCampaign', {
//         headers: {
//           'Authorization': `Bearer ${authToken}`
//         }
//       })

//       const allCampaigns = [
//         { id: 'all', Title: 'All Campaigns' },
//         ...(res?.data || [])
//       ]
//       setCampaigns(allCampaigns)
//     } catch (error) {
//       console.log('Error fetching campaigns:', error)
//     }
//   }

//   const getActiveCampaigns = async () => {
//     const authToken = await getItem('token')

//     try {
//       const res = await apiGet('/api/brand/GetAllMyActiveCampaign', {
//         headers: {
//           'Authorization': `Bearer ${authToken}`
//         }
//       })

//       const activeCampaigns = [
//         { id: 'all', Title: 'All Campaigns' },
//         ...(res?.data || [])
//       ]
//       setCampaigns(activeCampaigns)
//     } catch (error) {
//       console.log('Error fetching active campaigns:', error)
//     }
//   }

//   const getCompletedCampaigns = async () => {
//     const authToken = await getItem('token')

//     try {
//       const res = await apiGet('/api/brand/GetAllMyCompletedCampaign', {
//         headers: {
//           'Authorization': `Bearer ${authToken}`
//         }
//       })

//       const completedCampaigns = [
//         { id: 'all', Title: 'All Campaigns' },
//         ...(res?.data || [])
//       ]
//       setCampaigns(completedCampaigns)
//     } catch (error) {
//       console.log('Error fetching completed campaigns:', error)
//     }
//   }

//   const getUserProfile = async () => {
//     try {
//       const url = loggedInby === 'Influencers'
//         ? urls.getInfluencerProfile
//         : urls.getBrandProfile

//       const response = await apiGet(url)
//       if (response?.data) {
//         dispatch(setUser(JSON.stringify(response.data)))
//         console.log('Profile updated successfully', response.data)
//         return response.data
//       }
//     } catch (error) {
//       console.error('Error fetching user profile:', error)
//     }
//   }

//   const handleBlockUnblock = async (influencerId, isBlocked) => {
//     const authToken = await getItem('token')
//     setBlockingInfluencer(influencerId)

//     try {
//       const endpoint = isBlocked
//         ? `/api/brand/UnblockInfluencer/${influencerId}`
//         : `/api/brand/BlockInfluencer/${influencerId}`

//       console.log(`${isBlocked ? 'Unblocking' : 'Blocking'} influencer:`, influencerId)
//       console.log('Endpoint:', endpoint)

//       const res = await apiPost(endpoint, {}, {
//         headers: {
//           'Authorization': `Bearer ${authToken}`
//         }
//       })

//       console.log('Block/Unblock Response:', res)

//       // Check if response is successful
//       if (res?.data || res?.status === 200 || res?.success) {
//         // Force refresh user profile to get updated BlockedInfluncer array
//         const updatedProfile = await getUserProfile()

//         // Small delay to ensure Redux state updates
//         await new Promise(resolve => setTimeout(resolve, 300))

//         console.log('Updated BlockedInfluncer list:', updatedProfile?.BlockedInfluncer)

//         ToastMsg(
//           `Influencer ${isBlocked ? 'unblocked' : 'blocked'} successfully`
//         )
//       } else {
//         throw new Error('API response unsuccessful')
//       }
//     } catch (error) {
//       console.log('Error blocking/unblocking influencer:', error)
//       console.log('Error details:', error?.response || error?.message)

//       ToastMsg(
//         `Failed to ${isBlocked ? 'unblock' : 'block'} influencer`
//       )
//     } finally {
//       setBlockingInfluencer(null)
//     }
//   }

//   const handleTabChange = (tab) => {
//     setActiveTab(tab)
//     setSelectedCampaign(null)
//     setIsLoading(true)

//     switch (tab) {
//       case 'Active':
//         getActiveCampaigns()
//         break
//       case 'Completed':
//         getCompletedCampaigns()
//         break
//       case 'All':
//       default:
//         getAllCampaigns()
//         break
//     }
//   }

//   const handleCampaignSelect = (campaign) => {
//     setSelectedCampaign(campaign)
//     setShowCampaignDropdown(false)
//     setIsLoading(true)
//   }

//   const tabs = ['All', 'Active', 'Completed']

//   const TabButton = ({ title, isActive, onPress }) => (
//     <TouchableOpacity
//       style={[styles.tabButton, isActive && styles.activeTabButton]}
//       onPress={onPress}>
//       <Text style={[styles.tabText, isActive && styles.activeTabText]}>
//         {title}
//       </Text>
//     </TouchableOpacity>
//   )

//   const FilterDropdown = ({ title, onPress, showArrow = true }) => (
//     <TouchableOpacity style={styles.filterDropdown} onPress={onPress}>
//       <Text style={styles.filterText}>{title}</Text>
//       {showArrow && <Icon name="chevron-down" size={16} color={isDarkMode ? 'white' : "#333"} />}
//     </TouchableOpacity>
//   )

//   const CampaignDropdownModal = () => (
//     <Modal
//       visible={showCampaignDropdown}
//       transparent={true}
//       animationType="fade"
//       onRequestClose={() => setShowCampaignDropdown(false)}>
//       <TouchableOpacity
//         style={styles.modalOverlay}
//         activeOpacity={1}
//         onPress={() => setShowCampaignDropdown(false)}>
//         <View style={styles.dropdownContainer}>
//           <FlatList
//             data={campaigns}
//             keyExtractor={(item) => item?._id?.toString()}
//             renderItem={({ item }) => (
//               <TouchableOpacity
//                 style={[
//                   styles.dropdownItem,
//                   selectedCampaign?.id === item.id && styles.selectedDropdownItem
//                 ]}
//                 onPress={() => handleCampaignSelect(item)}>
//                 <Text style={[
//                   styles.dropdownItemText,
//                   selectedCampaign?.id === item.id && styles.selectedDropdownItemText
//                 ]}>
//                   {item.Title}
//                 </Text>
//                 {selectedCampaign?.id === item.id && (
//                   <Icon name="checkmark" size={16} color={App_Primary_color} />
//                 )}
//               </TouchableOpacity>
//             )}
//             showsVerticalScrollIndicator={false}
//             maxHeight={300}
//           />
//         </View>
//       </TouchableOpacity>
//     </Modal>
//   )

//   const InfluencerCard = ({ item }) => {
//     const influencerId = item._id

//     // Get fresh selector data directly from Redux
//     const currentSelector = useSelector(state => {
//       let data = state?.user?.userData
//       if (data && Object.keys(data).length !== 0) {
//         try {
//           return JSON.parse(data)
//         } catch (e) {
//           console.log('Error parsing userData:', e)
//           return {}
//         }
//       }
//       return {}
//     })

//     // Check if influencer is blocked
//     const isBlocked = currentSelector?.BlockedInfluncer?.includes(influencerId)
//     const isProcessing = blockingInfluencer === influencerId

//     console.log('Influencer ID:', influencerId)
//     console.log('Is Blocked:', isBlocked)
//     console.log('Blocked List:', currentSelector?.BlockedInfluncer)

//     return (
//       <TouchableOpacity style={styles.influencerCard}>
//         <View style={styles.imageContainer}>
//           <Image
//             source={{
//               uri: item.Image
//                 ? item.Image
//                 : 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face',
//             }}
//             style={[
//               styles.profileImage,
//               isBlocked && styles.blockedProfileImage
//             ]}
//           />
//           {isBlocked && (
//             <View style={styles.blockedOverlay}>
//               <Icon name="lock-closed" size={24} color="white" />
//             </View>
//           )}
//         </View>

//         <View style={styles.cardContent}>
//           <Text style={styles.influencerName} numberOfLines={1}>
//             {item.FirstName} {item?.LastName}
//           </Text>
//           <Text style={styles.influencerCategory} numberOfLines={2}>
//             {item.NicheInput || 'No niche specified'}
//           </Text>

//           <TouchableOpacity
//             style={[
//               styles.blockButton,
//               isBlocked && styles.unblockButton,
//               isProcessing && styles.blockButtonDisabled
//             ]}
//             onPress={() => handleBlockUnblock(influencerId, isBlocked)}
//             disabled={isProcessing}
//           >
//             <Icon
//               name={isBlocked ? "lock-open-outline" : "lock-closed-outline"}
//               size={12}
//               color="white"
//               style={styles.blockIcon}
//             />
//             <CustomText style={styles.blockButtonText}>
//               {isProcessing ? 'Processing...' : (isBlocked ? 'UNBLOCK' : 'BLOCK')}
//             </CustomText>
//           </TouchableOpacity>
//         </View>
//       </TouchableOpacity>
//     )
//   }

//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
//     },
//     header: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       paddingHorizontal: 16,
//       paddingVertical: 18,
//       paddingTop: 40,
//       gap: 90,
//     },
//     backButton: {
//       marginRight: 12,
//     },
//     headerTitle: {
//       color: '#fff',
//       fontSize: 18,
//       fontWeight: '600',
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     tabsContainer: {
//       paddingHorizontal: 16,
//       paddingBottom: 16,
//     },
//     tabsScrollContainer: {
//       flexDirection: 'row',
//       alignItems: 'center',
//     },
//     tabButton: {
//       paddingHorizontal: 16,
//       paddingVertical: 8,
//       borderRadius: 6,
//       marginRight: 12,
//       backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     },
//     activeTabButton: {
//       backgroundColor: '#fff',
//     },
//     tabText: {
//       color: '#fff',
//       fontSize: 14,
//       fontWeight: '500',
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     activeTabText: {
//       color: 'black',
//     },
//     filtersContainer: {
//       flexDirection: 'row',
//       paddingHorizontal: 16,
//       paddingVertical: 12,
//       borderBottomColor: isDarkMode ? '#555' : '#e0e0e0',
//     },
//     filterDropdown: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       paddingVertical: 8,
//       paddingHorizontal: 12,
//       marginRight: 16,
//       backgroundColor: isDarkMode ? '#555' : '#f8f8f8',
//       borderRadius: 6,
//       borderWidth: 1,
//       borderColor: isDarkMode ? '#666' : '#e0e0e0',
//       minWidth: 100,
//     },
//     filterText: {
//       fontSize: 13,
//       color: isDarkMode ? 'white' : '#333',
//       marginRight: 8,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     modalOverlay: {
//       flex: 1,
//       backgroundColor: 'rgba(0, 0, 0, 0.5)',
//       justifyContent: 'center',
//       alignItems: 'center',
//     },
//     dropdownContainer: {
//       backgroundColor: isDarkMode ? '#333' : 'white',
//       borderRadius: 8,
//       margin: 20,
//       maxHeight: 300,
//       minWidth: 250,
//       shadowColor: '#000',
//       shadowOffset: { width: 0, height: 2 },
//       shadowOpacity: 0.25,
//       shadowRadius: 4,
//       elevation: 5,
//     },
//     dropdownItem: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       justifyContent: 'space-between',
//       paddingVertical: 12,
//       paddingHorizontal: 16,
//       borderBottomWidth: 1,
//       borderBottomColor: isDarkMode ? '#555' : '#f0f0f0',
//     },
//     selectedDropdownItem: {
//       backgroundColor: isDarkMode ? '#444' : '#f0f8ff',
//     },
//     dropdownItemText: {
//       fontSize: 14,
//       color: isDarkMode ? 'white' : '#333',
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       flex: 1,
//     },
//     selectedDropdownItemText: {
//       color: App_Primary_color,
//       fontWeight: '600',
//     },
//     contentContainer: {
//       flex: 1,
//       paddingHorizontal: 16,
//       paddingTop: 16,
//       backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
//     },
//     gridContainer: {
//       flexDirection: 'row',
//       flexWrap: 'wrap',
//       justifyContent: 'space-between',
//       paddingBottom: 20,
//     },
//     gridItem: {
//       width: '48%',
//       marginBottom: 16,
//     },
//     influencerCard: {
//       backgroundColor: isDarkMode ? '#333' : 'white',
//       borderRadius: 7,
//       padding: 16,
//       alignItems: 'center',
//       shadowColor: '#000',
//       shadowOffset: { width: 0, height: 2 },
//       shadowOpacity: 0.12,
//       shadowRadius: 8,
//       elevation: 6,
//       borderWidth: 0.5,
//       borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
//       marginBottom: 5,
//     },
//     imageContainer: {
//       position: 'relative',
//       marginBottom: 12,
//     },
//     profileImage: {
//       width: 70,
//       height: 70,
//       borderRadius: 35,
//     },
//     blockedProfileImage: {
//       opacity: 0.5,
//     },
//     blockedOverlay: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       backgroundColor: 'rgba(0,0,0,0.6)',
//       borderRadius: 35,
//       justifyContent: 'center',
//       alignItems: 'center',
//     },
//     cardContent: {
//       alignItems: 'center',
//       width: '100%',
//     },
//     influencerName: {
//       fontSize: 16,
//       fontWeight: '600',
//       color: isDarkMode ? 'white' : '#333',
//       marginBottom: 4,
//       textAlign: 'center',
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     influencerCategory: {
//       fontSize: 12,
//       color: isDarkMode ? '#bbb' : '#666',
//       marginBottom: 8,
//       textAlign: 'center',
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     blockButton: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       justifyContent: 'center',
//       backgroundColor: '#FF4444',
//       paddingVertical: 6,
//       paddingHorizontal: 16,
//       borderRadius: 19,
//       minWidth: 100,
//     },
//     unblockButton: {
//       backgroundColor: '#00CD52',
//     },
//     blockButtonDisabled: {
//       opacity: 0.6,
//     },
//     blockIcon: {
//       marginRight: 4,
//     },
//     blockButtonText: {
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: 'white',
//       fontSize: 10,
//       fontWeight: '600',
//     },
//     emptyContainer: {
//       flex: 1,
//       width: '100%',
//       alignItems: 'center',
//       justifyContent: 'center',
//       paddingVertical: 50,
//     },
//     emptyText: {
//       fontSize: 16,
//       color: isDarkMode ? '#bbb' : '#666',
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       marginTop: 12,
//     },
//   })

//   return (
//     <View style={styles.container}>
//       <LinearGradient
//         colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 1 }}
//         style={styles.header}
//       >
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => navigation.goBack()}>
//           <Icon name='chevron-back' size={24} color='#fff' />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Influencers</Text>
//       </LinearGradient>

//       <LinearGradient
//         colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 1 }}
//       >
//         <View style={styles.tabsContainer}>
//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.tabsScrollContainer}>
//             {tabs.map((tab) => (
//               <TabButton
//                 key={tab}
//                 title={tab}
//                 isActive={activeTab === tab}
//                 onPress={() => handleTabChange(tab)}
//               />
//             ))}
//           </ScrollView>
//         </View>
//       </LinearGradient>

//       <View style={styles.filtersContainer}>
//         <FilterDropdown
//           title={selectedCampaign ? selectedCampaign.Title : "Campaign"}
//           onPress={() => setShowCampaignDropdown(true)}
//         />
//       </View>

//       <CampaignDropdownModal />

//       <ScrollView
//         style={styles.contentContainer}
//         showsVerticalScrollIndicator={false}>
//         <View style={styles.gridContainer}>
//           {isLoading ? (
//             <>
//               {[1, 2, 3, 4, 5, 6].map((item) => (
//                 <View key={item} style={styles.gridItem}>
//                   <InfluencerCardShimmer isDarkMode={isDarkMode} />
//                 </View>
//               ))}
//             </>
//           ) : allInfluencers.length > 0 ? (
//             allInfluencers.map((item, index) => (
//               <View key={item._id || item.id || index} style={styles.gridItem}>
//                 <InfluencerCard item={item} />
//               </View>
//             ))
//           ) : (
//             <View style={styles.emptyContainer}>
//               <Icon name="people-outline" size={50} color={isDarkMode ? '#666' : '#9CA3AF'} />
//               <Text style={styles.emptyText}>No influencers found</Text>
//             </View>
//           )}
//         </View>
//       </ScrollView>
//     </View>
//   )
// }

// export default InfluencersScreen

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
  Modal,
  FlatList,
  Alert,
} from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons'
import { FONTS_FAMILY } from '../../assets/Fonts'
import color, { App_Primary_color, darkMode25 } from '../../common/Colors/colors'
import CustomText from '../../components/TextComponent'
import useLoader from '../../utils/LoaderHook'
import { apiGet, apiPost, getItem } from '../../utils/Apis'
import urls from '../../config/urls'
import { useSelector, useDispatch } from 'react-redux'
import LinearGradient from 'react-native-linear-gradient'
import { InfluencerCardShimmer } from '../../components/ShimmerLoader/InfluencerPageShimmer'
import { ToastMsg } from '../../utils/helperFunctions'
import { useLoginCheck } from '../../utils/Context'
import { setUser } from '../../redux/reducer/user'

const InfluencersScreen = ({ navigation }) => {
  const [allInfluencers, setAllInfluencers] = useState([])
  const [activeTab, setActiveTab] = useState('All')
  const [blockStatusTab, setBlockStatusTab] = useState('Unblocked') // New state for Blocked/Unblocked tabs
  const [campaigns, setCampaigns] = useState([])
  const [selectedCampaign, setSelectedCampaign] = useState(null)
  const [showCampaignDropdown, setShowCampaignDropdown] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [blockingInfluencer, setBlockingInfluencer] = useState(null)
  const { showLoader, hideLoader } = useLoader()

  const { isDarkMode } = useSelector(state => state.theme)
  const dispatch = useDispatch()
  const { loggedInby } = useLoginCheck()

  let selector = useSelector(state => state?.user?.userData)
  if (Object.keys(selector).length != 0) {
    selector = JSON.parse(selector)
  }

  useEffect(() => {
    initializeData()
  }, [])

  useEffect(() => {
    getAllInfluencers()
  }, [activeTab, selectedCampaign])

  const initializeData = async () => {
    setIsLoading(true)
    await Promise.all([getAllInfluencers(), getAllCampaigns()])
  }

  const getAllInfluencers = async () => {
    const authToken = await getItem('token')
    try {
      setIsLoading(true)
      let apiUrl = '/api/brand/GetCollaborationAttendanceList'

      if (selectedCampaign && selectedCampaign.id !== 'all') {
        apiUrl = `/api/brand/GetCollaborationAttendanceListFilter?campaignId=${selectedCampaign.id}`
      }

      console.log('Fetching influencers from:', apiUrl)

      const res = await apiGet(apiUrl, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      })

      console.log('Influencers response:', res?.data)
      setAllInfluencers(res?.data || [])
      setIsLoading(false)
    } catch (error) {
      console.log('Error fetching influencers:', error)
      setIsLoading(false)
    }
  }

  const getAllCampaigns = async () => {
    const authToken = await getItem('token')

    try {
      const res = await apiGet('/api/brand/GetAllMyCampaign', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      })

      const allCampaigns = [
        { id: 'all', Title: 'All Campaigns' },
        ...(res?.data || [])
      ]
      setCampaigns(allCampaigns)
    } catch (error) {
      console.log('Error fetching campaigns:', error)
    }
  }

  const getActiveCampaigns = async () => {
    const authToken = await getItem('token')

    try {
      const res = await apiGet('/api/brand/GetAllMyActiveCampaign', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      })

      const activeCampaigns = [
        { id: 'all', Title: 'All Campaigns' },
        ...(res?.data || [])
      ]
      setCampaigns(activeCampaigns)
    } catch (error) {
      console.log('Error fetching active campaigns:', error)
    }
  }

  const getCompletedCampaigns = async () => {
    const authToken = await getItem('token')

    try {
      const res = await apiGet('/api/brand/GetAllMyCompletedCampaign', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      })

      const completedCampaigns = [
        { id: 'all', Title: 'All Campaigns' },
        ...(res?.data || [])
      ]
      setCampaigns(completedCampaigns)
    } catch (error) {
      console.log('Error fetching completed campaigns:', error)
    }
  }

  const getUserProfile = async () => {
    try {
      const url = loggedInby === 'Influencers'
        ? urls.getInfluencerProfile
        : urls.getBrandProfile

      const response = await apiGet(url)
      if (response?.data) {
        dispatch(setUser(JSON.stringify(response.data)))
        console.log('Profile updated successfully', response.data)
        return response.data
      }
    } catch (error) {
      console.error('Error fetching user profile:', error)
    }
  }

  const handleBlockUnblock = async (influencerId, isBlocked) => {
    const authToken = await getItem('token')
    setBlockingInfluencer(influencerId)

    try {
      const endpoint = isBlocked
        ? `/api/brand/UnblockInfluencer/${influencerId}`
        : `/api/brand/BlockInfluencer/${influencerId}`

      console.log(`${isBlocked ? 'Unblocking' : 'Blocking'} influencer:`, influencerId)
      console.log('Endpoint:', endpoint)

      const res = await apiPost(endpoint, {}, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      })

      console.log('Block/Unblock Response:', res)

      if (res?.data || res?.status === 200 || res?.success) {
        const updatedProfile = await getUserProfile()
        await new Promise(resolve => setTimeout(resolve, 300))

        console.log('Updated BlockedInfluncer list:', updatedProfile?.BlockedInfluncer)

        ToastMsg(
          `Influencer ${isBlocked ? 'unblocked' : 'blocked'} successfully`
        )
      } else {
        throw new Error('API response unsuccessful')
      }
    } catch (error) {
      console.log('Error blocking/unblocking influencer:', error)
      console.log('Error details:', error?.response || error?.message)

      ToastMsg(
        `Failed to ${isBlocked ? 'unblock' : 'block'} influencer`
      )
    } finally {
      setBlockingInfluencer(null)
    }
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setSelectedCampaign(null)
    setIsLoading(true)

    switch (tab) {
      case 'Active':
        getActiveCampaigns()
        break
      case 'Completed':
        getCompletedCampaigns()
        break
      case 'All':
      default:
        getAllCampaigns()
        break
    }
  }

  const handleCampaignSelect = (campaign) => {
    setSelectedCampaign(campaign)
    setShowCampaignDropdown(false)
    setIsLoading(true)
  }

  // Filter influencers based on blocked status
  const getFilteredInfluencers = () => {
    const currentSelector = useSelector(state => {
      let data = state?.user?.userData
      if (data && Object.keys(data).length !== 0) {
        try {
          return JSON.parse(data)
        } catch (e) {
          return {}
        }
      }
      return {}
    })

    const blockedIds = currentSelector?.BlockedInfluncer || []

    if (blockStatusTab === 'Blocked') {
      return allInfluencers.filter(inf => blockedIds.includes(inf._id))
    } else {
      return allInfluencers.filter(inf => !blockedIds.includes(inf._id))
    }
  }

  const tabs = ['All', 'Active', 'Completed']
  const blockStatusTabs = ['Unblocked', 'Blocked']

  const TabButton = ({ title, isActive, onPress }) => (
    <TouchableOpacity
      style={[styles.tabButton, isActive && styles.activeTabButton]}
      onPress={onPress}>
      <Text style={[styles.tabText, isActive && styles.activeTabText]}>
        {title}
      </Text>
    </TouchableOpacity>
  )

  const FilterDropdown = ({ title, onPress, showArrow = true }) => (
    <TouchableOpacity style={styles.filterDropdown} onPress={onPress}>
      <Text style={styles.filterText}>{title}</Text>
      {showArrow && <Icon name="chevron-down" size={16} color={isDarkMode ? 'white' : "#333"} />}
    </TouchableOpacity>
  )

  const CampaignDropdownModal = () => (
    <Modal
      visible={showCampaignDropdown}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowCampaignDropdown(false)}>
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={() => setShowCampaignDropdown(false)}>
        <View style={styles.dropdownContainer}>
          <FlatList
            data={campaigns}
            keyExtractor={(item) => item?._id?.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.dropdownItem,
                  selectedCampaign?.id === item.id && styles.selectedDropdownItem
                ]}
                onPress={() => handleCampaignSelect(item)}>
                <Text style={[
                  styles.dropdownItemText,
                  selectedCampaign?.id === item.id && styles.selectedDropdownItemText
                ]}>
                  {item.Title}
                </Text>
                {selectedCampaign?.id === item.id && (
                  <Icon name="checkmark" size={16} color={App_Primary_color} />
                )}
              </TouchableOpacity>
            )}
            showsVerticalScrollIndicator={false}
            maxHeight={300}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  )

  const InfluencerCard = ({ item }) => {
    const influencerId = item._id

    const currentSelector = useSelector(state => {
      let data = state?.user?.userData
      if (data && Object.keys(data).length !== 0) {
        try {
          return JSON.parse(data)
        } catch (e) {
          console.log('Error parsing userData:', e)
          return {}
        }
      }
      return {}
    })

    const isBlocked = currentSelector?.BlockedInfluncer?.includes(influencerId)
    const isProcessing = blockingInfluencer === influencerId

    console.log('Influencer ID:', influencerId)
    console.log('Is Blocked:', isBlocked)
    console.log('Blocked List:', currentSelector?.BlockedInfluncer)

    return (
      <TouchableOpacity style={styles.influencerCard}>
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: item.Image
                ? item.Image
                : 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face',
            }}
            style={[
              styles.profileImage,
              isBlocked && styles.blockedProfileImage
            ]}
          />
          {isBlocked && (
            <View style={styles.blockedOverlay}>
              <Icon name="lock-closed" size={24} color="white" />
            </View>
          )}
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.influencerName} numberOfLines={1}>
            {item.FirstName} {item?.LastName}
          </Text>
          <Text style={styles.influencerCategory} numberOfLines={2}>
            {item.NicheInput || 'No niche specified'}
          </Text>

          <TouchableOpacity
            style={[
              styles.blockButton,
              isBlocked && styles.unblockButton,
              isProcessing && styles.blockButtonDisabled
            ]}
            onPress={() => handleBlockUnblock(influencerId, isBlocked)}
            disabled={isProcessing}
          >
            <Icon
              name={isBlocked ? "lock-open-outline" : "lock-closed-outline"}
              size={12}
              color="white"
              style={styles.blockIcon}
            />
            <CustomText style={styles.blockButtonText}>
              {isProcessing ? 'Processing...' : (isBlocked ? 'UNBLOCK' : 'BLOCK')}
            </CustomText>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    )
  }

  const filteredInfluencers = getFilteredInfluencers()

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 18,
      paddingTop: 40,
      gap: 90,
    },
    backButton: {
      marginRight: 12,
    },
    headerTitle: {
      color: '#fff',
      fontSize: 18,
      fontWeight: '600',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    tabsContainer: {
      paddingHorizontal: 16,
      paddingBottom: 16,
    },
    tabsScrollContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    tabButton: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 6,
      marginRight: 12,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    activeTabButton: {
      backgroundColor: '#fff',
    },
    tabText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '500',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    activeTabText: {
      color: 'black',
    },
    blockStatusTabsContainer: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      borderBottomWidth: 1,
      borderBottomColor: isDarkMode ? '#555' : '#e0e0e0',
    },
    blockStatusTabsScroll: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    blockStatusTab: {
      paddingHorizontal: 20,
      paddingVertical: 8,
      borderRadius: 6,
      marginRight: 12,
      backgroundColor: isDarkMode ? '#444' : '#f0f0f0',
    },
    activeBlockStatusTab: {
      backgroundColor: App_Primary_color,
    },
    blockStatusTabText: {
      color: isDarkMode ? '#bbb' : '#666',
      fontSize: 14,
      fontWeight: '500',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    activeBlockStatusTabText: {
      color: '#fff',
      fontWeight: '600',
    },
    filtersContainer: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomColor: isDarkMode ? '#555' : '#e0e0e0',
    },
    filterDropdown: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
      paddingHorizontal: 12,
      marginRight: 16,
      backgroundColor: isDarkMode ? '#555' : '#f8f8f8',
      borderRadius: 6,
      borderWidth: 1,
      borderColor: isDarkMode ? '#666' : '#e0e0e0',
      minWidth: 100,
    },
    filterText: {
      fontSize: 13,
      color: isDarkMode ? 'white' : '#333',
      marginRight: 8,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    dropdownContainer: {
      backgroundColor: isDarkMode ? '#333' : 'white',
      borderRadius: 8,
      margin: 20,
      maxHeight: 300,
      minWidth: 250,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    dropdownItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: isDarkMode ? '#555' : '#f0f0f0',
    },
    selectedDropdownItem: {
      backgroundColor: isDarkMode ? '#444' : '#f0f8ff',
    },
    dropdownItemText: {
      fontSize: 14,
      color: isDarkMode ? 'white' : '#333',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      flex: 1,
    },
    selectedDropdownItemText: {
      color: App_Primary_color,
      fontWeight: '600',
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 16,
      backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
    },
    gridContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      paddingBottom: 20,
    },
    gridItem: {
      width: '48%',
      marginBottom: 16,
    },
    influencerCard: {
      backgroundColor: isDarkMode ? '#333' : 'white',
      borderRadius: 7,
      padding: 16,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 6,
      borderWidth: 0.5,
      borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
      marginBottom: 5,
    },
    imageContainer: {
      position: 'relative',
      marginBottom: 12,
    },
    profileImage: {
      width: 70,
      height: 70,
      borderRadius: 35,
    },
    blockedProfileImage: {
      opacity: 0.5,
    },
    blockedOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.6)',
      borderRadius: 35,
      justifyContent: 'center',
      alignItems: 'center',
    },
    cardContent: {
      alignItems: 'center',
      width: '100%',
    },
    influencerName: {
      fontSize: 16,
      fontWeight: '600',
      color: isDarkMode ? 'white' : '#333',
      marginBottom: 4,
      textAlign: 'center',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    influencerCategory: {
      fontSize: 12,
      color: isDarkMode ? '#bbb' : '#666',
      marginBottom: 8,
      textAlign: 'center',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    blockButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#FF4444',
      paddingVertical: 6,
      paddingHorizontal: 16,
      borderRadius: 19,
      minWidth: 100,
    },
    unblockButton: {
      backgroundColor: '#00CD52',
    },
    blockButtonDisabled: {
      opacity: 0.6,
    },
    blockIcon: {
      marginRight: 4,
    },
    blockButtonText: {
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: 'white',
      fontSize: 10,
      fontWeight: '600',
    },
    emptyContainer: {
      flex: 1,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 50,
    },
    emptyText: {
      fontSize: 16,
      color: isDarkMode ? '#bbb' : '#666',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      marginTop: 12,
    },
  })

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name='chevron-back' size={24} color='#fff' />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Influencers</Text>
      </LinearGradient>

      <LinearGradient
        colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.tabsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsScrollContainer}>
            {tabs.map((tab) => (
              <TabButton
                key={tab}
                title={tab}
                isActive={activeTab === tab}
                onPress={() => handleTabChange(tab)}
              />
            ))}
          </ScrollView>
        </View>
      </LinearGradient>

      {/* New Blocked/Unblocked Tabs */}
      <View style={styles.blockStatusTabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.blockStatusTabsScroll}>
          {blockStatusTabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.blockStatusTab,
                blockStatusTab === tab && styles.activeBlockStatusTab
              ]}
              onPress={() => setBlockStatusTab(tab)}>
              <Text style={[
                styles.blockStatusTabText,
                blockStatusTab === tab && styles.activeBlockStatusTabText
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.filtersContainer}>
        <FilterDropdown
          title={selectedCampaign ? selectedCampaign.Title : "Campaign"}
          onPress={() => setShowCampaignDropdown(true)}
        />
      </View>

      <CampaignDropdownModal />

      <ScrollView
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.gridContainer}>
          {isLoading ? (
            <>
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <View key={item} style={styles.gridItem}>
                  <InfluencerCardShimmer isDarkMode={isDarkMode} />
                </View>
              ))}
            </>
          ) : filteredInfluencers.length > 0 ? (
            filteredInfluencers.map((item, index) => (
              <View key={item._id || item.id || index} style={styles.gridItem}>
                <InfluencerCard item={item} />
              </View>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Icon name="people-outline" size={50} color={isDarkMode ? '#666' : '#9CA3AF'} />
              <Text style={styles.emptyText}>
                {blockStatusTab === 'Blocked' 
                  ? 'No blocked influencers found' 
                  : 'No unblocked influencers found'}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  )
}

export default InfluencersScreen