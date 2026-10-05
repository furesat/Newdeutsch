import type { Module } from '@/types/content';

export const m06: Module = {
  id: 'm06',
  order: 6,
  title: 'Alışveriş',
  titleDe: 'Einkaufen',
  goal: 'Markette/mağazada alışveriş yapmak, fiyat sormak, miktar belirtmek, ödemek.',
  icon: 'ShoppingCart',
  lessons: [
    {
      id: 'm06-l1',
      order: 1,
      title: 'Market ve Fiyat',
      canDo: 'Fiyat sorabilir, fiyatları anlayıp söyleyebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Market',
          items: [
            { de: 'der Supermarkt', tr: 'süpermarket', pron: 'zupa-markt', article: 'der' },
            { de: 'das Geschäft', tr: 'dükkân', pron: 'geşeft', article: 'das' },
            { de: 'kaufen', tr: 'satın almak', pron: 'kaufın' },
            { de: 'kosten', tr: '(fiyat) tutmak', pron: 'kostın' },
            { de: 'der Preis', tr: 'fiyat', pron: 'prays', article: 'der' },
            { de: 'der Euro / der Cent', tr: 'euro / sent', pron: 'oyro / sent' },
            { de: 'billig / teuer', tr: 'ucuz / pahalı', pron: 'bilih / toya' },
            { de: 'das Sonderangebot', tr: 'indirim/kampanya', pron: 'zonda-angebot', article: 'das' },
            { de: 'das Obst / das Gemüse', tr: 'meyve / sebze', pron: 'obst / gemüze' },
            { de: 'die Eier', tr: 'yumurtalar', pron: 'aya', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Fiyat sorma ve söyleme',
          explanationMd:
            '**Was kostet das? / Wie viel kostet das?** = Bu kaça? Çoğul → **kosten**: *Was **kosten** die Äpfel?* Fiyat: *Das kostet **2 Euro 50**.* (2,50 €). Karşılaştırma: *Das ist **billig** / **zu teuer**.* (çok pahalı).',
          examples: [
            { de: 'Was kostet das Brot? – Zwei Euro zwanzig.', tr: 'Ekmek kaça? – 2 euro 20.' },
          ],
          pitfalls: [
            'Tekil kostet, çoğul kosten: Was kostet das Brot? / Was kosten die Eier?',
            'Fiyatta Euro/Cent söylenir ama günlükte sık atlanır: "zwei fünfzig".',
            'zu teuer = "çok pahalı"; sadece teuer = pahalı.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Markette fiyat',
          register: 'formell',
          lines: [
            { speaker: 'Sen', de: 'Entschuldigung, was kostet das Brot?', tr: 'Affedersiniz, ekmek kaça?' },
            { speaker: 'Satıcı', de: 'Zwei Euro zwanzig.', tr: '2 euro 20.' },
            { speaker: 'Sen', de: 'Und die Eier?', tr: 'Ya yumurtalar?' },
            { speaker: 'Satıcı', de: 'Die kosten drei Euro.', tr: 'Onlar 3 euro.' },
            { speaker: 'Sen', de: 'Gut, ich nehme beides.', tr: 'Tamam, ikisini de alıyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben kauft im Supermarkt ein. Sie braucht Milch, Brot und Obst. Die Milch kostet einen Euro, das Brot zwei Euro. Heute ist das Obst im Sonderangebot.',
          textTr: 'Gülben markette alışveriş yapar. Süt, ekmek ve meyveye ihtiyacı var. Süt bir euro, ekmek iki euro. Bugün meyve indirimde.',
          questions: [
            { q: 'Was braucht Gülben?', a: 'Milch, Brot und Obst.' },
            { q: 'Was ist im Sonderangebot?', a: 'das Obst.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Entschuldigung, was kostet das Brot?', answer: 'Entschuldigung, was kostet das Brot?', tr: 'Affedersiniz, ekmek kaça?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Zwei Euro ___.', blanks: [{ answer: 'zwanzig' }], audioText: 'Zwei Euro zwanzig.', hint: '2 euro 20.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu kaça?"', answer: 'Was kostet das', alts: ['Was kostet das?', 'Wie viel kostet das', 'Wie viel kostet das?'] },
            { kind: 'fill', promptMd: 'kostet/kosten: Was ___ das Brot? Was ___ die Eier?', blanks: [{ answer: 'kostet' }, { answer: 'kosten' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Fiyat oku: 2,50 €', answer: 'zwei Euro fünfzig', alts: ['zwei Euro fuenfzig'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Fiyat oku: 12,99 €', answer: 'zwölf Euro neunundneunzig', alts: ['zwoelf Euro neunundneunzig'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu çok pahalı."', answer: 'Das ist zu teuer' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Süte ihtiyacım var."', answer: 'Ich brauche Milch' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'billig', right: 'ucuz' }, { left: 'teuer', right: 'pahalı' }, { left: 'der Preis', right: 'fiyat' }, { left: 'das Obst', right: 'meyve' }, { left: 'das Gemüse', right: 'sebze' }] },
            { kind: 'order', promptMd: '„Ekmek ne kadar?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'kostet', 'das', 'Brot?'], answer: 'Was kostet das Brot?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Elmalar kaç para?', audioText: 'Die Äpfel kosten zwei Euro fünfzig.', options: ['2,50 €', '2,15 €', '5,20 €'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Heute ist der Käse im Sonderangebot. Er ist billig.', statement: 'Der Käse ist heute teuer.', answer: false, explanation: 'billig = ucuz → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '5 ürün düşün, her biri için "Was kostet …?" sor ve hayalî bir fiyat söyle.',
          modelPhrases: ['Was kostet das Brot? = Ekmek ne kadar?', 'Das kostet zwei Euro fünfzig. = İki euro elli (cent) tutuyor.', 'Das ist zu teuer. = Bu çok pahalı.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bu kaça?', back: 'Was kostet das?' },
            { front: 'çok pahalı', back: 'zu teuer' },
            { front: 'indirim', back: 'das Sonderangebot' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Market zincirleri',
          bodyMd:
            'Avusturya market zincirleri: **Billa, Spar, Hofer** (Aldi), **Lidl, Penny**. **Pazar günleri marketler kapalıdır** — alışverişini cumartesiye kadar yap. Bazı şişe/kutularda **Pfand** (depozito) olabilir.',
        },
        {
          type: 'task',
          instruction: 'Bir market fişi hayal et; 5 ürün + fiyatlarını Almanca yaz, toplamı söyle.',
        },
      ],
    },
    {
      id: 'm06-l2',
      order: 2,
      title: 'Miktar ve Ödeme',
      canDo: 'Ne kadar/kaç tane istediğimi belirtebilir, nakit/kartla ödeyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Miktar & ödeme',
          items: [
            { de: 'das Kilo / das Gramm', tr: 'kilo / gram', pron: 'kilo / gram' },
            { de: 'das Stück', tr: 'adet/parça', pron: 'iştük', article: 'das' },
            { de: 'die Flasche', tr: 'şişe', pron: 'flaşe', article: 'die' },
            { de: 'die Packung', tr: 'paket', pron: 'pakung', article: 'die' },
            { de: 'ein bisschen', tr: 'biraz', pron: 'ayn bishen' },
            { de: 'viel / wenig', tr: 'çok / az', pron: 'fiil / veenih' },
            { de: 'bar / mit Karte', tr: 'nakit / kartla', pron: 'bar / mit karte' },
            { de: 'die Kasse', tr: 'kasa', pron: 'kase', article: 'die' },
            { de: 'die Tüte / das Sackerl', tr: 'poşet (🇦🇹 Sackerl)', pron: 'tüte / zakerl' },
            { de: 'brauchen', tr: 'ihtiyaç duymak', pron: 'brauhın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Miktar + ödeme',
          explanationMd:
            'Miktar: sayı + birim + ürün (birim çoğullaşmaz): *ein Kilo Äpfel, zwei Stück Kuchen, eine Flasche Wasser, 200 Gramm Käse.* İstek: *Ich möchte ein Kilo Tomaten.* Ödeme: **Bar oder mit Karte?** Toplam: **Wie viel macht das (zusammen)?** → *Das macht 8 Euro 50.*',
          examples: [{ de: 'Ich brauche zwei Flaschen Wasser.', tr: 'İki şişe suya ihtiyacım var.' }],
          pitfalls: [
            'Ölçü birimleri sayıdan sonra çoğullaşmaz: "zwei Kilo", "drei Stück".',
            'brauchen + Akkusativ: Ich brauche eine Tüte.',
            '"mit Karte" / "bar"; "mit dem Karte" YANLIŞ.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kasada',
          register: 'formell',
          lines: [
            { speaker: 'Sen', de: 'Ich möchte ein Kilo Äpfel und zwei Flaschen Wasser.', tr: 'Bir kilo elma ve iki şişe su istiyorum.' },
            { speaker: 'Satıcı', de: 'Sonst noch etwas?', tr: 'Başka bir şey?' },
            { speaker: 'Sen', de: 'Nein, danke. Wie viel macht das?', tr: 'Hayır, teşekkürler. Ne kadar tutuyor?' },
            { speaker: 'Satıcı', de: 'Das macht sieben Euro. Bar oder mit Karte?', tr: '7 euro. Nakit mi kartla mı?' },
            { speaker: 'Sen', de: 'Mit Karte, bitte. Und ein Sackerl, bitte.', tr: 'Kartla, lütfen. Bir de poşet, lütfen.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'An der Kasse bezahlt Mert mit Karte. Er kauft ein Kilo Tomaten, 200 Gramm Käse und eine Packung Eier. Das macht zusammen neun Euro.',
          textTr: 'Kasada Mert kartla öder. Bir kilo domates, 200 gram peynir ve bir paket yumurta alır. Toplam dokuz euro.',
          questions: [
            { q: 'Wie bezahlt Mert?', a: 'mit Karte.' },
            { q: 'Wie viel macht das zusammen?', a: 'neun Euro.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir kilo elma istiyorum."', answer: 'Ich möchte ein Kilo Äpfel', alts: ['Ich moechte ein Kilo Aepfel'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"İki şişe su istiyorum."', answer: 'Ich möchte zwei Flaschen Wasser', alts: ['Ich moechte zwei Flaschen Wasser'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Toplam ne kadar?"', answer: 'Wie viel macht das', alts: ['Wie viel macht das?', 'Wie viel macht das zusammen', 'Wie viel macht das zusammen?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kartla ödüyorum."', answer: 'Ich zahle mit Karte', alts: ['Ich bezahle mit Karte'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → zwei Kilos Tomaten', answer: 'zwei Kilo Tomaten' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir poşet, lütfen." (🇦🇹)', answer: 'Ein Sackerl, bitte', alts: ['Ein Sackerl bitte'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Flasche', right: 'şişe' }, { left: 'die Packung', right: 'paket' }, { left: 'die Kasse', right: 'kasa' }, { left: 'das Sackerl', right: 'poşet (🇦🇹)' }, { left: 'brauchen', right: 'ihtiyaç duymak' }] },
            { kind: 'order', promptMd: '„Ne kadar tutuyor?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'viel', 'macht', 'das?'], answer: 'Wie viel macht das?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kaç şişe süt istiyor?', audioText: 'Ein Kilo Äpfel und zwei Flaschen Milch, bitte.', options: ['Bir', 'İki', 'Üç'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Ich zahle bar, nicht mit Karte.', statement: 'Die Person zahlt mit Karte.', answer: false, explanation: 'bar = nakit → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Kasada ödeme diyaloğunu canlandır: sipariş → toplam → ödeme şekli.',
          modelPhrases: ['Ich möchte ein Kilo Äpfel. = Bir kilo elma istiyorum.', 'Wie viel macht das? = Ne kadar tuttu?', 'Mit Karte, bitte. = Kartla, lütfen.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Toplam ne kadar?', back: 'Wie viel macht das?' },
            { front: 'Nakit mi kartla mı?', back: 'Bar oder mit Karte?' },
            { front: 'bir kilo', back: 'ein Kilo' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Sackerl & nakit',
          bodyMd:
            'Poşet = **Sackerl** (Almanya: Tüte/Beutel). Çoğu markette poşet ücretlidir; bez çanta tercih edilir. Kartla ödeme yaygındır ama küçük dükkânlar için biraz **nakit (bar)** bulundur.',
        },
        {
          type: 'task',
          instruction: '4 üründen oluşan bir alışverişin tam kasa diyaloğunu yaz (miktar + toplam + ödeme).',
        },
      ],
    },
    {
      id: 'm06-l3',
      order: 3,
      title: 'Giysi ve Mağaza',
      canDo: 'Giysi alabilir, beden/renk sorabilir, "yakıştı mı?" diyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Giysi & mağaza',
          items: [
            { de: 'die Jacke', tr: 'ceket', pron: 'yake', article: 'die' },
            { de: 'die Hose', tr: 'pantolon', pron: 'hoze', article: 'die' },
            { de: 'das T-Shirt', tr: 'tişört', pron: 'ti-şört', article: 'das' },
            { de: 'das Kleid', tr: 'elbise', pron: 'klayt', article: 'das' },
            { de: 'der Pullover', tr: 'kazak', pron: 'pullova', article: 'der' },
            { de: 'die Schuhe', tr: 'ayakkabılar', pron: 'şue', article: 'die' },
            { de: 'die Größe', tr: 'beden', pron: 'gröse', article: 'die' },
            { de: 'die Farbe', tr: 'renk', pron: 'farbe', article: 'die' },
            { de: 'anprobieren', tr: 'denemek (ayrılabilen)', pron: 'an-probiirın' },
            { de: 'passen', tr: 'uymak/yakışmak', pron: 'pasın' },
            { de: 'rot / blau / grün / schwarz', tr: 'kırmızı / mavi / yeşil / siyah', pron: 'rot / blau / grün / şvarts' },
            { de: 'gelb', tr: 'sarı', pron: 'gelp' },
            { de: 'weiß', tr: 'beyaz', pron: 'vays' },
            { de: 'grau', tr: 'gri', pron: 'grau' },
            { de: 'braun', tr: 'kahverengi', pron: 'braun' },
            { de: 'orange', tr: 'turuncu', pron: 'oranj' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Giysi alma kalıpları',
          explanationMd:
            '*Ich suche **eine** Jacke.* (Akkusativ) · *Welche **Größe** haben Sie?* → *Größe M / 38.* · *Kann ich das **anprobieren**?* · *Das **passt** (gut/nicht).* / *Das **steht** dir gut.* (sana yakışıyor).',
          examples: [{ de: 'Ich suche eine Jacke in Schwarz.', tr: 'Siyah bir ceket arıyorum.' }],
          pitfalls: [
            'passen (beden) ≠ stehen (yakışma): Die Hose passt / Die Farbe steht dir.',
            'anprobieren ayrılabilen: Ich probiere die Jacke an.',
            'Renkler yüklem olunca çekilmez: Die Jacke ist rot.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Mağazada',
          register: 'formell',
          lines: [
            { speaker: 'Görevli', de: 'Kann ich Ihnen helfen?', tr: 'Yardımcı olabilir miyim?' },
            { speaker: 'Sen', de: 'Ja, ich suche eine Jacke in Schwarz.', tr: 'Evet, siyah bir ceket arıyorum.' },
            { speaker: 'Görevli', de: 'Welche Größe haben Sie?', tr: 'Hangi bedensiniz?' },
            { speaker: 'Sen', de: 'Größe M. Kann ich das anprobieren?', tr: 'M beden. Bunu deneyebilir miyim?' },
            { speaker: 'Görevli', de: 'Natürlich, die Umkleidekabine ist dort.', tr: 'Tabii, soyunma kabini orada.' },
            { speaker: 'Sen', de: 'Danke. Es passt gut!', tr: 'Teşekkürler. İyi oldu!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben braucht eine neue Hose. Sie geht in ein Geschäft und probiert eine blaue Hose an. Die Hose passt gut, aber sie ist ein bisschen teuer. Gülben kauft sie trotzdem.',
          textTr: 'Gülben yeni bir pantolona ihtiyaç duyar. Bir dükkâna gider ve mavi bir pantolon dener. Pantolon iyi olur ama biraz pahalı. Gülben yine de alır.',
          questions: [
            { q: 'Was probiert Gülben an?', a: 'eine blaue Hose.' },
            { q: 'Passt die Hose?', a: 'Ja, sie passt gut.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir ceket arıyorum."', answer: 'Ich suche eine Jacke' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bunu deneyebilir miyim?"', answer: 'Kann ich das anprobieren', alts: ['Kann ich das anprobieren?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Hangi bedensiniz?"', answer: 'Welche Größe haben Sie', alts: ['Welche Größe haben Sie?', 'Welche Groesse haben Sie'] },
            { kind: 'fill', promptMd: 'anprobieren: Ich ___ die Jacke ___ .', blanks: [{ answer: 'probiere' }, { answer: 'an' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"İyi oldu/uydu."', answer: 'Das passt gut' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ceket kırmızı."', answer: 'Die Jacke ist rot' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Hose', right: 'pantolon' }, { left: 'das Kleid', right: 'elbise' }, { left: 'der Pullover', right: 'kazak' }, { left: 'die Größe', right: 'beden' }, { left: 'die Farbe', right: 'renk' }] },
            { kind: 'order', promptMd: '„Bunu deneyebilir miyim?“ — kelimeleri doğru sıraya diz.', words: ['Kann', 'ich', 'das', 'anprobieren?'], answer: 'Kann ich das anprobieren?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Ne arıyor?', audioText: 'Haben Sie die Hose in Blau, Größe M?', options: ['Siyah ceket, M beden', 'Mavi elbise, S beden', 'Mavi pantolon, M beden'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Das Kleid ist schön, aber es passt nicht.', statement: 'Das Kleid passt gut.', answer: false, explanation: 'es passt nicht = uymuyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir mağaza diyaloğu canlandır: ne aradığın → beden → deneme → "passt".',
          modelPhrases: ['Ich suche eine Jacke. = Bir ceket arıyorum.', 'Welche Größe haben Sie? – Größe M. = Hangi bedensiniz? – M beden.', 'Das passt gut! = İyi oldu / çok yakıştı!'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bunu deneyebilir miyim?', back: 'Kann ich das anprobieren?' },
            { front: 'beden', back: 'die Größe' },
            { front: 'İyi oldu', back: 'Das passt gut.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Beden sistemi',
          bodyMd:
            'Avrupa beden sistemi kullanılır (36/38/40; ayakkabı 37/38/39). Mağazada **"Kann ich Ihnen helfen?"** çok duyulur; sadece bakıyorsan kibarca *"Danke, ich schaue nur."* diyebilirsin.',
        },
        {
          type: 'task',
          instruction: 'Bir giysi alışverişini anlatan 5 cümle yaz (ne aradın, beden, renk, denedin, aldın mı).',
        },
      ],
    },
  ],
  test: {
    id: 'm06-test',
    title: 'Modül 6 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: '"Bu kaça?"', answer: 'Was kostet das', alts: ['Was kostet das?'] },
      { kind: 'fill', promptMd: 'kostet/kosten: Was ___ die Eier?', blanks: [{ answer: 'kosten' }] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Fiyat oku: 12,99 €', answer: 'zwölf Euro neunundneunzig', alts: ['zwoelf Euro neunundneunzig'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bir kilo elma istiyorum."', answer: 'Ich möchte ein Kilo Äpfel', alts: ['Ich moechte ein Kilo Aepfel'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Toplam ne kadar?"', answer: 'Wie viel macht das', alts: ['Wie viel macht das?'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bunu deneyebilir miyim?"', answer: 'Kann ich das anprobieren', alts: ['Kann ich das anprobieren?'] },
      { kind: 'fill', promptMd: 'anprobieren: Ich ___ die Hose ___ .', blanks: [{ answer: 'probiere' }, { answer: 'an' }] },
      { kind: 'mc', promptMd: '🇦🇹 Poşet kelimesi:', options: ['das Sackerl', 'die Tüte', 'der Beutel'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Toplam ne kadar?', audioText: 'Das kostet zusammen neun Euro achtzig.', options: ['8,90 €', '19,80 €', '9,80 €'], correctIndex: 2 },
      { kind: 'tf', textDe: 'Ich brauche ein Kilo Äpfel und eine Packung Milch.', statement: 'Die Person braucht Äpfel.', answer: true, explanation: 'ein Kilo Äpfel = bir kilo elma → richtig.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Jacke', right: 'ceket' }, { left: 'die Schuhe', right: 'ayakkabılar' }, { left: 'kaufen', right: 'satın almak' }, { left: 'weiß', right: 'beyaz' }, { left: 'die Tüte', right: 'poşet' }] },
      { kind: 'order', promptMd: '„Ceket ne kadar?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'kostet', 'die', 'Jacke?'], answer: 'Was kostet die Jacke?' },
    ],
  },
};
