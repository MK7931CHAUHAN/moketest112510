import { View, Text,SafeAreaView ,StyleSheet} from 'react-native'
import React from 'react'
import { AntDesign } from '@expo/vector-icons'  
import {moderateScale} from "react-native-size-matters"
const Profile = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View  style={styles.profileVeiw}>
        <AntDesign name="user" size={moderateScale(24)} color="#3611bdff" />
        <Text style={styles.profileText}>profile</Text>
      </View>
    </SafeAreaView>
  )
}

export default Profile
const styles= StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#fff'
  },
  profileVeiw:{
    flex:1,
    justifyContent:'center',
    padding:moderateScale(15),
    alignItems:'center'
  },
    profileText:{
    fontSize:moderateScale(25),
    fontWeight:'bold',
    textTransform:"capitalize",
    marginTop:moderateScale(10),
    color:'#000'
  }
})