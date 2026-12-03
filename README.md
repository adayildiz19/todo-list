# Yapılacaklar Listesi

Basit, modern ve tarayıcıda çalışan bir yapılacaklar (todo) uygulaması.  
Hiçbir harici kütüphane veya sunucu gerektirmez — sadece HTML, CSS ve JavaScript ile yazılmıştır.

![Yapılacaklar Listesi](https://img.shields.io/badge/status-aktif-brightgreen)
![Lisans](https://img.shields.io/badge/lisans-MIT-blue)

---

## Özellikler

- Yeni görev ekleme
- Görevleri tamamlandı olarak işaretleme / geri alma
- Görev silme
- Verilerin `localStorage` ile kalıcı olarak saklanması (sayfa yenilense bile kaybolmaz)
- Mobil uyumlu, sade ve modern arayüz
- Türkçe arayüz
- Enter tuşu ile hızlı görev ekleme
- Boş görev eklenmesini engelleme

---


---

## Teknolojiler

| Teknoloji       | Açıklama                          |
|-----------------|-----------------------------------|
| HTML5           | Yapı                             |
| CSS3            | Modern ve responsive tasarım     |
| Vanilla JS      | Tüm işlevsellik                  |
| localStorage    | Verilerin tarayıcıda saklanması  |

---



## Dosya Yapısı

```
yapilacaklar-listesi/
├── index.html      # Uygulamanın tamamı (HTML + CSS + JavaScript)
└── README.md       # Proje dokümantasyonu
```

Proje tek dosya (`index.html`) olarak tasarlanmıştır. CSS ve JavaScript kodları HTML içinde gömülüdür.

---

## Kullanım

1. Üstteki metin kutusuna görev yazın.
2. **Ekle** butonuna tıklayın veya **Enter** tuşuna basın.
3. Görevin solundaki kutu ile tamamlandı durumunu değiştirin (⬜ → ✅).
4. Sağdaki çöp kutusu ikonu ile görevi silin.

> **Not:** Tüm veriler tarayıcınızın `localStorage` alanında tutulur.  
> Farklı bir tarayıcı, gizli sekme veya cihaz kullanırsanız görevler görünmez.

---

## Gelecek Özellikler (Roadmap)

Aşağıdaki özellikler ileride eklenebilir:

- [ ] Görev düzenleme (çift tıklayarak veya düzenle butonu ile)
- [ ] Görev önceliği (Yüksek / Orta / Düşük)
- [ ] Kategoriler / etiketler
- [ ] Tamamlanan görevleri filtreleme (Tümü / Aktif / Tamamlanan)
- [ ] Karanlık mod (Dark Mode)
- [ ] Görevleri sıralama (sürükle-bırak)
- [ ] Dışa aktarma (JSON / TXT)
- [ ] Çoklu dil desteği

---


### Katkı Kuralları

- Kodun okunabilir ve düzenli olmasına dikkat edin
- Yeni özellik eklerken mümkün olduğunca sade tutun
- Büyük değişiklikler için önce issue açmanız önerilir

---

## Bilinen Sınırlamalar

- Veriler sadece tarayıcıda saklanır (sunucu tarafı yoktur)
- Farklı cihazlar arasında senkronizasyon yoktur
- Görev düzenleme henüz desteklenmemektedir

---

## Lisans

Bu proje **MIT Lisansı** ile lisanslanmıştır.  
İstediğiniz gibi kullanabilir, değiştirebilir ve dağıtabilirsiniz.

