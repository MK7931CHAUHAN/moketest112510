import { View, SafeAreaView,StyleSheet } from 'react-native'
import React from 'react'
import PlayListScreen from '@/src/screen/playScreen';

const PlayList = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <PlayListScreen />
            </View>
        </SafeAreaView>

    )
}

export default PlayList

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#fff'
    }
})