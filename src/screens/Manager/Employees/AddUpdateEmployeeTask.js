import { FlatList, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View, Image, Modal } from "react-native"
import CommonSimpleHeader from "../../../components/CommonSImpleHeader";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import color, { font_gray, white } from "../../../common/Colors/colors";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomText from "../../../components/TextComponent";
import { DownChevron, TaskUpload } from "../../../assets/SVGs";
import CustomButton from "../../../components/Button";
import CustomInputField from "../../../components/wrapper/CustomInput";
import Row from "../../../components/wrapper/row";
import { launchImageLibrary } from 'react-native-image-picker';
import useLoader from "../../../utils/LoaderHook";
import { ToastMsg } from "../../../utils/helperFunctions";
import urls from "../../../config/urls";
import axios from "axios";
import { apiGet, BASE_URL, getItem } from "../../../utils/Apis";
import OrderSuccessModal from "../../../components/Modals/OrderSucessModel";

const AddUpdateTask = ({ navigation, route }) => {

    const { isDarkMode } = useSelector(state => state.theme)
    const { showLoader, hideLoader } = useLoader()
    const [modalVisible, setModalVisible] = useState(false);

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [priority, setPriority] = useState('')
    const [difficulty, setDifficulty] = useState('')
    const [attachments, setAttachments] = useState([])

    // Employee modal & data
    const [showEmployeeModal, setShowEmployeeModal] = useState(false)
    const [employees, setEmployees] = useState([])
    const [selectedEmployee, setSelectedEmployee] = useState(null)

    // Modal states
    const [showPriorityModal, setShowPriorityModal] = useState(false)
    const [showDifficultyModal, setShowDifficultyModal] = useState(false)

    const priorityOptions = ['Low', 'Medium', 'High']
    const difficultyOptions = ['Easy', 'Medium', 'Hard']

    // Get employeeId from route params
    const employeeIdFromParams = route?.params?.employeeId || null
    const taskData = route?.params?.taskData || null
    const isEditMode = !!taskData

    // 🧩 Fetch employees (optional, in case modal needed)


    useEffect(() => {
        if (isEditMode && taskData) {
            setTaskTitle(taskData.TaskTitle || '')
            setTaskDescription(taskData.TaskDescription || '')
            setPriority(taskData.Priority || '')
            setDifficulty(taskData.Difficulty || '')
            if (taskData.Attechment && taskData.Attechment.length > 0) {
                const existingAttachments = taskData.Attechment.map((url, index) => ({
                    uri: url,
                    type: 'image/jpeg',
                    name: `existing_image_${index}.jpg`,
                    isExisting: true
                }))
                setAttachments(existingAttachments)
            }
        }
    }, [taskData, isEditMode])

    const handleImagePicker = () => {
        if (attachments.length >= 3) {
            ToastMsg('Maximum 3 attachments allowed')
            return
        }

        const options = {
            mediaType: 'photo',
            quality: 0.8,
            maxWidth: 1920,
            maxHeight: 1920,
        }

        launchImageLibrary(options, (response) => {
            if (response.didCancel) return
            if (response.errorCode) {
                ToastMsg('Error picking image')
                return
            }

            if (response.assets && response.assets[0]) {
                const asset = response.assets[0]
                if (asset.fileSize > 5 * 1024 * 1024) {
                    ToastMsg('File size should be less than 5MB')
                    return
                }

                setAttachments(prev => [...prev, {
                    uri: asset.uri,
                    type: asset.type,
                    name: asset.fileName,
                    isExisting: false
                }])
            }
        })
    }

    const removeAttachment = (index) => {
        setAttachments(prev => prev.filter((_, i) => i !== index))
    }

    const handlePrioritySelect = (selectedPriority) => {
        setPriority(selectedPriority)
        setShowPriorityModal(false)
    }

    const handleDifficultySelect = (selectedDifficulty) => {
        setDifficulty(selectedDifficulty)
        setShowDifficultyModal(false)
    }

    const handleEmployeeSelect = (employee) => {
        setSelectedEmployee(employee)
        setShowEmployeeModal(false)
    }
    const handleSubmit = async () => {
        const finalEmployeeId = employeeIdFromParams;

        if (!taskTitle.trim()) return ToastMsg('Task Title is required');
        if (!taskDescription.trim()) return ToastMsg('Task Description is required');
        //   if (!finalEmployeeId) return ToastMsg('Please select employee');
        //   if (!priority) return ToastMsg('Please select priority');
        //   if (!difficulty) return ToastMsg('Please select difficulty');

        try {
            showLoader();
            const formData = new FormData();
            formData.append('Employee', finalEmployeeId);
            formData.append('TaskTitle', taskTitle);
            formData.append('TaskDescription', taskDescription);
            // formData.append('Priority', priority);
            // formData.append('Difficulty', difficulty);

            // Append only new attachments (existing ones already saved in DB)
            attachments.forEach((file, index) => {
                if (!file.isExisting) {
                    formData.append('Attachment', {
                        uri: file.uri,
                        type: file.type || 'image/jpeg',
                        name: file.name || `file_${index}.jpg`,
                    });
                }
            });

            const token = await getItem('token');
            if (!token) {
                hideLoader();
                return ToastMsg('Authentication token missing. Please login again.');
            }

            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`,
                },
            };

            let response;

            if (isEditMode) {
                console.log('🛠 Updating task with ID:', taskData._id);
                response = await axios.put(
                    `${BASE_URL}${urls.updateEmployeeTask}/${taskData._id}`,
                    formData,
                    config
                );
                ToastMsg('Task updated successfully!');
            } else {
                console.log('🧩 Creating new task...');
                response = await axios.post(`${BASE_URL}${urls.addEmployeeTask}`, formData, config);
                //   ToastMsg('Task created successfully!');
                setModalVisible(true);
            }

            hideLoader();
        } catch (error) {
            hideLoader();
            console.log('❌ Error in Add/Update Task:', error?.response?.data || error?.message);
            ToastMsg(error?.response?.data?.message || 'Something went wrong while saving task!');
        }
    };


    const styles = StyleSheet.create({
        container: { flex: 1 },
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
            width: '85%',
            maxHeight: '70%',
        },
        modalTitle: {
            fontSize: 18,
            fontFamily: FONTS_FAMILY.Poppins_SemiBold,
            marginBottom: 16,
            textAlign: 'center'
        },
        optionItem: {
            paddingVertical: 16,
            paddingHorizontal: 20,
            borderBottomWidth: 1,
            borderBottomColor: '#F2F4F7',
        },
        optionText: {
            fontSize: 16,
            fontFamily: FONTS_FAMILY.Poppins_Medium,
            color: '#344054'
        },
        selectedOption: {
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
        },
        attachmentPreview: {
            width: 95,
            height: 95,
            borderRadius: 8,
            position: 'relative'
        },
        removeButton: {
            position: 'absolute',
            top: -8,
            right: -8,
            backgroundColor: 'red',
            width: 24,
            height: 24,
            borderRadius: 12,
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1
        },
        removeButtonText: {
            color: 'white',
            fontSize: 16,
            fontWeight: 'bold'
        }
    })

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={white} barStyle={'dark-content'} />
            <CommonSimpleHeader
                title={isEditMode ? 'Edit Task' : 'Create New Task'}
                navigation={navigation}
            />

            <ScrollView contentContainerStyle={{
                // flex: 1,
                backgroundColor: 'white',
                margin: 16,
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

                <Row style={{ gap: 5 }}>
                    {attachments.map((attachment, index) => (
                        <View key={index} style={{ marginTop: 10 }}>
                            <TouchableOpacity
                                style={styles.removeButton}
                                onPress={() => removeAttachment(index)}
                            >
                                <CustomText style={styles.removeButtonText}>×</CustomText>
                            </TouchableOpacity>
                            <Image
                                source={{ uri: attachment.uri }}
                                style={styles.attachmentPreview}
                            />
                        </View>
                    ))}

                    {attachments.length < 3 && (
                        <TouchableOpacity
                            style={{ alignSelf: 'center', marginTop: 10 }}
                            onPress={handleImagePicker}
                        >
                            <TaskUpload width={95} />
                        </TouchableOpacity>
                    )}
                </Row>

                <View style={{ gap: 10, marginTop: 10 }}>
                    <CustomInputField
                        label={'Task Title'}
                        placeholder={'Enter Task Title'}
                        value={taskTitle}
                        onChangeText={setTaskTitle}
                    />

                    <CustomInputField
                        label={'Task Description'}
                        placeholder={'Enter Task Description'}
                        multiline={true}
                        value={taskDescription}
                        onChangeText={setTaskDescription}
                    />

                    {/* <TouchableOpacity onPress={() => setShowPriorityModal(true)}>
                        <CustomInputField
                            label={'Priority'}
                            editable={false}
                            icon={<DownChevron />}
                            placeholder={'Select Priority'}
                            value={priority}
                            pointerEvents="none"
                        />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setShowDifficultyModal(true)}>
                        <CustomInputField
                            label={'Difficulty'}
                            editable={false}
                            icon={<DownChevron />}
                            placeholder={'Select Difficulty'}
                            value={difficulty}
                            pointerEvents="none"
                        />
                    </TouchableOpacity> */}
                </View>
            </ScrollView>

            <View style={{
                paddingVertical: 20,
                paddingHorizontal: 20,
                backgroundColor: 'white'
            }}>
                <CustomButton
                    title={isEditMode ? 'Update Task' : 'Create Task'}
                    onPress={handleSubmit}
                />
            </View>

            {/* Employee Selection Modal */}
            <Modal
                visible={showEmployeeModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowEmployeeModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <CustomText style={styles.modalTitle}>Select Employee</CustomText>
                        <ScrollView>
                            {employees.map((employee) => (
                                <TouchableOpacity
                                    key={employee._id}
                                    style={[
                                        styles.optionItem,
                                        selectedEmployee?._id === employee._id && styles.selectedOption
                                    ]}
                                    onPress={() => handleEmployeeSelect(employee)}
                                >
                                    <CustomText style={styles.optionText}>{employee.Name}</CustomText>
                                    <CustomText style={{
                                        fontSize: 12,
                                        fontFamily: FONTS_FAMILY.Poppins_Regular,
                                        color: font_gray
                                    }}>
                                        {employee.JobRole}
                                    </CustomText>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => setShowEmployeeModal(false)}
                        >
                            <CustomText style={styles.cancelButtonText}>Cancel</CustomText>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Priority Modal */}
            <Modal visible={showPriorityModal} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <CustomText style={styles.modalTitle}>Select Priority</CustomText>
                        {priorityOptions.map((option, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[styles.optionItem, priority === option && styles.selectedOption]}
                                onPress={() => handlePrioritySelect(option)}
                            >
                                <CustomText style={styles.optionText}>{option}</CustomText>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => setShowPriorityModal(false)}
                        >
                            <CustomText style={styles.cancelButtonText}>Cancel</CustomText>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Difficulty Modal */}
            <Modal visible={showDifficultyModal} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <CustomText style={styles.modalTitle}>Select Difficulty</CustomText>
                        {difficultyOptions.map((option, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[styles.optionItem, difficulty === option && styles.selectedOption]}
                                onPress={() => handleDifficultySelect(option)}
                            >
                                <CustomText style={styles.optionText}>{option}</CustomText>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => setShowDifficultyModal(false)}
                        >
                            <CustomText style={styles.cancelButtonText}>Cancel</CustomText>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
            <OrderSuccessModal
                visible={modalVisible}
                onClose={() => {
                    setModalVisible(false)
                    navigation.goBack()
                }}
                title={"Task Has Been Created!"}
                desc={"Congratulations! Task has been created! view your task in the task management"}
                buttonText={"View Task Management"}
            />
        </View>
    )
}

export default AddUpdateTask
