import { View, Text, StyleSheet, FlatList } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, FontAwesome5 } from '@expo/vector-icons';

const data = [
  {
    id: '1',
    title: 'Body',
    icon: <AntDesign name="credit-card" size={28} color="#4013e6" />,
  },
  {
    id: '2',
    title: 'Symptoms',
    icon: <FontAwesome5 name="heartbeat" size={28} color="#e63946" />,
  },
  {
    id: '3',
    title: 'Treatment',
    icon: <FontAwesome5 name="briefcase-medical" size={28} color="#2a9d8f" />,
  },
];

const CardPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.iconBox}>{item.icon}</View>
            <Text style={styles.text}>{item.title}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default CardPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  card: {
    height: 140,
    width: 140,
    backgroundColor: '#f0f0f0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },

  iconBox: {
    marginBottom: 10,
  },

  text: {
    fontSize: 18,
    color: '#000',
    fontWeight: '600',
  },
});
