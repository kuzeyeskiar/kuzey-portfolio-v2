---
name: microservices-architecture
description: Mikroservis mimarisi, API gateway, message queue ve service mesh
---

# Microservices Architecture Skill

## Temel Ä°lkeler
- Her servis tek bir sorumluluÄŸa sahip (Single Responsibility)
- Servisler baÄŸÄ±msÄ±z deploy edilebilir
- Servisler arasÄ± iletiÅŸim API Ã¼zerinden
- Her servisin kendi veritabanÄ± (Database per Service)
- Event-driven async communication

## API Gateway Pattern
```typescript
// Express Gateway
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

// Rate limiting
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Route to microservices
app.use('/api/users', createProxyMiddleware({ target: 'http://user-service:3001', changeOrigin: true }));
app.use('/api/products', createProxyMiddleware({ target: 'http://product-service:3002', changeOrigin: true }));
app.use('/api/orders', createProxyMiddleware({ target: 'http://order-service:3003', changeOrigin: true }));
```

## Message Queue (RabbitMQ/Redis)
```typescript
import amqp from 'amqplib';

// Publisher
async function publishEvent(queue: string, data: any) {
  const conn = await amqp.connect(process.env.RABBITMQ_URL!);
  const channel = await conn.createChannel();
  await channel.assertQueue(queue, { durable: true });
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(data)), { persistent: true });
}

// Consumer
async function consumeEvents(queue: string, handler: (data: any) => Promise<void>) {
  const conn = await amqp.connect(process.env.RABBITMQ_URL!);
  const channel = await conn.createChannel();
  await channel.assertQueue(queue, { durable: true });
  channel.prefetch(1);
  channel.consume(queue, async (msg) => {
    if (msg) {
      await handler(JSON.parse(msg.content.toString()));
      channel.ack(msg);
    }
  });
}
```

## Docker Compose Multi-Service
```yaml
version: '3.8'
services:
  gateway:
    build: ./gateway
    ports: ["3000:3000"]
    depends_on: [user-service, product-service]
  user-service:
    build: ./services/user
    environment:
      DATABASE_URL: postgresql://user:pass@user-db:5432/users
  product-service:
    build: ./services/product
    environment:
      DATABASE_URL: postgresql://user:pass@product-db:5432/products
  user-db:
    image: postgres:16-alpine
  product-db:
    image: postgres:16-alpine
  rabbitmq:
    image: rabbitmq:3-management
    ports: ["5672:5672", "15672:15672"]
```

## Patterns
- **Circuit Breaker**: HatalÄ± servise yapÄ±lan Ã§aÄŸrÄ±larÄ± durdur
- **Saga Pattern**: Distributed transaction yÃ¶netimi
- **CQRS**: Command/Query sorumluluk ayrÄ±mÄ±
- **Event Sourcing**: State'i event log'dan tÃ¼ret
- **Service Discovery**: Consul, etcd ile servis keÅŸfi

## Referanslar
- [Microservices.io](https://microservices.io/)
- [Martin Fowler - Microservices](https://martinfowler.com/microservices/)
