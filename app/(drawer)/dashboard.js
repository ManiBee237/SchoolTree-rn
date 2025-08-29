import React from 'react';
import { View, ScrollView, ImageBackground, Image, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuth } from '../(tabs)/src/state/authContext';
import TimetableWidget from '../(tabs)/src/widgets/TimetableWidget';
import MessagesWidget from '../(tabs)/src/widgets/MessagesWidget';
import FeesWidget from '../(tabs)/src/widgets/FeesWidget';
//import { ImageBackground } from 'react-native';
//import profileImage from '../../assets/images/profile.png'; // ✅ Local profile image
//import bg from '../../assets/images/bg.png';
//import bg from '../../assets/images/bg.jpg'; // ✅ Local background image

export default function Dashboard() {
  const router = useRouter();
  const { logout } = useAuth();
  

  return (
    <View style={{ flex: 1, backgroundColor: '#F5EFFF', overflow: 'hidden' }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 , gap: 12 , top: 12}}>
        <View style={{backgroundColor: '#ffffffff', borderRadius: 12, padding: 16 }}>
        {/* Title */}

        {/*
        <Text variant="headlineMedium" style={{ fontWeight: '700', textAlign: 'center', marginBottom: 12, color: '#000000ff' }}>
          Student Progress
        </Text>
        */}
        
        {/* Student Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
          <Image
            source={{ uri: 'https://placehold.co/120x120' }} // ✅ Works now
            style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: '#a5a5a5ff'  }}
          />
          <View style={{ marginLeft: 16 }}>
            <Text variant="headlineSmall" style={{ fontWeight: '700', color: '#717e8cff' }}>Mani Bharathi</Text>
            <Text style={{ color: '#7f7f7fff', marginTop: 2 }}>BSC AIML B II year</Text>
            <Text style={{ color: '#7f7f7fff', marginTop: 2 }}>Student ID: RA2431022020112</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <Text variant="titleLarge" style={{ fontWeight: '700', marginBottom: 12 }}>Quick Actions</Text>
      <View style={{ flexDirection: 'row', gap: 16, marginBottom: 20 }}>
        <Button
          mode="contained"
            onPress={() => router.push('/(drawer)/create-homework')}
            style={{ flex: 1, borderRadius: 14, paddingVertical: 6, backgroundColor: '#b7aafaff' }}
            textColor="#fff"
            labelStyle={{ fontSize: 16, fontWeight: '600' }}
          >
            Homework
          </Button>

          <Button
            mode="contained"
            onPress={() => router.push('/(drawer)/take-attendance')}
            style={{ flex: 1, borderRadius: 14, paddingVertical: 6, backgroundColor: '#b7aafaff' }}
            textColor="#fff"
            labelStyle={{ fontSize: 16, fontWeight: '600' }}
          >
            Attendance
          </Button>
        </View>

        {/* Recent Updates */}
        <View style={{ gap: 12 }}>
          <Text variant="titleLarge" style={{ fontWeight: '700', marginBottom: 12 }}>Recent Updates</Text>
          <TimetableWidget />
          <MessagesWidget />
          <FeesWidget />
        </View>
        
      </ScrollView>
      
    </View>
  );
}
const styles = StyleSheet.create({
  bg: {
    flex: 1,
    resizeMode: 'cover'
  },
  container: {
    padding: 16
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  sub: {
    color: '#555'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
});