---
description: Testing & QA - Unit test, integration test, E2E test, ve kalite güvence stratejileri
---

# Testing & Quality Assurance

Kapsamlı test stratejisi ve kalite güvence workflow'u.

## Adımlar

### 1. Test Stratejisi Planlama
- Test piramidi: Unit > Integration > E2E
- Code coverage hedefi (%80+)
- Critical path belirleme
- Test ortamı konfigürasyonu

### 2. Unit Test Kurulumu
// turbo
```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

### 3. Unit Test Yazma
```javascript
// Utils test
describe('formatCurrency', () => {
  it('should format number to currency string', () => {
    expect(formatCurrency(1234.56)).toBe('₺1,234.56');
  });

  it('should handle zero', () => {
    expect(formatCurrency(0)).toBe('₺0.00');
  });

  it('should handle negative numbers', () => {
    expect(formatCurrency(-100)).toBe('-₺100.00');
  });
});

// Component test
describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    await userEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when loading', () => {
    render(<Button loading>Submit</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
```

### 4. Integration Test
```javascript
// API integration test
describe('POST /api/users', () => {
  it('creates a new user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ email: 'test@example.com', password: 'Str0ng!Pass' })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.email).toBe('test@example.com');
  });

  it('rejects duplicate email', async () => {
    await request(app)
      .post('/api/users')
      .send({ email: 'test@example.com', password: 'Str0ng!Pass' })
      .expect(409);
  });

  it('validates required fields', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({})
      .expect(422);

    expect(response.body.errors).toContainEqual(
      expect.objectContaining({ field: 'email' })
    );
  });
});
```

### 5. E2E Test (Playwright)
// turbo
```bash
npm install --save-dev @playwright/test
npx playwright install
```
```javascript
// e2e/login.spec.ts
test.describe('Login Flow', () => {
  test('successful login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]', 'user@example.com');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1')).toContainText('Welcome');
  });

  test('shows error for invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]', 'wrong@example.com');
    await page.fill('[name="password"]', 'wrongpass');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
});
```

### 6. Visual Regression Testing
```javascript
// Playwright visual comparison
test('homepage visual', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('homepage.png', {
    maxDiffPixelRatio: 0.01,
  });
});
```

### 7. Accessibility Testing
```javascript
// axe-core integration
import { injectAxe, checkA11y } from 'axe-playwright';

test('homepage accessibility', async ({ page }) => {
  await page.goto('/');
  await injectAxe(page);
  await checkA11y(page, null, {
    detailedReport: true,
    detailedReportOptions: { html: true },
  });
});
```

### 8. Mock & Fixture
```javascript
// API mocking
jest.mock('../services/api', () => ({
  fetchUsers: jest.fn().mockResolvedValue([
    { id: 1, name: 'Test User', email: 'test@example.com' },
  ]),
}));

// MSW (Mock Service Worker)
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/api/users', (req, res, ctx) => {
    return res(ctx.json([{ id: 1, name: 'Test User' }]));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

### 9. Test Çalıştırma
// turbo
```bash
npm test -- --coverage --watchAll=false
```

### 10. CI/CD Entegrasyonu
```yaml
# GitHub Actions
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm test -- --coverage
      - run: npx playwright test
```
