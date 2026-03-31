---
description: GraphQL API - Apollo Server/Client, schema tasarımı, resolver'lar ve subscription'lar
---

# GraphQL API Development

GraphQL API tasarımı ve implementasyonu workflow'u.

## Adımlar

### 1. Schema Tasarımı
- Type'ları tanımla (Query, Mutation, Subscription)
- Input type'ları oluştur
- Relay-style pagination (Connection, Edge, PageInfo)
- Enum ve union type'lar

### 2. Kurulum
```bash
npm install @apollo/server graphql @graphql-tools/schema dataloader
```

### 3. Resolver Implementasyonu
- Query resolver'ları (data fetching)
- Mutation resolver'ları (data modification)
- Field resolver'ları (computed/related fields)
- Subscription resolver'ları (real-time)

### 4. DataLoader (N+1 Çözümü)
- Batch loading ile N+1 query problemini çöz
- Her request için yeni DataLoader instance

### 5. Authentication & Authorization
- Context'te user bilgisi
- Field-level authorization
- Directive-based auth (@auth, @hasRole)

### 6. Apollo Client (Frontend)
- useQuery, useMutation, useSubscription hooks
- Cache management (InMemoryCache)
- Optimistic updates
- Error handling

### 7. Security
- Query depth limiting
- Query complexity analysis
- Persisted queries
- Rate limiting
- Input validation
