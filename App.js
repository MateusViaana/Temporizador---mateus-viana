import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, Keyboard } from 'react-native';
import { styles } from './styles/styles';
import Temporizador from './components/Temporizador';
import { useTempo } from './hooks/useTempo';

export default function App() {
  const [tempoInicialEmMinutos, setTempoInicialEmMinutos] = useState('5');
  const {
    segundosRestantes,
    ativo,
    sessoesCompletas,
    tempoTotalEstudado,
    iniciar,
    pausar,
    resetar,
  } = useTempo(tempoInicialEmMinutos);

  function formatarTempoTotal(segundos) {
    const h = Math.floor(segundos / 3600);
    const m = Math.floor((segundos % 3600) / 60);
    const s = segundos % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Temporizador de Estudo</Text>

      <View style={styles.configRow}>
        <Text style={styles.label}>Minutos da sessão</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={tempoInicialEmMinutos}
          onChangeText={(t) => setTempoInicialEmMinutos(t.replace(/[^0-9]/g, ''))}
          placeholder="5"
          maxLength={3}
          onSubmitEditing={Keyboard.dismiss}
        />
      </View>

      <Temporizador segundosRestantes={segundosRestantes} />

      <View style={styles.buttonsRow}>
        <Pressable style={[styles.button, styles.startBtn]} onPress={iniciar}>
          <Text style={styles.buttonText}>Iniciar</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.pauseBtn]} onPress={pausar}>
          <Text style={styles.buttonText}>Pausar</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.resetBtn]} onPress={resetar}>
          <Text style={styles.buttonText}>Resetar</Text>
        </Pressable>
      </View>

      <View style={styles.statsBox}>
        <Text style={styles.statsText}>Sessões completas: {sessoesCompletas}</Text>
        <Text style={styles.statsText}>Tempo total estudado: {formatarTempoTotal(tempoTotalEstudado)}</Text>
      </View>
    </View>
  );
}
