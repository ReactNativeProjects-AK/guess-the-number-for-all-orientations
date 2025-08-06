import { StyleSheet, Text, View } from "react-native";

export default function GuessedNumber({ index, number }) {
  return (
    <View style={styles.container}>
      <Text style={styles.index}>#{index}</Text>
      <Text style={styles.number}>{number}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginVertical: 8,
    padding: 8,
    backgroundColor: "yellow",
    borderRadius: 6,
  },
  index: {
    fontSize: 20,
    fontFamily: "open-sans-bold",
    color: "black",
  },
  number: {
    fontSize: 20,
    fontFamily: "open-sans-bold",
    color: "black",
  },
});
