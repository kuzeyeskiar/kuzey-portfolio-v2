---
name: seo-optimization
description: Teknik SEO, sayfa hÄ±zÄ±, meta taglar, schema markup ve arama motoru optimizasyonu
---

# SEO Optimization Skill

## Meta Tags
```html
<head>
  <title>Sayfa BaÅŸlÄ±ÄŸÄ± | Marka AdÄ±</title>
  <meta name=""description"" content=""155 karakterlik aÃ§Ä±klama"" />
  <meta name=""robots"" content=""index, follow"" />
  <link rel=""canonical"" href=""https://example.com/page"" />

  <!-- Open Graph -->
  <meta property=""og:title"" content=""Sayfa BaÅŸlÄ±ÄŸÄ±"" />
  <meta property=""og:description"" content=""AÃ§Ä±klama"" />
  <meta property=""og:image"" content=""https://example.com/og-image.jpg"" />
  <meta property=""og:url"" content=""https://example.com/page"" />
  <meta property=""og:type"" content=""website"" />

  <!-- Twitter -->
  <meta name=""twitter:card"" content=""summary_large_image"" />
  <meta name=""twitter:title"" content=""Sayfa BaÅŸlÄ±ÄŸÄ±"" />
  <meta name=""twitter:description"" content=""AÃ§Ä±klama"" />
  <meta name=""twitter:image"" content=""https://example.com/twitter-image.jpg"" />
</head>
```

## Next.js Metadata API
```typescript
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Site AdÄ±', template: '%s | Site AdÄ±' },
  description: 'Site aÃ§Ä±klamasÄ±',
  openGraph: { title: 'Site AdÄ±', description: 'AÃ§Ä±klama', url: 'https://example.com', siteName: 'Site AdÄ±', locale: 'tr_TR', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Site AdÄ±' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: 'https://example.com' },
};
```

## Schema.org Structured Data
```html
<script type=""application/ld+json"">
{
  ""@context"": ""https://schema.org"",
  ""@type"": ""Organization"",
  ""name"": ""Åirket AdÄ±"",
  ""url"": ""https://example.com"",
  ""logo"": ""https://example.com/logo.png"",
  ""contactPoint"": { ""@type"": ""ContactPoint"", ""telephone"": ""+90-555-123-4567"", ""contactType"": ""customer service"" },
  ""sameAs"": [""https://twitter.com/example"", ""https://linkedin.com/company/example""]
}
</script>
```

## Technical SEO Checklist
- [ ] Title tag her sayfada benzersiz mi (50-60 karakter)?
- [ ] Meta description her sayfada var mÄ± (120-155 karakter)?
- [ ] H1 her sayfada tek ve benzersiz mi?
- [ ] Canonical URL'ler doÄŸru mu?
- [ ] XML Sitemap oluÅŸturulmuÅŸ mu?
- [ ] robots.txt yapÄ±landÄ±rÄ±lmÄ±ÅŸ mÄ±?
- [ ] Sayfa hÄ±zÄ± 3 saniyenin altÄ±nda mÄ±?
- [ ] Mobile-friendly mi?
- [ ] HTTPS kullanÄ±lÄ±yor mu?
- [ ] Schema markup eklenmiÅŸ mi?
- [ ] Alt text tÃ¼m gÃ¶rsellerde var mÄ±?
- [ ] Internal linking stratejisi var mÄ±?
- [ ] 404 sayfasÄ± Ã¶zelleÅŸtirilmiÅŸ mi?
- [ ] Redirect'ler (301) doÄŸru mu?

## Referanslar
- [Google Search Central](https://developers.google.com/search)
- [Schema.org](https://schema.org/)
- [Ahrefs SEO Guide](https://ahrefs.com/blog/seo-basics/)
