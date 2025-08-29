import React from 'react';
import { Drawer } from 'expo-router/drawer';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, Pressable } from 'react-native';
import { useAuth } from '../(tabs)/src/state/authContext';

function CustomDrawerContent(props) {
  const { logout, user } = useAuth();

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 20, paddingTop: 48, backgroundColor: '#f2f2ff' }}>
        <Text style={{ fontWeight: '700', fontSize: 18 }}>Welcome</Text>
        <Text>{user?.username} ({user?.role})</Text>
        <Text style={{ opacity: 0.7 }}>Tenant: {user?.dbname}</Text>
      </View>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <Pressable
        onPress={logout}
        style={{ margin: 16, padding: 12, borderRadius: 10, backgroundColor: '#fee' }}>
        <Text style={{ textAlign: 'center', color: '#a00', fontWeight: '700' }}>Logout</Text>
      </Pressable>
    </View>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(p) => <CustomDrawerContent {...p} />}
      screenOptions={{
        headerTitleAlign: 'center',
      }}
    >
      <Drawer.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="take-attendance"
        options={{
          title: 'Attendance',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="checkbox-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="create-homework"
        options={{
          title: 'Homework',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="create-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
