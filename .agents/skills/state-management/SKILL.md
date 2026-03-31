---
name: state-management
description: Zustand, Context API, Redux Toolkit ve global state yÃ¶netimi pattern'leri
---

# State Management Skill

## Zustand (Ã–nerilen)

```typescript
import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

interface AppState {
  user: User | null;
  theme: 'light' | 'dark';
  notifications: Notification[];
  setUser: (user: User | null) => void;
  toggleTheme: () => void;
  addNotification: (n: Notification) => void;
  removeNotification: (id: string) => void;
}

const useAppStore = create<AppState>()(
  devtools(
    persist(
      immer((set) => ({
        user: null,
        theme: 'dark',
        notifications: [],
        setUser: (user) => set({ user }),
        toggleTheme: () => set((state) => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; }),
        addNotification: (n) => set((state) => { state.notifications.push(n); }),
        removeNotification: (id) => set((state) => { state.notifications = state.notifications.filter(n => n.id !== id); }),
      })),
      { name: 'app-storage', partialize: (state) => ({ theme: state.theme }) }
    )
  )
);

// Selectors (prevent unnecessary re-renders)
const useUser = () => useAppStore((s) => s.user);
const useTheme = () => useAppStore((s) => s.theme);
```

## React Context (Basit state iÃ§in)

```typescript
import { createContext, useContext, useReducer, ReactNode } from 'react';

type Action = { type: 'SET_LOADING'; payload: boolean } | { type: 'SET_ERROR'; payload: string | null } | { type: 'SET_DATA'; payload: any };

interface State { data: any; loading: boolean; error: string | null; }

const initialState: State = { data: null, loading: false, error: null };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_ERROR': return { ...state, error: action.payload, loading: false };
    case 'SET_DATA': return { ...state, data: action.payload, loading: false, error: null };
    default: return state;
  }
}

const AppContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
```

## Server State (TanStack Query)

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

function usePosts() {
  return useQuery({
    queryKey: ['posts'],
    queryFn: () => fetch('/api/posts').then(r => r.json()),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
}

function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePostInput) => fetch('/api/posts', { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } }).then(r => r.json()),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  });
}
```

## Ne Zaman Hangisini Kullan?
| Durum | AraÃ§ |
|-------|------|
| Server state (API data) | TanStack Query |
| Global UI state | Zustand |
| Basit local state | useState |
| Complex local state | useReducer |
| Theme/Auth context | React Context |
| Form state | React Hook Form |

## Referanslar
- [Zustand](https://zustand-demo.pmnd.rs/)
- [TanStack Query](https://tanstack.com/query)
