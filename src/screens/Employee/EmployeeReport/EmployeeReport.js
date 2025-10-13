import React, { useState, useEffect } from 'react'
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    StatusBar,
    FlatList,
    SafeAreaView,
    ScrollView,
} from 'react-native'
import { useSelector } from 'react-redux'
import { App_Primary_color, darkMode25, white } from '../../../common/Colors/colors'
import CustomText from '../../../components/TextComponent'
import { FONTS_FAMILY } from '../../../assets/Fonts'
import { LineChart, BarChart } from 'react-native-chart-kit'
import Row from '../../../components/wrapper/row'
import { apiGet } from '../../../utils/Apis'
import urls from '../../../config/urls'
import ReportsScreenShimmer from '../../../components/Skeleton/ReportScreenShimmer'

const { width } = Dimensions.get('window')

const ReportsScreen = ({ navigation }) => {
    const { isDarkMode } = useSelector(state => state.theme)
    const [selectedTab, setSelectedTab] = useState('Analytics')
    const [managerAllTask, setManagerAllTask] = useState([])
    const [report, setReport] = useState([])
    const [loading, setLoading] = useState(true)

    const tabs = [
        { name: 'Analytics', icon: '📊' },
        { name: 'Reports', icon: '📋' }
    ]

    useEffect(() => {
        fetchData()
    }, [selectedTab])

    const fetchData = async () => {
        setLoading(true)
        await Promise.all([fetchAnalytics(), fetchReport()])
        setLoading(false)
    }

    const fetchAnalytics = async () => {
        try {
            const response = await apiGet(urls.getAnalytics)
            if (response?.data) {
                setManagerAllTask(response.data)
            }
        } catch (error) {
            console.error('Error fetching manager tasks:', error)
        }
    }

    const fetchReport = async () => {
        try {
            const response = await apiGet(urls.getEmployeeReport)
            if (response?.data) {
                setReport(response.data)
            }
        } catch (error) {
            console.error('Error fetching manager tasks:', error)
        }
    }

    // Calculate summary data from API
    const getSummaryData = () => {
        if (!managerAllTask || managerAllTask.length === 0) {
            return {
                totalAttendance: 0,
                onLeave: 0,
                avgHours: '0'
            }
        }

        const totalHours = managerAllTask.reduce((sum, item) => {
            return sum + parseFloat(item.averageHours || 0)
        }, 0)
        
        const avgHours = managerAllTask.length > 0 
            ? (totalHours / managerAllTask.length).toFixed(1) 
            : '0'

        return {
            totalAttendance: managerAllTask.length,
            onLeave: Math.floor(managerAllTask.length * 0.1),
            avgHours: avgHours
        }
    }

    const summaryData = getSummaryData()

    // Generate Working Level Chart data from API
    const getWorkingLevelData = () => {
        if (!managerAllTask || managerAllTask.length === 0) {
            return {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    data: [0, 0, 0, 0],
                    color: (opacity = 1) => `rgba(255, 140, 66, ${opacity})`,
                    strokeWidth: 3
                }]
            }
        }

        const labels = managerAllTask.slice(0, 4).map((item, idx) => `Week ${idx + 1}`)
        const data = managerAllTask.slice(0, 4).map(item => 
            parseFloat(item.averageHours || 0) * 10
        )

        while (data.length < 4) {
            data.push(0)
            labels.push(`Week ${data.length}`)
        }

        return {
            labels,
            datasets: [{
                data,
                color: (opacity = 1) => `rgba(255, 140, 66, ${opacity})`,
                strokeWidth: 3
            }]
        }
    }

    // Generate Bar Chart data from API
    const getWorkingPeriodData = () => {
        if (!managerAllTask || managerAllTask.length === 0) {
            return {
                labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
                datasets: [{
                    data: [0, 0, 0, 0, 0, 0, 0]
                }]
            }
        }

        const labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
        const data = managerAllTask.slice(0, 7).map(item => 
            parseFloat(item.averageHours || 0)
        )

        while (data.length < 7) {
            data.push(0)
        }

        return {
            labels,
            datasets: [{ data }]
        }
    }

    // Generate weekly reports from API
    const getWeeklyReports = () => {
        if (!managerAllTask || managerAllTask.length === 0) {
            return []
        }

        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

        return managerAllTask.map((item, index) => {
            const monthIndex = parseInt(item.month) - 1
            const monthName = monthNames[monthIndex] || 'Sep'
            const avgHours = parseFloat(item.averageHours || 0)
            
            return {
                id: index + 1,
                week: `Week ${index + 1 < 10 ? '0' + (index + 1) : index + 1}`,
                date: `${monthName} 20-27`,
                assigned: Math.round(avgHours + 2),
                completed: Math.round(avgHours)
            }
        })
    }

    const workingLevelData = getWorkingLevelData()
    const workingPeriodData = getWorkingPeriodData()
    const weeklyReports = getWeeklyReports()

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 25,
            backgroundColor: App_Primary_color,
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            marginBottom: 0,
            borderBottomLeftRadius: 30,
            borderBottomRightRadius: 30,
            paddingBottom: 100
        },
        userInfo: {
            flex: 1,
        },
        userName: {
            fontSize: 19,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: white,
        },
        userRole: {
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white,
            marginTop: 2
        },
        headerIcon: {
            width: 50,
            height: 50,
            backgroundColor: 'rgba(255,255,255,0.2)',
            borderRadius: 25,
            alignItems: 'center',
            justifyContent: 'center'
        },
        headerIconText: {
            fontSize: 24,
        },
        tabContainer: {
            flexDirection: 'row',
            paddingHorizontal: 20,
            paddingVertical: 20,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
            gap: 12
        },
        tabButton: {
            flex: 1,
            paddingHorizontal: 10,
            paddingVertical: 8,
            borderRadius: 25,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8
        },
        tabButtonActive: {
            backgroundColor: '#0F5B7A',
        },
        tabButtonInactive: {
            backgroundColor: isDarkMode ? '#333' : '#E5E7EB',
        },
        tabText: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
        },
        tabTextActive: {
            color: white,
        },
        tabTextInactive: {
            color: isDarkMode ? '#ccc' : '#6B7280',
        },
        summaryContainer: {
            paddingHorizontal: 20,
            marginTop: -90
        },
        summaryCard: {
            backgroundColor: white,
            borderRadius: 20,
            padding: 20,
            marginBottom: 15,
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 6,
        },
        summaryRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        summaryTitle: {
            fontSize: 16,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            marginBottom: 5
        },
        summarySubtitle: {
            fontSize: 13,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            opacity: 0.9,
            marginBottom: 15
        },
        summaryStats: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        statItem: {
            borderWidth: 1,
            paddingHorizontal: 10,
            paddingRight: 55,
            borderRadius: 7,
            borderColor: 'lightgray',
            backgroundColor: '#F9F9F9',
            paddingVertical: 9
        },
        statNumber: {
            fontSize: 20,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
        },
        statLabel: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            opacity: 0.9
        },
        summaryIcon: {
            fontSize: 40,
        },
        chartSection: {
            paddingHorizontal: 20,
            marginBottom: 20
        },
        sectionTitle: {
            fontSize: 16,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            color: isDarkMode ? white : '#333',
            marginBottom: 15
        },
        chartCard: {
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            borderRadius: 16,
            padding: 20,
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        },
        chartTitle: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: isDarkMode ? white : '#333',
            marginBottom: 10
        },
        chartSubtitle: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666',
            marginBottom: 15
        },
        reportsSection: {
            paddingHorizontal: 20,
            flex: 1
        },
        reportItem: {
            backgroundColor: isDarkMode ? '#2a2a2a' : white,
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            elevation: 1,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
        },
        reportHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8
        },
        weekTitle: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: isDarkMode ? white : '#333'
        },
        weekDate: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666'
        },
        reportStats: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        statGroup: {
            flexDirection: 'row',
            justifyContent:'space-between',
            width:'100%'
        },
        statItemSmall: {
            flexDirection: 'row',
            gap:10
        },
        statLabelSmall: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Regular,
            color: isDarkMode ? '#ccc' : '#666',
            marginBottom: 2
        },
        statValueSmall: {
            fontSize: 14,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: isDarkMode ? white : '#333'
        },
        completionBadge: {
            backgroundColor: '#4caf50',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12
        },
        completionText: {
            fontSize: 12,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: white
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
                <Text style={{ fontSize: 16 }}>{tab.icon}</Text>
                <CustomText style={[
                    styles.tabText,
                    isActive ? styles.tabTextActive : styles.tabTextInactive
                ]}>
                    {tab.name}
                </CustomText>
            </TouchableOpacity>
        )
    }

    const renderAnalytics = () => (
        <ScrollView showsVerticalScrollIndicator={false}>
            {/* Working Level Chart */}
            <View style={styles.chartSection}>
                <CustomText style={styles.sectionTitle}>
                    Working Level
                </CustomText>
                <View style={styles.chartCard}>
                    <CustomText style={styles.chartTitle}>
                        Average work working period
                    </CustomText>
                    <CustomText style={styles.chartSubtitle}>
                        {summaryData.avgHours} hrs
                    </CustomText>
                    <LineChart
                        data={workingLevelData}
                        width={width - 80}
                        height={200}
                        chartConfig={{
                            backgroundColor: isDarkMode ? '#2a2a2a' : white,
                            backgroundGradientFrom: isDarkMode ? '#2a2a2a' : white,
                            backgroundGradientTo: isDarkMode ? '#2a2a2a' : white,
                            decimalPlaces: 0,
                            color: (opacity = 1) => `rgba(255, 140, 66, ${opacity})`,
                            labelColor: (opacity = 1) => isDarkMode ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`,
                            style: {
                                borderRadius: 16
                            },
                            propsForDots: {
                                r: "6",
                                strokeWidth: "2",
                                stroke: "#ff8c42"
                            }
                        }}
                        bezier
                        style={{
                            marginVertical: 8,
                            borderRadius: 16
                        }}
                    />
                </View>
            </View>

            {/* Working Period Chart */}
            <View style={styles.chartSection}>
                <CustomText style={styles.sectionTitle}>
                    Working Period
                </CustomText>
                <View style={styles.chartCard}>
                    <CustomText style={styles.chartTitle}>
                        Average per working period
                    </CustomText>
                    <CustomText style={styles.chartSubtitle}>
                        {summaryData.avgHours} hrs
                    </CustomText>
                    <BarChart
                        data={workingPeriodData}
                        width={width - 80}
                        height={200}
                        chartConfig={{
                            backgroundColor: isDarkMode ? '#2a2a2a' : white,
                            backgroundGradientFrom: isDarkMode ? '#2a2a2a' : white,
                            backgroundGradientTo: isDarkMode ? '#2a2a2a' : white,
                            decimalPlaces: 1,
                            color: (opacity = 1) => `rgba(255, 140, 66, ${opacity})`,
                            labelColor: (opacity = 1) => isDarkMode ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`,
                            barPercentage: 0.7,
                        }}
                        style={{
                            marginVertical: 8,
                            borderRadius: 16
                        }}
                    />
                </View>
            </View>
        </ScrollView>
    )

    const renderReportItem = ({ item }) => (
        <>
            <Row style={{gap:10}}>
                <CustomText style={styles.weekTitle}>
                    {item?.Week}
                </CustomText>
                <CustomText style={styles.weekDate}>
                    {item?.Duration}
                </CustomText>
            </Row>
            <View style={styles.reportItem}>
                <View style={styles.reportHeader}>
                </View>
                <View style={styles.reportStats}>
                    <View style={styles.statGroup}>
                        <View style={styles.statItemSmall}>
                            <CustomText style={styles.statLabelSmall}>
                                Assigned:
                            </CustomText>
                            <CustomText style={styles.statValueSmall}>
                                {item?.AssignedHours} hrs
                            </CustomText>
                        </View>
                        <View style={styles.statItemSmall}>
                            <CustomText style={styles.statLabelSmall}>
                                Completed:
                            </CustomText>
                            <CustomText style={styles.statValueSmall}>
                                {item?.CompletedHours} hrs
                            </CustomText>
                        </View>
                    </View>
                </View>
            </View>
        </>
    )

    const renderReports = () => (
        <View style={styles.reportsSection}>
            <FlatList
                data={report}
                keyExtractor={(item) => item?._id}
                showsVerticalScrollIndicator={false}
                renderItem={renderReportItem}
                contentContainerStyle={{ paddingBottom: 100 }}
                ItemSeparatorComponent={() => <View style={{ height: 10}} />}
            />
        </View>
    )

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar
                    backgroundColor={App_Primary_color}
                    barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                />
                <View style={styles.header}>
                    <View style={styles.userInfo}>
                        <CustomText style={styles.userName}>
                            Reports
                        </CustomText>
                        <CustomText style={styles.userRole}>
                            Track your performance and progress
                        </CustomText>
                    </View>
                    <View style={styles.headerIcon}>
                        <Text style={styles.headerIconText}>📋</Text>
                    </View>
                </View>
                <ReportsScreenShimmer />
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                backgroundColor={App_Primary_color}
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.userInfo}>
                    <CustomText style={styles.userName}>
                        Reports
                    </CustomText>
                    <CustomText style={styles.userRole}>
                        Track your performance and progress
                    </CustomText>
                </View>
                <View style={styles.headerIcon}>
                    <Text style={styles.headerIconText}>📋</Text>
                </View>
            </View>

            <View style={styles.summaryContainer}>
                <View style={styles.summaryCard}>
                    <View style={styles.summaryRow}>
                        <View style={{ flex: 1 }}>
                            <CustomText style={styles.summaryTitle}>
                                Task Attendance
                            </CustomText>
                            <CustomText style={styles.summarySubtitle}>
                                Sep 20 - Oct 20, 2023
                            </CustomText>
                            <View style={styles.summaryStats}>
                                <View style={styles.statItem}>
                                    <CustomText style={styles.statNumber}>
                                        {summaryData.totalAttendance}
                                    </CustomText>
                                    <CustomText style={styles.statLabel}>
                                        Total Work
                                    </CustomText>
                                </View>
                                <View style={styles.statItem}>
                                    <CustomText style={styles.statNumber}>
                                        {summaryData.onLeave}
                                    </CustomText>
                                    <CustomText style={styles.statLabel}>
                                        Leave Used
                                    </CustomText>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                {tabs.map(renderTabButton)}
            </View>

            {/* Content */}
            {selectedTab === 'Analytics' ? renderAnalytics() : renderReports()}
            <View style={{height:80}}/>

        </SafeAreaView>
    )
}

export default ReportsScreen