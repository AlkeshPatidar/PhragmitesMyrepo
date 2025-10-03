// import React from 'react';
// import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { FONTS_FAMILY } from '../assets/Fonts';
// import { moderateScale, verticalScale } from 'react-native-size-matters';
// import color from '../common/Colors/colors';

// const CustomButton = ({ title, onPress, leftIcon, style, txtColor, disabled }) => {
//     return (
//         <TouchableOpacity
//             style={{ ...styles.buttonWrapper, ...style }}
//             onPress={onPress}
//             activeOpacity={0.8}
//             disabled={disabled}>
//             <LinearGradient
//                 colors={['#d4a5ae', '#b76e79', '#b76e79', '#c99aa3', '#9d5c66']}
//                 start={{ x: 0, y: 0 }}
//                 end={{ x: 1, y: 1 }}
//                 style={styles.gradientButton}>
//                 <View style={styles.contentContainer}>
//                     {leftIcon && leftIcon}
//                     <Text style={{ ...styles.buttonText, ...txtColor }}>{title}</Text>
//                 </View>
//             </LinearGradient>
//         </TouchableOpacity>
//     );
// };

// const styles = StyleSheet.create({
//     buttonWrapper: {
//         width: '100%',
//         height: verticalScale(40),
//         borderRadius: moderateScale(8),
//         overflow: 'hidden',
//         alignSelf: 'center',
//     },
//     gradientButton: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         borderRadius: moderateScale(8),
//     },
//     contentContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 12,
//     },
//     buttonText: {
//         fontSize: 14,
//         color: 'white',
//         fontFamily: FONTS_FAMILY.Poppins_SemiBold,
//     },
// });

// export default CustomButton;

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { FONTS_FAMILY } from '../assets/Fonts';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import color from '../common/Colors/colors';

const CustomButton = ({ title, onPress, leftIcon, style, txtColor, disabled }) => {
    return (
        <TouchableOpacity
            style={{ ...styles.buttonWrapper, ...style }}
            onPress={onPress}
            activeOpacity={0.8}
            disabled={disabled}>
            <LinearGradient
                colors={['#d4a5ae', '#b76e79', '#9d5c66', '#b76e79', '#c99aa3']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientButton}>
                <View style={styles.contentContainer}>
                    {leftIcon && leftIcon}
                    <Text style={{ ...styles.buttonText, ...txtColor }}>{title}</Text>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    buttonWrapper: {
        width: '100%',
        height: verticalScale(40),
        borderRadius: moderateScale(8),
        overflow: 'hidden',
        alignSelf: 'center',
    },
    gradientButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: moderateScale(8),
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    buttonText: {
        fontSize: 14,
        color: 'white',
        fontFamily: FONTS_FAMILY.Poppins_SemiBold,
    },
});

export default CustomButton;