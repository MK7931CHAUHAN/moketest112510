import { View,StyleSheet} from 'react-native'
import React from 'react'
import ProfileScreen from '@/src/screen/profileScreen';
const Profile = () => {
  return (
      <View style={styles.container}>
        <ProfileScreen />
      </View>
  )
}
export default Profile
const styles= StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#fff'
  }
})