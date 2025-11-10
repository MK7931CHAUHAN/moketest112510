import { View, SafeAreaView,StyleSheet } from 'react-native'
import React from 'react'
import HomeScreens from '@/src/screen/homeScreen'

const HomeScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <HomeScreens />
            </View>
        </SafeAreaView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#fff'
    }
})