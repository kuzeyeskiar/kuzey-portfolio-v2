---
name: database-design
description: Veritabanı tasarımı, şema oluşturma, Prisma ORM, migration ve optimizasyon için kapsamlı skill seti
---

# Database Design & Architecture Skill

Profesyonel veritabanı tasarımı, ORM kullanımı, migration stratejileri ve performans optimizasyonu.

## Prisma ORM

### Kurulum & Yapılandırma
```bash
npm install prisma @prisma/client
npx prisma init --datasource-provider postgresql
```

### Schema Tasarımı
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id          String    @id @default(cuid())
  email       String    @unique
  name        String?
  password    String
  role        Role      @default(USER)
  avatar      String?
  posts       Post[]
  comments    Comment[]
  profile     Profile?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([email])
  @@map("users")
}

model Post {
  id          String     @id @default(cuid())
  title       String
  slug        String     @unique
  content     String     @db.Text
  excerpt     String?
  published   Boolean    @default(false)
  author      User       @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId    String
  categories  Category[]
  tags        Tag[]
  comments    Comment[]
  viewCount   Int        @default(0)
  publishedAt DateTime?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  @@index([slug])
  @@index([authorId])
  @@index([published, publishedAt])
  @@map("posts")
}

model Category {
  id    String @id @default(cuid())
  name  String @unique
  slug  String @unique
  posts Post[]
  @@map("categories")
}

model Tag {
  id    String @id @default(cuid())
  name  String @unique
  posts Post[]
  @@map("tags")
}

model Comment {
  id        String   @id @default(cuid())
  content   String
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId    String
  parent    Comment? @relation("CommentReplies", fields: [parentId], references: [id])
  parentId  String?
  replies   Comment[] @relation("CommentReplies")
  createdAt DateTime @default(now())

  @@index([postId])
  @@map("comments")
}

model Profile {
  id     String  @id @default(cuid())
  bio    String?
  website String?
  user   User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId String  @unique
  @@map("profiles")
}

enum Role {
  USER
  ADMIN
  EDITOR
}
```

### CRUD Operations
```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Create
const user = await prisma.user.create({
  data: {
    email: 'user@example.com',
    name: 'John Doe',
    password: hashedPassword,
    profile: { create: { bio: 'Developer' } },
  },
  include: { profile: true },
});

// Read with relations
const posts = await prisma.post.findMany({
  where: { published: true },
  include: {
    author: { select: { name: true, avatar: true } },
    categories: true,
    _count: { select: { comments: true } },
  },
  orderBy: { publishedAt: 'desc' },
  take: 10,
  skip: 0,
});

// Update
await prisma.post.update({
  where: { id: postId },
  data: { viewCount: { increment: 1 } },
});

// Transaction
const [post, notification] = await prisma.$transaction([
  prisma.post.create({ data: postData }),
  prisma.notification.create({ data: notifData }),
]);

// Interactive transaction
await prisma.$transaction(async (tx) => {
  const user = await tx.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error('User not found');
  await tx.post.create({ data: { ...postData, authorId: user.id } });
});
```

### Migrations
```bash
npx prisma migrate dev --name init          # Geliştirmede migration oluştur
npx prisma migrate deploy                    # Production'da uygula
npx prisma db seed                           # Seed data
npx prisma studio                            # GUI
```

## İlişki Tipleri

```
1:1  → User ↔ Profile (unique foreign key)
1:N  → User → Post[] (foreign key on Post)
M:N  → Post ↔ Tag (implicit join table)
Self → Comment → Comment[] (parent/child)
```

## Indexing Stratejileri

```sql
-- Sık sorgulanan alanlar
CREATE INDEX idx_posts_published ON posts (published, published_at DESC);
CREATE INDEX idx_posts_author ON posts (author_id);

-- Composite index (sorgu sırasına uygun)
CREATE INDEX idx_posts_search ON posts (published, author_id, published_at DESC);

-- Partial index
CREATE INDEX idx_published_posts ON posts (published_at DESC) WHERE published = true;

-- Full-text search
CREATE INDEX idx_posts_search_text ON posts USING gin(to_tsvector('turkish', title || ' ' || content));
```

## Query Optimization

```typescript
// N+1 Problem — KÖTÜ
const posts = await prisma.post.findMany();
for (const post of posts) {
  const author = await prisma.user.findUnique({ where: { id: post.authorId } }); // N+1!
}

// N+1 Solution — İYİ
const posts = await prisma.post.findMany({
  include: { author: true }, // JOIN ile tek sorgu
});

// Cursor-based pagination (offset'ten daha performanslı)
const posts = await prisma.post.findMany({
  take: 10,
  skip: 1,
  cursor: { id: lastPostId },
  orderBy: { createdAt: 'desc' },
});
```

## Referanslar
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Performance Tips](https://wiki.postgresql.org/wiki/Performance_Optimization)
