import { StyleSheet, TextInput, View } from 'react-native'
import React from 'react'
import { Feather } from '@expo/vector-icons'
import { moderateScale } from 'react-native-size-matters'

const SearchBar = () => {
    return (
        <View style={styles.container}>
            <Feather name="search" size={24} color="black" />
            <TextInput
                placeholder="earch for symptom or condition..."
                placeholderTextColor={"#999"}
                style={styles.InputText}
            />
        </View>
    )
}

export default SearchBar

const styles = StyleSheet.create({
    container: {
        width: "95%",
        flexDirection: 'row',
        alignItems: 'center',
        padding: moderateScale(10),
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: moderateScale(20),
        margin: moderateScale(10),
        backgroundColor: '#f9f9f9',
        shadowOffset: { width: 2, height: 3 },
        boxShadow: "2",
        shadowRadius: 10,
        elevation: 3

    },
    InputText: {
        flex: 1,
        marginLeft: moderateScale(10),
        fontSize: moderateScale(16),

    }
})