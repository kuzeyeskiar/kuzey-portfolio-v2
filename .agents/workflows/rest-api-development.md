---
description: REST API Geliştirme - Node.js/Express veya Next.js API Routes ile profesyonel REST API tasarlama ve geliştirme
---

# REST API Geliştirme

Bu workflow, profesyonel seviyede REST API tasarlamak ve geliştirmek için kullanılır.

## Adımlar

### 1. API Tasarım Planlaması
- Kaynakları (resources) belirle
- Endpoint'leri tanımla (GET, POST, PUT, PATCH, DELETE)
- URL yapısını oluştur (`/api/v1/resource`)
- Request/Response formatlarını belirle
- Authentication stratejisini seç (JWT, API Key, OAuth)

### 2. Proje Kurulumu
// turbo
```bash
npm init -y && npm install express cors helmet morgan dotenv jsonwebtoken bcryptjs express-rate-limit express-validator
```

### 3. Proje Yapısı
// turbo
```bash
mkdir -p src/routes src/controllers src/middleware src/models src/utils src/config src/validators
```

### 4. Temel Konfigürasyon
- `src/config/index.js` → Environment config
- `src/app.js` → Express app setup
- Middleware zinciri: cors → helmet → morgan → rateLimiter → routes → errorHandler

### 5. Middleware Geliştirme
- **Auth Middleware**: JWT token doğrulama
- **Error Handler**: Merkezi hata yönetimi
- **Validation Middleware**: Request body validasyonu
- **Rate Limiter**: API rate limiting
- **Logger**: Request/Response loglama

### 6. Route Tanımları
```javascript
// RESTful convention
GET    /api/v1/resources       → Tüm kayıtları listele
GET    /api/v1/resources/:id   → Tek kayıt getir
POST   /api/v1/resources       → Yeni kayıt oluştur
PUT    /api/v1/resources/:id   → Kayıt güncelle (tam)
PATCH  /api/v1/resources/:id   → Kayıt güncelle (kısmi)
DELETE /api/v1/resources/:id   → Kayıt sil
```

### 7. Controller Implementasyonu
- Her resource için CRUD controller
- Pagination desteği (`?page=1&limit=10`)
- Filtering desteği (`?status=active&sort=-createdAt`)
- Search desteği (`?q=searchterm`)

### 8. Veritabanı Entegrasyonu
- ORM/ODM seçimi (Prisma, Mongoose, Sequelize)
- Model tanımları
- Migration'lar
- Seed data

### 9. Error Handling
```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
  }
}
```
- 400 Bad Request, 401 Unauthorized, 403 Forbidden
- 404 Not Found, 409 Conflict, 422 Unprocessable
- 429 Too Many Requests, 500 Internal Server Error

### 10. API Dokümantasyonu
- Swagger/OpenAPI spec oluştur
- Endpoint açıklamaları
- Request/Response örnekleri
- Error response formatları

### 11. Testing
// turbo
```bash
npm install --save-dev jest supertest
```
- Unit test'ler (controllers, utils)
- Integration test'ler (API endpoints)
- Auth test'leri

### 12. Güvenlik Kontrolleri
- Input sanitization
- SQL injection koruması
- XSS koruması
- CORS konfigürasyonu
- Rate limiting
- Helmet headers
