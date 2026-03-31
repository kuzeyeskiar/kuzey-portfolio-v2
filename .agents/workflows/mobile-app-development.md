---
description: React Native / Expo Mobil Uygulama - Cross-platform mobil uygulama geliştirme
---

# React Native / Expo Mobil Uygulama

Cross-platform mobil uygulama geliştirme workflow'u.

## Adımlar

### 1. Proje Planlama
- Platform hedefi: iOS, Android, veya her ikisi
- Ekran listesi ve navigation yapısı
- Offline capability ihtiyacı
- Push notification ihtiyacı
- Native modül ihtiyaçları

### 2. Kurulum
// turbo
```bash
npx -y create-expo-app@latest ./ --template blank-typescript
```
// turbo
```bash
npx expo install expo-router expo-font expo-splash-screen expo-status-bar expo-image expo-linear-gradient
```

### 3. Proje Yapısı
```
app/
├── (tabs)/
│   ├── index.tsx        # Home
│   ├── explore.tsx      # Explore
│   ├── profile.tsx      # Profile
│   └── _layout.tsx      # Tab layout
├── (auth)/
│   ├── login.tsx
│   ├── register.tsx
│   └── _layout.tsx
├── [id].tsx             # Dynamic route
├── _layout.tsx          # Root layout
└── +not-found.tsx
components/
├── ui/
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   └── Avatar.tsx
├── Header.tsx
└── TabBar.tsx
hooks/
├── useAuth.ts
├── useTheme.ts
└── useApi.ts
services/
├── api.ts
├── storage.ts
└── auth.ts
constants/
├── Colors.ts
├── Layout.ts
└── Fonts.ts
```

### 4. Theming
```typescript
const Colors = {
  light: {
    text: '#11181C',
    background: '#FFFFFF',
    card: '#F8F9FA',
    primary: '#6366F1',
    secondary: '#8B5CF6',
    border: '#E5E7EB',
    muted: '#9CA3AF',
  },
  dark: {
    text: '#ECEDEE',
    background: '#0A0A0F',
    card: '#151419',
    primary: '#818CF8',
    secondary: '#A78BFA',
    border: '#27272A',
    muted: '#71717A',
  },
};
```

### 5. Navigation (Expo Router)
```typescript
// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
```

### 6. UI Components
- Reusable component library
- Platform-specific styling (iOS vs Android)
- Haptic feedback
- Animated components (Reanimated)
- Gesture handlers

### 7. State Management
```typescript
// Zustand store
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useStore = create(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
```

### 8. API Integration
```typescript
// services/api.ts
const API_BASE = process.env.EXPO_PUBLIC_API_URL;

export const api = {
  get: async (endpoint: string) => {
    const token = await getToken();
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new ApiError(res.status, await res.json());
    return res.json();
  },
  post: async (endpoint: string, data: any) => { /* ... */ },
};
```

### 9. Animations (Reanimated)
```typescript
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

const scale = useSharedValue(1);
const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ scale: withSpring(scale.value) }],
}));

// onPress
scale.value = 0.95;
setTimeout(() => scale.value = 1, 100);
```

### 10. Push Notifications
```bash
npx expo install expo-notifications expo-device
```
- Token registration
- Notification handlers
- Deep linking from notifications

### 11. App Store Hazırlığı
- App icon (1024x1024)
- Splash screen
- App Store screenshots
- Privacy policy
- EAS Build konfigürasyonu

### 12. Build & Deploy
// turbo
```bash
npx eas-cli build --platform all --profile production
npx eas-cli submit --platform all
```
