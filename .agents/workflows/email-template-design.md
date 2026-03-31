---
description: Email Template Design - Responsive HTML email template tasarımı ve geliştirme
---

# Email Template Design

Tüm email istemcilerinde çalışan profesyonel HTML email template'leri oluşturma workflow'u.

## Adımlar

### 1. Email Türü
- **Transactional**: Hoş geldin, şifre sıfırlama, fatura, sipariş onay
- **Marketing**: Newsletter, kampanya, promosyon
- **Notification**: Bildirim, uyarı, hatırlatma

### 2. Email Limitasyonları
- `<style>` tag'i bazı istemcilerde çalışmaz → inline CSS kullan
- Flexbox/Grid yok → Table-based layout
- Background image desteği sınırlı
- Max-width: 600px standart
- Web fontlar sınırlı → System fonts fallback
- JavaScript yok

### 3. Temel Yapı
```html
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Email Başlığı</title>
  <!--[if mso]>
  <style>table{border-collapse:collapse;}</style>
  <![endif]-->
</head>
<body style="margin:0; padding:0; background-color:#f4f4f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, sans-serif;">
  <!-- Preheader text (email listesinde görünen özet) -->
  <div style="display:none; max-height:0; overflow:hidden;">
    Bu email'in ön izleme metni...
  </div>

  <!-- Wrapper table -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;">
    <tr>
      <td align="center" style="padding: 24px;">
        <!-- Content table -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background-color:#ffffff; border-radius:8px; overflow:hidden;">
          
          <!-- Header -->
          <tr>
            <td style="padding:32px; text-align:center; background: linear-gradient(135deg, #6366f1, #8b5cf6);">
              <img src="https://example.com/logo-white.png" alt="Marka" width="120" style="display:block; margin:0 auto;">
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 32px;">
              <h1 style="margin:0 0 16px; font-size:24px; color:#1a1a2e; font-weight:700;">
                Hoş Geldiniz! 👋
              </h1>
              <p style="margin:0 0 24px; font-size:16px; line-height:1.6; color:#4a5568;">
                Hesabınız başarıyla oluşturuldu. Hemen kullanmaya başlayabilirsiniz.
              </p>

              <!-- CTA Button -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:32px auto;">
                <tr>
                  <td style="border-radius:8px; background-color:#6366f1;">
                    <a href="https://example.com/dashboard" style="display:inline-block; padding:14px 32px; color:#ffffff; font-size:16px; font-weight:600; text-decoration:none;">
                      Dashboard'a Git →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 32px; background-color:#f8f9fa; text-align:center;">
              <p style="margin:0; font-size:12px; color:#9ca3af;">
                Bu email'i almak istemiyorsanız 
                <a href="{unsubscribe_url}" style="color:#6366f1;">aboneliğinizi iptal edin</a>.
              </p>
              <p style="margin:8px 0 0; font-size:12px; color:#9ca3af;">
                © 2024 Marka Adı. Tüm hakları saklıdır.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```

### 4. Dark Mode Desteği
```html
<style>
  @media (prefers-color-scheme: dark) {
    .email-body { background-color: #1a1a2e !important; }
    .email-content { background-color: #16213e !important; }
    .text-primary { color: #e2e8f0 !important; }
    .text-secondary { color: #a0aec0 !important; }
  }
</style>
```

### 5. Responsive Email
```css
@media only screen and (max-width: 600px) {
  .email-content { width: 100% !important; }
  .column { display: block !important; width: 100% !important; }
  .stack { display: block !important; }
  .hide-mobile { display: none !important; }
  .full-width { width: 100% !important; }
  .mobile-padding { padding: 16px !important; }
}
```

### 6. Template Türleri
- Welcome email
- Password reset
- Order confirmation
- Shipping notification
- Invoice/Receipt
- Newsletter
- Promotional campaign
- Event invitation
- Feedback request

### 7. Email Gönderimi
```javascript
// Nodemailer
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: { user: 'apikey', pass: process.env.SENDGRID_API_KEY },
});

// SendGrid
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
await sgMail.send({
  to: 'user@example.com',
  from: 'info@brand.com',
  subject: 'Hoş Geldiniz!',
  html: emailTemplate,
});
```

### 8. Test Checklist
- [ ] Gmail (Web, iOS, Android)
- [ ] Outlook (Web, Desktop, Mobile)
- [ ] Apple Mail (macOS, iOS)
- [ ] Yahoo Mail
- [ ] Dark mode
- [ ] Mobile responsive
- [ ] Tüm linkler çalışıyor
- [ ] Unsubscribe link mevcut
- [ ] Preheader text doğru
- [ ] Spam score düşük
