import { View, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import React from 'react';
import SearchBar from './searchBar';
import CardPage from './cardPage';
import { moderateScale } from 'react-native-size-matters';
import PageHeader from './pageHeard';
import AllCard from './allCard';
import { AntDesign } from '@expo/vector-icons';

const MainPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainBox}>
        <SearchBar />

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: moderateScale(50) }}
        >
          <CardPage />      
          <PageHeader
            title="Medical Library"
            subtitle=""
            rightIcon={<AntDesign name="right" size={20} color="black" />}
          />
          <AllCard />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default MainPage;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8F9FF',
  },

  mainBox: {
    marginTop: moderateScale(20),
    padding: moderateScale(10),
    backgroundColor: '#fff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    borderTopLeftRadius: moderateScale(25),
    borderTopRightRadius: moderateScale(25),
    marginLeft: moderateScale(10),
    marginRight: moderateScale(10),
  },
});
