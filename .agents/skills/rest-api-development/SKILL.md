---
name: rest-api-development
description: Node.js/Express veya Next.js API Routes ile profesyonel REST API tasarlama ve geliÅŸtirme
---

# REST API Development Skill

## API Design Ä°lkeleri
```
GET    /api/posts          â†’ List posts (paginated)
GET    /api/posts/:id      â†’ Get single post
POST   /api/posts          â†’ Create post
PUT    /api/posts/:id      â†’ Full update
PATCH  /api/posts/:id      â†’ Partial update
DELETE /api/posts/:id      â†’ Delete post

GET    /api/posts/:id/comments  â†’ Nested resource
```

## Express.js API
```typescript
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { z } from 'zod';

const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json({ limit: '10mb' }));

// Validation middleware
function validate(schema: z.ZodSchema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: 'Validation failed', details: result.error.flatten() });
    req.body = result.data;
    next();
  };
}

// Async handler wrapper
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Routes
app.get('/api/posts', asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = Math.min(parseInt(req.query.limit) || 10, 100);
  const { sort = 'createdAt', order = 'desc' } = req.query;

  const [posts, total] = await Promise.all([
    prisma.post.findMany({ skip: (page - 1) * limit, take: limit, orderBy: { [sort]: order } }),
    prisma.post.count(),
  ]);

  res.json({
    data: posts,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.statusCode || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error', ...(process.env.NODE_ENV === 'development' && { stack: err.stack }) });
});
```

## Response Format
```json
{
  "data": [...],
  "meta": { "page": 1, "limit": 10, "total": 100, "totalPages": 10 },
  "links": { "self": "/api/posts?page=1", "next": "/api/posts?page=2", "prev": null }
}
```

## Status Codes
```
200 OK            â†’ Successful GET/PUT/PATCH
201 Created       â†’ Successful POST
204 No Content    â†’ Successful DELETE
400 Bad Request   â†’ Validation error
401 Unauthorized  â†’ Missing/invalid auth
403 Forbidden     â†’ Insufficient permissions
404 Not Found     â†’ Resource not found
409 Conflict      â†’ Duplicate resource
422 Unprocessable â†’ Business logic error
429 Too Many      â†’ Rate limit exceeded
500 Server Error  â†’ Unhandled error
```

## Referanslar
- [REST API Design Best Practices](https://restfulapi.net/)
- [HTTP Status Codes](https://httpstatuses.com/)
