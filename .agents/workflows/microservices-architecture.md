---
description: Microservices & API Gateway - Mikroservis mimarisi, API gateway, message queue ve service mesh
---

# Microservices Architecture

Ölçeklenebilir mikroservis mimarisi tasarlama ve geliştirme workflow'u.

## Adımlar

### 1. Domain Analizi
- Domain-Driven Design (DDD) ile bounded context'leri belirle
- Her servis için sorumluluk alanı tanımla
- Servisler arası iletişim pattern'ini seç (sync/async)
- Data ownership kuralları

### 2. Servis Yapısı
```
project/
├── services/
│   ├── api-gateway/          # API Gateway / BFF
│   ├── auth-service/         # Authentication & Authorization
│   ├── user-service/         # User management
│   ├── product-service/      # Product catalog
│   ├── order-service/        # Order processing
│   ├── payment-service/      # Payment processing
│   ├── notification-service/ # Email, SMS, push
│   └── media-service/        # File upload & processing
├── shared/
│   ├── proto/                # gRPC proto files
│   ├── events/               # Event schemas
│   └── utils/                # Shared utilities
├── infrastructure/
│   ├── docker-compose.yml
│   ├── k8s/                  # Kubernetes manifests
│   └── terraform/            # Infrastructure as Code
└── docs/
    ├── architecture.md
    └── api-docs/
```

### 3. API Gateway
```javascript
// Express API Gateway
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// Route mapping
const services = {
  '/api/auth': 'http://auth-service:3001',
  '/api/users': 'http://user-service:3002',
  '/api/products': 'http://product-service:3003',
  '/api/orders': 'http://order-service:3004',
};

// Proxy middleware
Object.entries(services).forEach(([path, target]) => {
  app.use(path, createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite: { [`^${path}`]: '' },
  }));
});

// Cross-cutting concerns
app.use(rateLimiter);
app.use(authMiddleware);
app.use(requestLogger);
```

### 4. Event-Driven Communication
```javascript
// RabbitMQ publisher
const amqp = require('amqplib');

async function publishEvent(exchange, routingKey, data) {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();
  await channel.assertExchange(exchange, 'topic', { durable: true });
  channel.publish(exchange, routingKey, Buffer.from(JSON.stringify({
    id: uuid(),
    type: routingKey,
    data,
    timestamp: new Date().toISOString(),
    source: 'order-service',
  })));
}

// Event: order.created → notification-service, inventory-service
await publishEvent('orders', 'order.created', { orderId, userId, items, total });

// Consumer
async function consumeEvents(queue, handler) {
  const channel = await getChannel();
  await channel.assertQueue(queue, { durable: true });
  await channel.bindQueue(queue, 'orders', 'order.*');
  channel.consume(queue, async (msg) => {
    try {
      const event = JSON.parse(msg.content.toString());
      await handler(event);
      channel.ack(msg);
    } catch (error) {
      channel.nack(msg, false, true); // requeue
    }
  });
}
```

### 5. Service Discovery & Health Checks
```javascript
// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'order-service',
    version: process.env.APP_VERSION,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    dependencies: {
      database: dbHealthy ? 'up' : 'down',
      redis: redisHealthy ? 'up' : 'down',
      rabbitmq: mqHealthy ? 'up' : 'down',
    },
  });
});
```

### 6. Docker Compose
```yaml
version: '3.8'
services:
  api-gateway:
    build: ./services/api-gateway
    ports: ['3000:3000']
    depends_on: [auth-service, user-service]
    
  auth-service:
    build: ./services/auth-service
    environment:
      - DATABASE_URL=postgresql://...
      - JWT_SECRET=${JWT_SECRET}
    
  rabbitmq:
    image: rabbitmq:3-management
    ports: ['5672:5672', '15672:15672']
    
  redis:
    image: redis:7-alpine
    ports: ['6379:6379']
    
  postgres:
    image: postgres:16-alpine
    volumes: [postgres_data:/var/lib/postgresql/data]
```

### 7. Distributed Tracing
```javascript
// OpenTelemetry setup
const { trace } = require('@opentelemetry/api');
const tracer = trace.getTracer('order-service');

async function createOrder(data) {
  const span = tracer.startSpan('createOrder');
  try {
    span.setAttribute('order.userId', data.userId);
    // ... business logic
    span.setStatus({ code: SpanStatusCode.OK });
  } catch (error) {
    span.setStatus({ code: SpanStatusCode.ERROR, message: error.message });
    throw error;
  } finally {
    span.end();
  }
}
```

### 8. Resilience Patterns
- **Circuit Breaker**: Hatalı servise bağlanma denemelerini durdur
- **Retry with Backoff**: Geçici hatalar için yeniden deneme
- **Bulkhead**: Servisleri izole et
- **Timeout**: Bekleme süresi limiti
- **Fallback**: Yedek yanıt
