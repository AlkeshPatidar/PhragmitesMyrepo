import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FONTS_FAMILY } from '../assets/Fonts';
import { ArrowBack } from '../assets/SVGs';

function CommonSimpleHeader({ title,
    navigation
 }) {
    return (
        <View style={styles.header}>
            <TouchableOpacity style={{
                // backgroundColor: '#F4F3FF',
                backgroundColor: 'white',
                // backgroundColor:''
                padding: 10,
                borderRadius: 100,
                alignItems: 'center',
                justifyContent: 'center'
            }}
            onPress={()=>navigation.goBack()}
            >
                <ArrowBack />
            </TouchableOpacity>
            <Text style={styles.title}>{title}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        // backgroundColor: '#fafafa',
        backgroundColor: 'white',

        flexDirection: 'row',
        gap: 40,
        alignItems: 'center'

    },
    title: {
        margin: 0,
        fontSize: 18,
        fontFamily: FONTS_FAMILY.Poppins_Medium,
        color: 'black'
    },
});

export default CommonSimpleHeader;