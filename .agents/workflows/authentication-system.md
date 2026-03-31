---
description: Authentication & Authorization - JWT, OAuth, session yönetimi ve güvenli kimlik doğrulama sistemi
---

# Authentication & Authorization Sistemi

Production-ready kimlik doğrulama ve yetkilendirme sistemi oluşturma workflow'u.

## Adımlar

### 1. Strateji Seçimi
- **Session-based**: Geleneksel, server-side state
- **JWT (Token-based)**: Stateless, API-friendly
- **OAuth 2.0**: Third-party login (Google, GitHub, Apple)
- **Magic Link**: Email-based passwordless
- **Passkeys**: WebAuthn/FIDO2 modern yaklaşım

### 2. Kurulum
// turbo
```bash
npm install jsonwebtoken bcryptjs cookie-parser express-session passport passport-local passport-google-oauth20
```

### 3. User Model
```javascript
const userSchema = {
  id: 'UUID PRIMARY KEY',
  email: 'VARCHAR(255) UNIQUE NOT NULL',
  password_hash: 'VARCHAR(255)',
  name: 'VARCHAR(100)',
  avatar: 'TEXT',
  role: "ENUM('user', 'admin', 'moderator') DEFAULT 'user'",
  is_verified: 'BOOLEAN DEFAULT false',
  verification_token: 'VARCHAR(255)',
  reset_token: 'VARCHAR(255)',
  reset_token_expires: 'TIMESTAMPTZ',
  last_login: 'TIMESTAMPTZ',
  login_attempts: 'INT DEFAULT 0',
  locked_until: 'TIMESTAMPTZ',
  two_factor_secret: 'VARCHAR(255)',
  two_factor_enabled: 'BOOLEAN DEFAULT false',
  created_at: 'TIMESTAMPTZ DEFAULT NOW()',
  updated_at: 'TIMESTAMPTZ DEFAULT NOW()',
};
```

### 4. Password Hashing
```javascript
const bcrypt = require('bcryptjs');

// Hash password
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
};

// Verify password
const verifyPassword = async (password, hash) => {
  return bcrypt.compare(password, hash);
};

// Password validation rules
const passwordRules = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: true,
};
```

### 5. JWT Implementation
```javascript
const jwt = require('jsonwebtoken');

// Generate tokens
const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
};

const generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
};

// Auth middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Role-based authorization
const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ error: 'Insufficient permissions' });
  }
  next();
};
```

### 6. Auth Routes
```
POST /api/auth/register      → Kayıt
POST /api/auth/login          → Giriş
POST /api/auth/logout         → Çıkış
POST /api/auth/refresh        → Token yenileme
POST /api/auth/forgot-password → Şifre sıfırlama talebi
POST /api/auth/reset-password  → Şifre sıfırlama
POST /api/auth/verify-email    → Email doğrulama
GET  /api/auth/me             → Mevcut kullanıcı bilgisi
POST /api/auth/change-password → Şifre değiştirme
```

### 7. OAuth 2.0 (Google)
```javascript
const GoogleStrategy = require('passport-google-oauth20').Strategy;

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/api/auth/google/callback',
}, async (accessToken, refreshToken, profile, done) => {
  let user = await findUserByGoogleId(profile.id);
  if (!user) {
    user = await createUser({
      googleId: profile.id,
      email: profile.emails[0].value,
      name: profile.displayName,
      avatar: profile.photos[0].value,
      isVerified: true,
    });
  }
  done(null, user);
}));
```

### 8. Güvenlik Önlemleri
- Rate limiting (login: 5 deneme/15dk)
- Account lockout (5 başarısız deneme → 30dk kilitleme)
- CSRF protection
- Secure cookie flags (httpOnly, secure, sameSite)
- Input sanitization
- SQL injection prevention
- XSS prevention
- Brute force protection
- Token rotation
- Refresh token reuse detection

### 9. Email Doğrulama & Şifre Sıfırlama
- Crypto-random token generation
- Token expiration (email: 24h, reset: 1h)
- Email template'leri (Nodemailer veya SendGrid)
- Rate limiting (1 email/dakika)

### 10. İki Faktörlü Kimlik Doğrulama (2FA)
```bash
npm install speakeasy qrcode
```
- TOTP setup (Google Authenticator compatible)
- QR code generation
- Backup codes
- 2FA enforcement for admin users
