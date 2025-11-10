
import { Tabs } from "expo-router"
import React from 'react'
import { AntDesign,Entypo } from '@expo/vector-icons'; 
import { StyleSheet } from "react-native";
import {scale, moderateScale} from 'react-native-size-matters'
const MainLayout = () => {
  return (
    <Tabs screenOptions={{headerShown:false,
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: style.tabContainer

    }}
    >
        <Tabs.Screen name="index" options={{
            tabBarIcon: () => (
                <AntDesign name="home" style={style.icomStyle} />
            ),
            title:"Home"
        }} />

        <Tabs.Screen name="library" options={{
            tabBarIcon: () => (
                <Entypo name="book" style={style.icomStyle} />
            ),
            title:"Library"
        }} />

        <Tabs.Screen name="playList" options={{
            tabBarIcon: () => (
                <AntDesign name="audio" style={style.icomStyle} />
            ),
            title:"PlayList"
        }} />
        
        <Tabs.Screen name="profile" options={{
            tabBarIcon: () => (
                <AntDesign name="user" style={style.icomStyle} />
            ),

            title:"Profile"
            }} />

    </Tabs>
  )
}

export default MainLayout

const style=StyleSheet.create({
    tabContainer:{
        backgroundColor:'#ffffff',
        height:70,
        paddingBottom:moderateScale(10),
        paddingTop:moderateScale(10),
        borderTopLeftRadius:scale(30),
        borderTopRightRadius:scale(30),
        position:'absolute'
    },
    icomStyle:{
        fontSize:moderateScale(24),
        color:'black',
        backgroundColor:'transparent'
    },
   
})