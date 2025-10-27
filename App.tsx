import React, {useState, useEffect} from 'react';
import {SafeAreaView, StyleSheet, Text, View, Button} from 'react-native';

function App(): React.JSX.Element {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning]);

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (timeInSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{formatTime(time)}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <Button title="Start" onPress={() => setIsRunning(true)} />
        <Button title="Stop" onPress={() => setIsRunning(false)} />
        <Button
          title="Reset"
          onPress={() => {
            setIsRunning(false);
            setTime(0);
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
  timerContainer: {
    borderWidth: 2,
    borderColor: '#000000',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  timerText: {
    fontSize: 60,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
  },
});

export default App;
