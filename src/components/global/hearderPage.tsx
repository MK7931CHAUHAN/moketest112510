import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import React from 'react';
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import { moderateScale } from 'react-native-size-matters';
import { LinearGradient } from 'expo-linear-gradient';

const HeaderPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerCard}>
        {/* Left Side */}
        <View style={styles.viewHeader}>
          <LinearGradient
            colors={['#5b4bff', '#7a65ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconBox}
          >
            <MaterialCommunityIcons
              name="waveform"
              size={moderateScale(24)}
              color="#fff"
            />
          </LinearGradient>

          <Text style={styles.brandText}>HealthCast</Text>
        </View>

        {/* User Icon */}
        <View style={styles.userBox}>
          <AntDesign name="user" size={moderateScale(24)} color="#5b4bff" />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HeaderPage;

const styles = StyleSheet.create({
  container: {
    paddingTop: moderateScale(10),
  },

  // Main card-style header
  headerCard: {
    marginHorizontal: moderateScale(12),
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(18),
    borderRadius: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  viewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
  },


  iconBox: {
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },

  brandText: {
    fontSize: moderateScale(22),
    fontWeight: '700',
    color: '#1D1D1D',
    letterSpacing: 0.5,
  },
  userBox: {
    width: moderateScale(42),
    height: moderateScale(42),
    borderRadius: moderateScale(50),
    borderWidth: 1.5,
    borderColor: '#5b4bff',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f6ff',
  },
});
