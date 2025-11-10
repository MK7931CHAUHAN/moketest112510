import { SafeAreaView, StyleSheet,ScrollView } from 'react-native';
import React from 'react';
import HearderPage from '@/src/components/global/hearderPage';
import { moderateScale } from 'react-native-size-matters';
import MainPages from '@/src/components/atoms/mainPage';
import HeaderTitle from '@/src/components/atoms/headerTitle'
const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <HearderPage />
      <ScrollView>
        <HeaderTitle title="Understand the medical conditions with doctor-approved audio" />
        <MainPages />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,               
    backgroundColor: '#fff',
  },

  mainContent: {
    marginTop: moderateScale(80),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
  },

  ViewPage: {
    width: '100%',
    padding: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(30),
  },

  textTitle: {
    fontSize: moderateScale(22),
    color: '#000',        
    fontWeight: '500',
  },

  buttonText: {
    fontSize: moderateScale(18),
    color: '#fff',
    fontWeight: '500',
  },

  buttonsView: {
    height: moderateScale(60),
    backgroundColor: '#4013e6',
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(14),
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    width: '100%', 
  },
});
