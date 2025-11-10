import { View, Text, StyleSheet,SafeAreaView } from 'react-native'
import React from 'react'
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons'
import { moderateScale } from 'react-native-size-matters'
const HearderPage = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.heardeTop}>
                <View style={styles.viewHeader}>
                    <MaterialCommunityIcons name="waveform" style={styles.iconView} color="black" />
                    <Text style={styles.textView}>HealthCast</Text>
                </View>
                <View style={styles.viewUser}>
                    <AntDesign name="user" style={styles.iconView} color="black" />
                </View>
            </View>
        </SafeAreaView>
    )
}

export default HearderPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: moderateScale(10),
        marginTop: moderateScale(10)
    },
    heardeTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: moderateScale(15),
        height: moderateScale(60),
        gap: moderateScale(10),
        alignItems: 'center'
    },
    viewHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: moderateScale(10)
    },
    iconView: {
        fontSize: moderateScale(30),
        color: '#3611bdff'
    },
    textView:{
        fontSize: moderateScale(20),
        fontWeight:'bold',
        color:'#000'
    },
    viewUser: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: moderateScale(30),
        borderWidth: moderateScale(1),
        borderColor: '#1f1d29ff',
        padding: moderateScale(5)
    }

})