# Araba Radyosu

<img src="icon-180.png" width="96" alt="Araba Radyosu simgesi">

Telefonda, özellikle arabada kullanmak için hazırlanmış sade bir internet radyosu. Büyük düğmeleri vardır, ana ekrana eklenebilir, hesap açmayı gerektirmez.

**Aç:** https://mndemirel-byte.github.io/radyo-car/

## Ekran görüntüleri

<p>
  <img src="docs/favoriler.png" width="270" alt="Favori kanallar ekranı, açık tema">
  <img src="docs/kanal-bul.png" width="270" alt="Kanal bulma ekranı, koyu tema">
</p>

## Özellikler

- Kanal adına ya da yapıştırılan web adresine göre arama; Popüler, Haber, Pop, Rock, Türkü, Arabesk, Caz ve Klasik için hazır listeler
- Dizinde `http://` ile kayıtlı kanalların `https://` adresini deneyip yanıt verenleri sonuçlara ekleme
- Favoriler: sıralama, yeniden adlandırma, yedekleme ve geri yükleme
- Yayın adresini elle ekleme (yalnızca `https://`)
- Kilit ekranı ve direksiyon tuşlarıyla favoriler arasında geçiş (cihaz destekliyorsa)
- Bağlantı koptuğunda kendiliğinden yeniden deneme
- 15, 30 ve 60 dakikalık uyku zamanlayıcısı
- Açık, koyu ve otomatik tema

## Telefona ekleme

- **iPhone:** Sayfayı Safari'de aç, Paylaş menüsünden **Ana Ekrana Ekle**'yi seç.
- **Android:** Sayfayı Chrome'da aç, menüden **Ana ekrana ekle**'yi seç.

Kanalı yola çıkmadan önce seç; sürüş sırasında telefonla ilgilenme.

## Bilmekte fayda var

- Favoriler ve ayarlar yalnızca cihazında, tarayıcının `localStorage` alanında saklanır. Başka cihaza geçmek için "Yedekle / geri yükle" bölümünü kullan.
- Arayüz çevrimdışı açılabilir, ama yayın dinlemek için internet gerekir.
- Uygulama yayın barındırmaz; kanalların kendi adreslerine bağlanır. Bazı kanallar yayıncının kısıtlamaları nedeniyle çalmayabilir.

## Geliştirme

Derleme adımı ve kurulacak paket yoktur. Service worker `file://` üzerinden çalışmadığı için klasörü yerel bir sunucuyla aç:

```sh
python -m http.server 8000
```

Ardından http://localhost:8000 adresine git.

| Dosya | Görevi |
|---|---|
| `index.html` | Arayüz, stiller ve uygulama kodu |
| `sw.js` | Çevrimdışı açılış için önbellek |
| `manifest.webmanifest` | Ana ekrana ekleme bilgileri |
| `icon-180.png`, `icon-512.png` | Uygulama simgeleri |

`main` dalına gönderilen değişiklikler GitHub Pages'te kendiliğinden yayınlanır.

## Kullanılan servisler

- [Radio Browser](https://www.radio-browser.info/): kanal dizini
- [hls.js](https://github.com/video-dev/hls.js): Safari dışındaki tarayıcılarda HLS yayınları (jsDelivr üzerinden yüklenir)

## Lisans

[MIT](LICENSE)
