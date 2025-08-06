import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { useState } from "react";
import { Alert } from "react-native";
import Title from "../components/Title";
import Instruction from "../components/Instruction";
import Card from "../components/Card";

export default function StartGameScreen({ onPickNumber }) {
  const [enteredNumber, setEnteredNumber] = useState("");
  const { height } = useWindowDimensions();

  const handleReset = () => {
    setEnteredNumber("");
  };

  const handleStartGame = () => {
    const chosenNumber = parseInt(enteredNumber);

    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert(
        "Invalid number!",
        "Number has to be a number between 1 and 99.",
        [{ text: "OK", onPress: handleReset }]
      );
      return;
    }

    onPickNumber(chosenNumber);
  };

  let marginTop = 100;
  let marginHorizontal = 20;

  if (height < 430) {
    marginTop = 0;
    marginHorizontal = 50;
  }

  return (
    <ScrollView style={styles.mainContainer}>
      <KeyboardAvoidingView style={styles.mainContainer} behavior="position">
        <View style={[styles.mainContainer, { marginTop, marginHorizontal }]}>
          <Title>Guess The Number</Title>
          <Card>
            <Instruction>Enter a number</Instruction>
            <TextInput
              maxLength={2}
              keyboardType="number-pad"
              value={enteredNumber}
              onChangeText={setEnteredNumber}
              style={styles.input}
            />
            <View style={styles.buttonsContainer}>
              <View style={styles.buttonContainer}>
                <PrimaryButton onPress={handleReset}>Reset</PrimaryButton>
              </View>
              <View style={styles.buttonContainer}>
                <PrimaryButton onPress={handleStartGame}>
                  Start Game
                </PrimaryButton>
              </View>
            </View>
          </Card>
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: 16,
    overflow: "hidden",
  },
  buttonContainer: {
    flex: 1,
  },
  input: {
    height: 50,
    width: 50,
    borderColor: "yellow",
    borderBottomWidth: 2,
    marginBottom: 16,
    color: "yellow",
    fontSize: 30,
    fontFamily: "open-sans-bold",
    textAlign: "center",
    justifyContent: "center",
    alignItems: "center",
  },
});
