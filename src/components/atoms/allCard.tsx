import { AntDesign, FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

const AllCardList = () => {
  const allCardData = [
    {
      id: '1',
      title: 'Cornic Pain',
      subtitle: 'Causes • Symptoms • Treatment',
      icon: <FontAwesome5 name="heartbeat" size={28} color="#e63946" />,
    },
    {
      id: '2',
      title: 'MindUnless for sleep',
      subtitle: 'Type 1 • Type 2',
      icon: <AntDesign name="area-chart" size={28} color="#2a9d8f" />,
    },
    {
      id: '3',
      title: 'Heart Issues',
      subtitle: 'Breathing issues & triggers',
      icon: <FontAwesome5 name="lungs" size={28} color="#4013e6" />,
    },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={allCardData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <View style={styles.iconBox}>{item.icon}</View>

            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
          </TouchableOpacity>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default AllCardList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scale(10),
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: scale(12),
    marginBottom: verticalScale(12),
    borderRadius: moderateScale(12),
    elevation: 3,
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  iconBox: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(25),
    backgroundColor: '#f7f7f7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(12),
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: '#000',
  },

  subtitle: {
    fontSize: moderateScale(14),
    color: '#666',
    marginTop: verticalScale(3),
  },
});
