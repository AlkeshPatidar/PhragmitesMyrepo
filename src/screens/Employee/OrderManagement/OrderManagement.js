import { FlatList, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import CommonSimpleHeader from "../../../components/CommonSImpleHeader";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import color, { App_Primary_color, white } from "../../../common/Colors/colors";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomText from "../../../components/TextComponent";
import { Reciept } from "../../../assets/SVGs";
import CustomButton from "../../../components/Button";
import urls from "../../../config/urls";
import { apiGet, apiPut } from "../../../utils/Apis";
import OrderManagementShimmer from "../../../components/Skeleton/OrderManagementSHimmer";


const OrderManagement = ({ navigation }) => {

    const { isDarkMode } = useSelector(state => state.theme)
    const [loading, setLoading] = useState(true)
    const [selectedTab, setSelectedTab] = useState('All')
    const [orderData, setOrderData] = useState([])
    const [tabCounts, setTabCounts] = useState({
        All: 0,
        Pending: 0,
        'In-Transit': 0,
        Delivered: 0
    })

    // Tab data with dynamic counts
    const tabs = [
        { name: 'All', count: tabCounts.All, status: '' },
        { name: 'Pending', count: tabCounts.Pending, status: 'NotPicked' },
        { name: 'In-Transit', count: tabCounts['In-Transit'], status: 'InTransit' },
        { name: 'Delivered', count: tabCounts.Delivered, status: 'Delivered' }
    ]

    // Get orders on component mount
    useEffect(() => {
        getOrders('All', '')
    }, [])

    // Get orders when tab changes
    useEffect(() => {
        const currentTab = tabs.find(tab => tab.name === selectedTab)
        if (currentTab) {
            getOrders(selectedTab, currentTab.status)
        }
    }, [selectedTab])

    
    const getCurrentTime = () => {
        const now = new Date()
        let hours = now.getHours()
        const minutes = now.getMinutes()
        const ampm = hours >= 12 ? 'PM' : 'AM'
        
        hours = hours % 12
        hours = hours ? hours : 12 // 0 should be 12
        
        const formattedMinutes = minutes < 10 ? '0' + minutes : minutes
        const formattedHours = hours < 10 ? '0' + hours : hours
        
        return `${formattedHours}:${formattedMinutes} ${ampm}`
    }

    const getOrders = async (tabName, status) => {
        try {
            setLoading(true)

            // API endpoint based on tab selection
            let endpoint = ''

            if (tabName === 'All') {
                endpoint = `${urls.getEmployeeAllOrder}` // All orders endpoint
            } else if (tabName === 'Pending') {
                endpoint = `${urls.getEmployeePendingOrder}` // Pending orders endpoint
            } else if (tabName === 'In-Transit') {
                endpoint = `${urls.getEmployeeIntransitOrder}` // In-Transit orders endpoint
            } else if (tabName === 'Delivered') {
                endpoint = `${urls.getEmployeeDeliverdedOrder}` // Delivered orders endpoint
            }

            console.log('Fetching orders from:', endpoint);
            
            const res = await apiGet(endpoint)
            if (res?.data) {
                setOrderData(res.data)
                if (tabName === 'All') {
                    updateTabCounts(res.data)
                }
            }

            setLoading(false)

        } catch (error) {
            console.log('Error fetching orders:', error)
            setLoading(false)
        }
    }

    const markDelivered = async (id) => {
        try {
            setLoading(true)
            const data = {
                CheckOut: {
                    Location: "Office Gate A",
                    latitude: "23.4567",
                    longitude: "72.6789",
                    Time:  getCurrentTime()
                }
            }
            const res = await apiPut(`${urls.markDelivered}/${id}`, data)
            getOrders(selectedTab)
            console.log(res,'res');
            
            setLoading(false)

        } catch (error) {
            console.log('test', error)
            setLoading(false)
        }
    }

    const markInTransit = async (id) => {
        try {
            setLoading(true)
            const data = {
                CheckOut: {
                    Location: "Office Gate A",
                    latitude: "23.4567",
                    longitude: "72.6789",
                    Time: getCurrentTime()
                }
            }
            const res = await apiPut(`${urls.markInTransit}/${id}`, data)
            getOrders(selectedTab)
            setLoading(false)

        } catch (error) {
            console.log('Error fetching orders:', error)
            setLoading(false)
        }
    }



    const updateTabCounts = (allOrders) => {
        const counts = {
            All: allOrders.length,
            Pending: allOrders.filter(order => order.Status === 'NotPicked').length,
            'In-Transit': allOrders.filter(order => order.Status === 'InTransit').length,
            Delivered: allOrders.filter(order => order.Status === 'Delivered').length
        }
        setTabCounts(counts)
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        const options = { day: '2-digit', month: 'long', year: 'numeric' }
        return date.toLocaleDateString('en-GB', options)
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered':
                return '#4CAF50'
            case 'NotPicked':
                return '#FF9800'
            case 'InTransit':
                return '#2196F3'
            default:
                return '#666'
        }
    }

    const getStatusText = (status) => {
        switch (status) {
            case 'NotPicked':
                return 'Pending'
            case 'InTransit':
                return 'In Transit'
            default:
                return status
        }
    }

    const styles = StyleSheet.create({
        container: {
            flex: 1
        },
        // Tab Styles
        tabContainer: {
            flexDirection: 'row',
            paddingHorizontal: 10,
            paddingVertical: 10,
            backgroundColor: '#f8f9fa',
            gap: 8,
            alignSelf: 'center',
            marginVertical: 10,
            // height: 50

        },
        tabButton: {
            paddingHorizontal: 12,
            paddingVertical: 5,
            borderRadius: 20,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6
        },
        tabButtonActive: {
            backgroundColor: '#0F5B7A',
        },
        tabButtonInactive: {
            backgroundColor: isDarkMode ? '#333' : '#E5E7EB',
        },
        tabText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
        },
        tabTextActive: {
            color: white,
        },
        tabTextInactive: {
            color: isDarkMode ? '#ccc' : '#6B7280',
        },
        tabCount: {
            backgroundColor: App_Primary_color,
            minWidth: 20,
            height: 20,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 6
        },
        tabCountInactive: {
            backgroundColor: isDarkMode ? '#555' : '#9CA3AF',
        },
        tabCountText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white,
        },
        tabCountTextInactive: {
            color: white,
        },
        taskCard: {
            backgroundColor: 'white',
            marginHorizontal: 16,
            marginBottom: 10,
            borderRadius: 16,
            paddingHorizontal: 13,
            paddingVertical: 12,
            elevation: 1,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
        },
        taskHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 5,
            gap: 10
        },
        taskTitle: {
            flex: 1,
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: isDarkMode ? white : '#333'
        },
        taskMeta: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 9,
            gap: 12,
            justifyContent: 'space-between',
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '#EAECF0',
            padding: 16,
            backgroundColor: '#F9FAFB'
        },
        orderInfo: {
            flex: 1
        },
        labelText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: '#475467'
        },
        valueText: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: '#101828'
        },
        statusBadge: {
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 12,
            alignSelf: 'flex-start',
            marginTop: 8
        },
        statusText: {
            fontSize: 11,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white
        },
        emptyContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 50
        },
        emptyText: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: '#666',
            marginTop: 10
        }
    })

    const renderTabButton = (tab) => {
        const isActive = selectedTab === tab.name
        return (
            <TouchableOpacity
                key={tab.name}
                style={[
                    styles.tabButton,
                    isActive ? styles.tabButtonActive : styles.tabButtonInactive
                ]}
                onPress={() => setSelectedTab(tab.name)}
            >
                <CustomText style={[
                    styles.tabText,
                    isActive ? styles.tabTextActive : styles.tabTextInactive
                ]}>
                    {tab.name}
                </CustomText>
                <View style={[
                    styles.tabCount,
                    !isActive && styles.tabCountInactive
                ]}>
                    <CustomText style={[
                        styles.tabCountText,
                        !isActive && styles.tabCountTextInactive
                    ]}>
                        {tab.count}
                    </CustomText>
                </View>
            </TouchableOpacity>
        )
    }

    const renderTaskItem = ({ item, index }) => (
        <View
            style={styles.taskCard}
            onPress={() => {
                // Navigate to order detail if needed
                // navigation.navigate('OrderDetail', { orderId: item._id })
            }}
        >
            <View style={styles.taskHeader}>
                <Reciept />
                <CustomText style={styles.taskTitle}>
                    {formatDate(item.AssignedDate || item.createdAt)}
                </CustomText>
            </View>

            <View style={styles.taskMeta}>
                <View style={styles.orderInfo}>
                    <CustomText style={styles.labelText}>Order Number</CustomText>
                    <CustomText style={styles.valueText}>{item.OrderNumber}</CustomText>
                </View>

                <View style={styles.orderInfo}>
                    <CustomText style={styles.labelText}>Customer</CustomText>
                    <CustomText style={styles.valueText} numberOfLines={1}>
                        {item.CustomerName}
                    </CustomText>
                </View>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View>
                    <CustomText style={styles.labelText}>Type</CustomText>
                    <CustomText style={styles.valueText}>{item.OrderType}</CustomText>
                </View>

                {item.OrderQuantity && (
                    <View>
                        <CustomText style={styles.labelText}>Quantity</CustomText>
                        <CustomText style={styles.valueText}>{item.OrderQuantity}</CustomText>
                    </View>
                )}

                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.Status) }]}>
                    <CustomText style={styles.statusText}>{getStatusText(item.Status)}</CustomText>
                </View>
            </View>
            <CustomButton
                title={
                    item?.Status == 'NotPicked' ? 'Make In-Transit' :
                        item?.Status == 'InTransit' ? 'Mark Deliverd' : 'Submit Order'
                }
                style={{
                    height: 38,
                    marginTop: 10,
                    width: '80%'

                }}

                onPress={() => {
                    if (item?.Status == 'NotPicked') {
                        markInTransit(item?._id)
                    } else if (item?.Status == 'InTransit') {
                        markDelivered()
                    } else {
                        navigation.navigate('CreateSubmitOrder',{id:item?._id})
                    }
                }}
            />
        </View>
    )

    const renderEmptyList = () => (
        <View style={styles.emptyContainer}>
            <Reciept width={60} height={60} />
            <CustomText style={styles.emptyText}>
                No orders found for {selectedTab}
            </CustomText>
        </View>
    )

    if (loading) {
        return (
            <View style={styles.container}>
                <StatusBar
                    backgroundColor={white}
                    barStyle={'dark-content'}
                />
                <CommonSimpleHeader
                    title={'Order Management'}
                    navigation={navigation}
                />
                <OrderManagementShimmer />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={white}
                barStyle={'dark-content'}
            />
            <CommonSimpleHeader
                title={'Order Management'}
                navigation={navigation}
            />
            <View>
                <ScrollView
                    contentContainerStyle={styles.tabContainer}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                >
                    {tabs.map(renderTabButton)}
                </ScrollView>
                <FlatList
                    data={orderData}
                    keyExtractor={(item) => item._id}
                    showsVerticalScrollIndicator={false}
                    // style={{flex:1}}
                    renderItem={renderTaskItem}
                    contentContainerStyle={{ paddingBottom: 100 }}
                    ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
                    ListEmptyComponent={renderEmptyList}
                />
            </View>

            {/* <View style={{
                paddingVertical: 20,
                paddingHorizontal: 20,
                backgroundColor: 'white'
            }}>
                <CustomButton
                    title={'Submit Order'}
                    onPress={() => navigation.navigate('CreateSubmitOrder')}
                />
            </View> */}
        </View>
    )
}

export default OrderManagement;