import { Image, Platform, ScrollView, StatusBar, StyleSheet, TouchableOpacity, View } from "react-native"
import CommonSimpleHeader from "../../../components/CommonSImpleHeader";
import { useState } from "react";
import { useSelector } from "react-redux";
import color, { App_Primary_color, font_gray, white } from "../../../common/Colors/colors";
import { FONTS_FAMILY } from "../../../assets/Fonts";
import CustomText from "../../../components/TextComponent";
import { DownChevron, Upload } from "../../../assets/SVGs";
import CustomButton from "../../../components/Button";
import CustomInputField from "../../../components/wrapper/CustomInput";
import DateTimePicker from '@react-native-community/datetimepicker';
import { launchImageLibrary } from 'react-native-image-picker';
import useLoader from "../../../utils/LoaderHook";
import { ToastMsg } from "../../../utils/helperFunctions";
import urls from "../../../config/urls";
import { BASE_URL, getItem } from "../../../utils/Apis";
import OrderSuccessModal from "../../../components/Modals/OrderSucessModel";

const CreateSubmitOrder = ({ navigation, route }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const { isDarkMode } = useSelector(state => state.theme)

    const [orderCategory, setOrderCategory] = useState('')
    const [orderDate, setOrderDate] = useState('')
    const [orderQuantity, setOrderQuantity] = useState('')
    const [orderDescription, setOrderDescription] = useState('')
    const [selectedImage, setSelectedImage] = useState(null)

    // Date Picker States
    const [showDatePicker, setShowDatePicker] = useState(false)
    const [selectedDate, setSelectedDate] = useState(new Date())

    const { showLoader, hideLoader } = useLoader()

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: white
        },
        scrollContainer: {
            flexGrow: 1,
            paddingBottom: 20
        },
        contentCard: {
            backgroundColor: 'white',
            margin: 16,
            borderRadius: 20,
            elevation: 1,
            padding: 16
        },
        imageContainer: {
            alignSelf: 'center',
            marginTop: 16,
            marginBottom: 8,
            width: '100%',
            height: 180,
            borderRadius: 12,
            borderWidth: 2,
            borderStyle: 'dashed',
            borderColor: App_Primary_color,
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
            backgroundColor: '#F9FAFB'
        },
        selectedImage: {
            width: '100%',
            height: '100%',
            resizeMode: 'cover'
        },
        uploadPlaceholder: {
            justifyContent: 'center',
            alignItems: 'center'
        },
        inputsContainer: {
            gap: 10,
            marginTop: 16
        },
        buttonContainer: {
            paddingVertical: 16,
            paddingHorizontal: 20,
            backgroundColor: 'white',
            borderTopWidth: 1,
            borderTopColor: '#F2F4F7'
        }
    })

    const formatDate = (date) => {
        const day = String(date.getDate()).padStart(2, '0')
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const year = date.getFullYear()
        return `${day}-${month}-${year}`
    }

    const handleImagePicker = () => {
        const options = {
            mediaType: 'photo',
            quality: 1,
            maxWidth: 1024,
            maxHeight: 1024,
        };

        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('ImagePicker Error: ', response.error);
                ToastMsg('Error picking image');
            } else if (response.assets && response.assets.length > 0) {
                setSelectedImage(response.assets[0]);
            }
        });
    }

    const handleSubmit = async () => {
        // Validations
        if (!selectedImage) {
            ToastMsg("Please select an image");
            return;
        }

        if (!orderCategory.trim()) {
            ToastMsg("Order Category is required");
            return;
        }

        if (!orderDate.trim()) {
            ToastMsg("Order Date is required");
            return;
        }

        if (!orderQuantity.trim()) {
            ToastMsg("Order Quantity is required");
            return;
        }

        if (!orderDescription.trim()) {
            ToastMsg("Order Description is required");
            return;
        }

        try {
            showLoader()

            // Get token first
            const token = await getItem('token');

            // Get order ID from params
            const orderId = route?.params?.id;

            // Create FormData
            const formData = new FormData();

            // Add order ID
            formData.append('id', orderId);

            // Add image - IMPORTANT: Image must be added as proper file object
            const imageUri = Platform.OS === 'ios'
                ? selectedImage.uri.replace('file://', '')
                : selectedImage.uri;

            formData.append('Image', {
                uri: imageUri,
                type: selectedImage.type || 'image/jpeg',
                name: selectedImage.fileName || `order_${Date.now()}.jpg`,
            });

            // Add other fields
            formData.append('OrderCategory', orderCategory);
            formData.append('OrderDate', orderDate);
            formData.append('OrderQuantity', orderQuantity);
            formData.append('OrderDescription', orderDescription);

            console.log('FormData being sent:', {
                id: orderId,
                OrderCategory: orderCategory,
                OrderDate: orderDate,
                OrderQuantity: orderQuantity,
                OrderDescription: orderDescription,
                ImageUri: imageUri
            });

            const response = await fetch(`${BASE_URL}${urls?.submitOrder}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
                body: formData,
            });

            const result = await response.json();

            console.log('API Response:', result);
            console.log('Response Status:', response.status);

            hideLoader()

            if (response.ok || response.status === 200) {
                // ToastMsg("Order submitted successfully!");
                // navigation.goBack();
                modalVisible(true)
            } else {
                console.log('Error Response:', result);
                ToastMsg(result.message || "Failed to submit order");
            }

        } catch (error) {
            hideLoader()
            console.log('Error submitting order:', error);
            console.log('Error details:', error.message);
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
                title={'Order Management'}
                navigation={navigation}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.contentCard}>
                    <CustomText style={{
                        fontSize: 14,
                        fontFamily: FONTS_FAMILY.Poppins_Medium
                    }}>Fill Order Information</CustomText>
                    <CustomText style={{
                        fontSize: 13,
                        fontFamily: FONTS_FAMILY.Poppins_Regular,
                        color: font_gray
                    }}>Information about order details</CustomText>

                    <TouchableOpacity
                        style={styles.imageContainer}
                        onPress={handleImagePicker}
                        activeOpacity={0.7}
                    >
                        {selectedImage ? (
                            <Image
                                source={{ uri: selectedImage.uri }}
                                style={styles.selectedImage}
                            />
                        ) : (
                            <View style={styles.uploadPlaceholder}>
                                <Upload width={80} height={80} />
                                <CustomText style={{
                                    fontSize: 12,
                                    fontFamily: FONTS_FAMILY.Poppins_Medium,
                                    color: App_Primary_color,
                                    marginTop: 8
                                }}>
                                    Tap to upload image
                                </CustomText>
                            </View>
                        )}
                    </TouchableOpacity>

                    {selectedImage && (
                        <CustomText style={{
                            fontSize: 11,
                            fontFamily: FONTS_FAMILY.Poppins_Regular,
                            color: font_gray,
                            textAlign: 'center',
                            marginTop: 4
                        }}>
                            Tap image to change
                        </CustomText>
                    )}

                    <View style={styles.inputsContainer}>
                        <CustomInputField
                            label={'Order Category'}
                            placeholder={'Enter Order Category'}
                            value={orderCategory}
                            onChangeText={setOrderCategory}
                        />

                        <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                            <CustomInputField
                                label={'Order Date'}
                                editable={false}
                                icon={<DownChevron />}
                                placeholder={'Select Order Date'}
                                value={orderDate}
                                pointerEvents="none"
                            />
                        </TouchableOpacity>

                        <CustomInputField
                            label={'Order Quantity'}
                            placeholder={'Enter Order Quantity'}
                            keyboardType={'numeric'}
                            value={orderQuantity}
                            onChangeText={setOrderQuantity}
                        />

                        <CustomInputField
                            label={'Order Description'}
                            placeholder={'Enter Order Description'}
                            multiline={true}
                            value={orderDescription}
                            onChangeText={setOrderDescription}
                        />
                    </View>
                </View>
            </ScrollView>

            <View style={styles.buttonContainer}>
                <CustomButton
                    title={'Submit Order'}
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
                            setOrderDate(formatDate(date))
                        }
                    }}
                />
            )}
            <OrderSuccessModal
                visible={modalVisible}
                onClose={() => {setModalVisible(false)
                navigation.goBack()
                }}
                title={"Order Submitted!"}
                desc={"Your order has been successfully submitted. You can view the order details in your order history."}
                buttonText={"View Order History"}
            />
        </View>
    )
}

export default CreateSubmitOrder;