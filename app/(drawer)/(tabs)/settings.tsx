import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const bg = darkMode ? '#1a1a2e' : '#E8EDF2';
  const cardBg = darkMode ? '#16213e' : '#fff';
  const textColor = darkMode ? '#fff' : '#222';
  const subTextColor = darkMode ? '#aaa' : '#999';
  const sectionColor = darkMode ? '#888' : '#999';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* APP PREFERENCES */}
      <Text style={[styles.sectionHeader, { color: sectionColor }]}>APP PREFERENCES</Text>

      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <FontAwesome name="moon-o" size={20} color={textColor} />
            <Text style={[styles.rowLabel, { color: textColor }]}>Dark Mode</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#ccc', true: '#4DD0E1' }}
            thumbColor={darkMode ? '#00BCD4' : '#f4f3f4'}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: darkMode ? '#2a2a4a' : '#eee' }]} />

        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <MaterialIcons name="notifications" size={22} color="#FF9800" />
            <Text style={[styles.rowLabel, { color: textColor }]}>Push Notifications</Text>
          </View>
          <Switch
            value={pushNotifications}
            onValueChange={setPushNotifications}
            trackColor={{ false: '#ccc', true: '#4DD0E1' }}
            thumbColor={pushNotifications ? '#00BCD4' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* SYSTEM & SUPPORT */}
      <Text style={[styles.sectionHeader, { color: sectionColor }]}>SYSTEM & SUPPORT</Text>

      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <TouchableOpacity style={styles.row}>
          <View style={styles.rowLeft}>
            <MaterialIcons name="language" size={22} color="#4CAF50" />
            <Text style={[styles.rowLabel, { color: textColor }]}>Language</Text>
          </View>
          <View style={styles.rowRight}>
            <Text style={[styles.rowValue, { color: subTextColor }]}>English</Text>
            <FontAwesome name="chevron-right" size={14} color={subTextColor} />
          </View>
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: darkMode ? '#2a2a4a' : '#eee' }]} />

        <TouchableOpacity style={styles.row}>
          <View style={styles.rowLeft}>
            <MaterialIcons name="help" size={22} color="#2196F3" />
            <Text style={[styles.rowLabel, { color: textColor }]}>Help & Feedback</Text>
          </View>
          <FontAwesome name="chevron-right" size={14} color={subTextColor} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 15,
    marginBottom: 8,
    marginLeft: 5,
  },
  card: {
    borderRadius: 10,
    paddingHorizontal: 15,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  rowValue: {
    fontSize: 14,
  },
  divider: {
    height: 1,
  },
});
