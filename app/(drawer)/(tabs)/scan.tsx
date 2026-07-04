import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function ScanScreen() {
  return (
    <View style={styles.container}>
      <MaterialIcons name="qr-code-scanner" size={80} color="#2196F3" />
      <Text style={styles.title}>Scan QR Code</Text>

      <View style={styles.scanFrame}>

      </View>

      <Text style={styles.instruction}>Place QR code inside the frame</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EDF2',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 15,
    marginBottom: 30,
  },
  scanFrame: {
    width: 200,
    height: 200,
    borderWidth: 2,
    borderColor: '#2196F3',
    borderStyle: 'dashed',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#999',
  },
  instruction: {
    fontSize: 14,
    color: '#777',
    marginTop: 20,
  },
});
