import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { useRouter, usePathname } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

function CustomDrawerContent(props: any) {
  const router = useRouter();
  const pathname = usePathname();

  const isTabsActive = pathname === '/' || pathname === '/scan' || pathname === '/settings' || pathname === '/details';

  return (
    <View style={styles.drawerContainer}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 20 }}>
        <Text style={styles.drawerHeader}>Drawer Menus</Text>

        <DrawerItem
          label="Home Dashboard"
          icon={({ color, size }) => (
            <FontAwesome name="home" size={22} color={isTabsActive ? '#007AFF' : '#333'} />
          )}
          labelStyle={[
            styles.drawerLabel,
            isTabsActive && styles.drawerLabelActive,
          ]}
          style={[
            styles.drawerItem,
            isTabsActive && styles.drawerItemActive,
          ]}
          onPress={() => router.push('/(drawer)/(tabs)')}
        />

        <DrawerItem
          label="My Profile"
          icon={({ color, size }) => (
            <MaterialIcons name="groups" size={22} color={pathname === '/profile' ? '#007AFF' : '#333'} />
          )}
          labelStyle={[
            styles.drawerLabel,
            pathname === '/profile' && styles.drawerLabelActive,
          ]}
          style={[
            styles.drawerItem,
            pathname === '/profile' && styles.drawerItemActive,
          ]}
          onPress={() => router.push('/(drawer)/profile')}
        />
      </DrawerContentScrollView>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => router.replace('/(auth)')}
      >
        <MaterialIcons name="logout" size={22} color="#FF3B30" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          drawerStyle: { backgroundColor: '#F0F4F8' },
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{ title: 'News Feed - Fitness',
          headerStyle: { backgroundColor: '#007AFF' },
          }}
        />
        <Drawer.Screen
          name="profile"
          options={{ title: 'User Profile',
          headerStyle: { backgroundColor: '#007AFF' },
          }}

        />
        <Drawer.Screen
          name="account-details"
          options={{ headerShown: false, drawerItemStyle: { display: 'none' } }}
        />
        <Drawer.Screen
          name="logout"
          options={{ drawerItemStyle: { display: 'none' } }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
  },
  drawerHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginBottom: 5,
  },
  drawerItem: {
    borderRadius: 10,
    marginHorizontal: 10,
  },
  drawerItemActive: {
    backgroundColor: '#B3E5FC',
  },
  drawerLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  drawerLabelActive: {
    color: '#007AFF',
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF3B30',
    marginLeft: 12,
  },
});
