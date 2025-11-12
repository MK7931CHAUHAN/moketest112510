import { View, Text, StyleSheet, FlatList } from 'react-native';
import React from 'react';
import { AntDesign, FontAwesome5 } from '@expo/vector-icons';
import { moderateScale } from 'react-native-size-matters';

const data = [
  {
    id: '1',
    title: 'Body',
    bg: '#E3F2FD',
    icon: <AntDesign name="credit-card" size={32} color="#1976D2" />,
  },
  {
    id: '2',
    title: 'Symptoms',
    bg: '#FDEDEC',
    icon: <FontAwesome5 name="heartbeat" size={32} color="#E63946" />,
  },
  {
    id: '3',
    title: 'Treatment',
    bg: '#E8F5E9',
    icon: <FontAwesome5 name="briefcase-medical" size={32} color="#2A9D8F" />,
  },
];

const CardPage = () => {
  return (
    <FlatList
      data={data}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContainer}
      renderItem={({ item }) => (
        <View style={[styles.card, { backgroundColor: item.bg }]}>
          <View style={styles.iconBox}>{item.icon}</View>
          <Text style={styles.text}>{item.title}</Text>
        </View>
      )}
    />
  );
};

export default CardPage;

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(10),
  },

  card: {
    height: moderateScale(150),
    width: moderateScale(150),
    borderRadius: moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(18),

    // smooth shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },

  iconBox: {
    marginBottom: moderateScale(12),
  },

  text: {
    fontSize: moderateScale(18),
    color: '#1E1E1E',
    fontWeight: '700',
  },
});
