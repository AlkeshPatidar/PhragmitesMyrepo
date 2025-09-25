import { FlatList, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import CommonSimpleHeader from "../../../components/CommonSImpleHeader";
import { useState } from "react";
import { useSelector } from "react-redux";
import color, { App_Primary_color, font_gray, white } from "../../../common/Colors/colors";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomText from "../../../components/TextComponent";
import { DownChevron, Reciept, Upload } from "../../../assets/SVGs";
import CustomButton from "../../../components/Button";
import CustomInputField from "../../../components/wrapper/CustomInput";

const CreateSubmitOrder = ({ navigation }) => {

    const { isDarkMode } = useSelector(state => state.theme)
    const [selectedTab, setSelectedTab] = useState('Review')




    const styles = StyleSheet.create({
        container: {
            flex: 1
        },


    })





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

            <View style={{
                flex: 1,
                backgroundColor: 'white',
                margin: 16,
                // alignSelf:'center',
                borderRadius: 20,
                elevation: 1,
                padding: 16
            }}>

                <CustomText style={{
                    fontSize: 14,
                    fontFamily: FONTS_FAMILY.Poppins_Medium
                }}>Fill Claim Information</CustomText>
                <CustomText style={{
                    fontSize: 13,
                    fontFamily: FONTS_FAMILY.Poppins_Regular,
                    color: font_gray
                }}>Information about claim details</CustomText>

                <TouchableOpacity style={{ alignSelf: 'center', marginTop: 10 }}>
                    <Upload width={300} />
                </TouchableOpacity>
                <ScrollView contentContainerStyle={{ gap: 10, marginTop: 10 }}>
                    <CustomInputField label={'Order Category'}
                        editable={false}
                        icon={<DownChevron />}
                        placeholder={'Select Category'}
                    />
                    <CustomInputField
                        label={'Order Date'}
                        editable={false}
                        icon={<DownChevron />}
                        placeholder={'Enter Transaction Date'}

                    />
                    <CustomInputField
                        label={'Order Quantity'}
                        placeholder={'Enter Amount'}
                        keyboardType={'numeric'}
                    />
                    <CustomInputField 
                        label={'Order Description'}
                        placeholder={'Enter Expense Description'}
                        multiline={true}
                    
                    />
                </ScrollView>


            </View>


            <View style={{
                paddingVertical: 20,
                paddingHorizontal: 20,
                backgroundColor: 'white'
            }}>
                <CustomButton
                    title={'Submit Order'}
                />
            </View>
        </View>
    )

}

export default CreateSubmitOrder;