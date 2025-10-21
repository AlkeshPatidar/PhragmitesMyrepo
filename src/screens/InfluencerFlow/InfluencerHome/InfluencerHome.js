
// import React, { useEffect, useState } from 'react'
// import {
//   View,
//   Text,
//   ScrollView,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   SafeAreaView,
//   StatusBar,
//   FlatList,
//   Modal,
//   Alert,
// } from 'react-native'
// import Icon from 'react-native-vector-icons/Ionicons'
// import { FONTS_FAMILY } from '../../../assets/Fonts'
// import { App_Primary_color, darkMode25, darkOfPrimary, white } from '../../../common/Colors/colors'
// import SpaceBetweenRow from '../../../components/wrapper/spacebetween'
// import Row from '../../../components/wrapper/row'
// import IMG from '../../../assets/Images'
// import {
//   Anytime,
//   Badge,
//   Doller,
//   Events,
//   Gifts,
//   Invites,
//   Notification,
//   SearchIcons,
// } from '../../../assets/SVGs'
// import CustomText from '../../../components/TextComponent'
// import CustomButton from '../../../components/Button'
// import { useLoginCheck } from '../../../utils/Context'
// import { apiGet } from '../../../utils/Apis'
// import urls from '../../../config/urls'
// import useLoader from '../../../utils/LoaderHook'
// import { useSelector } from 'react-redux'
// import LinearGradient from 'react-native-linear-gradient'

// const InfluencerHome = ({ navigation }) => {
//   const [searchText, setSearchText] = useState('')
//   const [selectedCategory, setSelectedCategory] = useState('Anytime')
//   const [selectedSortBy, setSelectedSortBy] = useState('Sort By')
//   const [selectedFilter, setSelectedFilter] = useState('Category')
//   const [selectedInvite, setSelectedInvite] = useState('Anytime')
//   const [invite, setInvite] = useState('Invite')
//   const [showInfoModal, setShowInfoModal] = useState(false)

//   const { isDarkMode } = useSelector(state => state.theme)

//   const [latestBrand, setLatestBrand] = useState([])
//   const [Hottestoffers, setHottestOffers] = useState([])
//   const [fatsFav, setFastFav] = useState([])


//   let selector = useSelector(state => state?.user?.userData)
//   if (Object.keys(selector).length != 0) {
//     selector = JSON.parse(selector)
//   }

//   const { showLoader, hideLoader } = useLoader()
//   const { loggedInby, setloggedInby } = useLoginCheck()

//   useEffect(() => {
//     getLatestBrands()
//     getHottestOffers()
//     getFastFavourite()
//   }, [selectedCategory])

//   const getLatestBrands = async () => {
//     try {
//       showLoader()
//       const res = await apiGet(urls?.LatestBrand)
//       setLatestBrand(res?.data)
//       hideLoader()
//     } catch (error) {
//       console.log('Error')
//       hideLoader()
//     }
//   }

//   const getHottestOffers = async () => {
//     try {
//       showLoader()
//       const res = await apiGet(`${urls?.HottestCamp}?CampaignType=${selectedCategory}`)
//       setHottestOffers(res?.data)
//       console.log('Offfers::::::::', res?.data)
//       hideLoader()
//     } catch (error) {
//       console.log('Error')
//       hideLoader()
//     }
//   }

//   const getFastFavourite = async () => {
//     try {
//       showLoader()
//       const res = await apiGet(`${urls?.fastFavourite}?CampaignType=${selectedCategory}`)
//       setFastFav(res?.data)
//       console.log('Offfers::::::::', res?.data)
//       hideLoader()
//     } catch (error) {
//       console.log('Error')
//       hideLoader()
//     }
//   }

//   const categories = [
//     { title: 'Anytime', icon: <Anytime /> },
//     { title: 'Events', icon: <Events /> },
//     { title: 'Invites', icon: <Invites /> },
//     { title: 'Gifts', icon: <Gifts /> },
//   ]

//   const categoryInfo = {
//     'Anytime': 'Anytime means that the influencer can visit the shop anytime for the obligation.',
//     'Events': 'Events means that the influencer can visit the shop at a set time/date.',
//     'Invites': 'Invites means the brands directly invite a list of influencers from the influencer section without broadcasting the event.',
//     'Gifts': 'Gifts category includes special promotional campaigns with gift offerings.'
//   }

//   const FilterButton = ({ title, isSelected, onPress, hasDropdown = true }) => (
//     <TouchableOpacity
//       style={[styles.filterButton, isSelected && styles.selectedFilterButton]}
//       onPress={onPress}>
//       <Text
//         style={[styles.filterText, isSelected && styles.selectedFilterText]}>
//         {title}
//       </Text>
//       {hasDropdown && (
//         <Icon
//           name='chevron-down'
//           size={16}
//           color={isSelected ? '#fff' : '#666'}
//           style={styles.dropdownIcon}
//         />
//       )}
//     </TouchableOpacity>
//   )

//   const CategoryButton = ({ title, isSelected, onPress }) => (
//     <TouchableOpacity
//       style={[
//         styles.categoryButton,
//         isSelected && styles.selectedCategoryButton,
//       ]}
//       onPress={onPress}
//       onLongPress={() => {
//         Alert.alert(
//           title?.title,
//           categoryInfo[title?.title] || 'No information available',
//           [{ text: 'OK', style: 'default' }]
//         )
//       }}>
//       {title.icon}
//       <Text
//         style={[
//           styles.categoryText,
//           isSelected && styles.selectedCategoryText,
//         ]}>
//         {title?.title}
//       </Text>
//     </TouchableOpacity>
//   )

//   const InfoModal = () => (
//     <Modal
//       visible={showInfoModal}
//       transparent={true}
//       animationType="fade"
//       onRequestClose={() => setShowInfoModal(false)}>
//       <View style={styles.modalOverlay}>
//         <View style={[styles.modalContainer, { backgroundColor: isDarkMode ? '#333' : 'white' }]}>
//           <View style={styles.modalHeader}>
//             <Text style={[styles.modalTitle, { color: isDarkMode ? 'white' : 'black' }]}>
//               Campaign Categories
//             </Text>
//             <TouchableOpacity
//               onPress={() => setShowInfoModal(false)}
//               style={styles.closeButton}>
//               <Icon name="close" size={24} color={isDarkMode ? 'white' : 'black'} />
//             </TouchableOpacity>
//           </View>

//           <ScrollView style={styles.modalContent}>
//             {Object.entries(categoryInfo).map(([category, description]) => (
//               <View key={category} style={styles.infoItem}>
//                 <Text style={[styles.infoCategoryTitle, { color: isDarkMode ? 'white' : 'black' }]}>
//                   {category}
//                 </Text>
//                 <Text style={[styles.infoCategoryDescription, { color: isDarkMode ? '#ccc' : '#666' }]}>
//                   {description}
//                 </Text>
//               </View>
//             ))}
//           </ScrollView>

//           <TouchableOpacity
//             style={[styles.modalButton, { backgroundColor: App_Primary_color }]}
//             onPress={() => setShowInfoModal(false)}>
//             <Text style={styles.modalButtonText}>Got it!</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   )

//   const renderLatestBrand = () => (
//     <View style={styles.sectionContainer}>
//       <SpaceBetweenRow style={styles.sectionHeader}>
//         <CustomText style={[styles.sectionTitle, { color: isDarkMode ? 'white' : 'black' }]}>Latest Brand</CustomText>
//         <CustomText style={styles.seeAllText}>See All {'>'}</CustomText>
//       </SpaceBetweenRow>
//       <FlatList
//         data={latestBrand}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.horizontalScrollContainer}
//         renderItem={({ item, index }) => (
//           <View style={styles.horizontalCardItem}>
//             <TouchableOpacity
//               style={styles.brandCard}
//               onPress={() =>
//                 navigation.navigate('InfluencerCapaignListOfaBrand', {
//                   id: item?._id,
//                 })
//               }>
//               <Image
//                 source={{
//                   uri: item?.Image
//                     ? item?.Image
//                     : 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&h=200&fit=crop',
//                 }}
//                 style={styles.brandImage}
//               />
//               <View style={styles.brandOverlay}>
//                 <Text style={styles.brandTitle}>
//                   {item?.BrandName || 'Brand Name'}
//                 </Text>
//                 <Text style={styles.brandCategory}>
//                   {item?.category || 'Category'}
//                 </Text>
//                 <View style={styles.brandBadge}>
//                   <Text style={styles.brandBadgeText}>NEW</Text>
//                 </View>
//               </View>
//             </TouchableOpacity>
//           </View>
//         )}
//         keyExtractor={(item, index) => `latest-brand-${item.id || index}`}
//       />
//     </View>
//   )

//   const renderHottestOffer = () => (
//     <View style={styles.sectionContainer}>
//       <SpaceBetweenRow style={styles.sectionHeader}>
//         <CustomText style={[styles.sectionTitle, { color: isDarkMode ? 'white' : 'black' }]}>Hottest Campaign</CustomText>
//         <CustomText style={styles.seeAllText}>See All {'>'}</CustomText>
//       </SpaceBetweenRow>
//       <FlatList
//         data={Hottestoffers}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.horizontalScrollContainer}
//         renderItem={({ item, index }) => (
//           <View style={styles.horizontalCardItem}>
//             <TouchableOpacity
//               style={styles.offerCard}
//               onPress={() =>
//                 navigation.navigate('InfluencerCapaignListOfaBrand', {
//                   id: item?._id,
//                 })
//               }>
//               <Image
//                 source={{
//                   uri: item?.Assets
//                     ? item?.Assets
//                     : 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&h=200&fit=crop',
//                 }}
//                 style={styles.offerImage}
//               />
//               <View style={styles.offerOverlay}>
//                 <Text style={styles.offerTitle}>{item?.Title}</Text>
//                 <Text style={styles.offerSubtitle}>{item?.Category}</Text>
//               </View>
//             </TouchableOpacity>
//           </View>
//         )}
//         keyExtractor={(item, index) => `hottest-offer-${item.id || index}`}
//       />
//     </View>
//   )

//   const renderFastFavourite = () => (
//     <View style={styles.sectionContainer}>
//       <SpaceBetweenRow style={styles.sectionHeader}>
//         <CustomText style={[styles.sectionTitle, { color: isDarkMode ? 'white' : 'black' }]}>Fast Favorite</CustomText>
//         <CustomText style={styles.seeAllText}>See All {'>'}</CustomText>
//       </SpaceBetweenRow>
//       <FlatList
//         data={fatsFav}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.horizontalScrollContainer}
//         renderItem={({ item, index }) => (
//           <View style={styles.horizontalCardItem}>
//             <TouchableOpacity
//               style={styles.offerCard}
//               onPress={() =>
//                 navigation.navigate('InfluencerCampaignDetail', {
//                   brandId: item?.Brand,
//                   campaignId: item?._id,
//                 })
//               }>
//               <Image
//                 source={{
//                   uri: item?.Assets
//                     ? item?.Assets
//                     : 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&h=200&fit=crop',
//                 }}
//                 style={styles.offerImage}
//               />
//               <View style={styles.offerOverlay}>
//                 <Text style={styles.offerTitle}>{item?.Title || 'Null'}</Text>
//                 <Text style={styles.offerSubtitle}>
//                   {item?.Category || 'Null'}
//                 </Text>
//               </View>
//             </TouchableOpacity>
//           </View>
//         )}
//         keyExtractor={(item, index) => `fast-favourite-${item._id || index}`}
//         ListEmptyComponent={
//           <CustomText style={{
//             alignSelf: 'center',
//             marginTop: 20,
//             fontFamily: FONTS_FAMILY.Poppins_Medium,
//             zIndex: 1000,
//             flex: 1,
//             fontSize: 14,
//             color: isDarkMode ? 'white' : 'black'
//           }}>
//             No Campaign Found
//           </CustomText>
//         }
//       />
//     </View>
//   )

//   const styles = StyleSheet.create({
//     safeAreaView: {
//       flex: 1,
//       backgroundColor: App_Primary_color,
//     },
//     container: {
//       flex: 1,
//       backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
//     },
//     header: {
//       backgroundColor: App_Primary_color,
//       paddingHorizontal: 16,
//       paddingVertical: 18,
//       gap: 10,
//       height: 150,
//     },
//     headerLeftRow: {
//       gap: 20,
//     },
//     profileImage: {
//       height: 30,
//       width: 30,
//       borderRadius: 100
//     },
//     coinsContainer: {
//       gap: 8,
//       backgroundColor: '#FFFFFF26',
//       padding: 6,
//       borderRadius: 20,
//     },
//     coinsText: {
//       color: 'white',
//       fontSize: 16,
//       fontFamily: FONTS_FAMILY.Poppins_Medium,
//     },
//     searchContainer: {
//       backgroundColor: isDarkMode ? '#555' : 'white',
//       borderRadius: 12,
//       padding: 20,
//       position: 'absolute',
//       alignSelf: 'center',
//       width: '100%',
//       bottom: -100,
//       zIndex: 100,
//       shadowOffset: {
//         width: 0,
//         height: 4,
//       },
//       shadowOpacity: 0.12,
//       shadowRadius: 8,
//       elevation: 6,
//       borderWidth: 0.5,
//       borderColor: 'rgba(0,0,0,0.05)',
//       marginBottom: 5,
//     },
//     searchInputContainer: {
//       borderWidth: 1,
//       borderColor: '#D1D5DB',
//       paddingHorizontal: 5,
//       borderRadius: 8,
//     },
//     searchInput: {
//       fontSize: 14,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       flex: 1,
//       color: isDarkMode ? 'white' : 'black',
//     },
//     searchButton: {
//       marginTop: 16,
//     },
//     filterSection: {
//       paddingTop: 110,
//       paddingBottom: 10,
//       backgroundColor: isDarkMode ? darkMode25 : 'white',
//       zIndex: -10000
//     },
//     categoryRow: {
//       marginBottom: 12,
//     },
//     categoryScrollContainer: {
//       paddingHorizontal: 16,
//     },
//     filterRow: {
//       marginBottom: 0,
//     },
//     filterScrollContainer: {
//       paddingHorizontal: 16,
//     },
//     filterContainer: {
//       alignItems: 'center',
//       gap: 8,
//     },
//     filterIconButton: {
//       backgroundColor: '#f0f0f0',
//       padding: 8,
//       borderRadius: 8,
//       alignItems: 'center',
//       justifyContent: 'center',
//     },
//     filterButton: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: 'white',
//       paddingHorizontal: 12,
//       paddingVertical: 8,
//       borderRadius: 8,
//       gap: 4,
//       borderWidth: 1,
//       borderColor: '#D43C312E',
//     },
//     selectedFilterButton: {
//       backgroundColor: App_Primary_color,
//     },
//     filterText: {
//       fontSize: 14,
//       color: 'black',
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     selectedFilterText: {
//       color: '#fff',
//     },
//     dropdownIcon: {
//       marginLeft: 4,
//     },
//     inviteButton: {
//       backgroundColor: '#E53E3E',
//       paddingHorizontal: 16,
//       paddingVertical: 8,
//       borderRadius: 8,
//     },
//     inviteButtonText: {
//       color: '#fff',
//       fontSize: 14,
//       fontFamily: FONTS_FAMILY.Poppins_Medium,
//     },
//     categoryButton: {
//       backgroundColor: isDarkMode ? '#555' : 'white',
//       padding: 18,
//       borderRadius: 11,
//       marginRight: 15,
//       alignItems: 'center',
//       shadowOffset: {
//         width: 0,
//         height: 4,
//       },
//       shadowOpacity: 0.12,
//       shadowRadius: 8,
//       elevation: 6,
//       borderWidth: 0.5,
//       borderColor: 'rgba(0,0,0,0.05)',
//       marginBottom: 5,
//     },
//     selectedCategoryButton: {
//       borderWidth: 1,
//       borderColor: App_Primary_color,
//     },
//     categoryText: {
//       fontSize: 14,
//       color: isDarkMode ? 'white' : 'black',
//       fontFamily: FONTS_FAMILY.Poppins_Medium,
//       marginTop: 10,
//     },
//     selectedCategoryText: {
//       color: isDarkMode ? 'white' : 'black',
//     },
//     headerLeft: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: '#FFFFFF26',
//       padding: 0,
//       borderRadius: 8,
//       paddingHorizontal: 10,
//     },
//     headerTitle: {
//       color: '#fff',
//       fontSize: 16,
//       fontWeight: '500',
//       marginLeft: 8,
//     },
//     categoryContainer: {
//       paddingHorizontal: 16,
//       paddingVertical: 12,
//     },
//     sortButton: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: '#f0f0f0',
//       paddingHorizontal: 10,
//       paddingVertical: 4,
//       borderRadius: 4,
//       marginRight: 12,
//     },
//     sortButtonText: {
//       fontSize: 14,
//       color: '#000',
//       marginRight: 4,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     contentContainer: {
//       flex: 1,
//       paddingTop: 10,
//       backgroundColor: isDarkMode ? darkMode25 : 'white'
//     },
//     sectionContainer: {
//       marginBottom: 30,
//     },
//     sectionHeader: {
//       marginBottom: 20,
//       paddingHorizontal: 16,
//     },
//     sectionTitle: {
//       fontSize: 16,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//     },
//     seeAllText: {
//       fontSize: 14,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       color: App_Primary_color,
//     },
//     horizontalScrollContainer: {
//       paddingLeft: 16,
//       paddingRight: 16,
//     },
//     horizontalCardItem: {
//       marginRight: 16,
//     },
//     brandCard: {
//       height: 191,
//       borderRadius: 8,
//       overflow: 'hidden',
//       backgroundColor: isDarkMode ? '#333' : 'white',
//       width: 240,
//       elevation: 2,
//       shadowColor: '#000',
//       shadowOpacity: 0.1,
//       shadowRadius: 4,
//       padding: 10,
//       shadowOffset: {
//         width: 0,
//         height: 4,
//       },
//       shadowOpacity: 0.12,
//       shadowRadius: 8,
//       elevation: 6,
//       borderWidth: 0.5,
//       borderColor: 'rgba(0,0,0,0.05)',
//       marginBottom: 5,
//     },
//     brandImage: {
//       height: 120,
//       width: '99%',
//       alignSelf: 'center',
//       borderTopLeftRadius: 10,
//       borderTopRightRadius: 10,
//     },
//     brandOverlay: {
//       bottom: 0,
//       left: 5,
//       right: 0,
//       backgroundColor: isDarkMode ? '#333' : 'white',
//       position: 'relative',
//     },
//     brandTitle: {
//       color: isDarkMode ? white : 'black',
//       fontSize: 14,
//       marginBottom: 3,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//       marginTop: 4,
//     },
//     brandCategory: {
//       color: App_Primary_color,
//       fontSize: 12,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     brandBadge: {
//       position: 'absolute',
//       top: -50,
//       right: 8,
//       backgroundColor: '#4CAF50',
//       paddingHorizontal: 8,
//       paddingVertical: 4,
//       borderRadius: 12,
//     },
//     brandBadgeText: {
//       color: 'white',
//       fontSize: 8,
//       fontWeight: 'bold',
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//     },
//     offerCard: {
//       height: 191,
//       borderRadius: 8,
//       overflow: 'hidden',
//       backgroundColor: isDarkMode ? '#333' : 'white',
//       width: 240,
//       elevation: 2,
//       shadowColor: '#000',
//       shadowOpacity: 0.1,
//       shadowRadius: 4,
//       padding: 10,
//       shadowOffset: {
//         width: 0,
//         height: 4,
//       },
//       shadowOpacity: 0.12,
//       shadowRadius: 8,
//       elevation: 6,
//       borderWidth: 0.5,
//       borderColor: 'rgba(0,0,0,0.05)',
//       marginBottom: 5,
//     },
//     offerImage: {
//       height: 120,
//       width: '99%',
//       alignSelf: 'center',
//       borderTopLeftRadius: 10,
//       borderTopRightRadius: 10,
//     },
//     offerOverlay: {
//       bottom: 0,
//       left: 5,
//       right: 0,
//       backgroundColor: isDarkMode ? '#333' : 'white',
//       flex: 1,
//     },
//     offerTitle: {
//       color: isDarkMode ? 'white' : 'black',
//       fontSize: 14,
//       marginBottom: 3,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//       marginTop: 4,
//     },
//     offerSubtitle: {
//       color: App_Primary_color,
//       fontSize: 12,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//     },
//     // Modal Styles
//     modalOverlay: {
//       flex: 1,
//       backgroundColor: 'rgba(0,0,0,0.5)',
//       justifyContent: 'center',
//       alignItems: 'center',
//       padding: 20,
//     },
//     modalContainer: {
//       borderRadius: 12,
//       maxHeight: '80%',
//       width: '100%',
//       maxWidth: 400,
//     },
//     modalHeader: {
//       flexDirection: 'row',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       padding: 20,
//       paddingBottom: 10,
//       borderBottomWidth: 1,
//       borderBottomColor: '#eee',
//     },
//     modalTitle: {
//       fontSize: 18,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//     },
//     closeButton: {
//       padding: 4,
//     },
//     modalContent: {
//       padding: 20,
//     },
//     infoItem: {
//       marginBottom: 16,
//     },
//     infoCategoryTitle: {
//       fontSize: 16,
//       fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//       marginBottom: 4,
//     },
//     infoCategoryDescription: {
//       fontSize: 14,
//       fontFamily: FONTS_FAMILY.Poppins_Regular,
//       lineHeight: 20,
//     },
//     modalButton: {
//       margin: 20,
//       marginTop: 10,
//       padding: 12,
//       borderRadius: 8,
//       alignItems: 'center',
//     },
//     modalButtonText: {
//       color: 'white',
//       fontSize: 16,
//       fontFamily: FONTS_FAMILY.Poppins_Medium,
//     },
//     // Info Icon Button
//     infoIconButton: {
//       position: 'absolute',
//       top: 110,
//       right: 16,
//       backgroundColor: App_Primary_color,
//       width: 32,
//       height: 32,
//       borderRadius: 16,
//       alignItems: 'center',
//       justifyContent: 'center',
//       zIndex: 1000,
//     },
//   })

//   return (
//     <SafeAreaView style={styles.safeAreaView}>
//       <ScrollView style={styles.container}>
//         <StatusBar
//           backgroundColor={App_Primary_color}
//           barStyle='light-content'
//           translucent={false}
//         />

//         <View style={styles.header}>
//           <LinearGradient
//             colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 1 }}
//             style={{
//               position: 'absolute',
//               left: 0,
//               right: 0,
//               top: 0,
//               bottom: 0,

//             }}
//           />
//           <SpaceBetweenRow>
//             <Row style={styles.headerLeftRow}>
//               <TouchableOpacity
//                 onPress={() =>
//                   navigation.navigate('InfluenceTab', {
//                     screen: 'Profile',
//                   })
//                 }>
//                 <Image
//                   source={selector?.Image ? { uri: selector?.Image } : IMG.userProfileImage}
//                   style={styles.profileImage}
//                 />
//               </TouchableOpacity>
//               <Row style={styles.coinsContainer}>
//                 <Doller />
//                 <CustomText style={styles.coinsText}>
//                   {selector?.Credits} coins
//                 </CustomText>
//               </Row>
//             </Row>
//             <TouchableOpacity
//               onPress={() => navigation.navigate('Notification')}>
//               <Notification />
//               <View style={{
//                 height: 8,
//                 width: 8,
//                 backgroundColor: 'white',
//                 borderRadius: 100,
//                 position: 'absolute',
//                 right: 3,
//                 top: 3
//               }} />
//             </TouchableOpacity>
//           </SpaceBetweenRow>

//           <View style={styles.searchContainer}>
//             <Row style={styles.searchInputContainer}>
//               <SearchIcons />
//               <TextInput
//                 placeholderTextColor={'gray'}
//                 placeholder='Place, location or billboard name'
//                 style={styles.searchInput}
//               />
//             </Row>
//             <CustomButton
//               title={'Search Campaign'}
//               style={styles.searchButton}
//             />
//           </View>
//         </View>


//         {/* Filter Section */}
//         <View style={styles.filterSection}>
//           {/* Info Icon Button */}
//           <TouchableOpacity
//             style={styles.infoIconButton}
//             onPress={() => setShowInfoModal(true)}>
//             <Icon name="information" size={18} color="white" />
//           </TouchableOpacity>

//           {/* Top Row - Category Buttons */}
//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.categoryScrollContainer}
//             style={styles.categoryRow}>
//             {categories.map(category => (
//               <CategoryButton
//                 key={category.title}
//                 title={category}
//                 isSelected={selectedCategory === category?.title}
//                 onPress={() => setSelectedCategory(category.title)}
//               />
//             ))}
//           </ScrollView>
//         </View>

//         {/* Content with Horizontal Scrolling Sections */}
//         <ScrollView
//           style={styles.contentContainer}
//           showsVerticalScrollIndicator={false}>
//           {renderLatestBrand()}
//           {renderFastFavourite()}
//           <View style={{ height: 100 }} />
//         </ScrollView>
//       </ScrollView>

//       {/* Info Modal */}
//       <InfoModal />
//     </SafeAreaView>
//   )
// }

// export default InfluencerHome

import React, { useEffect, useState } from 'react'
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
  FlatList,
  Modal,
  Alert,
} from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons'
import { FONTS_FAMILY } from '../../../assets/Fonts'
import { App_Primary_color, darkMode25, darkOfPrimary, white } from '../../../common/Colors/colors'
import SpaceBetweenRow from '../../../components/wrapper/spacebetween'
import Row from '../../../components/wrapper/row'
import IMG from '../../../assets/Images'
import {
  Anytime,
  Badge,
  Doller,
  Events,
  Gifts,
  Invites,
  Notification,
  SearchIcons,
} from '../../../assets/SVGs'
import CustomText from '../../../components/TextComponent'
import CustomButton from '../../../components/Button'
import { useLoginCheck } from '../../../utils/Context'
import { apiGet } from '../../../utils/Apis'
import urls from '../../../config/urls'
import useLoader from '../../../utils/LoaderHook'
import { useSelector } from 'react-redux'
import LinearGradient from 'react-native-linear-gradient'
import { HorizontalShimmer } from '../../../components/ShimmerLoader/InfluencerhomeSHimmerLoader'

const InfluencerHome = ({ navigation }) => {
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Anytime')
  const [selectedSortBy, setSelectedSortBy] = useState('Sort By')
  const [selectedFilter, setSelectedFilter] = useState('Category')
  const [selectedInvite, setSelectedInvite] = useState('Anytime')
  const [invite, setInvite] = useState('Invite')
  const [showInfoModal, setShowInfoModal] = useState(false)

  const { isDarkMode } = useSelector(state => state.theme)

  const [latestBrand, setLatestBrand] = useState([])
  const [Hottestoffers, setHottestOffers] = useState([])
  const [fatsFav, setFastFav] = useState([])
  const [loadingBrands, setLoadingBrands] = useState(true)
  const [loadingOffers, setLoadingOffers] = useState(true)
  const [loadingFav, setLoadingFav] = useState(true)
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

      // setsLoading(false)

    } catch (error) {
      console.log('Error')
      // setsLoading(false)
    }
  }


  let selector = useSelector(state => state?.user?.userData)
  if (Object.keys(selector).length != 0) {
    selector = JSON.parse(selector)
  }

  const { showLoader, hideLoader } = useLoader()
  const { loggedInby, setloggedInby } = useLoginCheck()

  useEffect(() => {
    getLatestBrands()
    getHottestOffers()
    getFastFavourite()
  }, [selectedCategory])

  const getLatestBrands = async () => {
    try {
      setLoadingBrands(true)
      const res = await apiGet(urls?.LatestBrand)
      setLatestBrand(res?.data)
      setLoadingBrands(false)
    } catch (error) {
      console.log('Error')
      setLoadingBrands(false)
    }
  }

  const getHottestOffers = async () => {
    try {
      setLoadingOffers(true)
      const res = await apiGet(`${urls?.HottestCamp}?CampaignType=${selectedCategory}`)
      setHottestOffers(res?.data)
      console.log('Offfers::::::::', res?.data)
      setLoadingOffers(false)
    } catch (error) {
      console.log('Error')
      setLoadingOffers(false)
    }
  }

  const getFastFavourite = async () => {
    try {
      setLoadingFav(true)
      const res = await apiGet(`${urls?.fastFavourite}?CampaignType=${selectedCategory}`)
      setFastFav(res?.data)
      console.log('Offfers:FAST FAVVVVVVVVVVvv:::::::', res?.data)
      setLoadingFav(false)
    } catch (error) {
      console.log('Error')
      setLoadingFav(false)
    }
  }

  const categories = [
    { title: 'Anytime', icon: <Anytime /> },
    { title: 'Events', icon: <Events /> },
    { title: 'Invites', icon: <Invites /> },
    { title: 'Gifts', icon: <Gifts /> },
  ]

  const categoryInfo = {
    'Anytime': 'Anytime means that the influencer can visit the shop anytime for the obligation.',
    'Events': 'Events means that the influencer can visit the shop at a set time/date.',
    'Invites': 'Invites means the brands directly invite a list of influencers from the influencer section without broadcasting the event.',
    'Gifts': 'Gifts category includes special promotional campaigns with gift offerings.'
  }

  const FilterButton = ({ title, isSelected, onPress, hasDropdown = true }) => (
    <TouchableOpacity
      style={[styles.filterButton, isSelected && styles.selectedFilterButton]}
      onPress={onPress}>
      <Text
        style={[styles.filterText, isSelected && styles.selectedFilterText]}>
        {title}
      </Text>
      {hasDropdown && (
        <Icon
          name='chevron-down'
          size={16}
          color={isSelected ? '#fff' : '#666'}
          style={styles.dropdownIcon}
        />
      )}
    </TouchableOpacity>
  )

  const CategoryButton = ({ title, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        isSelected && styles.selectedCategoryButton,
      ]}
      onPress={onPress}
      onLongPress={() => {
        Alert.alert(
          title?.title,
          categoryInfo[title?.title] || 'No information available',
          [{ text: 'OK', style: 'default' }]
        )
      }}>
      {title.icon}
      <Text
        style={[
          styles.categoryText,
          isSelected && styles.selectedCategoryText,
        ]}>
        {title?.title}
      </Text>
    </TouchableOpacity>
  )

  const InfoModal = () => (
    <Modal
      visible={showInfoModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowInfoModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContainer, { backgroundColor: isDarkMode ? '#333' : 'white' }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: isDarkMode ? 'white' : 'black' }]}>
              Campaign Categories
            </Text>
            <TouchableOpacity
              onPress={() => setShowInfoModal(false)}
              style={styles.closeButton}>
              <Icon name="close" size={24} color={isDarkMode ? 'white' : 'black'} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {Object.entries(categoryInfo).map(([category, description]) => (
              <View key={category} style={styles.infoItem}>
                <Text style={[styles.infoCategoryTitle, { color: isDarkMode ? 'white' : 'black' }]}>
                  {category}
                </Text>
                <Text style={[styles.infoCategoryDescription, { color: isDarkMode ? '#ccc' : '#666' }]}>
                  {description}
                </Text>
              </View>
            ))}
          </ScrollView>

          <TouchableOpacity
            style={[styles.modalButton, { backgroundColor: App_Primary_color }]}
            onPress={() => setShowInfoModal(false)}>
            <Text style={styles.modalButtonText}>Got it!</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )

  const renderLatestBrand = () => (
    <View style={styles.sectionContainer}>
      <SpaceBetweenRow style={styles.sectionHeader}>
        <CustomText style={[styles.sectionTitle, { color: isDarkMode ? 'white' : 'black' }]}>Latest Brand</CustomText>
        <CustomText style={styles.seeAllText}>See All {'>'}</CustomText>
      </SpaceBetweenRow>
      {loadingBrands ? (
        <HorizontalShimmer count={3} />
      ) : (
        <FlatList
          data={latestBrand}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScrollContainer}
          renderItem={({ item, index }) => (
            <View style={styles.horizontalCardItem}>
              <TouchableOpacity
                style={styles.brandCard}
                onPress={() =>
                  navigation.navigate('InfluencerCapaignListOfaBrand', {
                    id: item?._id,
                  })
                }>
                <Image
                  source={{
                    uri: item?.Image
                      ? item?.Image
                      : 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&h=200&fit=crop',
                  }}
                  style={styles.brandImage}
                />
                <View style={styles.brandOverlay}>
                  <Text style={styles.brandTitle}>
                    {item?.BrandName || 'Brand Name'}
                  </Text>
                  <Text style={styles.brandCategory}>
                    {item?.category || 'Category'}
                  </Text>
                  <View style={styles.brandBadge}>
                    <Text style={styles.brandBadgeText}>NEW</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          )}
          keyExtractor={(item, index) => `latest-brand-${item.id || index}`}
        />
      )}
    </View>
  )

  const renderHottestOffer = () => (
    <View style={styles.sectionContainer}>
      <SpaceBetweenRow style={styles.sectionHeader}>
        <CustomText style={[styles.sectionTitle, { color: isDarkMode ? 'white' : 'black' }]}>Hottest Campaign</CustomText>
        <CustomText style={styles.seeAllText}>See All {'>'}</CustomText>
      </SpaceBetweenRow>
      {loadingOffers ? (
        <HorizontalShimmer count={3} />
      ) : (
        <FlatList
          data={Hottestoffers}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScrollContainer}
          renderItem={({ item, index }) => (
            <View style={styles.horizontalCardItem}>
              <TouchableOpacity
                style={styles.offerCard}
                onPress={() =>
                  navigation.navigate('InfluencerCapaignListOfaBrand', {
                    id: item?._id,
                  })
                }>
                <Image
                  source={{
                    uri: item?.Assets
                      ? item?.Assets
                      : 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&h=200&fit=crop',
                  }}
                  style={styles.offerImage}
                />
                <View style={styles.offerOverlay}>
                  <Text style={styles.offerTitle}>{item?.Title}</Text>
                  <Text style={styles.offerSubtitle}>{item?.Category}</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
          keyExtractor={(item, index) => `hottest-offer-${item.id || index}`}
        />
      )}
    </View>
  )

  const renderFastFavourite = () => (
    <View style={styles.sectionContainer}>
      <SpaceBetweenRow style={styles.sectionHeader}>
        <CustomText style={[styles.sectionTitle, { color: isDarkMode ? 'white' : 'black' }]}>Fast Favorite</CustomText>
        <CustomText style={styles.seeAllText}>See All {'>'}</CustomText>
      </SpaceBetweenRow>
      {loadingFav ? (
        <HorizontalShimmer count={3} />
      ) : (
        <FlatList
          data={fatsFav}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScrollContainer}
          renderItem={({ item, index }) => (
            <View style={styles.horizontalCardItem}>
              <TouchableOpacity
                style={styles.offerCard}
                onPress={() =>
                  navigation.navigate('InfluencerCampaignDetail', {
                    brandId: item?.Brand,
                    campaignId: item?._id,
                  })
                }>
                <Image
                  source={{
                    uri: item?.Assets
                      ? item?.Assets
                      : 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&h=200&fit=crop',
                  }}
                  style={styles.offerImage}
                />
                <View style={styles.offerOverlay}>
                  <Text style={styles.offerTitle}>{item?.Title || 'Null'}</Text>
                  <Text style={styles.offerSubtitle}>
                    {item?.Category || 'Null'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
          keyExtractor={(item, index) => `fast-favourite-${item._id || index}`}
          ListEmptyComponent={
            <CustomText style={{
              alignSelf: 'center',
              marginTop: 20,
              fontFamily: FONTS_FAMILY.Poppins_Medium,
              zIndex: 1000,
              flex: 1,
              fontSize: 14,
              color: isDarkMode ? 'white' : 'black'
            }}>
              No Campaign Found
            </CustomText>
          }
        />
      )}
    </View>
  )

  const styles = StyleSheet.create({
    safeAreaView: {
      flex: 1,
      backgroundColor: App_Primary_color,
    },
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? darkMode25 : '#f5f5f5',
    },
    header: {
      backgroundColor: App_Primary_color,
      paddingHorizontal: 16,
      paddingVertical: 18,
      gap: 10,
      height: 150,
    },
    headerLeftRow: {
      gap: 20,
    },
    profileImage: {
      height: 30,
      width: 30,
      borderRadius: 100
    },
    coinsContainer: {
      gap: 8,
      backgroundColor: '#FFFFFF26',
      padding: 6,
      borderRadius: 20,
    },
    coinsText: {
      color: 'white',
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    searchContainer: {
      backgroundColor: isDarkMode ? '#555' : 'white',
      borderRadius: 12,
      padding: 20,
      position: 'absolute',
      alignSelf: 'center',
      width: '100%',
      bottom: -100,
      zIndex: 100,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 6,
      borderWidth: 0.5,
      borderColor: 'rgba(0,0,0,0.05)',
      marginBottom: 5,
    },
    searchInputContainer: {
      borderWidth: 1,
      borderColor: '#D1D5DB',
      paddingHorizontal: 5,
      borderRadius: 8,
    },
    searchInput: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      flex: 1,
      color: isDarkMode ? 'white' : 'black',
    },
    searchButton: {
      marginTop: 16,
    },
    filterSection: {
      paddingTop: 110,
      paddingBottom: 10,
      backgroundColor: isDarkMode ? darkMode25 : 'white',
      zIndex: -10000
    },
    categoryRow: {
      marginBottom: 12,
    },
    categoryScrollContainer: {
      paddingHorizontal: 16,
    },
    filterRow: {
      marginBottom: 0,
    },
    filterScrollContainer: {
      paddingHorizontal: 16,
    },
    filterContainer: {
      alignItems: 'center',
      gap: 8,
    },
    filterIconButton: {
      backgroundColor: '#f0f0f0',
      padding: 8,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    filterButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'white',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 8,
      gap: 4,
      borderWidth: 1,
      borderColor: '#D43C312E',
    },
    selectedFilterButton: {
      backgroundColor: App_Primary_color,
    },
    filterText: {
      fontSize: 14,
      color: 'black',
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    selectedFilterText: {
      color: '#fff',
    },
    dropdownIcon: {
      marginLeft: 4,
    },
    inviteButton: {
      backgroundColor: '#E53E3E',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
    },
    inviteButtonText: {
      color: '#fff',
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    categoryButton: {
      backgroundColor: isDarkMode ? '#555' : 'white',
      padding: 18,
      borderRadius: 11,
      marginRight: 15,
      alignItems: 'center',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 6,
      borderWidth: 0.5,
      borderColor: 'rgba(0,0,0,0.05)',
      marginBottom: 5,
    },
    selectedCategoryButton: {
      borderWidth: 1,
      borderColor: App_Primary_color,
    },
    categoryText: {
      fontSize: 14,
      color: isDarkMode ? 'white' : 'black',
      fontFamily: FONTS_FAMILY.Poppins_Medium,
      marginTop: 10,
    },
    selectedCategoryText: {
      color: isDarkMode ? 'white' : 'black',
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFFFFF26',
      padding: 0,
      borderRadius: 8,
      paddingHorizontal: 10,
    },
    headerTitle: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '500',
      marginLeft: 8,
    },
    categoryContainer: {
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    sortButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#f0f0f0',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 4,
      marginRight: 12,
    },
    sortButtonText: {
      fontSize: 14,
      color: '#000',
      marginRight: 4,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    contentContainer: {
      flex: 1,
      paddingTop: 10,
      backgroundColor: isDarkMode ? darkMode25 : 'white'
    },
    sectionContainer: {
      marginBottom: 30,
    },
    sectionHeader: {
      marginBottom: 20,
      paddingHorizontal: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
    },
    seeAllText: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      color: App_Primary_color,
    },
    horizontalScrollContainer: {
      paddingLeft: 16,
      paddingRight: 16,
    },
    horizontalCardItem: {
      marginRight: 16,
    },
    brandCard: {
      height: 191,
      borderRadius: 8,
      overflow: 'hidden',
      backgroundColor: isDarkMode ? '#333' : 'white',
      width: 240,
      elevation: 2,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 4,
      padding: 10,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 6,
      borderWidth: 0.5,
      borderColor: 'rgba(0,0,0,0.05)',
      marginBottom: 5,
    },
    brandImage: {
      height: 120,
      width: '99%',
      alignSelf: 'center',
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },
    brandOverlay: {
      bottom: 0,
      left: 5,
      right: 0,
      backgroundColor: isDarkMode ? '#333' : 'white',
      position: 'relative',
    },
    brandTitle: {
      color: isDarkMode ? white : 'black',
      fontSize: 14,
      marginBottom: 3,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      marginTop: 4,
    },
    brandCategory: {
      color: App_Primary_color,
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    brandBadge: {
      position: 'absolute',
      top: -50,
      right: 8,
      backgroundColor: '#4CAF50',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    brandBadgeText: {
      color: 'white',
      fontSize: 8,
      fontWeight: 'bold',
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
    },
    offerCard: {
      height: 191,
      borderRadius: 8,
      overflow: 'hidden',
      backgroundColor: isDarkMode ? '#333' : 'white',
      width: 240,
      elevation: 2,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 4,
      padding: 10,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 6,
      borderWidth: 0.5,
      borderColor: 'rgba(0,0,0,0.05)',
      marginBottom: 5,
    },
    offerImage: {
      height: 120,
      width: '99%',
      alignSelf: 'center',
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },
    offerOverlay: {
      bottom: 0,
      left: 5,
      right: 0,
      backgroundColor: isDarkMode ? '#333' : 'white',
      flex: 1,
    },
    offerTitle: {
      color: isDarkMode ? 'white' : 'black',
      fontSize: 14,
      marginBottom: 3,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      marginTop: 4,
    },
    offerSubtitle: {
      color: App_Primary_color,
      fontSize: 12,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
    },
    // Modal Styles
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    modalContainer: {
      borderRadius: 12,
      maxHeight: '80%',
      width: '100%',
      maxWidth: 400,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      paddingBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    modalTitle: {
      fontSize: 18,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
    },
    closeButton: {
      padding: 4,
    },
    modalContent: {
      padding: 20,
    },
    infoItem: {
      marginBottom: 16,
    },
    infoCategoryTitle: {
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_SemiBold,
      marginBottom: 4,
    },
    infoCategoryDescription: {
      fontSize: 14,
      fontFamily: FONTS_FAMILY.Poppins_Regular,
      lineHeight: 20,
    },
    modalButton: {
      margin: 20,
      marginTop: 10,
      padding: 12,
      borderRadius: 8,
      alignItems: 'center',
    },
    modalButtonText: {
      color: 'white',
      fontSize: 16,
      fontFamily: FONTS_FAMILY.Poppins_Medium,
    },
    // Info Icon Button
    infoIconButton: {
      position: 'absolute',
      top: 110,
      right: 16,
      backgroundColor: App_Primary_color,
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    },
  })

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ScrollView style={styles.container}>
        <StatusBar
          backgroundColor={App_Primary_color}
          barStyle='light-content'
          translucent={false}
        />

        <View style={styles.header}>
          <LinearGradient
            colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,

            }}
          />
          <SpaceBetweenRow>
            <Row style={styles.headerLeftRow}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('InfluenceTab', {
                    screen: 'Profile',
                  })
                }>
                <Image
                  source={selector?.Image ? { uri: selector?.Image } : IMG.userProfileImage}
                  style={styles.profileImage}
                />
              </TouchableOpacity>
              <Row style={styles.coinsContainer}>
                <Doller />
                <CustomText style={styles.coinsText}>
                  {selector?.Credits} coins
                </CustomText>
              </Row>
            </Row>
            <TouchableOpacity
              onPress={() => navigation.navigate('Notification')}>
              <Notification />
         {/* {  notification?.length>0 &&   <View style={{
                height: 8,
                width: 8,
                backgroundColor: 'white',
                borderRadius: 100,
                position: 'absolute',
                right: 3,
                top: 3
              }} />} */}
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

          <View style={styles.searchContainer}>
            <Row style={styles.searchInputContainer}>
              <SearchIcons />
              <TextInput
                placeholderTextColor={'gray'}
                placeholder='Place, location or billboard name'
                style={styles.searchInput}
              />
            </Row>
            <CustomButton
              title={'Search Campaign'}
              style={styles.searchButton}
            />
          </View>
        </View>


        {/* Filter Section */}
        <View style={styles.filterSection}>
          {/* Info Icon Button */}
          <TouchableOpacity
            style={styles.infoIconButton}
            onPress={() => setShowInfoModal(true)}>
            <Icon name="information" size={18} color="white" />
          </TouchableOpacity>

          {/* Top Row - Category Buttons */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScrollContainer}
            style={styles.categoryRow}>
            {categories.map(category => (
              <CategoryButton
                key={category.title}
                title={category}
                isSelected={selectedCategory === category?.title}
                onPress={() => setSelectedCategory(category.title)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Content with Horizontal Scrolling Sections */}
        <ScrollView
          style={styles.contentContainer}
          showsVerticalScrollIndicator={false}>
          {renderLatestBrand()}
          {renderFastFavourite()}
          <View style={{ height: 100 }} />
        </ScrollView>
      </ScrollView>

      {/* Info Modal */}
      <InfoModal />
    </SafeAreaView>
  )
}

export default InfluencerHome