import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>UPP</Text>
        <Text style={styles.university}>Universidad Politécnica de Pénjamo</Text>
      </View>
      <Text style={styles.appName}>MascotAR</Text>
      <Text style={styles.subtitle}>Conoce a nuestra mascota en AR</Text>
      <TouchableOpacity style={styles.button} onPress={() => router.push('/ar')}>
        <Text style={styles.buttonText}>Abrir cámara</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1B2A4A' },
  logoContainer: { alignItems: 'center', marginBottom: 32 },
  logoText: { fontSize: 64, fontWeight: 'bold', color: '#fff', letterSpacing: 4 },
  university: { fontSize: 13, color: '#aabbcc', textAlign: 'center', marginTop: 4, paddingHorizontal: 40 },
  appName: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#aabbcc', marginTop: 8, marginBottom: 48 },
  button: { backgroundColor: '#fff', paddingHorizontal: 48, paddingVertical: 16, borderRadius: 14 },
  buttonText: { color: '#1B2A4A', fontSize: 16, fontWeight: 'bold' },
});