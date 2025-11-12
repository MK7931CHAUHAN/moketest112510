import React from "react";
import { View, Text, StyleSheet, TouchableOpacity , SafeAreaView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { moderateScale, verticalScale } from "react-native-size-matters";

const HeaderTitle = ({title}:{title: string}) => {
  return (
    <LinearGradient
      colors={["#EAF3FF", "#FFFFFF"]}
      style={styles.headerBackground}
    >
      <SafeAreaView style={styles.container}>

        {/* Title */}
        <Text style={styles.titleText}>
         {title}
        </Text>

        {/* Browse Button */}
        <TouchableOpacity activeOpacity={0.8}>
          <View style={styles.buttonBox}>
            <Text style={styles.buttonText}>Browse Library</Text>
          </View>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default HeaderTitle;

const styles = StyleSheet.create({
  headerBackground: {
    width: "100%",
    paddingBottom: verticalScale(20),
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  container: {
    paddingHorizontal: moderateScale(20),
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(20),
  },

  logoText: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#1E1E1E",
  },

  profileCircle: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: 50,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  titleText: {
    fontSize: moderateScale(28),
    fontWeight: "800",
    color: "#1D1D1D",
    lineHeight: moderateScale(34),
    marginBottom: verticalScale(25),
  },

  buttonBox: {
    backgroundColor: "#1A76D2",
    height: moderateScale(48),
    width: "60%",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: moderateScale(25),
    elevation: 6,
    shadowColor: "#1A76D2",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },

  buttonText: {
    fontSize: moderateScale(17),
    fontWeight: "700",
    color: "#fff",
  },
});
