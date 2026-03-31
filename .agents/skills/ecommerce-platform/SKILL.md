---
name: ecommerce-platform
description: Tam özellikli e-ticaret platformu geliştirme - ürün, sepet, ödeme, sipariş yönetimi
---

# E-Commerce Platform Skill

Modern e-ticaret platformu geliştirme: ürün kataloğu, sepet yönetimi, ödeme entegrasyonu ve sipariş takibi.

## Ürün Yönetimi

### Veri Modeli
```typescript
interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: ProductImage[];
  variants: ProductVariant[];
  categories: string[];
  tags: string[];
  inventory: { quantity: number; sku: string; };
  metadata: Record<string, string>;
  status: 'draft' | 'active' | 'archived';
  createdAt: Date;
}

interface ProductVariant {
  id: string;
  name: string; // "Kırmızı / XL"
  options: { size?: string; color?: string; };
  price: number;
  sku: string;
  inventory: number;
  image?: string;
}
```

### Ürün Filtreleme & Sıralama
```typescript
function filterProducts(products: Product[], filters: ProductFilters) {
  return products
    .filter(p => !filters.category || p.categories.includes(filters.category))
    .filter(p => !filters.minPrice || p.price >= filters.minPrice)
    .filter(p => !filters.maxPrice || p.price <= filters.maxPrice)
    .filter(p => !filters.inStock || p.inventory.quantity > 0)
    .sort((a, b) => {
      switch (filters.sort) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'newest': return b.createdAt.getTime() - a.createdAt.getTime();
        case 'popular': return (b.salesCount || 0) - (a.salesCount || 0);
        default: return 0;
      }
    });
}
```

## Sepet (Cart) Yönetimi

```typescript
interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
  price: number;
  name: string;
  image: string;
}

// Zustand cart store
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
  itemCount: () => number;
}

const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => set(state => {
        const existing = state.items.find(i => i.productId === item.productId && i.variantId === item.variantId);
        if (existing) {
          return { items: state.items.map(i => i === existing ? { ...i, quantity: i.quantity + item.quantity } : i) };
        }
        return { items: [...state.items, item] };
      }),
      removeItem: (productId) => set(state => ({ items: state.items.filter(i => i.productId !== productId) })),
      updateQuantity: (productId, quantity) => set(state => ({
        items: quantity <= 0
          ? state.items.filter(i => i.productId !== productId)
          : state.items.map(i => i.productId === productId ? { ...i, quantity } : i),
      })),
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'cart-storage' }
  )
);
```

## Stripe Ödeme Entegrasyonu

```typescript
// Server-side: Checkout session oluştur
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function createCheckoutSession(cartItems: CartItem[], customerEmail: string) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    customer_email: customerEmail,
    line_items: cartItems.map(item => ({
      price_data: {
        currency: 'try',
        product_data: { name: item.name, images: [item.image] },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    })),
    shipping_address_collection: { allowed_countries: ['TR'] },
    success_url: `${process.env.APP_URL}/order/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.APP_URL}/cart`,
    metadata: { orderId: generateOrderId() },
  });
  return session;
}

// Webhook handler
export async function handleStripeWebhook(req: Request) {
  const sig = req.headers.get('stripe-signature')!;
  const event = stripe.webhooks.constructEvent(await req.text(), sig, process.env.STRIPE_WEBHOOK_SECRET!);

  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      await fulfillOrder(session.metadata.orderId, session);
      break;
    case 'payment_intent.payment_failed':
      await handleFailedPayment(event.data.object);
      break;
  }
}
```

## Sipariş Yönetimi

```typescript
interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  shippingAddress: Address;
  paymentId: string;
  trackingNumber?: string;
  createdAt: Date;
}

// Status transitions
const validTransitions: Record<string, string[]> = {
  pending: ['paid', 'cancelled'],
  paid: ['processing', 'refunded'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: ['refunded'],
};
```

## Referanslar
- [Stripe Documentation](https://stripe.com/docs)
- [Shopify Storefront API](https://shopify.dev/api/storefront)
- [Medusa.js](https://docs.medusajs.com/)
