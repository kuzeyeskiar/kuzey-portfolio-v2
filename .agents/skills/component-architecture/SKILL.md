---
name: component-architecture
description: Atomic Design, composable components ve React ileri seviye pattern'leri
---

# Component Architecture Skill

Ölçeklenebilir, bakımı kolay component mimarileri ve ileri seviye React pattern'leri.

## Atomic Design Pattern

```
atoms/          → Button, Input, Icon, Badge, Avatar
molecules/      → SearchBar, FormField, NavItem, Card
organisms/      → Header, Sidebar, HeroSection, ProductGrid
templates/      → DashboardLayout, AuthLayout, BlogLayout
pages/          → HomePage, LoginPage, DashboardPage
```

## Compound Components Pattern

```typescript
import { createContext, useContext, useState, ReactNode } from 'react';

// Context
interface AccordionContextType {
  openItems: Set<string>;
  toggle: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextType | null>(null);

function useAccordionContext() {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error('Accordion compound components must be used within Accordion');
  return ctx;
}

// Root
function Accordion({ children, multiple = false }: { children: ReactNode; multiple?: boolean }) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpenItems(prev => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

// Item
function AccordionItem({ id, children }: { id: string; children: ReactNode }) {
  const { openItems } = useAccordionContext();
  return (
    <div className={`accordion-item ${openItems.has(id) ? 'open' : ''}`} data-id={id}>
      {children}
    </div>
  );
}

// Trigger
function AccordionTrigger({ id, children }: { id: string; children: ReactNode }) {
  const { toggle, openItems } = useAccordionContext();
  return (
    <button onClick={() => toggle(id)} aria-expanded={openItems.has(id)}>
      {children}
    </button>
  );
}

// Content
function AccordionContent({ id, children }: { id: string; children: ReactNode }) {
  const { openItems } = useAccordionContext();
  if (!openItems.has(id)) return null;
  return <div className="accordion-content">{children}</div>;
}

// API
Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;

// Kullanım
<Accordion multiple>
  <Accordion.Item id="1">
    <Accordion.Trigger id="1">Başlık 1</Accordion.Trigger>
    <Accordion.Content id="1">İçerik 1</Accordion.Content>
  </Accordion.Item>
</Accordion>
```

## Render Props Pattern

```typescript
interface DataFetcherProps<T> {
  url: string;
  children: (state: { data: T | null; loading: boolean; error: string | null }) => ReactNode;
}

function DataFetcher<T>({ url, children }: DataFetcherProps<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [url]);

  return <>{children({ data, loading, error })}</>;
}

// Kullanım
<DataFetcher<User[]> url="/api/users">
  {({ data, loading, error }) => {
    if (loading) return <Skeleton />;
    if (error) return <ErrorMessage message={error} />;
    return <UserList users={data!} />;
  }}
</DataFetcher>
```

## HOC (Higher-Order Component)

```typescript
function withAuth<P extends object>(Component: React.ComponentType<P>) {
  return function AuthenticatedComponent(props: P) {
    const { user, loading } = useAuth();
    
    if (loading) return <LoadingSpinner />;
    if (!user) return <Navigate to="/login" />;
    
    return <Component {...props} />;
  };
}

const ProtectedDashboard = withAuth(Dashboard);
```

## Custom Hooks Library

```typescript
// useDebounce
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

// useLocalStorage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [stored, setStored] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });

  const setValue = (value: T | ((prev: T) => T)) => {
    const newValue = value instanceof Function ? value(stored) : value;
    setStored(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  };

  return [stored, setValue] as const;
}

// useMediaQuery
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);
  return matches;
}

// useIntersectionObserver
function useIntersectionObserver(
  ref: RefObject<HTMLElement>,
  options?: IntersectionObserverInit
) {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      options
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, options]);
  return isIntersecting;
}
```

## Dosya Yapısı Best Practices

```
src/
├── components/
│   ├── ui/              # Reusable UI primitives
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   ├── Button.module.css
│   │   │   └── index.ts
│   │   ├── Input/
│   │   └── index.ts     # Barrel export
│   ├── features/        # Feature-specific components
│   │   ├── auth/
│   │   └── dashboard/
│   └── layouts/
├── hooks/
├── lib/
├── types/
└── utils/
```

## Referanslar
- [React Patterns](https://reactpatterns.com/)
- [Atomic Design by Brad Frost](https://atomicdesign.bradfrost.com/)
- [Kent C. Dodds - Advanced React Patterns](https://kentcdodds.com/blog)
