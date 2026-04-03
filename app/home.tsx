import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import seasons from '../constants/seasons.json';

export default function HomeScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  const seasonList = Object.entries(seasons).map(([key, value]) => ({
    id: key,
    ...value,
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecciona una temporada</Text>

      <FlatList
        data={seasonList}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: item.color }, selected === item.id && styles.cardSelected]}
            onPress={() => setSelected(item.id)}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.cardLabel}>{item.label}</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={[styles.button, !selected && styles.buttonDisabled]}
        disabled={!selected}
        onPress={() => router.push({ pathname: '/ar', params: { season: selected } })}>
        <Text style={styles.buttonText}>
          {selected ? 'Abrir cámara AR' : 'Elige una temporada'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginTop: 48, marginBottom: 24, textAlign: 'center' },
  grid: { gap: 12, paddingHorizontal: 4 },
  card: { flex: 1, margin: 6, borderRadius: 16, padding: 20, alignItems: 'center', justifyContent: 'center' },
  cardSelected: { borderWidth: 3, borderColor: '#000' },
  emoji: { fontSize: 40, marginBottom: 8 },
  cardLabel: { color: '#fff', fontWeight: 'bold', fontSize: 13, textAlign: 'center' },
  button: { backgroundColor: '#000', padding: 18, borderRadius: 14, alignItems: 'center', marginTop: 24 },
  buttonDisabled: { backgroundColor: '#ccc' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});