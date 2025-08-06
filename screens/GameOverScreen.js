import { Image, StyleSheet, Text, View } from "react-native";
import Title from "../components/Title";
import Instruction from "../components/Instruction";
import Card from "../components/Card";
import PrimaryButton from "../components/PrimaryButton";
import { useWindowDimensions } from "react-native";

export default function GameOverScreen({ rounds, userNumber, onRestart }) {
  const { height, width } = useWindowDimensions();

  let imageSize = 300;
  let marginVertical = 50;

  if (height < 430) {
    imageSize = 80;
    marginVertical = 12;
  }

  if (width < 380) {
    imageSize = 150;
    marginVertical = 12;
  }

  const imageStyle = {
    width: imageSize,
    height: imageSize,
    borderRadius: imageSize / 2,
    marginVertical,
  };

  return (
    <View style={styles.container}>
      <Title>Game Over</Title>
      <Image
        source={require("../assets/images/success.png")}
        style={[styles.image, imageStyle]}
      />
      <Instruction instructionStyle={styles.instruction}>
        You guessed the number{" "}
        <Text style={styles.highLightText}>{userNumber}</Text> in{" "}
        <Text style={styles.highLightText}>{rounds}</Text> rounds!
      </Instruction>
      <PrimaryButton onPress={onRestart}>Start New Game</PrimaryButton>
    </View>
  );
}

const styles = StyleSheet.create({
  instruction: {
    color: "black",
    marginBottom: 30,
  },
  image: {
    borderWidth: 2,
    borderColor: "yellow",
  },
  highLightText: {
    fontFamily: "open-sans-bold",
    fontSize: 24,
    color: "#7206dc",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
