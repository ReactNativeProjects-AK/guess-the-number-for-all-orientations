import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { ImageBackground, SafeAreaView, StyleSheet } from "react-native";
import StartGameScreen from "./screens/StartGameScreen";
import { useState } from "react";
import GameScreen from "./screens/GameScreen";
import GameOverScreen from "./screens/GameOverScreen";
import { useFonts } from "expo-font";

export default function App() {
  const [userNumber, setUserNumber] = useState(null);
  const [gameOver, setGameOver] = useState(true);
  const [rounds, setRounds] = useState(0);

  const [fontsLoaded] = useFonts({
    "open-sans": require("./assets/fonts/OpenSans-Regular.ttf"),
    "open-sans-bold": require("./assets/fonts/OpenSans-Bold.ttf"),
  });

  const handlePickNumber = (number) => {
    setUserNumber(number);
    setGameOver(false);
  };

  const handleGameOver = (rounds) => {
    setGameOver(true);
    setRounds(rounds);
  };

  const handleRestart = () => {
    setUserNumber(null);
    setGameOver(true);
    setRounds(0);
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <LinearGradient style={styles.container} colors={["#7206dc", "yellow"]}>
      <ImageBackground
        source={require("./assets/images/background.png")}
        style={styles.container}
        resizeMode="cover"
        imageStyle={styles.imageBackground}
      >
        <StatusBar style="light" />
        <SafeAreaView style={[styles.container, styles.safeAreaContainer]}>
          {!userNumber && <StartGameScreen onPickNumber={handlePickNumber} />}
          {userNumber && !gameOver && (
            <GameScreen userNumber={userNumber} onGameOver={handleGameOver} />
          )}
          {userNumber && gameOver && (
            <GameOverScreen
              onRestart={handleRestart}
              rounds={rounds}
              userNumber={userNumber}
            />
          )}
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreaContainer: {
    padding: 24,
    marginTop: 50,
  },
  imageBackground: {
    flex: 1,
    opacity: 0.25,
  },
});
