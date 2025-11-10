import React from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { AntDesign, FontAwesome5, Ionicons } from "@expo/vector-icons";

const PlaylistsScreen = () => {
  const myPlaylists = [
    {
      id: "1",
      title: "My Hypertension Daily Plan",
      episodes: "6 Episodes",
      date: "Updated: 03.06.2025",
      icon: "heart",
      bg: "#FFE8D6",
    },
    {
      id: "2",
      title: "My Post-Surgery Recovery",
      episodes: "3 Episodes",
      date: "Updated: 03.06.2025",
      icon: "medkit",
      bg: "#D6E4FF",
    },
  ];

  const doctorPlaylists = [
    { id: "1", title: "Chronic Pain", episodes: "8 episodes", icon: "heartbeat", color: "#EAD7F7" },
    { id: "2", title: "Mindfulness for Sleep", episodes: "8 episodes", icon: "moon", color: "#FFE6F0" },
    { id: "3", title: "Health Heart Basics", episodes: "6 episodes", icon: "heart", color: "#FFD9D9" },
  ];

  return (
    <ScrollView style={styles.container}>
      
      <Text style={styles.title}>Playlists</Text>
      <Text style={styles.subTitle}>Personalized audio-care plans, curated by you</Text>

      {/* SEARCH */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#555" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for name, symptom or condition..."
          placeholderTextColor="#888"
        />
      </View>

      {/* MY PLAYLISTS */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My Playlists</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {myPlaylists.map((item) => (
          <View key={item.id} style={[styles.myCard, { backgroundColor: item.bg }]}>
            <View style={styles.cardIconBox}>
              <FontAwesome5 name={item.icon} size={24} color="#333" />
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>

            <View style={styles.row}>
              <Ionicons name="play-circle-outline" size={18} color="#333" />
              <Text style={styles.episodes}>{item.episodes}</Text>
            </View>

            <Text style={styles.date}>{item.date}</Text>
          </View>
        ))}
      </ScrollView>

      {/* CREATE BUTTON */}
      <TouchableOpacity style={styles.createBox}>
        <AntDesign name="audio" size={20} color="#3A67FF" />
        <Text style={styles.createText}>Create new custom playlist</Text>
      </TouchableOpacity>

      {/* DOCTOR PLAYLISTS */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Doctor-Curated Playlists</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      {doctorPlaylists.map((item) => (
        <View key={item.id} style={[styles.docCard, { backgroundColor: item.color }]}>
          <FontAwesome5 name={item.icon} size={20} color="#333" />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.docTitle}>{item.title}</Text>
            <Text style={styles.docEpisodes}>{item.episodes}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" style={{ marginLeft: "auto" }} />
        </View>
      ))}
    </ScrollView>
  );
};

export default PlaylistsScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(15),
    backgroundColor: "#F4F7FC",
  },

  title: {
    fontSize: moderateScale(28),
    fontWeight: "700",
    color: "#000",
  },

  subTitle: {
    fontSize: moderateScale(14),
    color: "#777",
    marginTop: 5,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginTop: 15,
    paddingHorizontal: 15,
    height: 45,
    borderRadius: 12,
    elevation: 3,
  },

  searchInput: {
    marginLeft: 10,
    fontSize: 14,
    flex: 1,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: "700",
  },

  seeAll: {
    color: "#3A67FF",
    fontWeight: "600",
    fontSize: moderateScale(14),
  },

  myCard: {
    width: 180,
    padding: 15,
    marginRight: 15,
    borderRadius: 18,
  },

  cardIconBox: {
    width: 45,
    height: 45,
    backgroundColor: "#fff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
    color: "#000",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  episodes: {
    fontSize: 12,
    marginLeft: 5,
  },

  date: {
    fontSize: 11,
    color: "#666",
    marginTop: 5,
  },

  createBox: {
    backgroundColor: "#E8EEFF",
    borderRadius: 14,
    padding: 15,
    marginVertical: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  createText: {
    marginLeft: 10,
    fontSize: 15,
    color: "#3A67FF",
    fontWeight: "600",
  },

  docCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
  },

  docTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  docEpisodes: {
    fontSize: 12,
    color: "#555",
  },
});
