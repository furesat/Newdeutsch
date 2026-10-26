import type { Module } from '@/types/content';

// A2 · Modül 4 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında (+ şikâyet için gerekli umtauschen/Kassenbon/Garantie); cümleler özgün.
export const a2m04: Module = {
  id: 'a2-m04',
  order: 4,
  title: 'Alışveriş, Giysi ve Şikâyet',
  titleDe: 'Einkaufen & Reklamation',
  goal: 'Giysileri sıfatlarla tarif edebilir (der rote Pullover / ein roter Pullover), mağazada sorabilir, ödeyebilir ve bozuk bir ürünü kibarca geri verebilirim.',
  icon: 'ShoppingCart',
  lessons: [
    {
      id: 'a2-m04-l1',
      order: 1,
      title: 'Giysiler: der rote Pullover',
      canDo: '"Welcher Pullover? – Der blaue." gibi belirli artikelle sıfat kullanabilir, deneme kabininde beğenimi söyleyebilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Giysi ve aksesuar',
          items: [
            { de: 'die Bluse', tr: 'bluz', pron: 'bluuze', article: 'die', plural: 'die Blusen' },
            { de: 'das Hemd', tr: 'gömlek', pron: 'hemt', article: 'das', plural: 'die Hemden' },
            { de: 'der Rock', tr: 'etek', pron: 'rok', article: 'der', plural: 'die Röcke' },
            { de: 'die Kette', tr: 'kolye; zincir', pron: 'kete', article: 'die', plural: 'die Ketten' },
            { de: 'die Brille', tr: 'gözlük', pron: 'brile', article: 'die', plural: 'die Brillen' },
            { de: 'der Rucksack', tr: 'sırt çantası', pron: 'ruk-zak', article: 'der', plural: 'die Rucksäcke' },
            { de: 'eng', tr: 'dar', pron: 'eng' },
            { de: 'bequem', tr: 'rahat', pron: 'bekveem' },
            { de: 'bunt', tr: 'renkli, rengârenk', pron: 'bunt' },
            { de: 'hübsch', tr: 'hoş, güzel', pron: 'hüpş' },
            { de: 'die Mode', tr: 'moda', pron: 'moode', article: 'die' },
            { de: 'die Umkleidekabine', tr: 'deneme kabini', pron: 'um-klayde-kabiine', article: 'die', plural: 'die Umkleidekabinen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Sıfat çekimi 1: der / die / das + sıfat',
          explanationMd:
            'Sıfat ismin **önünde** ise ek alır. Belirli artikelden (**der, die, das, dieser, welcher**) sonra kural kolay: tekilde çoğunlukla **-e**, **eril Akkusativ**’te ve **çoğulda** **-en**. Sıfat fiilden sonra gelirse ek almaz: *Der Pullover ist **rot**.*',
          tables: [
            {
              headers: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
              rows: [
                ['Nominativ', 'der rote Rock', 'die rote Bluse', 'das rote Hemd', 'die roten Schuhe'],
                ['Akkusativ', 'den roten Rock', 'die rote Bluse', 'das rote Hemd', 'die roten Schuhe'],
              ],
            },
          ],
          examples: [
            { de: 'Welcher Rock gefällt dir? – Der blaue.', tr: 'Hangi etek hoşuna gidiyor? – Mavi olan.' },
            { de: 'Ich nehme die schwarze Brille.', tr: 'Siyah gözlüğü alıyorum.' },
            { de: 'Ich probiere den grünen Pullover an.', tr: 'Yeşil kazağı deniyorum.' },
            { de: 'Die neuen Schuhe sind sehr bequem.', tr: 'Yeni ayakkabılar çok rahat.' },
          ],
          pitfalls: [
            'Eril Akkusativ: den + -en (den roten Rock).',
            'Çoğulda hep -en: die bunten Socken.',
            'Fiilden sonra ek yok: Die Bluse ist hübsch (hübsche değil).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Giyim mağazasında',
          register: 'formell',
          lines: [
            { speaker: 'Verkäuferin', de: 'Kann ich Ihnen helfen?', tr: 'Yardımcı olabilir miyim?' },
            { speaker: 'Gülben', de: 'Ja, ich suche eine Bluse für die Arbeit. Kann ich die weiße Bluse anprobieren?', tr: 'Evet, iş için bir bluz arıyorum. Beyaz bluzu deneyebilir miyim?' },
            { speaker: 'Verkäuferin', de: 'Natürlich. Welche Größe brauchen Sie?', tr: 'Tabii. Hangi beden lazım?' },
            { speaker: 'Gülben', de: 'Größe 38. Wo ist die Umkleidekabine?', tr: '38 beden. Deneme kabini nerede?' },
            { speaker: 'Verkäuferin', de: 'Dort hinten, links. Und wie passt sie?', tr: 'Şurada arkada, solda. Peki nasıl oldu?' },
            { speaker: 'Gülben', de: 'Die Bluse ist schön, aber ein bisschen zu eng. Haben Sie die gleiche Bluse in 40?', tr: 'Bluz güzel ama biraz fazla dar. Aynı bluzun 40 bedeni var mı?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Mert braucht für die Hochzeit seines Freundes neue Kleidung. Im Geschäft probiert er zuerst den dunklen Anzug an, aber der ist zu teuer. Dann findet er ein weißes Hemd und eine graue Hose. Das weiße Hemd passt sehr gut, und die graue Hose ist bequem. Zum Schluss kauft er noch die schwarzen Schuhe aus dem Schaufenster.',
          textTr:
            'Mert’in arkadaşının düğünü için yeni kıyafete ihtiyacı var. Mağazada önce koyu takım elbiseyi deniyor ama o çok pahalı. Sonra beyaz bir gömlek ve gri bir pantolon buluyor. Beyaz gömlek çok iyi oturuyor ve gri pantolon rahat. Son olarak vitrindeki siyah ayakkabıları da alıyor.',
          questions: [
            { q: 'Warum kauft Mert den dunklen Anzug nicht?', a: 'Er ist zu teuer.' },
            { q: 'Welche Schuhe kauft er?', a: 'Die schwarzen Schuhe aus dem Schaufenster.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich nehme die schwarze Brille.', answer: 'Ich nehme die schwarze Brille.', tr: 'Siyah gözlüğü alıyorum.' },
            { kind: 'fill', promptMd: '"Mavi eteği deniyorum." → Ich probiere den blau___ Rock an.', blanks: [{ answer: 'en' }] },
            { kind: 'fill', promptMd: '"Beyaz gömlek çok iyi oturuyor." → Das weiß___ Hemd passt sehr gut.', blanks: [{ answer: 'e' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die ___ Schuhe sind sehr bequem.', blanks: [{ answer: 'neuen' }], audioText: 'Die neuen Schuhe sind sehr bequem.', hint: 'Yeni ayakkabılar çok rahat.' },
            { kind: 'mc', promptMd: '"Ich kaufe ___ Rucksack."', options: ['den grünen', 'der grüne', 'den grüne'], correctIndex: 0, explanation: 'Akkusativ eril → den + -en.' },
            { kind: 'mc', promptMd: 'Hangisi doğru?', options: ['Die Bluse ist hübsch.', 'Die Bluse ist hübsche.', 'Die hübsch Bluse ist neu.'], correctIndex: 0, explanation: 'Fiilden sonra sıfat ek almaz.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Beyaz bluzu deneyebilir miyim?"', answer: 'Kann ich die weiße Bluse anprobieren', alts: ['Darf ich die weiße Bluse anprobieren'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu kazak biraz fazla dar."', answer: 'Der Pullover ist ein bisschen zu eng', alts: ['Dieser Pullover ist ein bisschen zu eng'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Bluse', right: 'bluz' }, { left: 'der Rock', right: 'etek' }, { left: 'bequem', right: 'rahat' }, { left: 'eng', right: 'dar' }, { left: 'die Brille', right: 'gözlük' }] },
            { kind: 'order', promptMd: '„Hangi etek hoşuna gidiyor?“', words: ['Welcher', 'Rock', 'gefällt', 'dir?'], answer: 'Welcher Rock gefällt dir?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi hangi bedeni istiyor?', audioText: 'Haben Sie die gleiche Hose in Größe 42?', options: ['42', '24', '32'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Das weiße Hemd passt sehr gut, und die graue Hose ist bequem.', statement: 'Die graue Hose ist unbequem.', answer: false, explanation: 'bequem = rahat → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bugün giydiklerini 3 cümleyle anlat (Ich trage den/die/das … + sıfat).',
          modelPhrases: [
            'Ich trage den blauen Pullover. = Mavi kazağı giyiyorum.',
            'Die schwarze Hose ist sehr bequem. = Siyah pantolon çok rahat.',
            'Heute trage ich die neuen Schuhe. = Bugün yeni ayakkabıları giyiyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Dolabından 5 parçayı yaz: "der/die/das + renk/sıfat + isim" (ör. der warme Mantel).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Sıfat hangi eki alır?',
              buckets: ['-e', '-en'],
              items: [{ text: 'der rot_ Pullover', bucket: 0 }, { text: 'die blau_ Hose', bucket: 0 }, { text: 'das weiß_ Hemd', bucket: 0 }, { text: 'den rot_ Pullover (Akk.)', bucket: 1 }, { text: 'die schwarz_ Schuhe (çoğul)', bucket: 1 }, { text: 'mit dem grün_ Schal', bucket: 1 }],
              explanation: 'der/die/das sonrası tekilde -e; eril Akkusativ, çoğul ve Dativ -en.',
            },
            {
              kind: 'spot',
              sentence: 'Ich nehme den blaue Pullover.',
              wrongIndex: 3,
              fix: 'blauen',
              explanation: 'Eril Akkusativ: den blauen Pullover.',
            },
            {
              kind: 'spot',
              sentence: 'Die schwarzen Hose gefällt mir.',
              wrongIndex: 1,
              fix: 'schwarze',
              explanation: 'die Hose (tekil, Nominativ) → die schwarze Hose.',
            },
            {
              kind: 'spot',
              sentence: 'Der Pullover ist rote.',
              wrongIndex: 3,
              fix: 'rot',
              explanation: 'Fiilden sonra sıfat ek almaz: ist rot.',
            },
            {
              kind: 'speak',
              text: 'Wie gefällt dir das grüne Kleid?',
              tr: 'Yeşil elbiseyi nasıl buldun?',
            },
            {
              kind: 'speak',
              text: 'Kann ich die blaue Hose anprobieren?',
              tr: 'Mavi pantolonu deneyebilir miyim?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m04-l2',
      order: 2,
      title: 'Mağazada ve Kasada: ein schöner Mantel',
      canDo: '"Ich suche einen warmen Mantel." gibi belirsiz artikelle sıfat kullanabilir, fiyat ve ödeme şeklini konuşabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Fiyat, ödeme, mağaza',
          items: [
            { de: 'das Kaufhaus', tr: 'büyük mağaza, AVM mağazası', pron: 'kauf-haus', article: 'das', plural: 'die Kaufhäuser' },
            { de: 'teuer', tr: 'pahalı', pron: 'toyır' },
            { de: 'billig', tr: 'ucuz', pron: 'bilih' },
            { de: 'bar bezahlen', tr: 'nakit ödemek', pron: 'baar be-tsaalın' },
            { de: 'die Kreditkarte', tr: 'kredi kartı', pron: 'kredit-karte', article: 'die', plural: 'die Kreditkarten' },
            { de: 'der Rabatt', tr: 'indirim', pron: 'rabat', article: 'der', plural: 'die Rabatte' },
            { de: 'die Qualität', tr: 'kalite', pron: 'kvalitéét', article: 'die' },
            { de: 'geöffnet', tr: 'açık (dükkân)', pron: 'ge-öfnet' },
            { de: 'geschlossen', tr: 'kapalı', pron: 'geşlosın' },
            { de: 'modern', tr: 'çağdaş, yeni tarz', pron: 'modern' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Sıfat çekimi 2: ein / kein / mein + sıfat',
          explanationMd:
            '**ein, kein, mein, dein …** sonrası sıfat, artikelin "söylemediği" cinsiyeti gösterir: eril Nominativ **-er** (*ein warm**er** Mantel*), nötr Nominativ/Akkusativ **-es** (*ein klein**es** Geschenk*), dişil **-e**, eril Akkusativ **-en** (*einen warm**en** Mantel*). Çoğulda *keine/meine* + **-en**.',
          tables: [
            {
              headers: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
              rows: [
                ['Nominativ', 'ein warmer Mantel', 'eine warme Jacke', 'ein warmes Kleid', 'keine warmen Schuhe'],
                ['Akkusativ', 'einen warmen Mantel', 'eine warme Jacke', 'ein warmes Kleid', 'keine warmen Schuhe'],
              ],
            },
          ],
          examples: [
            { de: 'Ich suche einen warmen Mantel für den Winter.', tr: 'Kış için sıcak bir mont arıyorum.' },
            { de: 'Das ist ein schönes Kleid, aber es ist zu teuer.', tr: 'Bu güzel bir elbise ama çok pahalı.' },
            { de: 'Haben Sie auch eine billigere Tasche?', tr: 'Daha ucuz bir çantanız da var mı?' },
          ],
          pitfalls: [
            'ein + eril Nominativ → -er: ein neuer Rucksack.',
            'ein + nötr → -es: ein rotes Hemd.',
            'einen + -en: Ich kaufe einen neuen Rucksack.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kasada',
          register: 'formell',
          lines: [
            { speaker: 'Mert', de: 'Ich nehme diesen grauen Mantel. Gibt es noch Rabatt?', tr: 'Bu gri paltoyu alıyorum. Hâlâ indirim var mı?' },
            { speaker: 'Verkäufer', de: 'Ja, heute gibt es zwanzig Prozent auf alle Wintermäntel. Dann kostet er 96 Euro.', tr: 'Evet, bugün tüm kışlık paltolarda yüzde yirmi indirim var. O zaman 96 euro.' },
            { speaker: 'Mert', de: 'Super. Kann ich mit Kreditkarte bezahlen?', tr: 'Süper. Kredi kartıyla ödeyebilir miyim?' },
            { speaker: 'Verkäufer', de: 'Natürlich. Möchten Sie eine Tüte?', tr: 'Tabii. Poşet ister misiniz?' },
            { speaker: 'Mert', de: 'Nein danke, ich habe einen großen Rucksack dabei.', tr: 'Hayır teşekkürler, yanımda büyük bir sırt çantası var.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Angebot',
          textDe:
            'Kaufhaus Sonnenberg – Winterangebote! Warme Jacken ab 39 Euro, elegante Mäntel jetzt 30 % billiger. Für Kinder: bunte Mützen und Schals. Das Kaufhaus ist von Montag bis Freitag von 9 bis 19 Uhr geöffnet, am Samstag bis 18 Uhr. Am Sonntag ist es geschlossen.',
          textTr:
            'Sonnenberg Mağazası – Kış fırsatları! Sıcak montlar 39 eurodan başlayan fiyatlarla, şık paltolar şimdi %30 daha ucuz. Çocuklar için: rengârenk bereler ve atkılar. Mağaza pazartesiden cumaya 9–19 arası, cumartesi 18’e kadar açık. Pazar günü kapalı.',
          questions: [
            { q: 'Wie viel billiger sind die Mäntel?', a: '30 Prozent.' },
            { q: 'Wann ist das Kaufhaus geschlossen?', a: 'Am Sonntag.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Kann ich mit Kreditkarte bezahlen?', answer: 'Kann ich mit Kreditkarte bezahlen?', tr: 'Kredi kartıyla ödeyebilir miyim?' },
            { kind: 'fill', promptMd: '"Sıcak bir mont arıyorum." → Ich suche einen warm___ Mantel.', blanks: [{ answer: 'en' }] },
            { kind: 'fill', promptMd: '"Bu güzel bir elbise." → Das ist ein schön___ Kleid.', blanks: [{ answer: 'es' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Das ist ein ___ Rucksack.', blanks: [{ answer: 'neuer' }], audioText: 'Das ist ein neuer Rucksack.', hint: 'Bu yeni bir sırt çantası.' },
            { kind: 'mc', promptMd: '"Ich brauche ___ Jacke."', options: ['eine warme', 'ein warmer', 'einen warmen'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Das Geschäft ist am Sonntag ___ ."', options: ['geschlossen', 'geöffnet', 'billig'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Nakit ödemek istiyorum."', answer: 'Ich möchte bar bezahlen', alts: ['Ich möchte bar zahlen'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich kaufe ein neuer Rucksack.', answer: 'Ich kaufe einen neuen Rucksack' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'teuer', right: 'pahalı' }, { left: 'billig', right: 'ucuz' }, { left: 'der Rabatt', right: 'indirim' }, { left: 'geschlossen', right: 'kapalı' }, { left: 'die Qualität', right: 'kalite' }] },
            { kind: 'order', promptMd: '„Daha ucuz bir çantanız var mı?“', words: ['Haben', 'Sie', 'eine', 'billigere', 'Tasche?'], answer: 'Haben Sie eine billigere Tasche?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Mont ne kadar?', audioText: 'Mit dem Rabatt kostet der Mantel nur noch 96 Euro.', options: ['96 €', '69 €', '106 €'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Das Kaufhaus ist am Samstag bis 18 Uhr geöffnet. Am Sonntag ist es geschlossen.', statement: 'Am Sonntag kann man im Kaufhaus einkaufen.', answer: false, explanation: 'Sonntag geschlossen → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Mağazada ne aradığını, nasıl olması gerektiğini ve nasıl ödeyeceğini söyle.',
          modelPhrases: [
            'Ich suche einen warmen Mantel. = Sıcak bir palto arıyorum.',
            'Er soll nicht zu teuer sein. = Çok pahalı olmamalı.',
            'Kann ich mit Karte bezahlen? = Kartla ödeyebilir miyim?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Dükkân saatleri ve nakit',
          bodyMd:
            'Avusturya ve Almanya’da mağazalar **pazar günü genellikle kapalıdır**; istasyon ve havalimanı dükkânları istisnadır. Avusturya’da cumartesi kapanış saatleri de hafta içinden erkendir. Nakit (**bar**) hâlâ çok yaygındır; küçük kafelerde kart kabul edilip edilmediğini sormak iyi olur: *Kann ich mit Karte zahlen?*',
        },
        {
          type: 'task',
          instruction: 'Bir indirim ilanı yaz (3 ürün + sıfat + fiyat + açılış saatleri). Sıfat eklerine dikkat et.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'ein + sıfat (Nominativ): hangi ek?',
              buckets: ['-er', '-es', '-e'],
              items: [{ text: 'ein warm_ Mantel', bucket: 0 }, { text: 'ein schön_ Rock', bucket: 0 }, { text: 'ein klein_ Geschenk', bucket: 1 }, { text: 'ein neu_ Handy', bucket: 1 }, { text: 'eine weiß_ Bluse', bucket: 2 }, { text: 'eine bunt_ Tasche', bucket: 2 }],
              explanation: 'ein + eril: -er (ein warmer Mantel), nötr: -es (ein kleines Geschenk), eine + dişil: -e.',
            },
            {
              kind: 'spot',
              sentence: 'Ich suche einen warmer Mantel.',
              wrongIndex: 3,
              fix: 'warmen',
              explanation: 'Eril Akkusativ: einen warmen Mantel.',
            },
            {
              kind: 'spot',
              sentence: 'Das ist ein schöne Geschenk.',
              wrongIndex: 3,
              fix: 'schönes',
              explanation: 'das Geschenk → ein schönes Geschenk.',
            },
            {
              kind: 'spot',
              sentence: 'Sie trägt eine neuer Jacke.',
              wrongIndex: 3,
              fix: 'neue',
              explanation: 'die Jacke → eine neue Jacke.',
            },
            {
              kind: 'speak',
              text: 'Ich suche einen warmen Mantel für den Winter.',
              tr: 'Kış için sıcak bir mont arıyorum.',
            },
            {
              kind: 'speak',
              text: 'Kann ich mit Karte zahlen?',
              tr: 'Kartla ödeyebilir miyim?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m04-l3',
      order: 3,
      title: 'Online Sipariş ve Şikâyet',
      canDo: 'Bozuk ya da uymayan bir ürünü mağazada veya e-postayla kibarca geri verebilir, değiştirebilir veya paramı isteyebilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Sipariş ve geri verme',
          items: [
            { de: 'das Paket', tr: 'paket, koli', pron: 'pakeet', article: 'das', plural: 'die Pakete' },
            { de: 'liefern', tr: 'teslim etmek, göndermek', pron: 'liifırn' },
            { de: 'die Ware', tr: 'mal, ürün', pron: 'vaare', article: 'die', plural: 'die Waren' },
            { de: 'zurückgeben', tr: 'geri vermek, iade etmek (zurück-)', pron: 'tsurük-geebın' },
            { de: 'umtauschen', tr: 'değiştirmek (ürünü)', pron: 'um-tauşın' },
            { de: 'der Kassenbon', tr: 'kasa fişi', pron: 'kasın-bon', article: 'der', plural: 'die Kassenbons' },
            { de: 'die Garantie', tr: 'garanti', pron: 'garantii', article: 'die' },
            { de: 'reklamieren', tr: '(kusurlu ürün için) şikâyet etmek', pron: 'reklamiirın' },
            { de: 'funktionieren', tr: 'çalışmak (cihaz)', pron: 'funktsyoniirın' },
            { de: 'der Service', tr: 'müşteri hizmetleri, servis', pron: 'sörvis', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Sıfat çekimi 3: Dativ’de hep -en + şikâyet kalıpları',
          explanationMd:
            'Dativ’de artikelden sonra sıfat **her zaman -en** alır: *mit dem neu**en** Handy, mit der rot**en** Tasche, mit einem kaputt**en** Kabel*. Şikâyet ederken: sorunu söyle → kanıtı göster (Kassenbon) → ne istediğini söyle (umtauschen / Geld zurück / reparieren).',
          tables: [
            {
              headers: ['Almanca', 'Türkçe'],
              rows: [
                ['Ich möchte etwas reklamieren.', 'Bir ürün için şikâyette bulunmak istiyorum.'],
                ['Der Föhn funktioniert nicht.', 'Saç kurutma makinesi çalışmıyor.'],
                ['Kann ich die Jacke umtauschen?', 'Montu değiştirebilir miyim?'],
                ['Ich hätte gern mein Geld zurück.', 'Paramı geri almak istiyorum.'],
                ['Hier ist der Kassenbon.', 'İşte kasa fişi.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich habe ein Problem mit dem neuen Handy.', tr: 'Yeni telefonla ilgili bir sorunum var.' },
            { de: 'Das Paket ist mit einer kaputten Tasse angekommen.', tr: 'Paket kırık bir fincanla geldi.' },
            { de: 'Die Ware hat noch Garantie.', tr: 'Ürünün hâlâ garantisi var.' },
          ],
          pitfalls: [
            'Dativ + sıfat = -en: mit dem blauen Rucksack.',
            'umtauschen ayrılır: Ich tausche die Hose um.',
            'Kibarlık: "Ich hätte gern …" / "Könnten Sie …?"',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Elektronik mağazasında iade',
          register: 'formell',
          lines: [
            { speaker: 'Gülben', de: 'Guten Tag, ich möchte etwas reklamieren. Der Wasserkocher funktioniert nicht.', tr: 'İyi günler, bir ürün için şikâyette bulunmak istiyorum. Su ısıtıcısı çalışmıyor.' },
            { speaker: 'Verkäuferin', de: 'Das tut mir leid. Wann haben Sie ihn gekauft?', tr: 'Üzgünüm. Ne zaman aldınız?' },
            { speaker: 'Gülben', de: 'Letzte Woche. Hier ist der Kassenbon.', tr: 'Geçen hafta. İşte kasa fişi.' },
            { speaker: 'Verkäuferin', de: 'Danke. Möchten Sie ein neues Gerät oder Ihr Geld zurück?', tr: 'Teşekkürler. Yeni bir cihaz mı istersiniz, paranızı mı?' },
            { speaker: 'Gülben', de: 'Ich tausche ihn lieber um. Haben Sie das gleiche Modell noch?', tr: 'Değiştirmeyi tercih ederim. Aynı modelden hâlâ var mı?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Reklamation per E-Mail',
          textDe:
            'Sehr geehrte Damen und Herren, am 3. Mai habe ich bei Ihnen eine blaue Jacke in Größe M bestellt. Gestern ist das Paket angekommen, aber die Jacke ist grün und in Größe L. Ich möchte die Jacke gern umtauschen. Bitte schicken Sie mir die richtige Ware. Die falsche Jacke schicke ich Ihnen zurück. Mit freundlichen Grüßen, Mert Demir',
          textTr:
            'Sayın yetkililer, 3 Mayıs’ta sizden M beden mavi bir mont sipariş ettim. Paket dün geldi ama mont yeşil ve L beden. Montu değiştirmek istiyorum. Lütfen bana doğru ürünü gönderin. Yanlış montu size geri gönderiyorum. Saygılarımla, Mert Demir',
          questions: [
            { q: 'Was hat Mert bestellt?', a: 'Eine blaue Jacke in Größe M.' },
            { q: 'Was ist das Problem?', a: 'Die Jacke ist grün und in Größe L.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Der Wasserkocher funktioniert nicht.', answer: 'Der Wasserkocher funktioniert nicht.', tr: 'Su ısıtıcısı çalışmıyor.' },
            { kind: 'fill', promptMd: '"Yeni telefonla ilgili bir sorunum var." → Ich habe ein Problem mit dem neu___ Handy.', blanks: [{ answer: 'en' }] },
            { kind: 'fill', promptMd: '"Pantolonu değiştiriyorum." → Ich tausche die Hose ___ .', blanks: [{ answer: 'um' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Hier ist der ___ .', blanks: [{ answer: 'Kassenbon' }], audioText: 'Hier ist der Kassenbon.', hint: 'İşte kasa fişi.' },
            { kind: 'mc', promptMd: '"Das Paket ist mit ___ Tasse angekommen."', options: ['einer kaputten', 'eine kaputte', 'einer kaputte'], correctIndex: 0, explanation: 'mit + Dativ → einer + -en.' },
            { kind: 'mc', promptMd: 'Paranı geri istemek için en kibar cümle?', options: ['Ich hätte gern mein Geld zurück.', 'Geld zurück!', 'Du gibst mir Geld.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Montu değiştirebilir miyim?"', answer: 'Kann ich die Jacke umtauschen' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'umtauschen', right: 'değiştirmek' }, { left: 'zurückgeben', right: 'iade etmek' }, { left: 'der Kassenbon', right: 'kasa fişi' }, { left: 'liefern', right: 'teslim etmek' }, { left: 'die Garantie', right: 'garanti' }] },
            { kind: 'order', promptMd: '„Bir ürün için şikâyette bulunmak istiyorum.“', words: ['Ich', 'möchte', 'etwas', 'reklamieren.'], answer: 'Ich möchte etwas reklamieren.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Müşteri ne istiyor?', audioText: 'Ich möchte die Schuhe zurückgeben und hätte gern mein Geld zurück.', options: ['Parasını geri istiyor', 'Başka bir numara istiyor', 'Tamir istiyor'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Gestern ist das Paket angekommen, aber die Jacke ist grün und in Größe L.', statement: 'Die Jacke hat die richtige Farbe.', answer: false, explanation: 'Mavi istedi, yeşil geldi → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Mağazada bir ürünü iade et: sorun + ne zaman aldın + ne istiyorsun.',
          modelPhrases: [
            'Das Handy funktioniert nicht. = Telefon çalışmıyor.',
            'Ich habe es letzte Woche gekauft. = Onu geçen hafta aldım.',
            'Kann ich es umtauschen? = Değiştirebilir miyim?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'İade ve cayma hakkı',
          bodyMd:
            'Kusurlu (bozuk) ürün için satıcıya karşı yasal hakların vardır; **Kassenbon**’u sakla. Mağazadan alınıp **kusursuz** olan bir ürünü geri almak ise çoğu zaman mağazanın kendi kuralına bağlıdır. İnternet alışverişinde AB’de genellikle **14 gün cayma hakkı** vardır (Avusturya: *Rücktrittsrecht*, Almanya: *Widerrufsrecht*); ayrıntıları satıcının koşullarından kontrol et.',
        },
        {
          type: 'task',
          instruction: 'Bir online mağazaya kısa şikâyet e-postası yaz: hitap, ne sipariş ettin, sorun ne, ne istiyorsun, kapanış.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Şikâyetin hangi adımı?',
              buckets: ['1. sorun', '2. kanıt', '3. istek'],
              items: [{ text: 'Der Reißverschluss ist kaputt.', bucket: 0 }, { text: 'Das Handy funktioniert nicht.', bucket: 0 }, { text: 'Hier ist der Kassenbon.', bucket: 1 }, { text: 'Ich habe die Rechnung dabei.', bucket: 1 }, { text: 'Ich möchte die Jacke umtauschen.', bucket: 2 }, { text: 'Ich hätte gern mein Geld zurück.', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich habe ein Problem mit dem neue Handy.',
              wrongIndex: 6,
              fix: 'neuen',
              explanation: 'Dativ’de sıfat hep -en: mit dem neuen Handy.',
            },
            {
              kind: 'spot',
              sentence: 'Ich möchte die Jacke umtauscht.',
              wrongIndex: 4,
              fix: 'umtauschen',
              explanation: 'möchte + mastar sonda: umtauschen.',
            },
            {
              kind: 'spot',
              promptMd: 'Ürünün sorununu anlatıyorsun.',
              sentence: 'Das Kabel ist von Anfang an ganz.',
              wrongIndex: 6,
              fix: 'kaputt',
              alts: ['defekt'],
              explanation: 'ganz = sağlam; şikâyet için kaputt / defekt.',
            },
            {
              kind: 'speak',
              text: 'Ich möchte die Hose zurückgeben. Hier ist der Kassenbon.',
              tr: 'Pantolonu iade etmek istiyorum. Fiş burada.',
            },
            {
              kind: 'speak',
              text: 'Kann ich das umtauschen?',
              tr: 'Bunu değiştirebilir miyim?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m04-test',
    title: 'A2 Modül 4 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"Kırmızı eteği alıyorum." → Ich nehme den rot___ Rock.', blanks: [{ answer: 'en' }] },
      { kind: 'fill', promptMd: '"Bu güzel bir gömlek." → Das ist ein schön___ Hemd.', blanks: [{ answer: 'es' }] },
      { kind: 'mc', promptMd: '"Ich suche ___ Mantel."', options: ['einen warmen', 'ein warmer', 'einen warme'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Die Schuhe sind ___ ."', options: ['bequem', 'bequeme', 'bequemen'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Siyah çantayla" → mit der schwarz___ Tasche', blanks: [{ answer: 'en' }] },
      { kind: 'mc', promptMd: '"Kann ich mit ___ bezahlen?"', options: ['Kreditkarte', 'Kassenbon', 'Rabatt'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bu kazağı değiştirmek istiyorum."', answer: 'Ich möchte diesen Pullover umtauschen', alts: ['Ich möchte den Pullover umtauschen'] },
      { kind: 'mc', promptMd: '"Das Radio ___ nicht."', options: ['funktioniert', 'passt', 'gefällt'], correctIndex: 0 },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Umkleidekabine', right: 'deneme kabini' }, { left: 'billig', right: 'ucuz' }, { left: 'das Paket', right: 'paket' }, { left: 'reklamieren', right: 'şikâyet etmek' }] },
      { kind: 'order', promptMd: '„Aynı bluzun 40 bedeni var mı?“', words: ['Haben', 'Sie', 'die', 'gleiche', 'Bluse', 'in', '40?'], answer: 'Haben Sie die gleiche Bluse in 40?' },
      { kind: 'mc', promptMd: '🎧 Dinle: Ne kadar indirim var?', audioText: 'Heute gibt es zwanzig Prozent Rabatt auf alle Jacken.', options: ['%20', '%12', '%2'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Der Wasserkocher funktioniert nicht. Ich habe ihn letzte Woche gekauft.', statement: 'Der Wasserkocher ist kaputt.', answer: true, explanation: 'funktioniert nicht = çalışmıyor → richtig.' },
    ],
  },
};
