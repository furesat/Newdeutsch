import type { Module } from '@/types/content';

// A2 · Modül 3 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında (+ gündelik hayatta şart olan Nebenkosten/Strom); cümleler özgün.
export const a2m03: Module = {
  id: 'a2-m03',
  order: 3,
  title: 'Ev, Taşınma ve Komşular',
  titleDe: 'Wohnen & Nachbarn',
  goal: 'Eşyaların yerini wo?/wohin? ile söyleyebilir, ev ilanını anlayabilir, taşınmayı anlatabilir ve komşularla ev kuralları hakkında konuşabilirim.',
  icon: 'Home',
  lessons: [
    {
      id: 'a2-m03-l1',
      order: 1,
      title: 'Evin İçi: wo? ve wohin?',
      canDo: '"Das Bild hängt an der Wand" / "Ich hänge das Bild an die Wand" farkını kullanarak eşyaların yerini anlatabilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Odada',
          items: [
            { de: 'die Wand', tr: 'duvar', pron: 'vant', article: 'die', plural: 'die Wände' },
            { de: 'der Boden', tr: 'zemin, yer', pron: 'boodın', article: 'der', plural: 'die Böden' },
            { de: 'das Fenster', tr: 'pencere', pron: 'fenstır', article: 'das', plural: 'die Fenster' },
            { de: 'die Tür', tr: 'kapı', pron: 'tüür', article: 'die', plural: 'die Türen' },
            { de: 'hängen', tr: 'asmak; asılı durmak', pron: 'hengın' },
            { de: 'hell', tr: 'aydınlık', pron: 'hel' },
            { de: 'dunkel', tr: 'karanlık', pron: 'dunkıl' },
            { de: 'der Teppich', tr: 'halı', pron: 'tepih', article: 'der', plural: 'die Teppiche' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Wechselpräpositionen: wo? → Dativ, wohin? → Akkusativ',
          explanationMd:
            '**in, an, auf, über, unter, vor, hinter, neben, zwischen** iki hâli de alabilir. **Wo?** (nerede? durum) → **Dativ**: *Das Buch liegt auf **dem** Tisch.* **Wohin?** (nereye? hareket) → **Akkusativ**: *Ich lege das Buch auf **den** Tisch.* Fiil çiftleri: **stellen → stehen** (dik), **legen → liegen** (yatay), **hängen → hängen** (asmak/asılı), **setzen → sitzen**. Kısaltmalar: in dem = **im**, an dem = **am**, in das = **ins**.',
          tables: [
            {
              headers: ['Hareket (wohin? + Akk.)', 'Durum (wo? + Dat.)'],
              rows: [
                ['Ich stelle die Lampe in die Ecke.', 'Die Lampe steht in der Ecke.'],
                ['Ich lege den Teppich auf den Boden.', 'Der Teppich liegt auf dem Boden.'],
                ['Ich hänge das Bild an die Wand.', 'Das Bild hängt an der Wand.'],
                ['Ich setze mich neben das Fenster.', 'Ich sitze neben dem Fenster.'],
              ],
            },
          ],
          examples: [
            { de: 'Wohin stellst du das Sofa? – Vor das Fenster.', tr: 'Kanepeyi nereye koyuyorsun? – Pencerenin önüne.' },
            { de: 'Wo ist der Schlüssel? – Er liegt auf dem Regal.', tr: 'Anahtar nerede? – Rafın üstünde duruyor.' },
            { de: 'Die Katze schläft unter dem Bett.', tr: 'Kedi yatağın altında uyuyor.' },
          ],
          pitfalls: [
            'Aynı edat, iki hâl: auf den Tisch (nereye) ↔ auf dem Tisch (nerede).',
            'stellen/legen/hängen + Akkusativ; stehen/liegen/hängen + Dativ.',
            'zwischen + Dativ çoğul: zwischen den Fenstern.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yeni dairede eşyaları yerleştirirken',
          register: 'informell',
          lines: [
            { speaker: 'Emma', de: 'Wohin stellen wir das Sofa?', tr: 'Kanepeyi nereye koyalım?' },
            { speaker: 'Gülben', de: 'An die Wand, neben das Fenster. Dann ist es hell.', tr: 'Duvara, pencerenin yanına. O zaman aydınlık olur.' },
            { speaker: 'Emma', de: 'Gut. Und das große Bild?', tr: 'İyi. Ya büyük tablo?' },
            { speaker: 'Gülben', de: 'Das hängen wir über das Sofa.', tr: 'Onu kanepenin üstüne asalım.' },
            { speaker: 'Emma', de: 'Wo sind eigentlich die Schrauben? – Ah, sie liegen unter dem Karton.', tr: 'Bu arada vidalar nerede? – Ha, kolinin altındalar.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Mein Zimmer ist klein, aber hell. Das Bett steht an der Wand, und neben dem Bett steht ein Regal. Auf dem Regal liegen meine Bücher. Über dem Schreibtisch hängt eine Lampe. In der Ecke steht eine große Pflanze, und auf dem Boden liegt ein bunter Teppich.',
          textTr:
            'Odam küçük ama aydınlık. Yatak duvarın dibinde duruyor ve yatağın yanında bir raf var. Rafın üstünde kitaplarım duruyor. Çalışma masasının üstünde bir lamba asılı. Köşede büyük bir bitki var ve yerde rengârenk bir halı seriliyor.',
          questions: [
            { q: 'Wo liegen die Bücher?', a: 'Auf dem Regal.' },
            { q: 'Was hängt über dem Schreibtisch?', a: 'Eine Lampe.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Das Bild hängt an der Wand.', answer: 'Das Bild hängt an der Wand.', tr: 'Tablo duvarda asılı.' },
            { kind: 'fill', promptMd: '"Kitabı masanın üstüne koyuyorum." → Ich lege das Buch auf ___ Tisch.', blanks: [{ answer: 'den' }] },
            { kind: 'fill', promptMd: '"Kitap masanın üstünde duruyor." → Das Buch liegt auf ___ Tisch.', blanks: [{ answer: 'dem' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die Lampe steht in der ___ .', blanks: [{ answer: 'Ecke' }], audioText: 'Die Lampe steht in der Ecke.', hint: 'Lamba köşede duruyor.' },
            { kind: 'mc', promptMd: '"Ich stelle die Vase ___ Fenster." (pencerenin önüne)', options: ['vor das', 'vor dem', 'vor der'], correctIndex: 0, explanation: 'stellen = hareket → Akkusativ: vor das Fenster.' },
            { kind: 'mc', promptMd: 'Hangisi doğru? (durum)', options: ['Die Katze liegt unter dem Bett.', 'Die Katze liegt unter das Bett.', 'Die Katze legt unter dem Bett.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Tabloyu kanepenin üstüne asıyoruz."', answer: 'Wir hängen das Bild über das Sofa', alts: ['Wir hängen das Bild über die Couch'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Der Teppich liegt auf den Boden.', answer: 'Der Teppich liegt auf dem Boden' },
            { kind: 'match', promptMd: 'Hareket fiilini durum fiiliyle eşleştir.', pairs: [{ left: 'stellen', right: 'stehen' }, { left: 'legen', right: 'liegen' }, { left: 'setzen', right: 'sitzen' }, { left: 'hängen (asmak)', right: 'hängen (asılı durmak)' }] },
            { kind: 'order', promptMd: '„Rafın üstünde kitaplarım duruyor.“', words: ['Auf', 'dem', 'Regal', 'liegen', 'meine', 'Bücher.'], answer: 'Auf dem Regal liegen meine Bücher.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Anahtar nerede?', audioText: 'Der Schlüssel liegt neben dem Fernseher.', options: ['Televizyonun yanında', 'Televizyonun üstünde', 'Kapının önünde'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Das Bett steht an der Wand, und neben dem Bett steht ein Regal.', statement: 'Das Regal steht neben dem Bett.', answer: true, explanation: 'neben dem Bett = yatağın yanında → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Odanı anlat: 4 eşya ve yerleri (steht / liegt / hängt + Dativ).',
          modelPhrases: [
            'Mein Bett steht am Fenster. = Yatağım pencerenin yanında.',
            'Auf dem Tisch liegt mein Laptop. = Masanın üstünde dizüstü bilgisayarım duruyor.',
            'An der Wand hängt ein Foto. = Duvarda bir fotoğraf asılı.',
          ],
        },
        {
          type: 'task',
          instruction: 'Hayalindeki salonu planla: 5 eşyayı nereye koyacağını "Ich stelle/lege/hänge … in/an/auf + Akkusativ" ile yaz.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'wo? mu (durum), wohin? mu (hareket)?',
              buckets: ['wo? (Dativ)', 'wohin? (Akkusativ)'],
              items: [{ text: 'auf dem Tisch', bucket: 0 }, { text: 'an der Wand', bucket: 0 }, { text: 'im Schrank', bucket: 0 }, { text: 'auf den Tisch', bucket: 1 }, { text: 'an die Wand', bucket: 1 }, { text: 'in den Schrank', bucket: 1 }],
              explanation: 'Durum (wo?) → Dativ; yön/hareket (wohin?) → Akkusativ.',
            },
            {
              kind: 'spot',
              sentence: 'Das Bild hängt an die Wand.',
              wrongIndex: 4,
              fix: 'der',
              explanation: 'hängt = asılı duruyor (wo?) → an der Wand.',
            },
            {
              kind: 'spot',
              sentence: 'Ich stelle die Lampe auf dem Tisch.',
              wrongIndex: 5,
              fix: 'den',
              explanation: 'stellen = koymak (wohin?) → auf den Tisch.',
            },
            {
              kind: 'spot',
              sentence: 'Das Buch legt auf dem Sofa.',
              wrongIndex: 2,
              fix: 'liegt',
              explanation: 'Durum: liegen (yatay duruyor); legen = koymak.',
            },
            {
              kind: 'speak',
              text: 'Ich lege das Handy auf den Tisch.',
              tr: 'Telefonu masanın üstüne koyuyorum.',
            },
            {
              kind: 'speak',
              text: 'Der Schlüssel liegt auf dem Tisch.',
              tr: 'Anahtar masanın üstünde duruyor.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m03-l2',
      order: 2,
      title: 'Ev İlanı ve Taşınma',
      canDo: 'Kısaltmalı bir ev ilanını anlayabilir, kira ve masrafları sorabilir, taşınmamı anlatabilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Kira ve taşınma',
          items: [
            { de: 'der Umzug', tr: 'taşınma', pron: 'um-tsuuk', article: 'der', plural: 'die Umzüge' },
            { de: 'einziehen', tr: '(eve) taşınmak, yerleşmek (ein-)', pron: 'ayn-tsiiın' },
            { de: 'ausziehen', tr: '(evden) çıkmak (aus-)', pron: 'aus-tsiiın' },
            { de: 'kündigen', tr: '(sözleşmeyi) feshetmek, ihbar etmek', pron: 'kündigın' },
            { de: 'die Nebenkosten', tr: 'yan giderler, aidat (çoğul; AT: Betriebskosten)', pron: 'neebın-kostın' },
            { de: 'die Heizung', tr: 'ısıtma, kalorifer', pron: 'haytsung', article: 'die', plural: 'die Heizungen' },
            { de: 'der Strom', tr: 'elektrik', pron: 'ştroom', article: 'der' },
            { de: 'das Erdgeschoss', tr: 'zemin kat', pron: 'eert-geşos', article: 'das' },
            { de: 'das Stockwerk', tr: 'kat', pron: 'ştok-verk', article: 'das', plural: 'die Stockwerke' },
            { de: 'renovieren', tr: 'tadilat yapmak, yenilemek', pron: 'renoviirın' },
            { de: 'der Hausmeister', tr: 'kapıcı, bina görevlisi', pron: 'haus-maystır', article: 'der', plural: 'die Hausmeister' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Ev ilanını okumak: kısaltmalar ve sayılar',
          explanationMd:
            'İlanlar kısaltmalarla yazılır. Fiyat genelde **kalt** (ısınma ve aidat hariç) ya da **warm** (dahil) verilir. Kat söylerken: *im Erdgeschoss*, *im ersten / zweiten Stock*. Soru kalıpları: *Wie hoch ist die Miete?* · *Sind die Nebenkosten inklusive?* · *Ab wann ist die Wohnung frei?*',
          tables: [
            {
              headers: ['İlanda', 'Açılımı', 'Türkçe'],
              rows: [
                ['3 Zi.', 'drei Zimmer', '3 oda'],
                ['65 m²', 'fünfundsechzig Quadratmeter', '65 metrekare'],
                ['EG / 2. OG', 'Erdgeschoss / zweites Obergeschoss', 'zemin kat / 2. kat'],
                ['NK', 'Nebenkosten', 'yan giderler'],
                ['kalt / warm', 'ohne / mit Heizung und NK', 'masraflar hariç / dahil'],
                ['ab sofort', 'ab sofort frei', 'hemen boş'],
              ],
            },
          ],
          examples: [
            { de: 'Die Wohnung kostet 750 Euro warm.', tr: 'Dairenin kirası masraflar dahil 750 euro.' },
            { de: 'Die Wohnung liegt im dritten Stock.', tr: 'Daire üçüncü katta.' },
            { de: 'Wir sind letzten Monat umgezogen.', tr: 'Geçen ay taşındık.' },
          ],
          pitfalls: [
            'im ersten Stock = Türkiye’deki 1. kat; zemin kat = Erdgeschoss.',
            'einziehen / ausziehen / umziehen → Perfekt’te sein: Wir sind eingezogen.',
            'kündigen + Akkusativ: Ich kündige die Wohnung.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Telefonda ev ilanı hakkında',
          register: 'formell',
          lines: [
            { speaker: 'Gülben', de: 'Guten Tag, ich rufe wegen der Wohnung in der Bahnhofstraße an. Ist sie noch frei?', tr: 'İyi günler, Bahnhofstraße’deki daire için arıyorum. Hâlâ boş mu?' },
            { speaker: 'Frau Pichler', de: 'Ja, sie ist ab sofort frei. Drei Zimmer, 68 Quadratmeter, im zweiten Stock.', tr: 'Evet, hemen boş. Üç oda, 68 metrekare, ikinci katta.' },
            { speaker: 'Gülben', de: 'Wie hoch ist die Miete?', tr: 'Kira ne kadar?' },
            { speaker: 'Frau Pichler', de: '690 Euro kalt. Die Nebenkosten sind ungefähr 150 Euro, mit Heizung.', tr: 'Masraflar hariç 690 euro. Yan giderler ısınma dahil yaklaşık 150 euro.' },
            { speaker: 'Gülben', de: 'Und der Strom?', tr: 'Ya elektrik?' },
            { speaker: 'Frau Pichler', de: 'Den bezahlen Sie extra. Möchten Sie die Wohnung besichtigen?', tr: 'Onu ayrıca ödersiniz. Daireyi görmek ister misiniz?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Wohnungsanzeige',
          textDe:
            'Salzburg-Lehen: Helle 2-Zi.-Wohnung, 54 m², 1. Stock, Balkon, ab 1. März frei. Miete 620 € + NK 130 €. Keine Haustiere. Kontakt: Hausverwaltung, Tel. 0662 123 456.',
          textTr:
            'Salzburg-Lehen: Aydınlık 2 odalı daire, 54 m², 1. kat, balkonlu, 1 Mart’tan itibaren boş. Kira 620 € + yan giderler 130 €. Evcil hayvan yok. İletişim: Yönetim, tel. 0662 123 456.',
          questions: [
            { q: 'Wie viele Zimmer hat die Wohnung?', a: 'Zwei Zimmer.' },
            { q: 'Ab wann ist die Wohnung frei?', a: 'Ab dem 1. März.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wie hoch ist die Miete?', answer: 'Wie hoch ist die Miete?', tr: 'Kira ne kadar?' },
            { kind: 'fill', promptMd: '"Geçen ay taşındık." → Wir ___ letzten Monat ___ . (umziehen)', blanks: [{ answer: 'sind' }, { answer: 'umgezogen' }] },
            { kind: 'fill', promptMd: '"Daire üçüncü katta." → Die Wohnung liegt im dritten ___ .', blanks: [{ answer: 'Stock', alts: ['Stockwerk'] }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Sind die ___ inklusive?', blanks: [{ answer: 'Nebenkosten' }], audioText: 'Sind die Nebenkosten inklusive?', hint: 'Yan giderler dahil mi?' },
            { kind: 'mc', promptMd: '"750 € warm" ne demek?', options: ['Isınma ve yan giderler dahil 750 €', 'Isınma hariç 750 €', 'Sadece elektrik 750 €'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"EG" ilanda ne demek?', options: ['Erdgeschoss (zemin kat)', 'Einzelgarage', 'Einbauküche'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Daire hemen boş mu?"', answer: 'Ist die Wohnung ab sofort frei', alts: ['Ist die Wohnung sofort frei'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Umzug', right: 'taşınma' }, { left: 'die Heizung', right: 'ısıtma' }, { left: 'der Strom', right: 'elektrik' }, { left: 'kündigen', right: 'feshetmek' }, { left: 'der Hausmeister', right: 'kapıcı' }] },
            { kind: 'order', promptMd: '„Daireyi görmek ister misiniz?“', words: ['Möchten', 'Sie', 'die', 'Wohnung', 'besichtigen?'], answer: 'Möchten Sie die Wohnung besichtigen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Daire kaçıncı katta?', audioText: 'Die Wohnung liegt im vierten Stock, es gibt aber einen Aufzug.', options: ['4. katta', '14. katta', 'Zemin katta'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Helle 2-Zi.-Wohnung, 54 m², ab 1. März frei. Keine Haustiere.', statement: 'In der Wohnung darf man einen Hund haben.', answer: false, explanation: 'Keine Haustiere = evcil hayvan yok → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir ev ilanını arayıp 3 soru sor: kira, yan giderler, ne zamandan itibaren boş.',
          modelPhrases: [
            'Wie hoch ist die Miete? = Kira ne kadar?',
            'Sind die Nebenkosten inklusive? = Yan giderler dahil mi?',
            'Ab wann ist die Wohnung frei? = Daire ne zamandan itibaren boş?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Betriebskosten ve Hauptmietzins',
          bodyMd:
            'Avusturya ilanlarında yan giderler çoğunlukla **Betriebskosten (BK)** diye geçer; çıplak kira için de **Hauptmietzins** denir. Almanya’da aynı şeyler **Nebenkosten** ve **Kaltmiete** olarak yazılır. Taşınınca yeni adresini kısa süre içinde **Meldezettel** ile belediyeye bildirmen gerekir (süreyi resmî sayfadan kontrol et).',
        },
        {
          type: 'task',
          instruction: 'Kendi dairen için kısa bir ilan yaz (oda sayısı, m², kat, kira, ne zamandan boş), kısaltmaları kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Perfekt’te sein mi, haben mi?',
              buckets: ['sein', 'haben'],
              items: [{ text: 'umziehen', bucket: 0 }, { text: 'einziehen', bucket: 0 }, { text: 'ausziehen', bucket: 0 }, { text: 'mieten', bucket: 1 }, { text: 'renovieren', bucket: 1 }, { text: 'unterschreiben', bucket: 1 }],
              explanation: 'Yer değiştirme bildiren umziehen/einziehen/ausziehen sein alır.',
            },
            {
              kind: 'spot',
              sentence: 'Wir haben letzte Woche umgezogen.',
              wrongIndex: 1,
              fix: 'sind',
              explanation: 'umziehen → wir sind umgezogen.',
            },
            {
              kind: 'spot',
              sentence: 'Die Wohnung liegt im zwei Stock.',
              wrongIndex: 4,
              fix: 'zweiten',
              explanation: 'Kat: im zweiten Stock (sıra sayısı).',
            },
            {
              kind: 'spot',
              sentence: 'Wie hoch ist der Miete?',
              wrongIndex: 3,
              fix: 'die',
              explanation: 'die Miete.',
            },
            {
              kind: 'speak',
              text: 'Sind die Nebenkosten inklusive?',
              tr: 'Ek masraflar dahil mi?',
            },
            {
              kind: 'speak',
              text: 'Ab wann ist die Wohnung frei?',
              tr: 'Daire ne zamandan itibaren boş?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m03-l3',
      order: 3,
      title: 'Komşular ve Ev Kuralları',
      canDo: 'Ev kurallarını "man darf / man muss" ile anlayabilir, kibarca şikâyet edebilir ve komşuya yardım teklif edebilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Ev hayatı ve kurallar',
          items: [
            { de: 'der Müll', tr: 'çöp', pron: 'mül', article: 'der' },
            { de: 'den Müll trennen', tr: 'çöpü ayrıştırmak', pron: 'deen mül trenın' },
            { de: 'die Ruhe', tr: 'sessizlik, huzur', pron: 'ruu-e', article: 'die' },
            { de: 'sich beschweren (über)', tr: '(bir şeyden) şikâyet etmek', pron: 'zih beşveerın' },
            { de: 'der Hof', tr: 'avlu, bahçe (bina)', pron: 'hoof', article: 'der', plural: 'die Höfe' },
            { de: 'die Garage', tr: 'garaj', pron: 'garaaje', article: 'die', plural: 'die Garagen' },
            { de: 'putzen', tr: 'temizlemek', pron: 'putsın' },
            { de: 'waschen', tr: 'yıkamak', pron: 'vaşın' },
            { de: 'die Waschmaschine', tr: 'çamaşır makinesi', pron: 'vaş-maşiine', article: 'die', plural: 'die Waschmaschinen' },
            { de: 'der Haushalt', tr: 'ev işleri; hane', pron: 'haus-halt', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Kurallar: man darf / man muss / man soll',
          explanationMd:
            '**man** = "insan, kişi" (genel özne); fiil **er/sie/es** gibi çekilir. Kurallar için: **man muss** (zorunlu), **man darf nicht** (yasak), **man soll** (beklenen/tavsiye), **man kann** (mümkün). Mastar **sonda**: *Im Hof **darf man** nicht Fußball **spielen**.* Kibar şikâyet: *Entschuldigung, könnten Sie bitte etwas leiser sein?*',
          tables: [
            {
              headers: ['Almanca', 'Türkçe'],
              rows: [
                ['Man muss den Müll trennen.', 'Çöp ayrıştırılmalı.'],
                ['Ab 22 Uhr darf man keine laute Musik hören.', 'Saat 22’den sonra yüksek sesle müzik dinlenmez.'],
                ['Man soll die Treppe sauber halten.', 'Merdiven temiz tutulmalı.'],
                ['Im Keller kann man Fahrräder abstellen.', 'Bodrumda bisiklet bırakılabilir.'],
              ],
            },
          ],
          examples: [
            { de: 'Wo darf man hier parken?', tr: 'Burada nereye park edilebilir?' },
            { de: 'Die Nachbarn beschweren sich über den Lärm.', tr: 'Komşular gürültüden şikâyet ediyor.' },
            { de: 'Kann ich Ihnen helfen?', tr: 'Size yardım edebilir miyim?' },
          ],
          pitfalls: [
            'man + 3. tekil: man darf (man dürfen değil).',
            'dürfen nicht = yasak; müssen nicht = gerek yok (yasak değil!).',
            'sich beschweren dönüşlüdür: ich beschwere mich, er beschwert sich.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Merdivende komşuyla',
          register: 'formell',
          lines: [
            { speaker: 'Frau Yılmaz', de: 'Guten Abend! Sie sind neu im Haus, oder?', tr: 'İyi akşamlar! Binaya yeni geldiniz, değil mi?' },
            { speaker: 'Jonas', de: 'Ja, ich wohne seit einer Woche im dritten Stock. Wo muss man hier den Müll hinbringen?', tr: 'Evet, bir haftadır üçüncü kattayım. Burada çöpü nereye götürmek gerekiyor?' },
            { speaker: 'Frau Yılmaz', de: 'Die Mülltonnen stehen im Hof. Papier und Plastik muss man trennen.', tr: 'Çöp kutuları avluda. Kâğıt ve plastiği ayırmak lazım.' },
            { speaker: 'Jonas', de: 'Danke! Und darf man die Waschmaschine im Keller benutzen?', tr: 'Teşekkürler! Bodrumdaki çamaşır makinesini kullanmak serbest mi?' },
            { speaker: 'Frau Yılmaz', de: 'Ja, aber nicht am Sonntag. Am Sonntag ist Ruhe im Haus.', tr: 'Evet, ama pazar günü değil. Pazar günü binada sessizlik var.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Aus der Hausordnung',
          textDe:
            'Liebe Hausbewohner, von 22 bis 6 Uhr ist Nachtruhe. Bitte hören Sie in dieser Zeit keine laute Musik. Fahrräder darf man nicht im Treppenhaus abstellen, sondern nur im Keller. Den Müll muss man trennen: Papier, Plastik und Restmüll. Bei Problemen wenden Sie sich bitte an den Hausmeister.',
          textTr:
            'Sevgili bina sakinleri, saat 22’den 6’ya kadar gece sessizliği vardır. Lütfen bu saatlerde yüksek sesle müzik dinlemeyin. Bisikletler merdiven boşluğuna değil, yalnızca bodruma bırakılabilir. Çöp ayrıştırılmalıdır: kâğıt, plastik ve diğer atıklar. Sorun olursa lütfen kapıcıya başvurun.',
          questions: [
            { q: 'Wann ist Nachtruhe?', a: 'Von 22 bis 6 Uhr.' },
            { q: 'Wo darf man Fahrräder abstellen?', a: 'Nur im Keller.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Man muss den Müll trennen.', answer: 'Man muss den Müll trennen.', tr: 'Çöp ayrıştırılmalı.' },
            { kind: 'fill', promptMd: '"Burada sigara içilmez." → Hier ___ man nicht rauchen.', blanks: [{ answer: 'darf' }] },
            { kind: 'fill', promptMd: '"Komşum gürültüden şikâyet ediyor." → Mein Nachbar beschwert ___ über den Lärm.', blanks: [{ answer: 'sich' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Könnten Sie bitte etwas ___ sein?', blanks: [{ answer: 'leiser' }], audioText: 'Könnten Sie bitte etwas leiser sein?', hint: 'Biraz daha sessiz olabilir misiniz?' },
            { kind: 'mc', promptMd: '"Du musst nicht kommen." ne demek?', options: ['Gelmene gerek yok.', 'Gelmen yasak.', 'Gelmelisin.'], correctIndex: 0, explanation: 'müssen nicht = gerek yok; yasak = nicht dürfen.' },
            { kind: 'mc', promptMd: 'Kibar şikâyet hangisi?', options: ['Entschuldigung, könnten Sie die Musik leiser machen?', 'Musik leise! Sofort!', 'Ich muss Musik.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bisikletler bodruma bırakılabilir." (man kann)', answer: 'Man kann Fahrräder im Keller abstellen', alts: ['Im Keller kann man Fahrräder abstellen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Müll', right: 'çöp' }, { left: 'die Ruhe', right: 'sessizlik' }, { left: 'putzen', right: 'temizlemek' }, { left: 'der Hof', right: 'avlu' }, { left: 'der Haushalt', right: 'ev işleri' }] },
            { kind: 'order', promptMd: '„Avluda futbol oynanmaz.“', words: ['Im', 'Hof', 'darf', 'man', 'nicht', 'Fußball', 'spielen.'], answer: 'Im Hof darf man nicht Fußball spielen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Çamaşır makinesi ne zaman kullanılamaz?', audioText: 'Die Waschmaschine im Keller darf man am Sonntag nicht benutzen.', options: ['Pazar günü', 'Cumartesi günü', 'Akşamları'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Von 22 bis 6 Uhr ist Nachtruhe. Bitte hören Sie in dieser Zeit keine laute Musik.', statement: 'Um 23 Uhr darf man laute Musik hören.', answer: false, explanation: '23 Uhr gece sessizliği içinde → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Komşuna kibarca bir rica/şikâyet söyle ve ona bir konuda yardım teklif et.',
          modelPhrases: [
            'Entschuldigung, könnten Sie bitte etwas leiser sein? = Affedersiniz, biraz daha sessiz olabilir misiniz?',
            'Kann ich Ihnen mit den Taschen helfen? = Çantalarla size yardım edebilir miyim?',
            'Wo muss man hier den Müll hinbringen? = Burada çöpü nereye götürmek gerekiyor?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Çöp ayrıştırma ve sessizlik saatleri',
          bodyMd:
            'Almanya ve Avusturya’da çöp ayrıştırmak günlük hayatın parçasıdır: **Papier**, **Plastik/Verpackung** (Avusturya’da çoğu yerde *Gelber Sack/Gelbe Tonne*), **Bio** ve **Restmüll**. Cam şişeler sokaktaki konteynerlere atılır. Gece sessizliği ve kurallar binadan binaya değişir; geçerli olanı binanın **Hausordnung**’unda bulursun.',
        },
        {
          type: 'task',
          instruction: 'Kendi binan için 5 maddelik bir Hausordnung yaz: man muss / man darf nicht / man soll / man kann.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Tipik bir Hausordnung: zorunlu mu, yasak mı?',
              buckets: ['man muss …', 'man darf nicht …'],
              items: [{ text: 'den Müll trennen', bucket: 0 }, { text: 'die Haustür schließen', bucket: 0 }, { text: 'ab 22 Uhr leise sein', bucket: 0 }, { text: 'im Hof Fußball spielen', bucket: 1 }, { text: 'im Stiegenhaus rauchen', bucket: 1 }, { text: 'Fahrräder in den Flur stellen', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Im Hof darf man nicht Fußball spielt.',
              wrongIndex: 6,
              fix: 'spielen',
              explanation: 'Modal fiilden sonra mastar sonda: … spielen.',
            },
            {
              kind: 'spot',
              sentence: 'Man müssen den Müll trennen.',
              wrongIndex: 1,
              fix: 'muss',
              explanation: 'man, er gibi çekilir: man muss.',
            },
            {
              kind: 'spot',
              promptMd: 'Komşun çok gürültü yapıyor.',
              sentence: 'Entschuldigung, könnten Sie bitte etwas lauter sein?',
              wrongIndex: 5,
              fix: 'leiser',
              explanation: 'leiser = daha sessiz; lauter = daha yüksek sesli.',
            },
            {
              kind: 'speak',
              text: 'Entschuldigung, könnten Sie bitte etwas leiser sein?',
              tr: 'Affedersiniz, biraz daha sessiz olabilir misiniz?',
            },
            {
              kind: 'speak',
              text: 'Kann ich Ihnen helfen?',
              tr: 'Size yardım edebilir miyim?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m03-test',
    title: 'A2 Modül 3 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"Lambayı köşeye koyuyorum." → Ich stelle die Lampe in ___ Ecke.', blanks: [{ answer: 'die' }] },
      { kind: 'fill', promptMd: '"Lamba köşede duruyor." → Die Lampe steht in ___ Ecke.', blanks: [{ answer: 'der' }] },
      { kind: 'mc', promptMd: '"Das Bild ___ an der Wand."', options: ['hängt', 'hängen', 'legt'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Ich lege den Schlüssel ___ Tisch."', options: ['auf den', 'auf dem', 'auf der'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"NK" bir ev ilanında ne demek?', options: ['Nebenkosten', 'Neubau-Küche', 'Nichtraucher'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Geçen yıl taşındık." → Wir ___ letztes Jahr umgezogen.', blanks: [{ answer: 'sind' }] },
      { kind: 'fill', promptMd: '"Burada park edilmez." → Hier ___ man nicht parken.', blanks: [{ answer: 'darf' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Kira ne kadar?"', answer: 'Wie hoch ist die Miete', alts: ['Wie viel kostet die Miete', 'Was kostet die Miete'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Wand', right: 'duvar' }, { left: 'das Erdgeschoss', right: 'zemin kat' }, { left: 'einziehen', right: 'eve yerleşmek' }, { left: 'sich beschweren', right: 'şikâyet etmek' }] },
      { kind: 'order', promptMd: '„Kanepeyi pencerenin önüne koyuyoruz.“', words: ['Wir', 'stellen', 'das', 'Sofa', 'vor', 'das', 'Fenster.'], answer: 'Wir stellen das Sofa vor das Fenster.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Daire ne zamandan itibaren boş?', audioText: 'Die Wohnung ist ab dem ersten April frei.', options: ['1 Nisan', '1 Ağustos', 'Hemen'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Fahrräder darf man nicht im Treppenhaus abstellen, sondern nur im Keller.', statement: 'Fahrräder dürfen im Treppenhaus stehen.', answer: false, explanation: 'nur im Keller → falsch.' },
    ],
  },
};
