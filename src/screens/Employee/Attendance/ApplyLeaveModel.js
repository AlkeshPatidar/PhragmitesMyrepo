import React, { useState } from 'react';
import {
    Modal,
    View,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    ActivityIndicator,
    Platform,
    TextInput
} from 'react-native';
import CustomText from '../../../components/TextComponent';
import { FONTS_FAMILY } from '../../../assets/Fonts';
import { white, App_Primary_color } from '../../../common/Colors/colors';
import CustomButton from '../../../components/Button';
import { apiPost } from '../../../utils/Apis';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ToastMsg } from '../../../utils/helperFunctions';

const ApplyLeaveModal = ({ visible, onClose, onSuccess }) => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [reason, setReason] = useState('');
    const [leaveType, setLeaveType] = useState('Full Day');
    const [loading, setLoading] = useState(false);

    const leaveTypes = ['Full Day', 'Half Day - Morning', 'Half Day - Evening'];
    const commonReasons = [
        'Personal work',
        'Medical appointment',
        'Family emergency',
        'Fever and rest needed',
        'Other'
    ];

    const handleDateChange = (event, date) => {
        setShowDatePicker(Platform.OS === 'ios');
        if (date) {
            setSelectedDate(date);
        }
    };

    const formatDateForAPI = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const formatDateDisplay = (date) => {
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    };

    const handleSubmit = async () => {
        if (!reason.trim()) {
            ToastMsg('Error', 'Please provide a reason for leave');
            return;
        }

        try {
            setLoading(true);

            const payload = {
                Date: formatDateForAPI(selectedDate),
                Leave: {
                    Reason: reason.trim(),
                    LeaveType: leaveType
                }
            };

            console.log('Leave Payload:', payload);

            const response = await apiPost('/api/employee/AddLeave', payload);

            if (response.statusCode === 200 || response.statusCode === 201) {
                ToastMsg('Your leave application has been submitted successfully!',);
                onSuccess()

            } else {
                ToastMsg(response.message || 'Failed to apply leave. Please try again.');
            }
        } catch (error) {
            console.error('Apply Leave Error:', error);
            ToastMsg('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setSelectedDate(new Date());
        setReason('');
        setLeaveType('Full Day');
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={handleClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    {/* Header */}
                    <View style={styles.header}>
                        <CustomText style={styles.headerTitle}>Apply for Leave</CustomText>
                        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                            <CustomText style={styles.closeButtonText}>✕</CustomText>
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Date Selection */}
                        <View style={styles.section}>
                            <CustomText style={styles.label}>Select Date</CustomText>
                            <TouchableOpacity
                                style={styles.datePickerButton}
                                onPress={() => setShowDatePicker(true)}
                            >
                                <CustomText style={styles.datePickerIcon}>📅</CustomText>
                                <CustomText style={styles.datePickerText}>
                                    {formatDateDisplay(selectedDate)}
                                </CustomText>
                            </TouchableOpacity>
                        </View>

                        {showDatePicker && (
                            <DateTimePicker
                                value={selectedDate}
                                mode="date"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={handleDateChange}
                                minimumDate={new Date()}
                            />
                        )}

                        {/* Leave Type Selection */}
                        <View style={styles.section}>
                            <CustomText style={styles.label}>Leave Type</CustomText>
                            <View style={styles.leaveTypeContainer}>
                                {leaveTypes.map((type) => (
                                    <TouchableOpacity
                                        key={type}
                                        style={[
                                            styles.leaveTypeButton,
                                            leaveType === type && styles.leaveTypeButtonActive
                                        ]}
                                        onPress={() => setLeaveType(type)}
                                    >
                                        <CustomText
                                            style={[
                                                styles.leaveTypeText,
                                                leaveType === type && styles.leaveTypeTextActive
                                            ]}
                                        >
                                            {type}
                                        </CustomText>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Quick Reason Selection */}
                        <View style={styles.section}>
                            <CustomText style={styles.label}>Quick Select Reason</CustomText>
                            <View style={styles.reasonChipsContainer}>
                                {commonReasons.map((quickReason) => (
                                    <TouchableOpacity
                                        key={quickReason}
                                        style={[
                                            styles.reasonChip,
                                            reason === quickReason && styles.reasonChipActive
                                        ]}
                                        onPress={() => setReason(quickReason)}
                                    >
                                        <CustomText
                                            style={[
                                                styles.reasonChipText,
                                                reason === quickReason && styles.reasonChipTextActive
                                            ]}
                                        >
                                            {quickReason}
                                        </CustomText>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Custom Reason Input */}
                        <View style={styles.section}>
                            <CustomText style={styles.label}>Or Enter Custom Reason</CustomText>
                            <View style={styles.textAreaContainer}>
                                <TextInput
                                    style={styles.textArea}
                                    onChangeText={setReason}
                                    value={reason}
                                    placeholder="Enter your reason for leave..."
                                    placeholderTextColor="#999"
                                    multiline
                                    numberOfLines={4}
                                />
                            </View>
                        </View>

                        {/* Summary Card */}
                        <View style={styles.summaryCard}>
                            <CustomText style={styles.summaryTitle}>Leave Summary</CustomText>
                            <View style={styles.summaryRow}>
                                <CustomText style={styles.summaryLabel}>Date:</CustomText>
                                <CustomText style={styles.summaryValue}>
                                    {formatDateDisplay(selectedDate)}
                                </CustomText>
                            </View>
                            <View style={styles.summaryRow}>
                                <CustomText style={styles.summaryLabel}>Type:</CustomText>
                                <CustomText style={styles.summaryValue}>{leaveType}</CustomText>
                            </View>
                            <View style={styles.summaryRow}>
                                <CustomText style={styles.summaryLabel}>Reason:</CustomText>
                                <CustomText style={styles.summaryValueReason} numberOfLines={2}>
                                    {reason || 'Not provided'}
                                </CustomText>
                            </View>
                        </View>

                        {/* Submit Button */}
                        <View style={styles.buttonContainer}>
                            <CustomButton
                                title={loading ? 'Submitting...' : 'Submit Leave Application'}
                                onPress={handleSubmit}
                                disabled={loading}
                            />
                            {loading && (
                                <ActivityIndicator
                                    size="small"
                                    color={white}
                                    style={styles.loader}
                                />
                            )}
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: white,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        maxHeight: '90%',
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    headerTitle: {
        fontSize: 20,
        fontFamily: FONTS_FAMILY.Poppins_Bold,
        color: '#1F2937',
    },
    closeButton: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButtonText: {
        fontSize: 18,
        color: '#666',
    },
    section: {
        paddingHorizontal: 20,
        marginTop: 20,
    },
    label: {
        fontSize: 14,
        fontFamily: FONTS_FAMILY.Poppins_SemiBold,
        color: '#374151',
        marginBottom: 10,
    },
    datePickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    datePickerIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    datePickerText: {
        fontSize: 15,
        fontFamily: FONTS_FAMILY.Poppins_Medium,
        color: '#1F2937',
    },
    leaveTypeContainer: {
        gap: 10,
    },
    leaveTypeButton: {
        padding: 15,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: '#E5E7EB',
        backgroundColor: white,
    },
    leaveTypeButtonActive: {
        borderColor: App_Primary_color,
        backgroundColor: '#FEF3E7',
    },
    leaveTypeText: {
        fontSize: 14,
        fontFamily: FONTS_FAMILY.Poppins_Medium,
        color: '#6B7280',
        textAlign: 'center',
    },
    leaveTypeTextActive: {
        color: App_Primary_color,
        fontFamily: FONTS_FAMILY.Poppins_SemiBold,
    },
    reasonChipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    reasonChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    reasonChipActive: {
        backgroundColor: App_Primary_color,
        borderColor: App_Primary_color,
    },
    reasonChipText: {
        fontSize: 13,
        fontFamily: FONTS_FAMILY.Poppins_Medium,
        color: '#6B7280',
    },
    reasonChipTextActive: {
        color: white,
    },
    textAreaContainer: {
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 12,
        minHeight: 100,
    },
    textArea: {
        fontSize: 14,
        fontFamily: FONTS_FAMILY.Poppins_Regular,
        color: '#1F2937',
        textAlignVertical: 'top',
    },
    summaryCard: {
        marginHorizontal: 20,
        marginTop: 20,
        padding: 16,
        backgroundColor: '#FEF3E7',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FDE68A',
    },
    summaryTitle: {
        fontSize: 15,
        fontFamily: FONTS_FAMILY.Poppins_SemiBold,
        color: '#92400E',
        marginBottom: 12,
    },
    summaryRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    summaryLabel: {
        fontSize: 13,
        fontFamily: FONTS_FAMILY.Poppins_Medium,
        color: '#78350F',
        width: 80,
    },
    summaryValue: {
        fontSize: 13,
        fontFamily: FONTS_FAMILY.Poppins_Regular,
        color: '#92400E',
        flex: 1,
    },
    summaryValueReason: {
        fontSize: 13,
        fontFamily: FONTS_FAMILY.Poppins_Regular,
        color: '#92400E',
        flex: 1,
    },
    buttonContainer: {
        paddingHorizontal: 20,
        marginTop: 25,
        position: 'relative',
    },
    loader: {
        position: 'absolute',
        right: 30,
        top: '50%',
        transform: [{ translateY: -10 }],
    },
});

export default ApplyLeaveModal;