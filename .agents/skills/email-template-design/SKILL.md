---
name: email-template-design
description: Responsive HTML email template tasarımı ve geliştirme için kapsamlı skill seti
---

# Email Template Design Skill

Cross-client uyumlu, responsive HTML email template'leri oluşturma.

## Email HTML Temelleri

### Table-Based Layout (Email uyumluluğu için zorunlu)
```html
<!DOCTYPE html>
<html lang="tr" xmlns:v="urn:schemas-microsoft-com:vml">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <!--[if mso]>
  <noscript><xml>
    <o:OfficeDocumentSettings>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
  </xml></noscript>
  <![endif]-->
  <style>
    /* Reset */
    body, table, td { margin: 0; padding: 0; }
    img { border: 0; display: block; max-width: 100%; }
    
    /* Dark mode */
    @media (prefers-color-scheme: dark) {
      .email-bg { background-color: #1a1a2e !important; }
      .text-dark { color: #e0e0e0 !important; }
    }
    
    /* Mobile */
    @media only screen and (max-width: 600px) {
      .container { width: 100% !important; }
      .mobile-full { width: 100% !important; display: block !important; }
      .mobile-padding { padding: 16px !important; }
      .mobile-hide { display: none !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;">
  <!-- Preview text (hidden) -->
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    Preview text burada &#847; &#847; &#847;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="email-bg" style="background-color:#f4f4f7;">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <!-- Container -->
        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;">
          
          <!-- Header -->
          <tr>
            <td style="padding:32px 40px;background:linear-gradient(135deg,#6366f1,#8b5cf6);text-align:center;">
              <img src="logo.png" alt="Logo" width="150" style="margin:0 auto;">
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="mobile-padding" style="padding:40px;">
              <h1 class="text-dark" style="margin:0 0 16px;font-family:Arial,sans-serif;font-size:24px;color:#1a1a2e;">
                Hoş Geldiniz!
              </h1>
              <p class="text-dark" style="margin:0 0 24px;font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#555;">
                Hesabınız başarıyla oluşturuldu.
              </p>
              
              <!-- CTA Button -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;">
                <tr>
                  <td style="border-radius:8px;background-color:#6366f1;">
                    <a href="https://example.com" style="display:inline-block;padding:14px 32px;font-family:Arial,sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;">
                      Başlayın →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px;background-color:#f8f9fa;text-align:center;border-top:1px solid #eee;">
              <p style="margin:0;font-family:Arial,sans-serif;font-size:12px;color:#999;">
                © 2024 Şirket Adı. Tüm hakları saklıdır.<br>
                <a href="#" style="color:#6366f1;">Abonelikten çık</a>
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

## Email Template Tipleri
1. **Welcome** — Kayıt sonrası karşılama
2. **Transactional** — Sipariş onayı, fatura
3. **Password Reset** — Şifre sıfırlama
4. **Newsletter** — Haftalık/aylık bülten
5. **Promotional** — Kampanya, indirim
6. **Notification** — Bildirim, uyarı
7. **Abandonment** — Sepet terk hatırlatma

## SendGrid / Nodemailer Integration

```typescript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: { user: 'apikey', pass: process.env.SENDGRID_API_KEY },
});

async function sendEmail(to: string, subject: string, html: string) {
  await transporter.sendMail({
    from: '"Şirket" <noreply@example.com>',
    to, subject, html,
    text: htmlToText(html), // Plain text fallback
  });
}

// Template rendering
function renderTemplate(template: string, variables: Record<string, string>) {
  return Object.entries(variables).reduce(
    (html, [key, value]) => html.replace(new RegExp(`{{${key}}}`, 'g'), value),
    template
  );
}
```

## Test Araçları
- [Litmus](https://www.litmus.com/) — Cross-client preview
- [Email on Acid](https://www.emailonacid.com/) — Test
- [MJML](https://mjml.io/) — React-like email framework
- [Maizzle](https://maizzle.com/) — Tailwind for emails

## Referanslar
- [Can I Email](https://www.caniemail.com/)
- [Email CSS Compatibility](https://www.campaignmonitor.com/css/)
