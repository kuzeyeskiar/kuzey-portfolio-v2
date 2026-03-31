---
description: Database Design & Architecture - Veritabanı tasarımı, şema oluşturma, migration ve optimizasyon
---

# Database Design & Architecture

Profesyonel veritabanı tasarımı ve implementasyon workflow'u.

## Adımlar

### 1. Gereksinim Analizi
- Veri modelini tanımla (entity'ler ve ilişkiler)
- Read/Write pattern'larını belirle
- Veri hacmi ve büyüme tahminleri
- Consistency vs Availability tercihi (CAP theorem)
- Veritabanı türü seçimi: SQL (PostgreSQL, MySQL) vs NoSQL (MongoDB, Redis)

### 2. ER Diyagramı
- Entity'leri tanımla
- İlişkileri çiz (1:1, 1:N, N:M)
- Attribute'ları belirle (PK, FK, required, unique, default)
- Mermaid ile ER diyagramı oluştur

### 3. Schema Tasarımı (SQL)
```sql
-- Naming conventions
-- Tablo: snake_case, çoğul (users, products, order_items)
-- Kolon: snake_case (first_name, created_at, is_active)
-- PK: id (auto-increment veya UUID)
-- FK: {table_singular}_id (user_id, product_id)
-- Index: idx_{table}_{column}
-- Unique: uq_{table}_{column}

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  avatar_url TEXT,
  role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin', 'moderator')),
  is_active BOOLEAN DEFAULT true,
  email_verified_at TIMESTAMPTZ,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

### 4. ORM/Prisma Schema
```prisma
model User {
  id            String    @id @default(uuid())
  email         String    @unique
  passwordHash  String    @map("password_hash")
  firstName     String    @map("first_name")
  lastName      String    @map("last_name")
  role          Role      @default(USER)
  isActive      Boolean   @default(true) @map("is_active")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
  
  posts         Post[]
  comments      Comment[]
  
  @@map("users")
}
```

### 5. Migration Stratejisi
// turbo
```bash
npx prisma migrate dev --name init
```
- Her schema değişikliği için migration oluştur
- Rollback planı hazırla
- Seed data scriptleri yaz
- Destructive migration'lar için uyarı

### 6. Indexing Stratejisi
- WHERE koşullarında sık kullanılan kolonlara index
- JOIN kolonlarına index (FK'lar)
- Composite index'ler (sıralama önemli)
- Partial index'ler (WHERE koşullu)
- EXPLAIN ANALYZE ile sorgu planı kontrolü

### 7. Query Optimizasyonu
- N+1 problem çözümü (eager loading)
- Pagination stratejisi (offset vs cursor-based)
- Denormalizasyon kararları
- Materialized view'lar
- Query caching (Redis)

### 8. Data Integrity
- Foreign key constraints
- CHECK constraints
- UNIQUE constraints
- NOT NULL constraints
- DEFAULT values
- Trigger'lar (audit log, updated_at)

### 9. Backup & Recovery
- Automated backup stratejisi
- Point-in-time recovery
- Backup test prosedürü
- Disaster recovery planı

### 10. Monitoring
- Slow query logging
- Connection pool monitoring
- Disk usage tracking
- Deadlock detection
