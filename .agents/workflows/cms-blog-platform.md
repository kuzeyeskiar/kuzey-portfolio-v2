---
description: CMS & Blog Platform - Headless CMS entegrasyonu, MDX blog ve içerik yönetim sistemi geliştirme
---

# CMS & Blog Platform

Modern blog ve içerik yönetim sistemi oluşturma workflow'u.

## Adımlar

### 1. CMS Seçimi
- **File-based**: MDX/Markdown dosyaları (basit bloglar)
- **Headless CMS**: Sanity, Contentful, Strapi, Payload
- **Database**: Custom CMS (full kontrol)
- **Git-based**: Tina CMS, Decap CMS (eski Netlify CMS)

### 2. MDX Blog Kurulumu
// turbo
```bash
npm install @next/mdx @mdx-js/react gray-matter reading-time rehype-highlight rehype-slug remark-gfm
```

### 3. Blog Post Yapısı
```markdown
---
title: "Blog Yazı Başlığı"
description: "SEO açıklaması - 155 karakter"
date: "2024-01-15"
author: "Yazar Adı"
authorImage: "/authors/yazar.jpg"
coverImage: "/blog/cover.jpg"
tags: ["react", "nextjs", "tutorial"]
category: "Web Development"
published: true
featured: false
readingTime: "5 min"
---

# İçerik başlığı

Blog içeriği burada...
```

### 4. Blog API
```typescript
// lib/blog.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export function getAllPosts() {
  const files = fs.readdirSync(postsDirectory);
  return files
    .filter(f => f.endsWith('.mdx'))
    .map(filename => {
      const slug = filename.replace('.mdx', '');
      const filePath = path.join(postsDirectory, filename);
      const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
      return { slug, frontmatter: data, content };
    })
    .filter(post => post.frontmatter.published)
    .sort((a, b) => new Date(b.frontmatter.date) - new Date(a.frontmatter.date));
}

export function getPostBySlug(slug: string) {
  const filePath = path.join(postsDirectory, `${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
  return { slug, frontmatter: data, content };
}

export function getPostsByTag(tag: string) {
  return getAllPosts().filter(post => post.frontmatter.tags?.includes(tag));
}
```

### 5. Blog Sayfaları
- `/blog` → Post listesi (pagination, filtreleme)
- `/blog/[slug]` → Post detay
- `/blog/tags/[tag]` → Tag'e göre filtreleme
- `/blog/categories/[category]` → Kategoriye göre
- `/blog/search` → Arama sayfası

### 6. Blog UI Components
- **PostCard**: Cover image, title, excerpt, date, tags, read time
- **PostList**: Grid veya list view, infinite scroll
- **PostContent**: MDX rendered content, code highlighting
- **TableOfContents**: Heading-based otomatik TOC
- **AuthorCard**: Avatar, name, bio, social links
- **TagCloud**: Popüler tag'ler
- **RelatedPosts**: Benzer yazılar
- **ShareButtons**: Sosyal medya paylaşım
- **Comments**: Giscus veya custom comment system

### 7. SEO
```typescript
// Blog post meta tags
export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  return {
    title: `${post.frontmatter.title} | Blog`,
    description: post.frontmatter.description,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: 'article',
      publishedTime: post.frontmatter.date,
      authors: [post.frontmatter.author],
      images: [{ url: post.frontmatter.coverImage, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
```

### 8. RSS Feed & Sitemap
```typescript
// app/feed.xml/route.ts
export async function GET() {
  const posts = getAllPosts();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
      <title>Blog Adı</title>
      <link>${SITE_URL}</link>
      <description>Blog açıklaması</description>
      ${posts.map(post => `
        <item>
          <title>${post.frontmatter.title}</title>
          <link>${SITE_URL}/blog/${post.slug}</link>
          <pubDate>${new Date(post.frontmatter.date).toUTCString()}</pubDate>
          <description>${post.frontmatter.description}</description>
        </item>
      `).join('')}
    </channel>
  </rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
```

### 9. Admin Panel (Opsiyonel)
- Post CRUD arayüzü
- Rich text / MDX editor
- Media library
- Draft/Publish workflow
- Analytics dashboard
