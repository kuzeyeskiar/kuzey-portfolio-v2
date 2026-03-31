---
description: Component Architecture - Atom Design, composable component'ler ve ileri seviye React pattern'leri
---

# Component Architecture & React Patterns

İleri seviye component mimarisi ve React pattern'leri workflow'u.

## Adımlar

### 1. Atomic Design Metodolojisi
```
Atoms → Molecules → Organisms → Templates → Pages

Atoms: Button, Input, Badge, Avatar, Icon, Label
Molecules: SearchBar (Input + Button), FormField (Label + Input + Error)
Organisms: Header (Logo + Nav + SearchBar + Avatar), ProductCard
Templates: DashboardLayout, AuthLayout
Pages: HomePage, ProductPage
```

### 2. Component Yapısı
```
components/
├── ui/                    # Atoms & Molecules (reusable)
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.test.tsx
│   │   ├── Button.stories.tsx (optional)
│   │   └── index.ts
│   ├── Input/
│   ├── Card/
│   ├── Modal/
│   └── index.ts           # Barrel export
├── layout/                # Layout components
│   ├── Header/
│   ├── Footer/
│   ├── Sidebar/
│   └── Container/
├── features/              # Feature-specific organisms
│   ├── auth/
│   ├── products/
│   └── dashboard/
└── providers/             # Context providers
    ├── ThemeProvider.tsx
    └── AuthProvider.tsx
```

### 3. Compound Components Pattern
```typescript
// Kullanım
<Select value={value} onChange={setValue}>
  <Select.Trigger>
    <Select.Value placeholder="Seçiniz..." />
  </Select.Trigger>
  <Select.Content>
    <Select.Item value="option1">Seçenek 1</Select.Item>
    <Select.Item value="option2">Seçenek 2</Select.Item>
    <Select.Item value="option3">Seçenek 3</Select.Item>
  </Select.Content>
</Select>

// Implementation
const SelectContext = createContext<SelectContextType | null>(null);

function Select({ children, value, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <SelectContext.Provider value={{ value, onChange, open, setOpen }}>
      <div className="select-root">{children}</div>
    </SelectContext.Provider>
  );
}

Select.Trigger = function Trigger({ children }) { /* ... */ };
Select.Content = function Content({ children }) { /* ... */ };
Select.Item = function Item({ value, children }) { /* ... */ };
Select.Value = function Value({ placeholder }) { /* ... */ };
```

### 4. Render Props & Headless Components
```typescript
// Headless component (logic only)
function useToggle(initialState = false) {
  const [isOpen, setIsOpen] = useState(initialState);
  const toggle = () => setIsOpen(prev => !prev);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  return { isOpen, toggle, open, close };
}

// Controlled/Uncontrolled pattern
interface InputProps {
  value?: string;                    // Controlled
  defaultValue?: string;             // Uncontrolled
  onChange?: (value: string) => void;
}

function useControllable<T>({ value, defaultValue, onChange }: {
  value?: T; defaultValue?: T; onChange?: (v: T) => void;
}) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const state = isControlled ? value : internal;
  
  const setState = useCallback((next: T) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  }, [isControlled, onChange]);

  return [state, setState] as const;
}
```

### 5. Polymorphic Components
```typescript
type PolymorphicProps<E extends React.ElementType> = {
  as?: E;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<E>;

function Box<E extends React.ElementType = 'div'>({
  as,
  children,
  ...props
}: PolymorphicProps<E>) {
  const Component = as || 'div';
  return <Component {...props}>{children}</Component>;
}

// Usage
<Box as="section" className="hero">...</Box>
<Box as="a" href="/about">About</Box>
<Box as={motion.div} animate={{ opacity: 1 }}>...</Box>
```

### 6. HOC & Wrapper Patterns
```typescript
// withAuth HOC
function withAuth<P>(Component: React.ComponentType<P>) {
  return function AuthGuard(props: P) {
    const { user, loading } = useAuth();
    if (loading) return <Skeleton />;
    if (!user) return <Navigate to="/login" />;
    return <Component {...props} />;
  };
}

// Error Boundary
class ErrorBoundary extends Component<Props, State> {
  state = { hasError: false, error: null };
  
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }
  
  render() {
    if (this.state.hasError) {
      return this.props.fallback || <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

### 7. Performance Patterns
```typescript
// Memoization
const MemoizedList = memo(function List({ items }: { items: Item[] }) {
  return items.map(item => <ListItem key={item.id} item={item} />);
});

// Callback memoization
const handleClick = useCallback((id: string) => {
  deleteItem(id);
}, [deleteItem]);

// Derived state
const totalPrice = useMemo(() => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}, [items]);

// Lazy loading
const HeavyChart = lazy(() => import('./HeavyChart'));
<Suspense fallback={<ChartSkeleton />}>
  <HeavyChart data={data} />
</Suspense>
```

### 8. Custom Hooks Library
```typescript
// useLocalStorage
function useLocalStorage<T>(key: string, initialValue: T) { /* ... */ }

// useDebounce
function useDebounce<T>(value: T, delay: number): T { /* ... */ }

// useMediaQuery
function useMediaQuery(query: string): boolean { /* ... */ }

// useClickOutside
function useClickOutside(ref: RefObject<HTMLElement>, handler: () => void) { /* ... */ }

// useIntersectionObserver
function useIntersectionObserver(options?: IntersectionObserverInit) { /* ... */ }

// useCopyToClipboard
function useCopyToClipboard(): [boolean, (text: string) => void] { /* ... */ }
```
