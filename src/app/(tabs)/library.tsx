import { View,StyleSheet } from 'react-native'
import React from 'react'
import LibraryScreen from '@/src/screen/libraryScreen';
const Library = () => {
  return (
    <View style={styles.container}>
        <LibraryScreen />
    </View>
  )
}
export default Library
const styles= StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#fff'
  }
})
