---
description: Web Scraping & Automation - Puppeteer, Playwright ile web scraping, otomasyon ve veri çekme
---

# Web Scraping & Automation

İleri seviye web scraping ve browser otomasyon workflow'u.

## Adımlar

### 1. Strateji Belirleme
- Hedef site analizi (static HTML vs SPA)
- Anti-bot mekanizmaları kontrolü
- Rate limiting & politeness policy
- robots.txt kontrolü
- Legal uyumluluk (ToS kontrolü)

### 2. Kurulum
// turbo
```bash
npm install playwright cheerio axios p-queue
```

### 3. Static Page Scraping (Cheerio)
```javascript
const axios = require('axios');
const cheerio = require('cheerio');

async function scrapePage(url) {
  const { data } = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; MyBot/1.0)',
      'Accept-Language': 'tr-TR,tr;q=0.9,en-US;q=0.8',
    },
    timeout: 10000,
  });
  
  const $ = cheerio.load(data);
  
  const products = [];
  $('.product-card').each((i, el) => {
    products.push({
      title: $(el).find('.title').text().trim(),
      price: $(el).find('.price').text().trim(),
      image: $(el).find('img').attr('src'),
      url: $(el).find('a').attr('href'),
    });
  });
  
  return products;
}
```

### 4. Dynamic Page Scraping (Playwright)
```javascript
const { chromium } = require('playwright');

async function scrapeSPA(url) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 ...',
    viewport: { width: 1920, height: 1080 },
    locale: 'tr-TR',
  });
  
  const page = await context.newPage();
  
  // Block unnecessary resources
  await page.route('**/*.{png,jpg,jpeg,gif,svg,mp4,woff,woff2}', route => route.abort());
  
  await page.goto(url, { waitUntil: 'networkidle' });
  
  // Wait for dynamic content
  await page.waitForSelector('.product-list', { timeout: 10000 });
  
  // Scroll to load all items (infinite scroll)
  await autoScroll(page);
  
  // Extract data
  const data = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.product-card')).map(el => ({
      title: el.querySelector('.title')?.textContent?.trim(),
      price: el.querySelector('.price')?.textContent?.trim(),
    }));
  });
  
  await browser.close();
  return data;
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= document.body.scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 200);
    });
  });
}
```

### 5. Pagination Handling
```javascript
async function scrapeAllPages(baseUrl) {
  const allData = [];
  let page = 1;
  let hasMore = true;
  
  while (hasMore) {
    const url = `${baseUrl}?page=${page}`;
    const data = await scrapePage(url);
    
    if (data.length === 0) {
      hasMore = false;
    } else {
      allData.push(...data);
      page++;
      await delay(1000 + Math.random() * 2000); // Polite delay
    }
  }
  
  return allData;
}
```

### 6. Rate Limiting & Queue
```javascript
const PQueue = require('p-queue');
const queue = new PQueue({ concurrency: 3, interval: 1000, intervalCap: 1 });

const urls = ['url1', 'url2', 'url3', /* ... */];
const results = await Promise.all(
  urls.map(url => queue.add(() => scrapePage(url)))
);
```

### 7. Data Export
```javascript
const fs = require('fs');
const { stringify } = require('csv-stringify/sync');

// JSON export
fs.writeFileSync('data.json', JSON.stringify(data, null, 2));

// CSV export
const csv = stringify(data, { header: true });
fs.writeFileSync('data.csv', csv);

// Excel export
const XLSX = require('xlsx');
const ws = XLSX.utils.json_to_sheet(data);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Data');
XLSX.writeFile(wb, 'data.xlsx');
```

### 8. Error Handling & Retry
```javascript
async function scrapeWithRetry(url, maxRetries = 3) {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await scrapePage(url);
    } catch (error) {
      if (i === maxRetries) throw error;
      const delay = Math.pow(2, i) * 1000; // Exponential backoff
      console.log(`Retry ${i + 1}/${maxRetries} after ${delay}ms`);
      await new Promise(r => setTimeout(r, delay));
    }
  }
}
```

### 9. Best Practices
- robots.txt'e saygı göster
- Rate limiting uygula (1-3 req/s)
- User-Agent header'ı ekle
- Error handling ve retry logic
- Data validation
- IP rotation (proxy, gerekirse)
- Cache results
- Incremental scraping
