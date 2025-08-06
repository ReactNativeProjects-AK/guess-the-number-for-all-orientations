import { StyleSheet, Text, Platform } from "react-native";

export default function Title({ children }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontFamily: "open-sans-bold",
    color: "white",
    textAlign: "center",
    // borderWidth: Platform.OS === "android" ? 2 : 0, // option 1
    // borderWidth: Platform.select({ android: 2, default: 0 }), // option 2
    borderWidth: 2,
    borderColor: "white",
    padding: 12,
    borderRadius: 6,
  },
});
