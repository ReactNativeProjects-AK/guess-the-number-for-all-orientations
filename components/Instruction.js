import { StyleSheet, Text } from "react-native";

export default function Instruction({ children, instructionStyle }) {
  return <Text style={[styles.instruction, instructionStyle]}>{children}</Text>;
}

const styles = StyleSheet.create({
  instruction: {
    fontSize: 20,
    color: "yellow",
    textAlign: "center",
    fontFamily: "open-sans",
  },
});
