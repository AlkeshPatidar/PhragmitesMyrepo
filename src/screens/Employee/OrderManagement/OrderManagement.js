import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import CommonSimpleHeader from "../../../components/CommonSImpleHeader";
import { useState } from "react";
import { useSelector } from "react-redux";
import color, { App_Primary_color, white } from "../../../common/Colors/colors";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomText from "../../../components/TextComponent";
import { Reciept } from "../../../assets/SVGs";
import CustomButton from "../../../components/Button";

const OrderManagement = ({ navigation }) => {

    const { isDarkMode } = useSelector(state => state.theme)
    const [selectedTab, setSelectedTab] = useState('Review')

    // Tab data
    const tabs = [
        { name: 'Review', count: 3 },
        { name: 'Approved', count: 2 },
        { name: 'Rejected', count: 2 }
    ]

    // Task data
    const taskData = [
        {
            id: 1,
            title: "Wiring Dashboard Analytics",
            status: "In Progress",
            priority: "High",
            isCompleted: true,
            progress: 85
        },
        {
            id: 2,
            title: "Wiring Dashboard Analytics",
            status: "In Progress",
            priority: "High",
            isCompleted: false,
            progress: 65
        },
        {
            id: 3,
            title: "Wiring Dashboard Analytics",
            status: "In Progress",
            priority: "High",
            isCompleted: false,
            progress: 45
        },
        {
            id: 4,
            title: "Wiring Dashboard Analytics",
            status: "In Progress",
            priority: "High",
            isCompleted: false,
            progress: 75
        },
    ]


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
            marginTop: 10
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
        summaryCard: {
            margin: 20,
            marginBottom: 15,
            backgroundColor: '#ff8c42',
            borderRadius: 20,
            padding: 20,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 6,
        },
        summaryContent: {
            flex: 1,
        },
        summaryTitle: {
            fontSize: 16,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: white,
            marginBottom: 0
        },
        summarySubtitle: {
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: white,
            opacity: 0.9
        },
        summaryIcon: {
            width: 80,
            height: 80,
            alignItems: 'center',
            justifyContent: 'center'
        },
        todayTaskSection: {
            paddingHorizontal: 20,
            marginBottom: 20
        },
        sectionHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            // marginBottom: 8
        },
        todayTaskTitle: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: isDarkMode ? white : '#333',
            marginRight: 8
        },
        taskCount: {
            backgroundColor: '#e3f2fd',
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 12,
            minWidth: 24,
            alignItems: 'center'
        },
        taskCountText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: '#1976d2'
        },
        sectionSubtitle: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666',
            marginBottom: 15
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
        taskIcon: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: '#ff8c42',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12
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
        statusBadge: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
            backgroundColor: isDarkMode ? '#444' : '#f5f5f5'
        },
        statusDot: {
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: '#666',
            marginRight: 6
        },
        statusText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666'
        },
        priorityBadge: {
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 12,
            backgroundColor: '#ff5252'
        },
        priorityText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white
        },
        progressContainer: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        progressBar: {
            flex: 1,
            height: 6,
            backgroundColor: isDarkMode ? '#444' : '#e0e0e0',
            borderRadius: 3,
            marginRight: 8
        },
        progressFill: {
            height: '100%',
            backgroundColor: '#ff8c42',
            borderRadius: 3,
        },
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
        <View style={styles.taskCard}>
            <View style={styles.taskHeader}>
                {/* <View style={styles.taskIcon}>
                    <Text style={{ color: white, fontSize: 16 }}>⚡</Text>
                </View> */}
                <Reciept />
                <CustomText style={styles.taskTitle}>
                    {'29 September 2024'}
                </CustomText>

            </View>

            <View style={styles.taskMeta}>

                <View>
                    <CustomText style={{
                        fontSize: 16,
                        fontFamily: FONTS_FAMILY.Poppins_Medium,
                        color: '#475467'
                    }}>Type</CustomText>
                    <CustomText
                        style={{
                            fontSize: 18,
                            fontFamily: FONTS_FAMILY.Poppins_Medium,
                            // color: '#475467'
                        }}
                    >Business Trip</CustomText>

                </View>

                <View>
                    <CustomText style={{
                        fontSize: 16,
                        fontFamily: FONTS_FAMILY.Poppins_Medium,
                        color: '#475467'
                    }}>Order</CustomText>
                    <CustomText
                        style={{
                            fontSize: 18,
                            fontFamily: FONTS_FAMILY.Poppins_Medium,
                            // color: '#475467'
                        }}
                    >25</CustomText>

                </View>

            </View>


        </View>
    )

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={white}
                barStyle={'dark-content'}
            />
            <CommonSimpleHeader title={'Order Management'}
            navigation={navigation}
            
            />

            <View style={styles.tabContainer}>
                {tabs.map(renderTabButton)}
            </View>

            <FlatList
                data={taskData}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={renderTaskItem}
                contentContainerStyle={{ paddingBottom: 100 }}
                ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
            />
            <View style={{
                paddingVertical: 20,
                paddingHorizontal: 20,
                backgroundColor: 'white'
            }}>
                <CustomButton
                    title={'Submit Order'}
                    onPress={()=>navigation.navigate('CreateSubmitOrder')}
                />
            </View>
        </View>
    )

}

export default OrderManagement;