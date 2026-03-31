---
name: web-scraping-automation
description: Puppeteer, Playwright ile web scraping, otomasyon ve veri Ã§ekme
---

# Web Scraping & Automation Skill

## Playwright

```typescript
import { chromium } from 'playwright';

async function scrapeProducts(url: string) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  await page.goto(url, { waitUntil: 'networkidle' });
  
  // Wait for content
  await page.waitForSelector('.product-card');
  
  // Extract data
  const products = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.product-card')).map(card => ({
      name: card.querySelector('.product-name')?.textContent?.trim(),
      price: card.querySelector('.product-price')?.textContent?.trim(),
      image: card.querySelector('img')?.src,
      link: card.querySelector('a')?.href,
    }));
  });

  await browser.close();
  return products;
}
```

## Puppeteer

```typescript
import puppeteer from 'puppeteer';

async function screenshotPage(url: string, outputPath: string) {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto(url, { waitUntil: 'networkidle2' });
  await page.screenshot({ path: outputPath, fullPage: true });
  await browser.close();
}

async function generatePDF(url: string, outputPath: string) {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle2' });
  await page.pdf({ path: outputPath, format: 'A4', printBackground: true });
  await browser.close();
}
```

## Cheerio (HTML Parsing - No Browser)

```typescript
import * as cheerio from 'cheerio';

async function scrapeWithCheerio(url: string) {
  const response = await fetch(url);
  const html = await response.text();
  const $ = cheerio.load(html);

  const articles = article.map((_, el) => ({
    title: .find('h2').text().trim(),
    excerpt: .find('p').first().text().trim(),
    link: .find('a').attr('href'),
    date: .find('time').attr('datetime'),
  })).get();

  return articles;
}
```

## Anti-Detection Techniques

```typescript
// User agent rotation
const userAgents = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
];

// Random delay between requests
async function delay(min: number, max: number) {
  const ms = Math.random() * (max - min) + min;
  return new Promise(r => setTimeout(r, ms));
}

// Stealth mode (Playwright)
const context = await browser.newContext({
  userAgent: userAgents[Math.floor(Math.random() * userAgents.length)],
  viewport: { width: 1920, height: 1080 },
  locale: 'tr-TR',
});
```

## Rate Limiting & Ethics
- robots.txt'e uygun davran
- Ä°stekler arasÄ± 1-3 saniye bekle
- Sunucuyu aÅŸÄ±rÄ± yÃ¼kleme
- KiÅŸisel verileri toplama
- API varsa scraping yerine API kullan
- Cache kullanarak tekrar istekleri azalt

## Referanslar
- [Playwright](https://playwright.dev/)
- [Puppeteer](https://pptr.dev/)
- [Cheerio](https://cheerio.js.org/)
