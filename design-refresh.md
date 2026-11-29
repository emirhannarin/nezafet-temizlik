# Ana sayfa tasarımı ve doğrulama

Ana sayfa: `app/components/home-experience.tsx`
Stiller: `app/components/home-experience.css` (yalnızca `.nx-site` kapsamı)
Giriş dosyası: `app/page.tsx`

## Çalıştırma

- Geliştirme: `npm run dev`
- Production: çalışan dev/start sürecini durdurun, `npm run build`, ardından `npm run start`.
- Statik kontroller: `npm run lint` ve `npm run typecheck`.
- Production HTTP kontrolleri: sunucu çalışırken `node --test scripts/verify-site.mjs`.
- Farklı port: `TEST_BASE_URL=http://127.0.0.1:3001 node --test scripts/verify-site.mjs`.

## Davranışlar

- Hizmet düğmeleri görseli, açıklamayı ve detay bağlantısını değiştirir.
- Teklif formu yerelde mesaj önizlemesi üretir; otomatik gönderim yapmaz.
- WhatsApp numarası yokken gönderim başarısı gösterilmez. Metin kopyalanabilir.
- `NEXT_PUBLIC_WHATSAPP_PHONE` geçerli uluslararası numarayla yapılandırılınca yeniden build gerekir.
- İlçe alanı serbest metindir; girilen ilçe hizmet uygunluğu onayı değildir.
- Hareket durdurma kontrolü ve işletim sisteminin reduced-motion tercihi desteklenir.
- Görsel hatasında yazılı fallback gösterilir. Görseller Next Image ile boyutlandırılır.
- Sayfa içeriği animasyon veya JavaScript çalışmasa da HTML içinde görünürdür.

## Fotoğraflar

Görseller temsili stok fotoğraflardır; Nezafet'in müşteri işleri olarak sunulmaz.
Yerel kopyalar `public/images/` içindedir. Kaynaklar:

- living.webp: https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- office.webp: https://images.unsplash.com/photo-1497366754035-f200968a6e72
- sofa.webp: https://images.unsplash.com/photo-1555041469-a586c61ea9bc
- cleaning.webp: https://images.unsplash.com/photo-1581578731548-c64695cc6952

Kaynak kullanım bilgisi: https://unsplash.com/license
Ek açıklama: https://help.unsplash.com/en/articles/2612315-can-i-use-unsplash-images-for-commercial-purposes
Bu fotoğraflar müşteri referansı veya şirketin gerçekleştirdiği işin kanıtı değildir.

## Yayın öncesi mevcut eksikler

Bu tasarım çalışması alan adı veya gerçek işletme bilgilerini uydurmaz. Önceden kalan `.example` canonical/sitemap adresleri gerçek alan adıyla değiştirilmelidir. Telefon, e-posta ve doğrulanmış hizmet kapsamı işletme tarafından tamamlanmalıdır. Servis detay sayfasındaki eski `img` için lint optimizasyon uyarısı ayrıca ele alınabilir.

## Sonraki içerik önerileri

Gerçek işlerden izinli önce/sonra fotoğrafları, işletmenin kendi kısa tanıtım videosu ve doğrulanmış müşteri değerlendirmeleri. Bu içerikler temin edilmeden sahte örneklerle gösterilmez.
