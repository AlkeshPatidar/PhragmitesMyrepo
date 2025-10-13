import { ScrollView, StatusBar, StyleSheet, View } from "react-native"
import CommonSimpleHeader from "../../components/CommonSImpleHeader";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { App_Primary_color, font_gray, white } from "../../common/Colors/colors";
import { FONTS_FAMILY } from "../../assets/Fonts";
import CustomText from "../../components/TextComponent";
import CustomButton from "../../components/Button";
import CustomInputField from "../../components/wrapper/CustomInput";
import { inValidEmail } from "../../utils/CheckValidation";
import { ToastMsg } from "../../utils/helperFunctions";
import useLoader from "../../utils/LoaderHook";
import { apiGet, apiPut } from "../../utils/Apis";
import urls from "../../config/urls";
import { useLoginCheck } from "../../utils/Context";
import { setUser } from "../../redux/reducer/user";

const EditProfile = ({ navigation }) => {

    const { isDarkMode } = useSelector(state => state.theme)
    
    let selector = useSelector(state => state?.user?.userData);
    if (Object.keys(selector).length != 0) {
        selector = JSON.parse(selector);
    }

    const dispatch= useDispatch()
      const { loggedInby, setloggedInby } = useLoginCheck()
    
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [number, setNumber] = useState('')
    const [jobRole, setJobRole] = useState('')

    const { showLoader, hideLoader } = useLoader()

    useEffect(() => {
        if (selector) {
            setName(selector?.Name || '')
            setEmail(selector?.Email || '')
            setNumber(selector?.Number || '')
            setJobRole(selector?.JobRole || '')
        }
    }, [])

    const styles = StyleSheet.create({
        container: {
            flex: 1
        },
    })

    const handleSubmit = async () => {
        // Validate Email
        const emailError = inValidEmail(email);
        if (emailError) {
            ToastMsg(emailError);
            return;
        }

        // Validate Name
        if (!name.trim()) {
            ToastMsg("Name is required");
            return;
        }

        // Validate Number
        if (!number.trim()) {
            ToastMsg("Number is required");
            return;
        }

        // Validate Job Role
        if (!jobRole.trim()) {
            ToastMsg("Job Role is required");
            return;
        }

        // Create payload
        const payload = {
            Name: name,
            Email: email,
            Number: number,
            JobRole: jobRole
        };

        try {
            showLoader()
            const res = await apiPut(loggedInby=='Employee'? urls.employeeEditProfile: urls?.managerEditProfile, payload)
            ToastMsg("Profile updated successfully!");
            getUserProfile()
            hideLoader()
            navigation.goBack()

        } catch (error) {
            hideLoader()
            console.log('Error in Update Profile', error);
            ToastMsg("Something went wrong!");
        }
    }

  const getUserProfile = async (endPoint, role) => {
    try {
     showLoader()
     const url= loggedInby=='Employee'? urls.getEmployeProfile:urls.getManagerProfile
      const response = await apiGet(url)
      dispatch(setUser(JSON.stringify(response?.data)))
    
      
    } catch (error) {
      hideLoader()
    }
  }


    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={white}
                barStyle={'dark-content'}
            />
            <CommonSimpleHeader
                title={'Edit Profile'}
                navigation={navigation}
            />

            <View style={{
                flex: 1,
                backgroundColor: 'white',
                margin: 16,
                borderRadius: 20,
                elevation: 1,
                padding: 16
            }}>

                <CustomText style={{
                    fontSize: 14,
                    fontFamily: FONTS_FAMILY.Poppins_Medium
                }}>Update Profile Information</CustomText>
                <CustomText style={{
                    fontSize: 13,
                    fontFamily: FONTS_FAMILY.Poppins_Regular,
                    color: font_gray
                }}>Information about your profile details</CustomText>

                <ScrollView contentContainerStyle={{ gap: 10, marginTop: 10 }}>
                    <CustomInputField
                        label={'Name'}
                        placeholder={'Enter Full Name'}
                        value={name}
                        onChangeText={setName}
                    />

                    <CustomInputField
                        label={'Email'}
                        placeholder={'Enter Email Address'}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType={'email-address'}
                        autoCapitalize={'none'}
                    />

                    <CustomInputField
                        label={'Number'}
                        placeholder={'Enter Phone Number'}
                        value={number}
                        onChangeText={setNumber}
                        keyboardType={'phone-pad'}
                        maxLength={10}
                    />

                    <CustomInputField
                        label={'Job Role'}
                        placeholder={'Enter Job Role'}
                        value={jobRole}
                        onChangeText={setJobRole}
                    />
                </ScrollView>

            </View>

            <View style={{
                paddingVertical: 20,
                paddingHorizontal: 20,
                backgroundColor: 'white'
            }}>
                <CustomButton
                    title={'Update Profile'}
                    onPress={handleSubmit}
                />
            </View>
        </View>
    )
}

export default EditProfile;