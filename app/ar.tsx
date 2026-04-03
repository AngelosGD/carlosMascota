import * as MediaLibrary from 'expo-media-library';
import { useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import CaptureButton from '../components/CaptureButton';
import seasons from '../constants/seasons.json';

const seasonList = Object.entries(seasons).map(([key, value]) => ({
  id: key,
  ...value,
}));

export default function ARScreen() {
  const [selected, setSelected] = useState<string>('navidad');
  const viewRef = useRef(null);

  const handleCapture = async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Necesitamos permiso para guardar fotos');
        return;
      }
      const uri = await captureRef(viewRef, { format: 'jpg', quality: 0.9 });
      await MediaLibrary.saveToLibraryAsync(uri);
      alert('Foto guardada en tu galería 📸');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container} ref={viewRef}>

      {/* Aquí tu compañero pone la cámara + mascota */}
      <View style={styles.cameraPlaceholder}>
        <Text style={styles.placeholderText}>📷 Cámara AR</Text>
        <Text style={styles.placeholderSub}>
          Accesorio activo: {seasons[selected as keyof typeof seasons].emoji}
        </Text>
      </View>

      {/* Botón de captura centrado */}
      <View style={styles.captureRow}>
        <CaptureButton onPress={handleCapture} />
      </View>

      {/* Carrusel de accesorios abajo */}
      <View style={styles.carousel}>
        <FlatList
          data={seasonList}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.bubble, { backgroundColor: item.color }, selected === item.id && styles.bubbleSelected]}
              onPress={() => setSelected(item.id)}>
              <Text style={styles.bubbleEmoji}>{item.emoji}</Text>
              <Text style={styles.bubbleLabel}>{item.label}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  cameraPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#111' },
  placeholderText: { color: '#fff', fontSize: 24 },
  placeholderSub: { color: '#aaa', fontSize: 14, marginTop: 12 },
  carousel: { paddingVertical: 16, backgroundColor: '#1B2A4A' },
  captureRow: { alignItems: 'center', paddingVertical: 12, backgroundColor: '#1B2A4A' },
  carouselContent: { paddingHorizontal: 16, gap: 12 },
  bubble: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  bubbleSelected: { borderWidth: 3, borderColor: '#fff' },
  bubbleEmoji: { fontSize: 28 },
  bubbleLabel: { color: '#fff', fontSize: 9, marginTop: 2, textAlign: 'center' },
});