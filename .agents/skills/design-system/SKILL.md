---
name: design-system
description: Kapsamlı UI/UX design system ve component library oluşturma skill seti
---

# Design System Skill

Scalable design system oluşturma, design token'lar, component library ve documentation.

## Design Tokens

```css
:root {
  /* Spacing Scale (4px base) */
  --space-0: 0;
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-10: 2.5rem;  /* 40px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */
  --space-20: 5rem;    /* 80px */
  --space-24: 6rem;    /* 96px */

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.04);
  --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.16), 0 8px 16px rgba(0, 0, 0, 0.04);

  /* Transitions */
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 400ms;

  /* Z-Index Scale */
  --z-dropdown: 1000;
  --z-sticky: 1020;
  --z-fixed: 1030;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-popover: 1060;
  --z-tooltip: 1070;
  --z-toast: 1080;
}
```

## Core Components

### Button System
```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.5;
  border: 2px solid transparent;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-default);
  text-decoration: none;
  white-space: nowrap;
}

.btn:focus-visible { outline: 3px solid var(--primary-400); outline-offset: 2px; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; pointer-events: none; }

/* Variants */
.btn-primary { background: var(--primary-500); color: white; }
.btn-primary:hover { background: var(--primary-600); transform: translateY(-1px); box-shadow: var(--shadow-md); }

.btn-secondary { background: transparent; border-color: var(--primary-500); color: var(--primary-500); }
.btn-secondary:hover { background: var(--primary-50); }

.btn-ghost { background: transparent; color: var(--neutral-600); }
.btn-ghost:hover { background: var(--neutral-100); }

.btn-danger { background: var(--error); color: white; }

/* Sizes */
.btn-sm { padding: var(--space-1) var(--space-3); font-size: 0.75rem; }
.btn-lg { padding: var(--space-3) var(--space-6); font-size: 1rem; }

/* Loading */
.btn-loading { pointer-events: none; }
.btn-loading::after {
  content: '';
  width: 16px; height: 16px;
  border: 2px solid transparent;
  border-top-color: currentColor;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
```

### Input System
```css
.input-group { display: flex; flex-direction: column; gap: var(--space-1); }

.input-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--neutral-700);
}

.input {
  padding: var(--space-2) var(--space-3);
  font-size: 0.875rem;
  border: 1.5px solid var(--neutral-300);
  border-radius: var(--radius-md);
  background: white;
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast);
}

.input:focus { border-color: var(--primary-500); box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15); outline: none; }
.input:invalid, .input-error { border-color: var(--error); }
.input:disabled { background: var(--neutral-100); color: var(--neutral-400); }

.input-hint { font-size: 0.75rem; color: var(--neutral-500); }
.input-error-msg { font-size: 0.75rem; color: var(--error); }
```

### Card System
```css
.card {
  background: white;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: all var(--duration-normal) var(--ease-default);
}

.card-interactive:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--primary-200);
}

.card-header { padding: var(--space-6) var(--space-6) 0; }
.card-body { padding: var(--space-4) var(--space-6); }
.card-footer {
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--neutral-100);
  background: var(--neutral-50);
}

/* Glass variant */
.card-glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

### Toast/Notification
```css
.toast-container {
  position: fixed;
  top: var(--space-4);
  right: var(--space-4);
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.toast {
  min-width: 300px;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  animation: slideInRight 0.3s var(--ease-out);
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.toast-success { background: #ecfdf5; border-left: 4px solid var(--success); }
.toast-error { background: #fef2f2; border-left: 4px solid var(--error); }
.toast-warning { background: #fffbeb; border-left: 4px solid var(--warning); }
.toast-info { background: #eff6ff; border-left: 4px solid var(--info); }

@keyframes slideInRight {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
```

## Dark Mode

```css
[data-theme="dark"] {
  --neutral-50: hsl(220, 18%, 13%);
  --neutral-100: hsl(220, 15%, 18%);
  --neutral-200: hsl(220, 12%, 24%);
  --neutral-700: hsl(220, 8%, 75%);
  --neutral-800: hsl(220, 6%, 85%);
  --neutral-900: hsl(220, 5%, 95%);
  
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.4);
}

[data-theme="dark"] .card {
  background: var(--neutral-100);
  border-color: var(--neutral-200);
}

[data-theme="dark"] .input {
  background: var(--neutral-100);
  border-color: var(--neutral-200);
  color: var(--neutral-800);
}
```

```javascript
// Theme toggle
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

// System preference detection
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.setAttribute('data-theme', localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light'));
```

## Referanslar
- [Material Design 3](https://m3.material.io/)
- [Radix UI Primitives](https://www.radix-ui.com/)
- [shadcn/ui](https://ui.shadcn.com/)
