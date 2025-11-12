import { AntDesign, FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

const AllCardList = () => {
  const allCardData = [
    {
      id: '1',
      title: 'Chronic Pain',
      subtitle: 'Causes • Symptoms • Treatment',
      icon: <FontAwesome5 name="heartbeat" size={24} color="#e63946" />,
    },
    {
      id: '2',
      title: 'Mindfulness for Sleep',
      subtitle: 'Type 1 • Type 2',
      icon: <AntDesign name="area-chart" size={24} color="#2a9d8f" />,
    },
    {
      id: '3',
      title: 'Heart Issues',
      subtitle: 'Breathing issues & triggers',
      icon: <FontAwesome5 name="lungs" size={24} color="#4013e6" />,
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {allCardData.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card}>
            <View style={styles.iconBox}>{item.icon}</View>

            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>

            <AntDesign name="right" size={22} color="#999" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default AllCardList;

const styles = StyleSheet.create({
  container: {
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
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  iconBox: {
    width: scale(45),
    height: scale(45),
    borderRadius: scale(22.5),
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(12),
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: moderateScale(16),
    fontWeight: '700',
    color: '#000',
  },

  subtitle: {
    fontSize: moderateScale(13),
    color: '#666',
    marginTop: verticalScale(3),
  },
});
