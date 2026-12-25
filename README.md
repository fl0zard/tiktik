# Tıktık

iPhone'un arkasına iki kez dokun, gelirini, giderini ya da ödemeni yaz, kaydet.

- Ekranın 1/3'ü kadar kayıt penceresi: tür, tutar, açıklama, tarih ve saat
- Güne göre liste, her kayıtta **Düzenle** ve **Sil** (silineni geri alma var)
- Aylık kalan, gelir, gider ve ödeme toplamı
- Axolotl maskot: dokunduğun yere bakar, 30 saniye işlem olmazsa uyur, rengi ayarlardan seçilir, istenirse kaldırılır
- Yedek alma ve geri yükleme
- 5 renk teması (ayarlardan seçilir), açık ve koyu görünüm, internetsiz açılma

Kayıtlar sadece kullanan kişinin telefonunda durur. GitHub'a ya da başka bir yere gönderilmez.

## Yayınlama (bir kez)

1. GitHub'da **Public** bir depo aç, adı `tiktik` olsun.
2. **Add file › Upload files** ile bu klasördeki dosyaların hepsini yükle, **Commit changes** de. Dosyalar bir alt klasörde değil, doğrudan deponun içinde olmalı.
3. **Settings › Pages** bölümünde Branch olarak `main` ve `/ (root)` seç, **Save** de.
4. Birkaç dakika sonra uygulama şu adreste açılır: `https://KULLANICI-ADIN.github.io/tiktik/`

Arkadaşına bu adresi gönder.

## iPhone'a kurma (herkes kendi telefonunda)

1. Adresi **Safari**'de aç, **Paylaş › Ana Ekrana Ekle** de. "Web uygulaması olarak aç" görünüyorsa açık kalsın.
2. Ana ekrandaki Tıktık'ı aç, kayıt penceresini kapat, sağ üstteki ayar simgesine dokun. Kestirme bağlantısını **Kopyala**.
3. **Kestirmeler** uygulamasında **+** › **URL'leri Aç** eylemini ekle, bağlantıyı yapıştır, adını **Tıktık** koy.
4. Kestirmeyi bir kez elle çalıştır. Açılmazsa ayarlardaki ikinci bağlantıyı dene.
5. **Ayarlar › Erişilebilirlik › Dokunma › Arkaya Dokunma › Çift Dokunma** listesinden **Tıktık**'ı seç.

## Bilmen gerekenler

- Safari ile ana ekrandaki uygulama kayıtları ayrı tutar. Kayıtları hep ana ekrandaki uygulamadan gir.
- Ana ekrandan silersen kayıtlar da silinir. Önce ayarlardan **Yedek al**.
- `webapp://` bağlantısı Apple'ın belgelediği bir yöntem değil; ileride bir iOS güncellemesiyle değişebilir. O durumda uygulama ana ekrandan çalışmaya devam eder.
