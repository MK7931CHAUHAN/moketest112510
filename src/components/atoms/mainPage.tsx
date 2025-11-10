import { View, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import React from 'react';
import SearchBar from './searchBar';
import CardPage from './cardPage';
import { moderateScale } from 'react-native-size-matters';
import PageHeader from './pageHeard';
import AllCard from './allCard';
const MainPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainBox}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: moderateScale(100) }}
        >
            <SearchBar />
          <CardPage />

          <PageHeader
            title="Medical Library"
            subtitle="Browse conditions with expert explanations"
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
    flex: 1,
    backgroundColor: '#fff',
  },

  mainBox: {
    flex: 1, 
    padding: moderateScale(10),
    marginBottom: moderateScale(80),
    backgroundColor: '#fff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
});
