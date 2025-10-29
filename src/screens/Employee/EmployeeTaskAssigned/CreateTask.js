import { FlatList, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import CommonSimpleHeader from "../../../components/CommonSImpleHeader";
import { useState } from "react";
import { useSelector } from "react-redux";
import color, { App_Primary_color, font_gray, white } from "../../../common/Colors/colors";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomText from "../../../components/TextComponent";
import { DownChevron, Reciept, TaskUpload, Upload } from "../../../assets/SVGs";
import CustomButton from "../../../components/Button";
import CustomInputField from "../../../components/wrapper/CustomInput";
import Row from "../../../components/wrapper/row";

const CreateTask = ({ navigation }) => {

    const { isDarkMode } = useSelector(state => state.theme)
    const [selectedTab, setSelectedTab] = useState('Review')




    const styles = StyleSheet.create({
        container: {
            flex: 1
        },


    })






    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={white}
                barStyle={'dark-content'}
            />
            <CommonSimpleHeader title={'Create New Task'}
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
                }}>Attachment</CustomText>
                <CustomText style={{
                    fontSize: 12,
                    fontFamily: FONTS_FAMILY.Poppins_Regular,
                    color: font_gray
                }}>Format should be in .pdf .jpeg .png less than 5MB</CustomText>
                <Row style={{
                    gap: 5
                }}>
                    <TouchableOpacity style={{ alignSelf: 'center', marginTop: 10 }}>
                        <TaskUpload width={95} />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ alignSelf: 'center', marginTop: 10 }}>
                        <TaskUpload width={95} />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ alignSelf: 'center', marginTop: 10 }}>
                        <TaskUpload width={95} />
                    </TouchableOpacity>

                </Row>
                <ScrollView contentContainerStyle={{ gap: 10, marginTop: 10 }}>
                    <CustomInputField label={'Task Title'}
                        // editable={false}
                        // icon={<DownChevron />}
                        placeholder={'Enter Task Title'}
                    />
                    <CustomInputField
                        label={'Tasl Description'}
                        placeholder={'Enter Task Description'}
                        multiline={true}

                    />
                    <CustomInputField
                        label={'Assigned To'}
                        editable={false}
                        icon={<DownChevron />}
                        placeholder={'Select Member'}

                    />

                    <CustomInputField
                        label={'Priority'}
                        editable={false}
                        icon={<DownChevron />}
                        placeholder={'Select Priority'}

                    />

                    <CustomInputField
                        label={'Difficulty'}
                        editable={false}
                        icon={<DownChevron />}
                        placeholder={'Select Difficulty'}

                    />


                </ScrollView>


            </View>


            <View style={{
                paddingVertical: 20,
                paddingHorizontal: 20,
                backgroundColor: 'white'
            }}>
                <CustomButton
                    title={'Create Task'}
                />
            </View>
        </View>
    )

}

export default CreateTask;