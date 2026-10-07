# A2 Kurs Planı (Deutsch da! A2)

Kaynak/referans: Goethe-Zertifikat A2 Wortliste (~1300 sözcük birimi) ve A2 Modellsatz/Übungssatz — yalnızca **kapsam** için.
Referans PDF'ler sadece gizli `docs/goethe-sources` dalında durur; main'e, `public/`'e veya uygulamaya kopyalanmaz.
Tüm cümleler, diyaloglar, sorular ve Türkçe açıklamalar özgündür. Goethe örnek cümleleri ve sınav soruları kullanılmaz.

## Yapı

- Kod: `src/content/a2/` (`COURSE_A2`, modül id'leri `a2-m01` …, ders `a2-m01-l1`, test `a2-m01-test`).
- Rotalar: mevcut `/module/:id` ve `/lesson/:id` (yeni rota yok). Müfredat → A2 sekmesi, Ayarlar → Kurs seviyesi A2.
- Her ders: kelime + dil bilgisi (tablo) + diyalog + okuma + karışık alıştırma (fill, mc, match, order, tf, translate, dikte, ≥2 dinleme) + konuşma + görev.
- Her modül testi ≥10 soru, geçme %60. Kalite koruması: `src/test/a2-course.test.tsx`.
- Kelimeler sözlüğe `level: 'A2'` ile girer; akıllı pratik ve tekrar kartları otomatik çalışır.
- Konuşmalarda A1 ile aynı isim havuzu (`src/content/speakerGenders.ts`); otel/iş sahnelerinde misafire du/ihr değil, A2 iş görüşmesi gibi resmi durumlarda **Sie** kullanılabilir (Speaking Lab kuralı yalnız Speaking Lab içeriği için).

## Modüller

| # | Modül (TR) | Almanca | Dil bilgisi odağı | Durum |
|---|---|---|---|---|
| 1 | Geçmişimi Anlatıyorum | Von früher erzählen | Perfekt (ayrılabilen/düzensiz), Präteritum sein/haben/Modal, vor/seit/nach | **hazır** |
| 2 | Aile, İlişkiler ve Kutlamalar | Familie & Feste | Dativ (kime?), iyelik Dativ, Dativ fiilleri (gefallen, schenken), tarih + zum/zur | **hazır** |
| 3 | Ev, Taşınma ve Komşular | Wohnen & Nachbarn | Wechselpräpositionen (wo?/wohin?), stellen/stehen, legen/liegen, ilan kısaltmaları, man darf/muss | **hazır** |
| 4 | Alışveriş, Giysi ve Şikâyet | Einkaufen & Reklamation | Sıfat çekimi (der/ein/Dativ), welch-/dies-, şikâyet kalıpları | **hazır** |
| 5 | Sağlık, Vücut ve Spor | Gesundheit & Sport | Emir kipi, sollen / sollte (tavsiye), dönüşlü fiiller, wehtun + Dativ | **hazır** |
| 6 | İş ve Meslek Hayatı | Arbeit & Beruf | weil / denn / dass / wenn yan cümleleri, başvuru, iş yerinde haber verme | **hazır** |
| 7 | Eğitim ve Dil Öğrenmek | Schule & Lernen | Präteritum modal, um … zu, Konnektoren deshalb/trotzdem, dil kursu kaydı | **hazır** |
| 8 | Seyahat, Tatil ve Ulaşım | Reisen & Verkehr | Yön edatları (nach/zu/in/an/auf) wohin?/wo?, zuerst/dann/danach, Perfekt sein/haben + konaklama | **hazır** |
| 9 | Boş Zaman, Medya ve Kültür | Freizeit & Medien | Komparativ/Superlativ, als / so … wie, Meiner Meinung nach, medya + etkinlik | **hazır** |
| 10 | Resmi İşler: Banka, Posta, Daire | Behörden & Dienstleistungen | Dolaylı sorular (W- / ob), Konjunktiv II kibarlık (könnten/würden/hätte/wäre), banka + daire + servis | **hazır** |
| 11 | Doğa, Hava ve Çevre | Natur & Umwelt | als / wenn, bağlaçların 3 grubu (aber · deshalb · weil, sondern/sonst), man sollte / Es ist wichtig, dass …; hava + doğa + çevre | **hazır** |
| 12 | Yemek, Davet ve Restoran | Essen & Einladungen | würde + mastar (istek/tercih/öneri), Relativsatz Nom/Akk önizleme, davet kabul/ret + sofra | **hazır** |
| 13 | Genel Tekrar ve A2 Sınav Provası | Wiederholung & Prüfungstraining | karma tekrar (Perfekt/Dativ/sıfat · yan cümleler/bağlaçlar · Konjunktiv II/karşılaştırma) + Lesen/Hören/Schreiben/Sprechen stratejileri, 16 soruluk final | **hazır** |

## Sınav (sonraki faz)

**Faz 1 hazır:** `/exam?mode=goethe-a2` — özgün deneme 1, süresiz pratik, puanlama (`src/lib/goetheA2.ts`). **Faz 2 hazır:** süreli sınav modu (Lesen 30 → Hören 30 → Schreiben 30 dk → Sprechen; bölüm kilitleri, resmi dinleme sayısı). **Faz 3 hazır:** özgün deneme 2 ve 3. **Faz 4a hazır:** konuşma bölümünde ses kaydı (yalnızca açık sayfada, cihazda). **Faz 4b hazır:** isteğe bağlı yapay zekâ geri bildirimi (yazma + konuşma; tahmin, puanı değiştirmez). A2 sınav motoru tamam. Kapsam: Lesen / Hören / Schreiben / Sprechen bölümleri, resmi süre ve puanlama yapısı Modellsatz'tan (biçim olarak) alınır; sorular özgün yazılır.

## Notlar

- Onboarding'de seviye A2/B1 seçen kullanıcı **A2 kursuyla** başlar (`courseLevelFor`; 6/13 modül hazır olunca açıldı).
- Avusturya varyantları kültür notlarında verilir (ör. *Ich bin krank gewesen*).
