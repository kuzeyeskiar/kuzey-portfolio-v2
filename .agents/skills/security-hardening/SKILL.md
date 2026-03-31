---
name: security-hardening
description: Web uygulama gÃ¼venliÄŸi, OWASP, XSS/CSRF korumasÄ± ve gÃ¼venlik auditlarÄ±
---

# Security Hardening Skill

## HTTP Security Headers
```typescript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: [""'self'""],
      scriptSrc: [""'self'"", ""'unsafe-inline'""],
      styleSrc: [""'self'"", ""'unsafe-inline'"", ""https://fonts.googleapis.com""],
      imgSrc: [""'self'"", ""data:"", ""https:""],
      connectSrc: [""'self'"", ""https://api.example.com""],
      fontSrc: [""'self'"", ""https://fonts.gstatic.com""],
      frameSrc: [""'none'""],
    },
  },
  crossOriginEmbedderPolicy: true,
  hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
}));
```

## XSS Prevention
```typescript
import DOMPurify from 'dompurify';

// Sanitize user input before rendering
const cleanHTML = DOMPurify.sanitize(userInput, { ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a'], ALLOWED_ATTR: ['href'] });

// React otomatik olarak XSS'e karÅŸÄ± korur, AMA:
// ASLA dangerouslySetInnerHTML kullanmayin sanitize etmeden
```

## SQL Injection Prevention
```typescript
// KÃ–TÃœ - String interpolation
// const result = await db.query('SELECT * FROM users WHERE id = ' + userId);

// Ä°YÄ° - Parameterized queries
const result = await db.query('SELECT * FROM users WHERE id = ', [userId]);

// Ä°YÄ° - ORM kullan (Prisma, Drizzle)
const user = await prisma.user.findUnique({ where: { id: userId } });
```

## Input Validation
```typescript
import { z } from 'zod';

const userSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(8).max(128).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
  name: z.string().min(2).max(100).regex(/^[a-zA-ZÄŸÃ¼ÅŸÄ±Ã¶Ã§ÄÃœÅÄ°Ã–Ã‡\s]+$/),
  age: z.number().int().min(13).max(120).optional(),
});
```

## Environment Variables
```typescript
// ASLA hardcode etme
// API keys, DB credentials, JWT secrets â†’ .env dosyasÄ±nda
// .env dosyasÄ±nÄ± ASLA commit etme â†’ .gitignore'a ekle

// Validation
const requiredEnvVars = ['DATABASE_URL', 'JWT_SECRET', 'API_KEY'];
requiredEnvVars.forEach(v => { if (!process.env[v]) throw new Error('Missing: ' + v); });
```

## Security Checklist
- [ ] HTTPS zorunlu mu?
- [ ] Security headers (helmet) aktif mi?
- [ ] Input validation her endpoint'te var mÄ±?
- [ ] SQL injection korumasÄ± (parameterized queries) var mÄ±?
- [ ] XSS korumasÄ± (sanitization) var mÄ±?
- [ ] CSRF token kullanÄ±lÄ±yor mu?
- [ ] Rate limiting uygulandÄ± mÄ±?
- [ ] Åifreler bcrypt/argon2 ile hashlenmiÅŸ mi?
- [ ] API key'ler .env'de mi (hardcode deÄŸil)?
- [ ] Dependencies gÃ¼ncel mi (npm audit)?
- [ ] Error mesajlarÄ± hassas bilgi iÃ§ermiyor mu?
- [ ] File upload validation var mÄ±?

## Referanslar
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
