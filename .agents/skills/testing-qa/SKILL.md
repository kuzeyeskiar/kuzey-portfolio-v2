---
name: testing-qa
description: Unit test, integration test, E2E test, ve kalite gÃ¼vence stratejileri
---

# Testing & QA Skill

## Jest + React Testing Library

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

// Component test
describe('LoginForm', () => {
  it('should show error for invalid email', async () => {
    render(<LoginForm />);
    const emailInput = screen.getByLabelText(/email/i);
    const submitBtn = screen.getByRole('button', { name: /giriÅŸ/i });

    await userEvent.type(emailInput, 'invalid');
    await userEvent.click(submitBtn);

    expect(screen.getByText(/geÃ§erli bir email/i)).toBeInTheDocument();
  });

  it('should call onSubmit with form data', async () => {
    const onSubmit = jest.fn();
    render(<LoginForm onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText(/email/i), 'test@example.com');
    await userEvent.type(screen.getByLabelText(/ÅŸifre/i), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /giriÅŸ/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ email: 'test@example.com', password: 'password123' });
    });
  });
});
```

## API Testing

```typescript
import request from 'supertest';
import { app } from '../src/app';

describe('POST /api/posts', () => {
  it('should create a post', async () => {
    const res = await request(app)
      .post('/api/posts')
      .set('Authorization', 'Bearer ' + token)
      .send({ title: 'Test Post', content: 'Content' });

    expect(res.status).toBe(201);
    expect(res.body.data).toHaveProperty('id');
    expect(res.body.data.title).toBe('Test Post');
  });

  it('should return 401 without auth', async () => {
    const res = await request(app).post('/api/posts').send({ title: 'Test' });
    expect(res.status).toBe(401);
  });

  it('should validate input', async () => {
    const res = await request(app)
      .post('/api/posts')
      .set('Authorization', 'Bearer ' + token)
      .send({ title: '' });
    expect(res.status).toBe(400);
  });
});
```

## E2E Testing (Playwright)

```typescript
import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test('should login successfully', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=""email""]', 'user@example.com');
    await page.fill('[name=""password""]', 'password123');
    await page.click('button[type=""submit""]');
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should show error for wrong credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=""email""]', 'wrong@example.com');
    await page.fill('[name=""password""]', 'wrong');
    await page.click('button[type=""submit""]');
    await expect(page.locator('.error')).toBeVisible();
  });
});
```

## Test Piramidi
```
         /  E2E  \        â†’ Az ama kritik akÄ±ÅŸlar
        / Integration \   â†’ API, DB, servis entegrasyonlarÄ±
       /   Unit Tests   \ â†’ Ã‡ok sayÄ±da, hÄ±zlÄ±, izole
```

## Referanslar
- [Testing Library](https://testing-library.com/)
- [Playwright](https://playwright.dev/)
- [Jest](https://jestjs.io/)
