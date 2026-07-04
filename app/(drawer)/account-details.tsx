import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function AccountDetailsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <FontAwesome name="chevron-left" size={20} color="#fff" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account Details</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Detailed Account Info</Text>

        <View style={styles.field}>
          <Text style={styles.label}>SR-Code:</Text>
          <Text style={styles.value}>15-96819</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Full name:</Text>
          <Text style={styles.value}>Jason Cabalag Magsino</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Account Status:</Text>
          <Text style={styles.value}>Enrolled</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Course:</Text>
          <Text style={styles.value}>Bachelor of Science in Information Technology (BSIT)</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Address:</Text>
          <Text style={styles.value}>Brgy. Reparo, Sitio Tampisaw Nasugbu Batangas</Text>
        </View>
      </View>

      <Text style={styles.footer}>© 2026 Midterm Lab Exam. React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  header: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 15,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  backText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '500',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 23,
    fontWeight: '600',
    marginLeft: 10,
  },
  card: {
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 10,
    padding: 20,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 20,
  },
  field: {
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 12,
  },
  label: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },
  value: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    fontSize: 12,
    color: '#999',
  },
});
