---
name: authentication-system
description: JWT, OAuth 2.0, session yönetimi ve güvenli kimlik doğrulama sistemi için kapsamlı skill seti
---

# Authentication & Authorization Skill

Güvenli kimlik doğrulama ve yetkilendirme sistemleri oluşturmak için gerekli tüm bilgi ve araçlar.

## JWT (JSON Web Token)

### Token Yapısı
```
Header.Payload.Signature
eyJhbGci... . eyJzdWIi... . SflKxwRJ...
```

### JWT Implementation
```typescript
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET!;
const REFRESH_SECRET = process.env.REFRESH_SECRET!;

// Token oluşturma
function generateTokens(userId: string, role: string) {
  const accessToken = jwt.sign(
    { sub: userId, role, type: 'access' },
    JWT_SECRET,
    { expiresIn: '15m', issuer: 'myapp', audience: 'myapp-users' }
  );

  const refreshToken = jwt.sign(
    { sub: userId, type: 'refresh' },
    REFRESH_SECRET,
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
}

// Token doğrulama
function verifyAccessToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET, {
      issuer: 'myapp',
      audience: 'myapp-users',
    }) as { sub: string; role: string };
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('TOKEN_EXPIRED');
    }
    throw new Error('INVALID_TOKEN');
  }
}

// Refresh token rotation
async function refreshTokens(refreshToken: string) {
  const payload = jwt.verify(refreshToken, REFRESH_SECRET) as { sub: string };
  
  // Eski refresh token'ı blacklist'e ekle
  await blacklistToken(refreshToken);
  
  // Kullanıcı bilgilerini yeniden getir
  const user = await getUserById(payload.sub);
  if (!user) throw new Error('USER_NOT_FOUND');
  
  return generateTokens(user.id, user.role);
}
```

### Password Hashing
```typescript
// Kayıt
async function registerUser(email: string, password: string) {
  // Password strength validation
  if (!isStrongPassword(password)) {
    throw new Error('Şifre en az 8 karakter, büyük/küçük harf, rakam ve özel karakter içermelidir');
  }

  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);
  
  return await db.user.create({
    data: { email, password: hashedPassword },
  });
}

// Giriş
async function loginUser(email: string, password: string) {
  const user = await db.user.findUnique({ where: { email } });
  if (!user) throw new Error('INVALID_CREDENTIALS');

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    await incrementFailedAttempts(user.id);
    throw new Error('INVALID_CREDENTIALS');
  }

  await resetFailedAttempts(user.id);
  return generateTokens(user.id, user.role);
}

function isStrongPassword(password: string): boolean {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
}
```

## OAuth 2.0 / OIDC

### Google OAuth
```typescript
import { OAuth2Client } from 'google-auth-library';

const googleClient = new OAuth2Client({
  clientId: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/google/callback`,
});

// Authorization URL oluştur
function getGoogleAuthUrl() {
  return googleClient.generateAuthUrl({
    access_type: 'offline',
    scope: ['openid', 'email', 'profile'],
    prompt: 'consent',
  });
}

// Callback handler
async function handleGoogleCallback(code: string) {
  const { tokens } = await googleClient.getToken(code);
  const ticket = await googleClient.verifyIdToken({
    idToken: tokens.id_token!,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload()!;
  
  // Kullanıcı oluştur veya güncelle
  const user = await db.user.upsert({
    where: { email: payload.email! },
    update: { name: payload.name, avatar: payload.picture },
    create: {
      email: payload.email!,
      name: payload.name!,
      avatar: payload.picture,
      provider: 'google',
      providerId: payload.sub,
    },
  });

  return generateTokens(user.id, user.role);
}
```

### NextAuth.js Integration
```typescript
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import GitHubProvider from 'next-auth/providers/github';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '@/lib/prisma';

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const user = await loginUser(credentials.email, credentials.password);
        return user;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role as string;
      session.user.id = token.id as string;
      return session;
    },
  },
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },
  session: { strategy: 'jwt' },
});
```

## Middleware & Route Protection

### Express Middleware
```typescript
import { Request, Response, NextFunction } from 'express';

// Auth middleware
function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token gerekli' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const payload = verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (error: any) {
    if (error.message === 'TOKEN_EXPIRED') {
      return res.status(401).json({ error: 'Token süresi dolmuş', code: 'TOKEN_EXPIRED' });
    }
    return res.status(401).json({ error: 'Geçersiz token' });
  }
}

// Role-based authorization
function authorize(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Bu işlem için yetkiniz yok' });
    }
    next();
  };
}

// Kullanım
app.get('/admin/users', authenticate, authorize('admin'), getUsers);
app.put('/profile', authenticate, updateProfile);
```

### Next.js Middleware
```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard', '/profile', '/settings'];
const authRoutes = ['/auth/login', '/auth/register'];

export function middleware(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value;
  const { pathname } = request.nextUrl;

  // Protected route kontrolü
  if (protectedRoutes.some(route => pathname.startsWith(route))) {
    if (!token) {
      const loginUrl = new URL('/auth/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Giriş yapmış kullanıcı auth sayfalarına erişmesin
  if (authRoutes.some(route => pathname.startsWith(route))) {
    if (token) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*', '/auth/:path*'],
};
```

## CSRF Protection

```typescript
import csrf from 'csurf';
import cookieParser from 'cookie-parser';

// Express CSRF
app.use(cookieParser());
app.use(csrf({ cookie: { httpOnly: true, sameSite: 'strict' } }));

app.get('/api/csrf-token', (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// Double submit cookie pattern
function generateCSRFToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

function validateCSRF(req: Request): boolean {
  const cookieToken = req.cookies['csrf-token'];
  const headerToken = req.headers['x-csrf-token'];
  return cookieToken && headerToken && cookieToken === headerToken;
}
```

## Rate Limiting

```typescript
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import { createClient } from 'redis';

const redisClient = createClient({ url: process.env.REDIS_URL });

// Login rate limiting
const loginLimiter = rateLimit({
  store: new RedisStore({ sendCommand: (...args: string[]) => redisClient.sendCommand(args) }),
  windowMs: 15 * 60 * 1000, // 15 dakika
  max: 5, // 5 deneme
  message: { error: 'Çok fazla giriş denemesi. 15 dakika sonra tekrar deneyin.' },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.ip + ':' + req.body.email,
});

app.post('/api/auth/login', loginLimiter, loginHandler);

// API rate limiting
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  message: { error: 'Rate limit aşıldı' },
});

app.use('/api/', apiLimiter);
```

## Secure Cookie Management

```typescript
// Cookie ayarları
const cookieOptions = {
  httpOnly: true,           // JavaScript erişimi engelle
  secure: process.env.NODE_ENV === 'production', // Sadece HTTPS
  sameSite: 'strict' as const,  // CSRF koruması
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 gün
  path: '/',
  domain: process.env.COOKIE_DOMAIN,
};

// Token'ları cookie'ye kaydet
function setAuthCookies(res: Response, tokens: { accessToken: string; refreshToken: string }) {
  res.cookie('access_token', tokens.accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000, // 15 dakika
  });
  res.cookie('refresh_token', tokens.refreshToken, {
    ...cookieOptions,
    path: '/api/auth/refresh', // Sadece refresh endpoint'inde gönder
  });
}

// Logout
function clearAuthCookies(res: Response) {
  res.clearCookie('access_token');
  res.clearCookie('refresh_token', { path: '/api/auth/refresh' });
}
```

## Two-Factor Authentication (2FA)

```typescript
import speakeasy from 'speakeasy';
import QRCode from 'qrcode';

// 2FA setup
async function setup2FA(userId: string) {
  const secret = speakeasy.generateSecret({
    name: `MyApp (${userId})`,
    issuer: 'MyApp',
    length: 32,
  });

  // Secret'ı geçici olarak kaydet (doğrulanana kadar)
  await db.user.update({
    where: { id: userId },
    data: { twoFactorTempSecret: secret.base32 },
  });

  const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url!);
  return { qrCodeUrl, secret: secret.base32 };
}

// 2FA doğrulama
function verify2FA(token: string, secret: string): boolean {
  return speakeasy.totp.verify({
    secret,
    encoding: 'base32',
    token,
    window: 1, // ±30 saniye tolerans
  });
}
```

## Security Checklist
- [ ] Şifreler bcrypt/argon2 ile hashlenmiş mi?
- [ ] JWT secret yeterince güçlü mü (256+ bit)?
- [ ] Access token süresi kısa mı (15dk)?
- [ ] Refresh token rotation yapılıyor mu?
- [ ] CSRF koruması aktif mi?
- [ ] Rate limiting uygulandı mı?
- [ ] Cookie'ler httpOnly ve secure mi?
- [ ] Password strength validation var mı?
- [ ] Brute force koruması var mı?
- [ ] Logout'ta token invalidation yapılıyor mu?
- [ ] HTTPS zorunlu mu production'da?
- [ ] Hassas veriler loglanmıyor mu?

## Referanslar
- [OWASP Authentication Cheatsheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [JWT Best Practices](https://datatracker.ietf.org/doc/html/rfc8725)
- [NextAuth.js Docs](https://next-auth.js.org/)
