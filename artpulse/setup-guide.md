# 🎨 ArtPulse — Kurulum Rehberi

> Tamamen otonom sanat tarihi Instagram platformu. Her gün otomatik tetiklenir, araştırır, görsel üretir, Instagram'a paylaşır.

---

## 📋 Genel Bakış

| Bileşen | Teknoloji | Ücret |
|---------|-----------|-------|
| Otomasyon | n8n (self-hosted Docker) | Ücretsiz |
| LLM | Google Gemini 2.5 Flash | Ücretsiz (limitli) |
| Görsel Üretimi | Nano Banana 2 (Gemini Image) | Ücretsiz (limitli) |
| Veri Kaynağı | Wikidata + Met Museum API | Ücretsiz |
| Görsel Hosting | ImgBB | Ücretsiz |
| Paylaşım | Instagram Graph API | Ücretsiz |

---

## 🚀 Adım 1: Docker ve n8n Kurulumu

### 1.1 Docker Desktop Yükleme
1. [Docker Desktop](https://www.docker.com/products/docker-desktop/) indirin ve yükleyin
2. Yükleme sonrası Docker Desktop'ı açın
3. "Docker Engine is running" mesajını bekleyin

### 1.2 n8n'i Başlatma
```powershell
# Proje klasörüne gidin
cd c:\Users\Kuzey\.gemini\antigravity\scratch\kuzeyproje\artpulse

# .env dosyasını oluşturun
copy .env.example .env

# .env dosyasını düzenleyin (API key'leri ekleyin)
notepad .env

# n8n'i başlatın
docker-compose up -d
```

### 1.3 n8n'e Erişim
- Tarayıcıda açın: **http://localhost:5678**
- Kullanıcı adı: `admin` (veya .env'de belirlediğiniz)
- Şifre: `.env` dosyasında belirlediğiniz şifre

---

## 🔑 Adım 2: API Anahtarları Alma

### 2.1 Gemini API Key (ZORUNLU)
1. [Google AI Studio](https://aistudio.google.com/) adresine gidin
2. Google hesabınızla giriş yapın
3. Sol menüde **"Get API Key"** tıklayın
4. **"Create API Key"** butonuna basın
5. Bir Google Cloud projesi seçin veya yeni oluşturun
6. API Key'i kopyalayın → `.env` dosyasına `GEMINI_API_KEY` olarak yapıştırın

> ⚠️ Ücretsiz katmanda günlük limit vardır (yaklaşık 1500 istek/gün). ArtPulse günde ~5 istek yapar, her zaman yetecektir.

### 2.2 ImgBB API Key (ZORUNLU)
1. [ImgBB](https://imgbb.com/) adresine gidin
2. Ücretsiz hesap oluşturun
3. [API sayfasına](https://api.imgbb.com/) gidin
4. API Key'i kopyalayın → `.env` dosyasına `IMGBB_API_KEY` olarak yapıştırın

### 2.3 Instagram / Meta API (ZORUNLU)

Bu en karmaşık adımdır. Dikkatle takip edin:

#### A) Instagram Business Hesabı
1. Instagram uygulamasını açın
2. **Ayarlar → Hesap → Profesyonel hesaba geç** yolunu izleyin
3. **"İçerik Oluşturucu"** veya **"İşletme"** seçin
4. Bir kategori seçin (örn: "Sanat")

#### B) Facebook Sayfası Oluşturma ve Bağlama
1. [Facebook](https://www.facebook.com/pages/create) adresinden yeni sayfa oluşturun
2. Sayfa adı: "ArtPulse" veya istediğiniz isim
3. Sayfa Ayarları → **Instagram** → Instagram hesabınızı bağlayın

#### C) Meta Developer App Oluşturma
1. [Meta for Developers](https://developers.facebook.com/) adresine gidin
2. **"My Apps"** → **"Create App"** tıklayın
3. App türü: **"Business"** seçin
4. App adı: "ArtPulse" girin
5. Oluşturulan app'e gidin

#### D) Instagram Graph API Ekleme
1. App Dashboard'da **"Add Product"** tıklayın
2. **"Instagram Graph API"** bulun → **"Set Up"** tıklayın
3. Gerekli izinler:
   - `instagram_basic`
   - `instagram_content_publish`
   - `pages_show_list`
   - `pages_read_engagement`

#### E) Access Token Alma
1. App Dashboard → **"Tools"** → **"Graph API Explorer"**
2. Sağ üstte app'inizi seçin
3. **"Generate Access Token"** tıklayın
4. İstenen izinleri onaylayın
5. Bu kısa ömürlü bir token — uzun ömürlüye çevirmeniz gerekiyor:

**Kısa ömürlü → Uzun ömürlü token dönüşümü:**
```
https://graph.facebook.com/v21.0/oauth/access_token?
  grant_type=fb_exchange_token&
  client_id=UYGULAMA_ID&
  client_secret=UYGULAMA_SECRET&
  fb_exchange_token=KISA_OMURLU_TOKEN
```

Bu URL'yi tarayıcıda açın, dönen `access_token` değerini `.env` dosyasına `META_ACCESS_TOKEN` olarak yapıştırın.

> ⚠️ Uzun ömürlü token 60 gün geçerlidir. Süresi dolmadan yenilemeniz gerekir.

#### F) Instagram Business Account ID Alma
```
https://graph.facebook.com/v21.0/me/accounts?access_token=UZUN_OMURLU_TOKEN
```
Bu URL'den dönen sayfanın `id` değerini alın, sonra:
```
https://graph.facebook.com/v21.0/SAYFA_ID?fields=instagram_business_account&access_token=UZUN_OMURLU_TOKEN
```
Dönen `instagram_business_account.id` değerini `.env` dosyasına `INSTAGRAM_BUSINESS_ACCOUNT_ID` olarak yapıştırın.

---

## 📥 Adım 3: Workflow'u n8n'e Aktarma

1. n8n'de (http://localhost:5678) giriş yapın
2. Sağ üst köşede **"..."** menüsüne tıklayın
3. **"Import from File"** seçin
4. `workflow.json` dosyasını seçin
5. Workflow açılacaktır

### 3.1 Ortam Değişkenlerini n8n'e Ekleme
1. n8n dashboard → **Settings** (sol alt dişli ikon)
2. **"Variables"** bölümüne gidin
3. Aşağıdaki değişkenleri ekleyin:

| Değişken Adı | Değer |
|---|---|
| `GEMINI_API_KEY` | Google AI Studio'dan aldığınız key |
| `IMGBB_API_KEY` | ImgBB'den aldığınız key |
| `META_ACCESS_TOKEN` | Uzun ömürlü Facebook token |
| `INSTAGRAM_BUSINESS_ACCOUNT_ID` | Instagram Business hesap ID |

### 3.2 Model Adını Güncelleme (Gerekirse)
Workflow'daki **🖼️ Nano Banana 2** node'unda model adı `gemini-2.0-flash-exp` olarak ayarlıdır. 

Eğer daha yeni bir model mevcutsa (örn: `gemini-3.1-flash-image-preview`), bu node'un URL'sindeki model adını güncelleyin:
```
https://generativelanguage.googleapis.com/v1beta/models/BURAYA_MODEL_ADI:generateContent
```

Güncel model listesini [Google AI Studio](https://aistudio.google.com/) adresinden kontrol edebilirsiniz.

---

## 🧪 Adım 4: Test Etme

### 4.1 Manuel Test
1. Workflow'u açın
2. Sağ üstteki **"Test Workflow"** butonuna tıklayın
3. Her node'un yanında yeşil tik ✅ görmelisiniz
4. Herhangi bir node'a tıklayarak çıktısını inceleyebilirsiniz

### 4.2 Adım Adım Test (Önerilen)
Her node'u ayrı ayrı test etmek için:
1. İlk node'a (⏰ Günlük Tetikleyici) tıklayın → **"Execute Node"**
2. Çıktıyı kontrol edin
3. Bir sonraki node'a geçin ve aynısını tekrarlayın
4. Hata alan node'u düzeltin

### 4.3 Yaygın Hatalar ve Çözümleri

| Hata | Olası Sebep | Çözüm |
|------|-------------|-------|
| Wikidata 429 | Rate limit | 5 saniye bekleyip tekrar deneyin |
| Gemini 400 | API key hatalı | Google AI Studio'dan key'i kontrol edin |
| Gemini 403 | Proje limiti | Billing account bağlayın (ücretsiz tier yeterli) |
| ImgBB hata | API key hatalı | ImgBB hesabını kontrol edin |
| Instagram 400 | Token süresi dolmuş | Yeni uzun ömürlü token alın |
| Instagram 190 | Hesap bağlı değil | Facebook Page + Instagram bağlantısını kontrol edin |

---

## ⚡ Adım 5: Otomasyonu Aktifleştirme

1. Workflow sayfasında sağ üstteki toggle'ı **"Active"** yapın
2. Artık her gün saat **19:00** (Türkiye saati) otomatik çalışacaktır

### Execution Log'ları İzleme
- n8n dashboard → **"Executions"** sekmesi
- Her çalıştırmanın detayını ve sonucunu görebilirsiniz

---

## 🔄 Adım 6: Token Yenileme (Her 60 günde bir)

Meta Access Token'ın ömrü 60 gündür. Otomatik yenileme için ek bir n8n workflow kurabilirsiniz, ancak başlangıçta manual yenileme yeterlidir:

1. [Graph API Explorer](https://developers.facebook.com/tools/explorer/) adresine gidin
2. Yeni token oluşturun
3. Uzun ömürlüye çevirin (Adım 2.3.E'deki URL ile)
4. n8n Variables'da `META_ACCESS_TOKEN` değerini güncelleyin

---

## 📊 Workflow Akış Detayı

```
⏰ 19:00 Tetikle
  ↓
📅 Bugünün tarihini al
  ↓
📊 Wikidata'dan bugüne ait sanatçı olaylarını çek
  ↓
🔄 SPARQL sonuçlarını parse et ve tekilleştir
  ↓
🏛️ Met Museum API'den ilgili eserleri ara
  ↓
🤖 Gemini ile olayları derinlemesine araştır
  ↓ (JSON parse)
📝 Gemini ile skorla ve manşet olayı seç
  ↓ (JSON parse)
🎨 Gemini ile sinematik görsel promptu yaz
  ↓ (JSON parse)
🖼️ Nano Banana 2 ile görsel üret
  ↓ (base64 parse)
📤 Görseli ImgBB'ye yükle (public URL al)
  ↓
✍️ Gemini ile Türkçe Instagram caption yaz
  ↓ (JSON parse)
📸 Instagram'a media oluştur
  ↓
⏳ 10 saniye bekle
  ↓
📸 Instagram'da yayınla
  ↓
📋 Log verisi hazırla
```

---

## 🎨 Ekstra: İçerik Örnekleri

Workflow çalıştığında üretilecek içerik örneği:

**Tarih:** 2 Nisan  
**Manşet:** Max Ernst'in Doğum Yıl Dönümü (1891)  
**Görsel:** Sürrealist bir atölye sahnesi, Ernst'in kolaj tekniğinden ilham alan, gizemli ışıklandırma  
**Caption:**
```
🎨 Bugün, sürrealizmin en cesur isimlerinden Max Ernst bundan 135 yıl önce dünyaya geldi.

Resim, heykel ve kolajın sınırlarını yıkan Ernst, "frottage" ve "grattage" tekniklerini icat ederek sanat tarihine yeni bir sayfa açtı. Dadaizm'den sürrealizme uzanan yolculuğunda, bilinçaltının karanlık dehlizlerini tuvaline taşıdı.

🔍 Biliyor muydunuz?
• Ernst, kuş figürünü alter ego'su olarak kullandı ve "Loplop" adını verdi
• İlk karısı sanat tarihçisi Louise Straus-Ernst, Auschwitz'de hayatını kaybetti
• Peggy Guggenheim ile evliliği sayesinde Amerika'da sürrealizmin yayılmasında kilit rol oynadı

Kaydet 🔖 ve sanat sever arkadaşlarınla paylaş!

#SanatTarihi #ArtHistory #MaxErnst #Sürrealizm #Surrealism ...
```

---

## ❓ Sık Sorulan Sorular

**S: Günde kaç API isteği yapıyor?**  
C: Yaklaşık 8-10 istek (4 Gemini, 1 Wikidata, 1 Met Museum, 1 ImgBB, 2 Instagram). Ücretsiz limitler içinde kalır.

**S: Bazı günler hiç sanatçı çıkmazsa ne olur?**  
C: Wikidata'da her gün için yüzlerce sanatçı kaydı vardır. Veri bulunamazsa fallback prompt'lar devreye girer.

**S: Görselde telif sorunu olur mu?**  
C: Hayır, Nano Banana 2 orijinal görsel üretir. Met Museum verileri CC0 lisanslıdır.

**S: Instagram Business hesabı para mı istiyor?**  
C: Hayır, Instagram Business/Creator hesabı tamamen ücretsizdir.
