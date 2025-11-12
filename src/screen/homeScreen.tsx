import { SafeAreaView, StyleSheet } from 'react-native';
import React from 'react';
import HearderPage from '@/src/components/global/hearderPage';
import MainPages from '@/src/components/atoms/mainPage';
import HeaderTitle from '@/src/components/atoms/headerTitle'
const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <HearderPage />
        <HeaderTitle title={"Understand the medical \nconditions with doctor-approved audio"} />
        <MainPages />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {               
    backgroundColor: "rgba(230, 235, 241, 1)"
  },

});
