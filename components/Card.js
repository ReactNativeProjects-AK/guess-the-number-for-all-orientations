import { View, StyleSheet, useWindowDimensions } from "react-native";

export default function Card({ children }) {
  const { height } = useWindowDimensions();

  const padding = height < 430 ? 16 : 24;

  return <View style={[styles.container, { padding }]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    alignItems: "center",
    backgroundColor: "#2202aa",
  },
});
