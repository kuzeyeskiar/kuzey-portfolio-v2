---
name: cms-blog-platform
description: Headless CMS entegrasyonu, MDX blog ve içerik yönetim sistemi geliştirme için kapsamlı skill seti
---

# CMS & Blog Platform Skill

Headless CMS entegrasyonları, MDX blog sistemleri ve modern içerik yönetim platformları.

## MDX Blog Sistemi

### Kurulum
```bash
npm install next-mdx-remote gray-matter reading-time rehype-highlight rehype-slug remark-gfm
```

### MDX İşleme Pipeline
```typescript
import { serialize } from 'next-mdx-remote/serialize';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import fs from 'fs';
import path from 'path';

const POSTS_DIR = path.join(process.cwd(), 'content/posts');

export async function getPostBySlug(slug: string) {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, 'utf-8');
  const { content, data } = matter(source);

  const mdxSource = await serialize(content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeHighlight, rehypeSlug],
    },
    scope: data,
  });

  return {
    source: mdxSource,
    frontmatter: {
      ...data,
      slug,
      readingTime: readingTime(content).text,
    },
  };
}

export function getAllPosts() {
  const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.mdx'));
  
  return files
    .map(file => {
      const slug = file.replace('.mdx', '');
      const source = fs.readFileSync(path.join(POSTS_DIR, file), 'utf-8');
      const { data, content } = matter(source);
      return {
        slug,
        ...data,
        readingTime: readingTime(content).text,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
```

### MDX Frontmatter Şablonu
```markdown
---
title: "Blog Post Başlığı"
description: "Kısa açıklama"
date: "2024-01-15"
author: "Yazar Adı"
tags: ["react", "nextjs", "tutorial"]
image: "/images/blog/post-cover.jpg"
published: true
---
```

## Headless CMS Entegrasyonları

### Strapi Integration
```typescript
const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

async function fetchFromStrapi(endpoint: string, params?: Record<string, string>) {
  const queryString = params ? '?' + new URLSearchParams(params).toString() : '';
  
  const response = await fetch(`${STRAPI_URL}/api${endpoint}${queryString}`, {
    headers: {
      Authorization: `Bearer ${STRAPI_TOKEN}`,
      'Content-Type': 'application/json',
    },
    next: { revalidate: 60 }, // ISR: 60 saniye
  });

  if (!response.ok) throw new Error(`Strapi error: ${response.statusText}`);
  return response.json();
}

// Tüm yazıları getir
export async function getPosts(page = 1, pageSize = 10) {
  return fetchFromStrapi('/posts', {
    'populate': '*',
    'sort': 'publishedAt:desc',
    'pagination[page]': page.toString(),
    'pagination[pageSize]': pageSize.toString(),
    'filters[published][$eq]': 'true',
  });
}
```

### Contentful Integration
```typescript
import { createClient } from 'contentful';

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

export async function getEntries(contentType: string) {
  const entries = await client.getEntries({
    content_type: contentType,
    order: ['-sys.createdAt'],
    include: 2,
  });
  return entries.items;
}

export async function getEntryBySlug(contentType: string, slug: string) {
  const entries = await client.getEntries({
    content_type: contentType,
    'fields.slug': slug,
    include: 3,
  });
  return entries.items[0];
}
```

## Blog SEO & RSS

### RSS Feed Generation
```typescript
import { Feed } from 'feed';

export function generateRSSFeed(posts: Post[]) {
  const feed = new Feed({
    title: 'Blog Adı',
    description: 'Blog açıklaması',
    id: 'https://example.com',
    link: 'https://example.com',
    language: 'tr',
    copyright: `© ${new Date().getFullYear()} Şirket Adı`,
    author: { name: 'Yazar', email: 'yazar@example.com' },
  });

  posts.forEach(post => {
    feed.addItem({
      title: post.title,
      id: `https://example.com/blog/${post.slug}`,
      link: `https://example.com/blog/${post.slug}`,
      description: post.description,
      date: new Date(post.date),
      image: post.image,
    });
  });

  return {
    rss: feed.rss2(),
    atom: feed.atom1(),
    json: feed.json1(),
  };
}
```

### Blog Sitemap
```typescript
export function generateSitemap(posts: Post[]) {
  const pages = ['', '/about', '/contact', '/blog'];
  const postUrls = posts.map(p => `/blog/${p.slug}`);
  const allUrls = [...pages, ...postUrls];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allUrls.map(url => `
  <url>
    <loc>https://example.com${url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${url === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${url === '' ? '1.0' : '0.7'}</priority>
  </url>`).join('')}
</urlset>`;
}
```

## Referanslar
- [Next.js MDX](https://nextjs.org/docs/pages/building-your-application/configuring/mdx)
- [Contentful JS SDK](https://www.contentful.com/developers/docs/javascript/)
- [Strapi Documentation](https://docs.strapi.io/)
