import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarCircle}>
          <FontAwesome name="user" size={50} color="#fff" />
        </View>
        <Text style={styles.name}>Jason C. Magsino</Text>
        <Text style={styles.email}>jason.magsino@g.batstate-u.edu.ph</Text>
      </View>

      <View style={styles.settingsCard}>
        <MaterialIcons name="settings" size={20} color="#2196F3" />
        <View style={styles.settingsCardText}>
          <Text style={styles.settingsTitle}>User Profile Settings:</Text>
          <Text style={styles.settingsSubtitle}>Manage account and personal data.</Text>
        </View>
      </View>

      <View style={styles.menuSection}>
        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/(drawer)/account-details')}>
          <View style={styles.menuLeft}>
            <MaterialIcons name="info-outline" size={20} color="#666" />
            <Text style={styles.menuLabel}>About</Text>
          </View>
          <FontAwesome name="chevron-right" size={14} color="#ccc" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <MaterialIcons name="vpn-key" size={20} color="#666" />
            <Text style={styles.menuLabel}>Account Security</Text>
          </View>
          <FontAwesome name="chevron-right" size={14} color="#ccc" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <MaterialIcons name="notifications-none" size={20} color="#666" />
            <Text style={styles.menuLabel}>Notifications</Text>
          </View>
          <FontAwesome name="chevron-right" size={14} color="#ccc" />
        </TouchableOpacity>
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
  profileHeader: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 20,
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
  },
  email: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },
  settingsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    gap: 12,
  },
  settingsCardText: {
    flex: 1,
  },
  settingsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  settingsSubtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 3,
  },
  menuSection: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuLabel: {
    fontSize: 16,
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
  },
  footer: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    fontSize: 12,
    color: '#999',
  },
});
