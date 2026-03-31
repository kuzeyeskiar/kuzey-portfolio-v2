---
description: State Management - Zustand, Context API, Redux Toolkit ve global state yönetimi pattern'leri
---

# State Management

Modern state management çözümleri ve pattern'leri workflow'u.

## Adımlar

### 1. State Analizi
- Hangi veriler global state'de olmalı? (auth, theme, cart, notifications)
- Hangi veriler server state? (API data → React Query/TanStack Query)
- Hangi veriler local state? (form inputs, UI toggles)
- Persistence ihtiyacı var mı? (localStorage, sessionStorage)

### 2. Zustand (Önerilen)
// turbo
```bash
npm install zustand
```

```typescript
import { create } from 'zustand';
import { persist, devtools, subscribeWithSelector } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

interface AppState {
  // Auth
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;

  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // UI
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  
  // Notifications
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      immer((set) => ({
        // Auth
        user: null,
        token: null,
        login: (user, token) => set((state) => {
          state.user = user;
          state.token = token;
        }),
        logout: () => set((state) => {
          state.user = null;
          state.token = null;
        }),

        // Theme
        theme: 'dark',
        toggleTheme: () => set((state) => {
          state.theme = state.theme === 'dark' ? 'light' : 'dark';
        }),

        // UI
        sidebarOpen: true,
        toggleSidebar: () => set((state) => {
          state.sidebarOpen = !state.sidebarOpen;
        }),

        // Notifications
        notifications: [],
        addNotification: (notification) => set((state) => {
          state.notifications.push(notification);
        }),
        removeNotification: (id) => set((state) => {
          state.notifications = state.notifications.filter(n => n.id !== id);
        }),
      })),
      { name: 'app-store', partialize: (state) => ({ theme: state.theme, token: state.token }) }
    ),
    { name: 'AppStore' }
  )
);

// Selectors
export const useUser = () => useAppStore((s) => s.user);
export const useTheme = () => useAppStore((s) => s.theme);
export const useIsAuthenticated = () => useAppStore((s) => !!s.token);
```

### 3. Slice Pattern (Büyük Projeler)
```typescript
// stores/authSlice.ts
export interface AuthSlice {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const createAuthSlice: StateCreator<AppState, [], [], AuthSlice> = (set) => ({
  user: null,
  token: null,
  login: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
});

// stores/cartSlice.ts
export const createCartSlice: StateCreator<AppState, [], [], CartSlice> = (set, get) => ({
  items: [],
  addItem: (product) => { /* ... */ },
  getTotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
});

// stores/index.ts
export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (...args) => ({
        ...createAuthSlice(...args),
        ...createCartSlice(...args),
        ...createUISlice(...args),
      }),
      { name: 'app-store' }
    )
  )
);
```

### 4. TanStack Query (Server State)
// turbo
```bash
npm install @tanstack/react-query
```

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Query keys factory
export const queryKeys = {
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters: Filters) => [...queryKeys.users.lists(), filters] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
  },
};

// Custom hooks
export function useUsers(filters: Filters) {
  return useQuery({
    queryKey: queryKeys.users.list(filters),
    queryFn: () => api.getUsers(filters),
    staleTime: 5 * 60 * 1000, // 5 min
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => api.getUser(id),
    enabled: !!id,
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
  });
}
```

### 5. Context API (Basit Projeler)
```typescript
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  colors: typeof lightColors | typeof darkColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const colors = theme === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
```

### 6. Best Practices
- Global state'i minimum tut
- Server state için TanStack Query kullan
- Derived state için selector kullan (computed values)
- State'i normalize et (ilişkisel veri için)
- Unnecessary re-render'ları önle (shallow comparison)
- DevTools ile debug et
- Persist sadece gerekli state'i
