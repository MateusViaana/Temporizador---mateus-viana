import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Temporizador({ segundosRestantes }) {
  const mm = String(Math.floor(segundosRestantes / 60)).padStart(2, '0');
  const ss = String(segundosRestantes % 60).padStart(2, '0');
  const isWarning = segundosRestantes <= 60;

  return (
    <View style={styles.container}>
      <Text style={[styles.timeText, isWarning && styles.warning]}>{`${mm}:${ss}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
  },
  timeText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#222',
  },
  warning: {
    color: '#d9534f',
  },
});
