---
name: fullstack-web-app
description: Sıfırdan production-ready full-stack web uygulaması geliştirme skill seti
---

# Full-Stack Web App Skill

Next.js, Express, veritabanı, authentication ve deployment dahil tam yığın uygulama geliştirme.

## Next.js App Router Yapısı

```
app/
├── (auth)/
│   ├── login/page.tsx
│   └── register/page.tsx
├── (dashboard)/
│   ├── layout.tsx          # Auth-protected layout
│   ├── page.tsx
│   └── settings/page.tsx
├── api/
│   ├── auth/[...nextauth]/route.ts
│   ├── users/route.ts
│   └── posts/[id]/route.ts
├── layout.tsx              # Root layout
├── page.tsx                # Home page
├── globals.css
└── not-found.tsx
```

## API Route Patterns

```typescript
// app/api/posts/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const createPostSchema = z.object({
  title: z.string().min(3).max(200),
  content: z.string().min(10),
  published: z.boolean().optional(),
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where: { published: true },
      include: { author: { select: { name: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.post.count({ where: { published: true } }),
  ]);

  return NextResponse.json({
    data: posts,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const result = createPostSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.flatten() }, { status: 400 });
  }

  const post = await prisma.post.create({
    data: { ...result.data, authorId: session.user.id, slug: slugify(result.data.title) },
  });

  return NextResponse.json(post, { status: 201 });
}
```

## Server Components & Data Fetching

```typescript
// Server component - doğrudan DB erişimi
async function PostsPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <h1>Blog Posts</h1>
      <Suspense fallback={<PostsSkeleton />}>
        <PostList posts={posts} />
      </Suspense>
    </div>
  );
}

// Server Action
'use server';
async function createPost(formData: FormData) {
  const session = await auth();
  if (!session) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  await prisma.post.create({
    data: { title, content, slug: slugify(title), authorId: session.user.id },
  });

  revalidatePath('/blog');
  redirect('/blog');
}
```

## Error Handling Pattern

```typescript
// lib/errors.ts
class AppError extends Error {
  constructor(public statusCode: number, message: string, public code?: string) {
    super(message);
    this.name = 'AppError';
  }
}

// Centralized error handler
function handleApiError(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json({ error: error.message, code: error.code }, { status: error.statusCode });
  }
  if (error instanceof z.ZodError) {
    return NextResponse.json({ error: 'Validation failed', details: error.flatten() }, { status: 400 });
  }
  console.error('Unhandled error:', error);
  return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
}
```

## Environment Setup
```bash
# .env.local
DATABASE_URL="postgresql://user:pass@localhost:5432/myapp"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

## Referanslar
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma with Next.js](https://www.prisma.io/nextjs)
- [Zod Validation](https://zod.dev/)
