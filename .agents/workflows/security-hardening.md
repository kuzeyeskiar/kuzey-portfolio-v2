---
description: Security Hardening - Web uygulama güvenliği, OWASP, XSS/CSRF koruması ve güvenlik auditları
---

# Web Security Hardening

Web uygulamalarında güvenlik sertleştirme ve OWASP uyum workflow'u.

## Adımlar

### 1. OWASP Top 10 Kontrol
1. **Injection** (SQL, NoSQL, OS, LDAP)
2. **Broken Authentication**
3. **Sensitive Data Exposure**
4. **XML External Entities (XXE)**
5. **Broken Access Control**
6. **Security Misconfiguration**
7. **Cross-Site Scripting (XSS)**
8. **Insecure Deserialization**
9. **Using Components with Known Vulnerabilities**
10. **Insufficient Logging & Monitoring**

### 2. HTTP Security Headers
```javascript
// helmet.js ile otomatik
const helmet = require('helmet');
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.example.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://api.example.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      frameSrc: ["'none'"],
    },
  },
  crossOriginEmbedderPolicy: true,
  crossOriginOpenerPolicy: true,
  crossOriginResourcePolicy: { policy: "same-site" },
  hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
}));
```

### 3. XSS Koruması
```javascript
// Input sanitization
const DOMPurify = require('isomorphic-dompurify');
const cleanHTML = DOMPurify.sanitize(userInput);

// Output encoding
const escapeHtml = (str) => str
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');

// React otomatik olarak escape eder
// ❌ Tehlikeli: dangerouslySetInnerHTML
// ✅ Güvenli: {variable}
```

### 4. CSRF Koruması
```javascript
// CSRF token
const csrf = require('csurf');
app.use(csrf({ cookie: { httpOnly: true, secure: true, sameSite: 'strict' } }));

// SameSite cookie
res.cookie('session', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  maxAge: 3600000,
  path: '/',
});
```

### 5. SQL Injection Koruması
```javascript
// ✅ Parameterized queries
const result = await db.query('SELECT * FROM users WHERE id = $1', [userId]);

// ✅ ORM kullan (Prisma, Sequelize)
const user = await prisma.user.findUnique({ where: { id: userId } });

// ❌ ASLA string concatenation
// const result = await db.query(`SELECT * FROM users WHERE id = ${userId}`);
```

### 6. Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

// Genel rate limit
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 dakika
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
}));

// Auth rate limit (daha sıkı)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true,
});
app.use('/api/auth/login', authLimiter);
```

### 7. Dependency Security
// turbo
```bash
npm audit
```
```bash
npm audit fix
npx -y snyk test
```

### 8. Data Encryption
```javascript
const crypto = require('crypto');

// Encrypt
function encrypt(text, key) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  return `${iv.toString('hex')}:${authTag}:${encrypted}`;
}

// Decrypt
function decrypt(encryptedText, key) {
  const [ivHex, authTagHex, encrypted] = encryptedText.split(':');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}
```

### 9. Logging & Monitoring
```javascript
// Security event logging
const securityLogger = {
  loginAttempt: (email, success, ip) => {
    logger.info({ event: 'LOGIN_ATTEMPT', email, success, ip, timestamp: new Date() });
  },
  accessDenied: (userId, resource, ip) => {
    logger.warn({ event: 'ACCESS_DENIED', userId, resource, ip, timestamp: new Date() });
  },
  suspiciousActivity: (details) => {
    logger.error({ event: 'SUSPICIOUS', ...details, timestamp: new Date() });
  },
};
```

### 10. Security Checklist
- [ ] HTTPS everywhere
- [ ] Security headers (helmet)
- [ ] XSS prevention
- [ ] CSRF protection
- [ ] SQL injection prevention
- [ ] Rate limiting
- [ ] Input validation & sanitization
- [ ] Secure cookies (httpOnly, secure, sameSite)
- [ ] Password hashing (bcrypt, 12+ rounds)
- [ ] JWT secure storage & rotation
- [ ] Dependency audit clean
- [ ] Error messages don't leak info
- [ ] File upload validation
- [ ] CORS properly configured
- [ ] Logging & monitoring active
