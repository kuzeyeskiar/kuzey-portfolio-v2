---
description: E-Commerce Platform - Tam özellikli e-ticaret platformu geliştirme (ürün, sepet, ödeme, sipariş)
---

# E-Commerce Platform Geliştirme

Production-ready e-ticaret platformu oluşturma workflow'u.

## Adımlar

### 1. Platform Planlama
- İş modeli: B2C, B2B, marketplace
- Ürün türleri: Fiziksel, dijital, abonelik
- Ödeme yöntemi: Stripe, PayPal, iyzico
- Kargo entegrasyonu
- Çoklu dil/para birimi desteği

### 2. Proje Kurulumu
// turbo
```bash
npx -y create-next-app@latest ./ --typescript --app --src-dir --import-alias "@/*" --use-npm
npm install stripe @stripe/stripe-js zustand @tanstack/react-query zod
```

### 3. Veritabanı Şeması
```
Products: id, name, slug, description, price, compare_price, sku, stock, images[], category_id, brand, weight, dimensions, is_active, featured, created_at
Categories: id, name, slug, parent_id, image, description, sort_order
Variants: id, product_id, name, sku, price, stock, attributes{}
Users: id, email, password_hash, name, phone, role
Addresses: id, user_id, type, street, city, state, zip, country, is_default
Orders: id, user_id, status, subtotal, tax, shipping_cost, total, shipping_address, billing_address, payment_intent_id, notes, created_at
OrderItems: id, order_id, product_id, variant_id, quantity, unit_price, total
Cart: id, user_id (nullable), session_id, items[], created_at, updated_at
Reviews: id, product_id, user_id, rating, title, body, is_verified, created_at
Coupons: id, code, type (percent/fixed), value, min_order, max_uses, used_count, expires_at
Wishlists: id, user_id, product_id, created_at
```

### 4. Frontend Sayfaları
- **Home**: Hero, featured products, categories, promotions
- **Product Listing**: Grid/list view, filters, sorting, pagination
- **Product Detail**: Gallery, variants, reviews, related products
- **Cart**: Item list, quantity update, coupon input, summary
- **Checkout**: Multi-step (address → shipping → payment → review)
- **Order Confirmation**: Thank you page, order summary
- **User Dashboard**: Orders, addresses, wishlist, profile
- **Search**: Full-text search, auto-suggest, filters

### 5. Ürün Kataloğu
- Ürün CRUD
- Kategori ağacı (nested)
- Varyant yönetimi (renk, beden, vb.)
- Çoklu resim upload
- SEO-friendly slug'lar
- Stok takibi

### 6. Alışveriş Sepeti
```javascript
// Zustand cart store
const useCartStore = create((set, get) => ({
  items: [],
  addItem: (product, variant, quantity) => { /* ... */ },
  removeItem: (itemId) => { /* ... */ },
  updateQuantity: (itemId, quantity) => { /* ... */ },
  applyCoupon: (code) => { /* ... */ },
  getSubtotal: () => { /* ... */ },
  getTotal: () => { /* ... */ },
  clearCart: () => set({ items: [] }),
}));
```

### 7. Ödeme Entegrasyonu (Stripe)
```javascript
// Server-side
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const createPaymentIntent = async (order) => {
  return stripe.paymentIntents.create({
    amount: Math.round(order.total * 100),
    currency: 'try',
    metadata: { orderId: order.id },
  });
};

// Webhook handler
app.post('/api/webhooks/stripe', async (req, res) => {
  const event = stripe.webhooks.constructEvent(
    req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET
  );
  switch (event.type) {
    case 'payment_intent.succeeded': /* update order status */ break;
    case 'payment_intent.payment_failed': /* handle failure */ break;
  }
});
```

### 8. Sipariş Yönetimi
- Sipariş durumları: pending → confirmed → processing → shipped → delivered
- Sipariş takip numarası
- Email bildirimleri (onay, kargo, teslimat)
- İade/iptal işlemi
- Fatura oluşturma (PDF)

### 9. Arama & Filtreleme
- Full-text search (PostgreSQL tsvector veya Algolia)
- Fiyat aralığı filtresi
- Kategori filtresi
- Marka filtresi
- Rating filtresi
- Sort: Fiyat, yenilik, popülerlik, rating
- URL-based filter state

### 10. SEO & Performance
- Dynamic meta tags (ürün adı, açıklama, fiyat)
- Schema.org Product markup
- Sitemap generation
- Image optimization (WebP, lazy loading)
- ISR (Incremental Static Regeneration)
- Edge caching

### 11. Admin Panel
- Dashboard (satış, sipariş, gelir grafikleri)
- Ürün yönetimi
- Sipariş yönetimi
- Müşteri yönetimi
- Kupon yönetimi
- İçerik yönetimi (banner, sayfa)
- Raporlama
