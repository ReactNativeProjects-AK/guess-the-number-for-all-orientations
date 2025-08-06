import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Title from "../components/Title";
import Instruction from "../components/Instruction";
import Card from "../components/Card";
import PrimaryButton from "../components/PrimaryButton";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Alert } from "react-native";
import GuessedNumber from "../components/GuessedNumber";

const generateRandomNumber = (min, max, exclude) => {
  const randomNum = Math.floor(Math.random() * (max - min)) + min;
  if (randomNum === exclude) {
    return generateRandomNumber(min, max, exclude);
  }
  return randomNum;
};

let min = 1;
let max = 100;

export default function GameScreen({ userNumber, onGameOver }) {
  const [currentGuess, setCurrentGuess] = useState(() =>
    generateRandomNumber(1, 100, userNumber)
  );
  const [rounds, setRounds] = useState([currentGuess]);
  const { height } = useWindowDimensions();

  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver(rounds.length);
    }
  }, [currentGuess, userNumber, onGameOver, rounds]);

  useEffect(() => {
    max = 100;
    min = 1;
  }, []);

  const handleGuess = (direction) => {
    if (
      (direction === "lower" && currentGuess < userNumber) ||
      (direction === "higher" && currentGuess > userNumber)
    ) {
      Alert.alert("Don't lie!", "You know that this is wrong!", [
        { text: "Sorry", style: "cancel" },
      ]);
      return;
    }

    if (direction === "lower") {
      max = currentGuess;
    } else {
      min = currentGuess + 1;
    }
    const newGuess = generateRandomNumber(min, max, currentGuess);
    setCurrentGuess(newGuess);
    setRounds((prevRounds) => [newGuess, ...prevRounds]);
  };

  const guessedText = {
    fontSize: height < 430 ? 24 : 32,
    padding: height < 430 ? 12 : 16,
    marginVertical: height < 430 ? 8 : 12,
  };

  let layout = (
    <>
      <View style={styles.guessedTextContainer}>
        <Text style={[styles.guessedText, guessedText]}>{currentGuess}</Text>
      </View>
      <Card>
        <Instruction instructionStyle={styles.instruction}>
          Higher or Lower?
        </Instruction>
        <View style={styles.buttonsContainer}>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={() => handleGuess("lower")}>
              <Ionicons name="remove" size={24} color="white" />
            </PrimaryButton>
          </View>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={() => handleGuess("higher")}>
              <Ionicons name="add" size={24} color="white" />
            </PrimaryButton>
          </View>
        </View>
      </Card>
    </>
  );

  if (height < 430) {
    layout = (
      <>
        <Card>
          <View style={[styles.buttonsContainer, { alignItems: "center" }]}>
            <View style={styles.buttonContainer}>
              <PrimaryButton onPress={() => handleGuess("lower")}>
                <Ionicons name="remove" size={24} color="white" />
              </PrimaryButton>
            </View>
            <Text style={[styles.guessedText, guessedText]}>
              {currentGuess}
            </Text>
            <View style={styles.buttonContainer}>
              <PrimaryButton onPress={() => handleGuess("higher")}>
                <Ionicons name="add" size={24} color="white" />
              </PrimaryButton>
            </View>
          </View>
        </Card>
      </>
    );
  }
  return (
    <View style={styles.container}>
      <Title>Opponent's Guess</Title>
      {layout}
      <View style={styles.guessedNumbersContainer}>
        <FlatList
          data={rounds}
          renderItem={(item) => (
            <GuessedNumber
              index={rounds.length - item.index}
              number={item.item}
            />
          )}
          keyExtractor={(item) => item}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  guessedTextContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
  },
  guessedText: {
    fontFamily: "open-sans-bold",
    color: "yellow",
    textAlign: "center",
    borderWidth: 2,
    borderColor: "yellow",
    borderRadius: 6,
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: 16,
    overflow: "hidden",
  },
  instruction: {
    marginBottom: 12,
  },
  buttonContainer: {
    flex: 1,
  },
  guessedNumbersContainer: {
    flex: 1,
    marginVertical: 12,
  },
});
