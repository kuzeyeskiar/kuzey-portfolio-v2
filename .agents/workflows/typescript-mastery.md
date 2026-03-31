---
description: TypeScript Mastery - İleri seviye TypeScript pattern'leri, generic'ler, utility type'lar ve type-safe kodlama
---

# TypeScript Mastery

İleri seviye TypeScript uygulama ve pattern'leri workflow'u.

## Adımlar

### 1. Proje Konfigürasyonu
```json
// tsconfig.json - Strict mode
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "exactOptionalPropertyTypes": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "paths": { "@/*": ["./src/*"] }
  }
}
```

### 2. Type System Fundamentals
```typescript
// Discriminated Unions
type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

// Template Literal Types
type EventName = `on${Capitalize<'click' | 'focus' | 'blur'>}`;
// "onClick" | "onFocus" | "onBlur"

// Branded Types
type UserId = string & { __brand: 'UserId' };
type OrderId = string & { __brand: 'OrderId' };
const createUserId = (id: string): UserId => id as UserId;

// Conditional Types
type IsArray<T> = T extends any[] ? true : false;
type ExtractPromise<T> = T extends Promise<infer U> ? U : T;
```

### 3. Generic Patterns
```typescript
// Generic constraints
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Generic factory
function createStore<T>(initialState: T) {
  let state = initialState;
  return {
    getState: (): T => state,
    setState: (newState: Partial<T>) => { state = { ...state, ...newState }; },
    subscribe: (listener: (state: T) => void) => { /* ... */ },
  };
}

// Generic API response
interface ApiResponse<T> {
  data: T;
  meta: { total: number; page: number; limit: number };
  status: number;
}

async function fetchApi<T>(url: string): Promise<ApiResponse<T>> {
  const res = await fetch(url);
  return res.json();
}
```

### 4. Utility Types
```typescript
// Built-in utilities
type Partial<T>        // Tüm property'ler optional
type Required<T>       // Tüm property'ler required
type Readonly<T>       // Tüm property'ler readonly
type Pick<T, K>        // Belirli key'leri seç
type Omit<T, K>        // Belirli key'leri çıkar
type Record<K, V>      // Key-value map
type Exclude<T, U>     // T'den U'yu çıkar
type Extract<T, U>     // T ve U kesişimi
type NonNullable<T>    // null/undefined çıkar
type ReturnType<T>     // Fonksiyon dönüş tipi
type Parameters<T>     // Fonksiyon parametre tipleri
type Awaited<T>        // Promise unwrap

// Custom utilities
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

type Nullable<T> = T | null;

type ValueOf<T> = T[keyof T];
```

### 5. Zod Schema Validation
```typescript
import { z } from 'zod';

const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(2).max(100),
  role: z.enum(['user', 'admin', 'moderator']),
  age: z.number().int().min(13).max(120).optional(),
  preferences: z.object({
    theme: z.enum(['light', 'dark']).default('dark'),
    notifications: z.boolean().default(true),
  }),
  createdAt: z.string().datetime(),
});

// Infer type from schema
type User = z.infer<typeof UserSchema>;

// Validation
const result = UserSchema.safeParse(data);
if (result.success) {
  // result.data is fully typed
} else {
  // result.error contains validation errors
}
```

### 6. Type-Safe API Client
```typescript
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RouteDefinition {
  params?: Record<string, string>;
  body?: unknown;
  response: unknown;
}

interface ApiRoutes {
  'GET /users': { response: User[] };
  'GET /users/:id': { params: { id: string }; response: User };
  'POST /users': { body: CreateUserDto; response: User };
  'PUT /users/:id': { params: { id: string }; body: UpdateUserDto; response: User };
  'DELETE /users/:id': { params: { id: string }; response: void };
}

async function apiCall<R extends keyof ApiRoutes>(
  route: R,
  options?: Omit<ApiRoutes[R], 'response'>
): Promise<ApiRoutes[R]['response']> {
  // Implementation
}

// Fully typed!
const users = await apiCall('GET /users');
const user = await apiCall('GET /users/:id', { params: { id: '123' } });
```

### 7. Error Handling Patterns
```typescript
// Custom error classes
class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number = 500,
    public readonly details?: Record<string, unknown>
  ) {
    super(message);
    this.name = this.constructor.name;
  }
}

class NotFoundError extends AppError {
  constructor(resource: string, id: string) {
    super(`${resource} with id ${id} not found`, 'NOT_FOUND', 404);
  }
}

class ValidationError extends AppError {
  constructor(errors: Array<{ field: string; message: string }>) {
    super('Validation failed', 'VALIDATION_ERROR', 422, { errors });
  }
}

// Result type
type Result<T, E extends AppError = AppError> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function ok<T>(value: T): Result<T> { return { ok: true, value }; }
function err<E extends AppError>(error: E): Result<never, E> { return { ok: false, error }; }
```

### 8. Type Guards & Assertions
```typescript
// Type guards
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'email' in value
  );
}

// Assertion functions
function assertDefined<T>(value: T | null | undefined, name: string): asserts value is T {
  if (value == null) {
    throw new Error(`Expected ${name} to be defined`);
  }
}
```
