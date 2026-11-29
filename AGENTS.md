# Nezafet Temizlik — Proje kuralları

## Kapsam ve doğrulanmış bilgiler
- Türkçe, profesyonel ve samimi bir temizlik şirketi sitesi geliştir; amaç hizmet keşfi ve hızlı WhatsApp iletişimidir.
- Hizmet bölgesi İstanbul’un Avrupa ve Anadolu (Asya) yakalarıdır. Yalnız Anadolu Yakası ile sınırlandırma.
- Kullanıcının verdiği telefon: `05523921102`. WhatsApp hedefi: `905523921102`; arama bağlantısı: `tel:+905523921102`.
- İletişim ve bölge bilgilerini `app/site-config.ts` üzerinden yönet; değişikliklerde başlıkları, FAQ, footer, iletişim sayfası ve SEO metinlerini de tara.
- Adres, e-posta, kuruluş yılı, sertifika, fiyat, müşteri yorumu, istatistik veya kesin ilçe uygunluğu uydurma. Gerçek alan adı doğrulanmadan örnek canonical adresini yayına hazır sayma.

## Tasarım ve işlev
- Beyaz ağırlıklı, ferah ama görsel açıdan güçlü bir tasarım kullan. Marka renkleri: #FFFFFF, #F5F8FA, #16A6A1, #19344A, #E9F5F3.
- Kullanıcı sıradan ve aşırı sade tasarımı istemiyor. Modernlik talebini yalnız glow, rozet veya daha çok animasyon ekleyerek karşılama; kompozisyon, tipografi, fotoğraflar ve işlevsel etkileşimleri geliştir.
- Mobil menü, klavye erişimi, görünür odak, reduced-motion ve görsel hata yedeğini koru. 320, 390, 768 ve 1440 piksel genişliklerde taşma kontrolü yap.
- Ana sayfa stilleri `.nx-site` kapsamında; iç sayfaları bozmadan değiştir. Mevcut Next.js, React, TypeScript ve CSS yapısını kullan; Tailwind’in kurulu olduğunu varsayma.
- WhatsApp CTA’ları doğru numaraya ve hizmete özgü, URL-encoded mesajlara gitmeli. Form mesajı hazırlar; backend yokken gönderilmiş gibi davranamaz. Test için gerçek mesaj gönderme.

## Çalışma yöntemi
- Değişiklikten önce dosyaları, kullanımları ve package.json scriptlerini oku. Git varlığını kontrol et; yoksa commit/branch varmış gibi davranma.
- Kaynak kodu araçlarla değiştir; kapsam dışı refaktör, yeni bağımlılık, commit veya push yapma.
- Yarıda kalan bir turdan sonra dosyaların veya çalışan sunucunun güncel olduğunu varsayma; kaynak ve servis edilen çıktıyı yeniden kontrol et.
- Bu projede tekrarlayan işlemler için `nezafet-web-workflow` skill’ini yükle.

## Çalıştırma ve doğrulama
- Geliştirme: `npm run dev`. Production: `npm run build` ardından `npm run start`. Varsayılan adres: `http://localhost:3000`.
- Aynı derleme dizinini kullanan dev/build/start işlemlerini çakıştırma. Build öncesinde yalnız bu projeye ait sunucuyu kontrollü durdur; başka Node süreçlerini topluca öldürme.
- Sunucunun önceki turda açık olması bugün açık olduğunu kanıtlamaz. Portu ve HTTP yanıtını kontrol et. Başlatma komutunun başarılı dönmesi yeterli değildir.
- Değişikliklerden sonra `npm run lint`, `npm run typecheck`, `npm run build` çalıştır. Yapılandırma için `node --test scripts/contact-config.test.mjs`; sunucu açıkken `node --test scripts/verify-site.mjs` çalıştır.
- HTTP 200 yanında HTML’in referans verdiği CSS/JS dosyalarını, resimleri ve gerçek tarayıcı etkileşimlerini doğrula. Hataları yakalayıp sıfır çıkışla biten scripti başarılı test sayma.
- Son yanıtta yalnız doğrulanan sonucu, kalan uyarıları ve erişim adresini bildir. Arka plan sürecini kalıcı servis gibi sunma. Kullanıcı kendi terminalinde çalıştırırken terminal açık kalır; durdurmak için Ctrl+C kullanılır.
