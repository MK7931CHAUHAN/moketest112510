import { StyleSheet,TextInput, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Feather } from '@expo/vector-icons'
import { moderateScale } from 'react-native-size-matters'

const SearchBar = () => {
  return (
   <SafeAreaView style={styles.container}>
        <View style={styles.searchBar}>
            <Feather name="search" size={24} color="black" />
            <TextInput 
                placeholder="Search..."
                placeholderTextColor={"gray"}
                style={styles.InputText}
            />
        </View>
   </SafeAreaView>
  )
}

export default SearchBar

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#fff'
    },
    searchBar:{
        flexDirection:'row',
        alignItems:'center',    
        padding:moderateScale(10),
        borderWidth:1,
        borderColor:'#ccc',
        borderRadius:moderateScale(8),
        margin:moderateScale(10),
        backgroundColor:'#f9f9f9'
    },
    InputText:{
        flex:1,
        marginLeft:moderateScale(10),
        fontSize:moderateScale(16),
        
    }   
})