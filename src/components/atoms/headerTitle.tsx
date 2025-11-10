import { View, Text, SafeAreaView, StyleSheet } from 'react-native';
import React from 'react';
import { moderateScale } from 'react-native-size-matters';

const HeaderTitle = ({ title } : {title:string}) => {
  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.titleBox}>
        <Text style={styles.titleText}>{title}</Text>
      </View>
      <View style={styles.buttonBox}>
        <Text style={styles.buttonText}>Browse Library!</Text>
      </View>

    </SafeAreaView>
  );
};

export default HeaderTitle;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: moderateScale(10),
  },

  titleBox: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: moderateScale(15),
  },

  titleText: {
    fontSize: moderateScale(26),
    fontWeight: '700',
    color: '#000',
  },

  buttonBox: {
    height: moderateScale(55),
    backgroundColor: '#4013e6',
    borderRadius: moderateScale(14),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(10),

    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },

  buttonText: {
    fontSize: moderateScale(18),
    color: '#fff',
    fontWeight: '600',
  },
});
