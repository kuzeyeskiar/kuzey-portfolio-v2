---
name: mobile-app-development
description: React Native / Expo ile cross-platform mobil uygulama geliÅŸtirme
---

# Mobile App Development Skill

## Expo Kurulum
```bash
npx create-expo-app@latest my-app --template blank-typescript
cd my-app && npx expo start
```

## Temel Component'ler
```typescript
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, TextInput, FlatList, SafeAreaView } from 'react-native';

function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Merhaba DÃ¼nya</Text>
        <TouchableOpacity style={styles.button} onPress={() => {}}>
          <Text style={styles.buttonText}>BaÅŸla</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e' },
  scroll: { padding: 20, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '800', color: '#fff', marginBottom: 20 },
  button: { backgroundColor: '#6366f1', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 12 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
```

## Navigation
```typescript
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#6366f1' }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

## AsyncStorage & State
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const storeData = async (key: string, value: any) => await AsyncStorage.setItem(key, JSON.stringify(value));
const getData = async (key: string) => { const v = await AsyncStorage.getItem(key); return v ? JSON.parse(v) : null; };
```

## Push Notifications (Expo)
```typescript
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

async function registerForPushNotifications() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return;
  const token = await Notifications.getExpoPushTokenAsync();
  return token.data;
}
```

## Referanslar
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
