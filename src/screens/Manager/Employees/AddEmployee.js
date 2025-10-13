import { Modal, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import CommonSimpleHeader from "../../../components/CommonSImpleHeader";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import color, { App_Primary_color, font_gray, white } from "../../../common/Colors/colors";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomText from "../../../components/TextComponent";
import { DownChevron, Upload } from "../../../assets/SVGs";
import CustomButton from "../../../components/Button";
import CustomInputField from "../../../components/wrapper/CustomInput";
import { inValidEmail, inValidPassword } from "../../../utils/CheckValidation";
import { ToastMsg } from "../../../utils/helperFunctions";
import DateTimePicker from '@react-native-community/datetimepicker';
import useLoader from "../../../utils/LoaderHook";
import { apiPost, apiPut } from "../../../utils/Apis";
import urls from "../../../config/urls";

const AddEmployee = ({ navigation, route }) => {

    const { isDarkMode } = useSelector(state => state.theme)

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [number, setNumber] = useState('')
    const [jobRole, setJobRole] = useState('')
    const [employeeId, setEmployeeId] = useState('')
    const [gender, setGender] = useState('')
    const [dateOfJoining, setDateOfJoining] = useState('')
    const [address, setAddress] = useState('')
    const [baseSalary, setBaseSalary] = useState('')

    // Date Picker States
    const [showDatePicker, setShowDatePicker] = useState(false)
    const [selectedDate, setSelectedDate] = useState(new Date())

    // Gender Modal State
    const [showGenderModal, setShowGenderModal] = useState(false)

    const genderOptions = ['Male', 'Female', 'Other']

    const  employeeData = route?.params?.employeeData
    console.log(employeeData,'EMPLOYE DAAATA::::');
    
    const isEditMode = employeeData ? true : false

    const { showLoader, hideLoader } = useLoader()

    useEffect(() => {
        if (isEditMode && employeeData) {
            setName(employeeData.Name || '')
            setEmail(employeeData.Email || '')
            setPassword(employeeData.Password || '')
            setNumber(employeeData.Number || '')
            setJobRole(employeeData.JobRole || '')
            setEmployeeId(employeeData.EmployeeId || '')
            setGender(employeeData.Gender || '')
            setDateOfJoining(employeeData.DateOfJoining || '')
            setAddress(employeeData.Address || '')
            setBaseSalary(employeeData.BaseSalary?.toString() || '')
            
            if (employeeData.DateOfJoining) {
                setSelectedDate(new Date(employeeData.DateOfJoining))
            }
        }
    }, [employeeData, isEditMode])

    const styles = StyleSheet.create({
        container: {
            flex: 1
        },
        modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
        },
        modalContent: {
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 20,
            width: '80%',
            maxHeight: '50%',
        },
        modalTitle: {
            fontSize: 18,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            marginBottom: 16,
            textAlign: 'center'
        },
        genderOption: {
            paddingVertical: 16,
            paddingHorizontal: 20,
            borderBottomWidth: 1,
            borderBottomColor: '#F2F4F7',
        },
        genderOptionText: {
            fontSize: 16,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: '#344054'
        },
        selectedGenderOption: {
            backgroundColor: '#F9FAFB',
        },
        cancelButton: {
            marginTop: 12,
            paddingVertical: 12,
            alignItems: 'center',
            borderRadius: 8,
            borderWidth: 1,
            borderColor: '#D0D5DD',
        },
        cancelButtonText: {
            fontSize: 16,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: '#344054'
        }
    })

    const formatDate = (date) => {
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
    }

    const handleGenderSelect = (selectedGender) => {
        setGender(selectedGender)
        setShowGenderModal(false)
    }

    const handleSubmit = async () => {
        // Validate Email
        const emailError = inValidEmail(email);
        if (emailError) {
            ToastMsg(emailError);
            return;
        }

        // Validate Password (only for add mode)
        if (!isEditMode) {
            const passwordError = inValidPassword(password);
            if (passwordError) {
                ToastMsg(passwordError);
                return;
            }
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

        // Validate Employee ID
        if (!employeeId.trim()) {
            ToastMsg("Employee ID is required");
            return;
        }

        // Validate Gender
        if (!gender.trim()) {
            ToastMsg("Gender is required");
            return;
        }

        // Validate Date of Joining
        if (!dateOfJoining.trim()) {
            ToastMsg("Date of Joining is required");
            return;
        }

        // Validate Address
        if (!address.trim()) {
            ToastMsg("Address is required");
            return;
        }

        // Validate Base Salary
        if (!baseSalary.trim()) {
            ToastMsg("Base Salary is required");
            return;
        }

        // Create payload
        const payload = {
            Name: name,
            Email: email,
            Number: number,
            JobRole: jobRole,
            EmployeeId: employeeId,
            Gender: gender,
            DateOfJoining: dateOfJoining,
            Address: address,
            BaseSalary: parseFloat(baseSalary)
        };

        // Add password only in add mode
        if (!isEditMode) {
            payload.Password = password;
        }

        try {
            showLoader()
            
            if (isEditMode) {
                // Update Employee
                const res = await apiPut(`${urls?.updateEmployee}/${employeeData?._id}`, payload)
                ToastMsg("Employee updated successfully!");
            } else {
                // Add Employee
                const res = await apiPost(urls?.addEmployee, payload)
                ToastMsg("Employee added successfully!");
            }
            
            hideLoader()
            navigation.replace('AllEmployees')

        } catch (error) {
            hideLoader()
            console.log('Error in Employee operation', error);
            ToastMsg("Something went wrong!");
        }
    }

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={white}
                barStyle={'dark-content'}
            />
            <CommonSimpleHeader
                title={isEditMode ? 'Edit Employee' : 'Add Employee'}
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
                }}>{isEditMode ? 'Update' : 'Fill'} Employee Information</CustomText>
                <CustomText style={{
                    fontSize: 13,
                    fontFamily: FONTS_FAMILY.Poppins_Regular,
                    color: font_gray
                }}>Information about employee details</CustomText>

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

                    {!isEditMode && (
                        <CustomInputField
                            label={'Password'}
                            placeholder={'Enter Password'}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={true}
                        />
                    )}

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

                    <CustomInputField
                        label={'Employee ID'}
                        placeholder={'Enter Employee ID'}
                        value={employeeId}
                        onChangeText={setEmployeeId}
                    />

                    <TouchableOpacity onPress={() => setShowGenderModal(true)}>
                        <CustomInputField
                            label={'Gender'}
                            editable={false}
                            icon={<DownChevron />}
                            placeholder={'Select Gender'}
                            value={gender}
                            pointerEvents="none"
                        />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                        <CustomInputField
                            label={'Date of Joining'}
                            editable={false}
                            icon={<DownChevron />}
                            placeholder={'Select Date of Joining'}
                            value={dateOfJoining}
                            pointerEvents="none"
                        />
                    </TouchableOpacity>

                    <CustomInputField
                        label={'Address'}
                        placeholder={'Enter Address'}
                        value={address}
                        onChangeText={setAddress}
                        multiline={true}
                    />

                    <CustomInputField
                        label={'Base Salary'}
                        placeholder={'Enter Base Salary'}
                        value={baseSalary}
                        onChangeText={setBaseSalary}
                        keyboardType={'numeric'}
                    />
                </ScrollView>

            </View>

            <View style={{
                paddingVertical: 20,
                paddingHorizontal: 20,
                backgroundColor: 'white'
            }}>
                <CustomButton
                    title={isEditMode ? 'Update Employee' : 'Add Employee'}
                    onPress={handleSubmit}
                />
            </View>

            {/* Date Picker */}
            {showDatePicker && (
                <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display="default"
                    onChange={(event, date) => {
                        setShowDatePicker(false)
                        if (date) {
                            setSelectedDate(date)
                            setDateOfJoining(formatDate(date))
                        }
                    }}
                />
            )}

            {/* Gender Selection Modal */}
            <Modal
                visible={showGenderModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowGenderModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <CustomText style={styles.modalTitle}>Select Gender</CustomText>

                        {genderOptions.map((option, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.genderOption,
                                    gender === option && styles.selectedGenderOption
                                ]}
                                onPress={() => handleGenderSelect(option)}
                            >
                                <CustomText style={styles.genderOptionText}>
                                    {option}
                                </CustomText>
                            </TouchableOpacity>
                        ))}

                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => setShowGenderModal(false)}
                        >
                            <CustomText style={styles.cancelButtonText}>Cancel</CustomText>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default AddEmployee;