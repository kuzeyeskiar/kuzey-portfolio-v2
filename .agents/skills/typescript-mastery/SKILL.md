---
name: typescript-mastery
description: Ä°leri seviye TypeScript pattern'leri, generic'ler, utility type'lar ve type-safe kodlama
---

# TypeScript Mastery Skill

## Ä°leri Generic'ler

```typescript
// Constrained generics
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Generic with default
type ApiResponse<T = unknown> = { data: T; status: number; message: string; };

// Conditional types
type IsString<T> = T extends string ? true : false;
type NonNullable<T> = T extends null | undefined ? never : T;

// Mapped types
type Partial<T> = { [K in keyof T]?: T[K] };
type Required<T> = { [K in keyof T]-?: T[K] };
type Readonly<T> = { readonly [K in keyof T]: T[K] };

// Template literal types
type EventName = 'click' | 'focus' | 'blur';
type EventHandler = on; // 'onClick' | 'onFocus' | 'onBlur'
```

## Utility Types

```typescript
// Pick & Omit
type UserPublic = Pick<User, 'id' | 'name' | 'avatar'>;
type UserWithoutPassword = Omit<User, 'password'>;

// Record
type StatusMap = Record<'active' | 'inactive' | 'banned', number>;

// Extract & Exclude
type NumberOrString = Extract<string | number | boolean, string | number>; // string | number

// ReturnType & Parameters
type FnReturn = ReturnType<typeof fetchUser>; // Promise<User>
type FnParams = Parameters<typeof fetchUser>; // [id: string]

// Awaited
type ResolvedUser = Awaited<ReturnType<typeof fetchUser>>; // User
```

## Discriminated Unions

```typescript
type Result<T> =
  | { success: true; data: T }
  | { success: false; error: string };

function handleResult<T>(result: Result<T>) {
  if (result.success) {
    console.log(result.data); // TypeScript knows data exists
  } else {
    console.error(result.error); // TypeScript knows error exists
  }
}

// API response pattern
type ApiResult<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };
```

## Type Guards

```typescript
// Custom type guard
function isUser(value: unknown): value is User {
  return typeof value === 'object' && value !== null && 'id' in value && 'email' in value;
}

// Assertion function
function assertDefined<T>(value: T | undefined | null, message?: string): asserts value is T {
  if (value === undefined || value === null) throw new Error(message || 'Value is undefined');
}
```

## Strict Patterns

```typescript
// Exhaustive check
function assertNever(x: never): never {
  throw new Error('Unexpected value: ' + x);
}

type Shape = { kind: 'circle'; radius: number } | { kind: 'square'; size: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'square': return shape.size ** 2;
    default: return assertNever(shape); // Compile error if case missed
  }
}

// Branded types (nominal typing)
type UserId = string & { readonly __brand: 'UserId' };
type PostId = string & { readonly __brand: 'PostId' };

function createUserId(id: string): UserId { return id as UserId; }
// Now you can't accidentally pass UserId where PostId expected
```

## Referanslar
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Type Challenges](https://github.com/type-challenges/type-challenges)
- [Matt Pocock - Total TypeScript](https://www.totaltypescript.com/)
