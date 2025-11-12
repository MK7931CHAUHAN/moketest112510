import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { moderateScale } from 'react-native-size-matters';

const PageHeader = ({ title, subtitle, rightIcon }: {title:string; subtitle?: React.ReactNode; rightIcon?: React.ReactNode}) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {subtitle}
        <Text style={styles.title}>{title}</Text>
      </View>

      <View>{rightIcon}</View>
    </View>
  );
};

export default PageHeader;

const styles = StyleSheet.create({
  container: {
    marginTop: moderateScale(10),
    marginBottom: moderateScale(14),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },

  title: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: '#1E1E1E',
  },
});
