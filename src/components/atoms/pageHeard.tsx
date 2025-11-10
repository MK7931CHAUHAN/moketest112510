import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

const PageHeader = ({ title, subtitle }:{title: string; subtitle?: string}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

export default PageHeader;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(10),
    marginTop: verticalScale(10),
  },

  title: {
    fontSize: moderateScale(24),
    color: '#000',
    fontWeight: '700',
  },

  subtitle: {
    fontSize: moderateScale(16),
    color: '#555',
    marginTop: verticalScale(4),
    fontWeight: '400',
  },
});
