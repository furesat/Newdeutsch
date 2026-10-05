import type { Module } from '@/types/content';

export const m08: Module = {
  id: 'm08',
  order: 8,
  title: 'Şehir, Yön ve Ulaşım',
  titleDe: 'Stadt, Wege & Verkehr',
  goal: 'Şehirdeki yerleri tanımak, ulaşım araçlarını kullanmak, yol sorup tarif etmek.',
  icon: 'TramFront',
  lessons: [
    {
      id: 'm08-l1',
      order: 1,
      title: 'Şehirdeki Yerler',
      canDo: 'Şehirdeki yerleri sayabilir, bir yerin var olup olmadığını/nerede olduğunu söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Şehirdeki yerler',
          items: [
            { de: 'die Bank', tr: 'banka', pron: 'bank', article: 'die' },
            { de: 'die Post', tr: 'postane', pron: 'post', article: 'die' },
            { de: 'die Apotheke', tr: 'eczane', pron: 'apoteke', article: 'die' },
            { de: 'das Krankenhaus', tr: 'hastane', pron: 'krankın-haus', article: 'das' },
            { de: 'der Supermarkt', tr: 'süpermarket', pron: 'zupa-markt', article: 'der' },
            { de: 'das Restaurant', tr: 'restoran', pron: 'restoran', article: 'das' },
            { de: 'das Kino', tr: 'sinema', pron: 'kino', article: 'das' },
            { de: 'das Museum', tr: 'müze', pron: 'muzeum', article: 'das' },
            { de: 'der Park', tr: 'park', pron: 'park', article: 'der' },
            { de: 'der Bahnhof', tr: 'tren garı', pron: 'baan-hof', article: 'der' },
            { de: 'die Schule', tr: 'okul', pron: 'şuule', article: 'die', plural: 'die Schulen' },
            { de: 'der Flughafen', tr: 'havalimanı', pron: 'fluuk-haafın', article: 'der', plural: 'die Flughäfen' },
            { de: 'die Kirche', tr: 'kilise', pron: 'kirhe', article: 'die', plural: 'die Kirchen' },
            { de: 'der Platz', tr: 'meydan; yer', pron: 'plats', article: 'der', plural: 'die Plätze' },
            { de: 'das Rathaus', tr: 'belediye binası', pron: 'raat-haus', article: 'das', plural: 'die Rathäuser' },
            { de: 'die Polizei', tr: 'polis', pron: 'politsay', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "es gibt" + "Wo ist…?"',
          explanationMd:
            'Var: *In meiner Stadt **gibt es** ein Kino und einen Park.* (es gibt + Akkusativ) Yer sorma: *Wo ist **die** Apotheke?* Yakın/uzak: *Die Bank ist **in der Nähe**.* / *Das Museum ist **weit**.*',
          examples: [{ de: 'Gibt es hier eine Apotheke? – Ja, in der Nähe.', tr: 'Burada eczane var mı? – Evet, yakında.' }],
          pitfalls: [
            'es gibt + Akkusativ: Es gibt einen Park.',
            'Yer adlarının artikelini öğren: die Bank, der Bahnhof, das Kino.',
            'in der Nähe = yakında (sabit kalıp).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yakındaki yerler',
          register: 'informell',
          lines: [
            { speaker: 'Frieda', de: 'Gibt es hier eine Apotheke?', tr: 'Burada eczane var mı?' },
            { speaker: 'Veit', de: 'Ja, in der Nähe. Da vorne rechts.', tr: 'Evet, yakında. Şurada ileride sağda.' },
            { speaker: 'Frieda', de: 'Und ein Supermarkt?', tr: 'Süpermarket?' },
            { speaker: 'Veit', de: 'Ja, gleich neben der Bank.', tr: 'Evet, hemen bankanın yanında.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülbens Wohnung ist sehr zentral. In der Nähe gibt es einen Supermarkt, eine Apotheke und einen Park. Der Bahnhof ist auch nicht weit — nur fünf Minuten zu Fuß.',
          textTr: 'Gülben’in dairesi çok merkezi. Yakında bir market, bir eczane ve bir park var. Gar da uzak değil — sadece yürüyerek 5 dakika.',
          questions: [
            { q: 'Was gibt es in der Nähe?', a: 'Supermarkt, Apotheke, Park.' },
            { q: 'Wie weit ist der Bahnhof?', a: '5 Minuten zu Fuß.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Gibt es hier eine Apotheke?', answer: 'Gibt es hier eine Apotheke?', tr: 'Burada eczane var mı?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Ja, in der Nähe. Da vorne ___.', blanks: [{ answer: 'rechts' }], audioText: 'Ja, in der Nähe. Da vorne rechts.', hint: 'Evet, yakında. Şurada ileride sağda.' },
            { kind: 'fill', promptMd: 'es gibt: In der Stadt gibt es ___ Kino (nötr) und ___ Park (eril).', blanks: [{ answer: 'ein' }, { answer: 'einen' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Eczane nerede?"', answer: 'Wo ist die Apotheke', alts: ['Wo ist die Apotheke?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Burada banka var mı?"', answer: 'Gibt es hier eine Bank', alts: ['Gibt es hier eine Bank?'] },
            { kind: 'fill', promptMd: 'Artikel: ___ Bahnhof, ___ Apotheke, ___ Kino.', blanks: [{ answer: 'der' }, { answer: 'die' }, { answer: 'das' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Park yakında."', answer: 'Der Park ist in der Nähe', alts: ['Der Park ist in der Naehe'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Apotheke', right: 'eczane' }, { left: 'das Krankenhaus', right: 'hastane' }, { left: 'die Post', right: 'postane' }, { left: 'der Bahnhof', right: 'tren garı' }, { left: 'das Kino', right: 'sinema' }] },
            { kind: 'order', promptMd: '„Burada eczane var mı?“ — kelimeleri doğru sıraya diz.', words: ['Gibt', 'es', 'hier', 'eine', 'Apotheke?'], answer: 'Gibt es hier eine Apotheke?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Eczane nerede?', audioText: 'Die Apotheke ist gleich neben der Post.', options: ['Postanenin yanında', 'Bankanın yanında', 'Garın yanında'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Es gibt hier keine Bank, aber eine Post.', statement: 'Es gibt hier eine Bank.', answer: false, explanation: 'keine Bank = banka yok → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Mahallendeki 5 yeri "In der Nähe gibt es …" ile say.',
          modelPhrases: ['In der Nähe gibt es einen Supermarkt. = Yakında bir süpermarket var.', 'Es gibt auch eine Apotheke. = Ayrıca bir eczane var.', 'Der Park ist in der Nähe. = Park yakında.', 'Es gibt auch eine Bank. = Ayrıca bir banka var.', 'Das Kino ist in der Nähe. = Sinema yakında.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Eczane nerede?', back: 'Wo ist die Apotheke?' },
            { front: 'yakında', back: 'in der Nähe' },
            { front: 'Burada … var mı?', back: 'Gibt es hier …?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Apotheke & Trafik',
          bodyMd:
            'Eczane = **Apotheke** (yeşil "A" tabelası). Nöbetçi eczane = **Bereitschaftsapotheke**. Postane = **Post**; bazı işlemler **Trafik/Tabak-Trafik** denen küçük bayilerde de yapılır (bilet, pul).',
        },
        {
          type: 'task',
          instruction: 'Yaşadığın yeri "zentral mi" anlat: 4 cümlede yakındaki yerleri say.',
        },
      ],
    },
    {
      id: 'm08-l2',
      order: 2,
      title: 'Ulaşım ve Bilet',
      canDo: 'Hangi araçla gittiğimi söyleyebilir, bilet alabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Ulaşım',
          items: [
            { de: 'der Bus', tr: 'otobüs', pron: 'bus', article: 'der' },
            { de: 'die U-Bahn', tr: 'metro', pron: 'u-baan', article: 'die' },
            { de: 'die Straßenbahn', tr: 'tramvay', pron: 'iştrasen-baan', article: 'die' },
            { de: 'der Zug', tr: 'tren', pron: 'tsuk', article: 'der' },
            { de: 'das Auto', tr: 'araba', pron: 'auto', article: 'das' },
            { de: 'das Fahrrad', tr: 'bisiklet', pron: 'faar-rat', article: 'das' },
            { de: 'die Haltestelle', tr: 'durak', pron: 'halte-iştele', article: 'die' },
            { de: 'das Ticket / die Fahrkarte', tr: 'bilet', pron: 'tiket / faar-karte' },
            { de: 'umsteigen', tr: 'aktarma yapmak', pron: 'um-iştaygın' },
            { de: 'einsteigen / aussteigen', tr: 'binmek / inmek', pron: 'ayn-/aus-iştaygın' },
            { de: 'zu Fuß', tr: 'yürüyerek', pron: 'tsu fus' },
            { de: 'das Taxi', tr: 'taksi', pron: 'taksi', article: 'das', plural: 'die Taxis' },
            { de: 'das Flugzeug', tr: 'uçak', pron: 'fluuk-tsoyk', article: 'das', plural: 'die Flugzeuge' },
            { de: 'der Fahrplan', tr: 'sefer tarifesi', pron: 'faar-plaan', article: 'der', plural: 'die Fahrpläne' },
            { de: 'das Gleis', tr: 'peron (ray)', pron: 'glays', article: 'das', plural: 'die Gleise' },
            { de: 'die Abfahrt / die Ankunft', tr: 'kalkış / varış', pron: 'ap-faart / an-kunft' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "mit + araç" (Dativ kalıbı)',
          explanationMd:
            '**mit dem/der** (hazır kalıp): *Ich fahre **mit dem** Bus / **mit der** U-Bahn / **mit dem** Zug.* İstisna: *Ich gehe **zu Fuß**.* fahren çekimi (a→ä): du **fährst**, er **fährt**. Soru: **Wie kommst du zur Arbeit?** → *Mit der U-Bahn.*',
          examples: [{ de: 'Ich fahre mit der U-Bahn, dann steige ich um.', tr: 'Metroyla gidiyorum, sonra aktarma yapıyorum.' }],
          pitfalls: [
            'mit dem (eril/nötr: Bus, Zug, Auto) / mit der (dişil: U-Bahn, Straßenbahn).',
            'Yürüyerek = zu Fuß ("mit Fuß" değil).',
            'fahren sesli değişir: du fährst, er fährt.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Üniversiteye gidiş',
          register: 'informell',
          lines: [
            { speaker: 'Hartmut', de: 'Wie kommst du zur Uni?', tr: 'Üniversiteye nasıl gidiyorsun?' },
            { speaker: 'Theres', de: 'Ich fahre mit der U-Bahn. Und du?', tr: 'Metroyla gidiyorum. Ya sen?' },
            { speaker: 'Hartmut', de: 'Ich fahre mit dem Bus, dann steige ich um.', tr: 'Otobüsle gidiyorum, sonra aktarma yapıyorum.' },
            { speaker: 'Theres', de: 'Wie lange dauert die Fahrt?', tr: 'Yolculuk ne kadar sürüyor?' },
            { speaker: 'Hartmut', de: 'Etwa zwanzig Minuten.', tr: 'Yaklaşık 20 dakika.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Mert fährt jeden Tag mit der Straßenbahn zur Arbeit. Die Fahrt dauert fünfzehn Minuten. Am Wochenende nimmt er das Fahrrad oder geht zu Fuß.',
          textTr: 'Mert her gün işe tramvayla gider. Yolculuk on beş dakika sürer. Hafta sonu bisiklete biner veya yürür.',
          questions: [
            { q: 'Womit fährt Mert zur Arbeit?', a: 'mit der Straßenbahn.' },
            { q: 'Was macht er am Wochenende?', a: 'Fahrrad oder zu Fuß.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'mit dem/der: Ich fahre ___ Bus, ___ U-Bahn, ___ Zug.', blanks: [{ answer: 'mit dem' }, { answer: 'mit der' }, { answer: 'mit dem' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"İşe nasıl gidiyorsun?"', answer: 'Wie kommst du zur Arbeit', alts: ['Wie kommst du zur Arbeit?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Metroyla gidiyorum."', answer: 'Ich fahre mit der U-Bahn' },
            { kind: 'fill', promptMd: 'fahren: du ___ , er ___ .', blanks: [{ answer: 'fährst', alts: ['faehrst'] }, { answer: 'fährt', alts: ['faehrt'] }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yürüyerek gidiyorum."', answer: 'Ich gehe zu Fuß', alts: ['Ich gehe zu Fuss'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich fahre mit Fuß.', answer: 'Ich gehe zu Fuß', alts: ['Ich gehe zu Fuss'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Straßenbahn', right: 'tramvay' }, { left: 'die U-Bahn', right: 'metro' }, { left: 'die Haltestelle', right: 'durak' }, { left: 'das Fahrrad', right: 'bisiklet' }, { left: 'umsteigen', right: 'aktarma yapmak' }] },
            { kind: 'order', promptMd: '„Üniversiteye nasıl gidiyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'kommst', 'du', 'zur', 'Uni?'], answer: 'Wie kommst du zur Uni?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Neye aktarma yapıyor?', audioText: 'Ich fahre mit der Straßenbahn und steige dann in die U-Bahn um.', options: ['Otobüse', 'Metroya', 'Trene'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Ich gehe zu Fuß zur Arbeit. Das dauert zehn Minuten.', statement: 'Die Person fährt mit dem Bus.', answer: false, explanation: 'zu Fuß = yürüyerek → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Günlük ulaşımını anlat: "Ich fahre mit …" + süre ("Die Fahrt dauert …").',
          modelPhrases: ['Ich fahre mit der U-Bahn. = Metroyla giderim.', 'Die Fahrt dauert zwanzig Minuten. = Yolculuk yirmi dakika sürer.', 'Am Wochenende gehe ich zu Fuß. = Hafta sonu yürüyerek giderim.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Metroyla gidiyorum', back: 'Ich fahre mit der U-Bahn' },
            { front: 'yürüyerek', back: 'zu Fuß' },
            { front: 'aktarma yapmak', back: 'umsteigen' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Wiener Linien & ÖBB',
          bodyMd:
            'Viyana toplu taşıması = **Wiener Linien** (U-Bahn, Straßenbahn/"Bim", Bus). Ülke geneli tren = **ÖBB**. Kartlar: **Jahreskarte/365-Euro-Ticket** (Viyana), **Klimaticket** (tüm ülke). Biletsiz binmek = **Schwarzfahren** (ağır cezası var!).',
        },
        {
          type: 'task',
          instruction: 'Evden üniversiteye/işe gidişini 4 cümleyle anlat (araç + aktarma + süre).',
        },
      ],
    },
    {
      id: 'm08-l3',
      order: 3,
      title: 'Yön Tarifi ve Emir Kipi',
      canDo: 'Yol sorabilir ve basit bir yön tarifi verebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Yön',
          items: [
            { de: 'links / rechts', tr: 'sol / sağ', pron: 'links / rehts' },
            { de: 'geradeaus', tr: 'düz', pron: 'gerade-aus' },
            { de: 'die Ecke', tr: 'köşe', pron: 'eke', article: 'die' },
            { de: 'die Kreuzung', tr: 'kavşak', pron: 'kroytsung', article: 'die' },
            { de: 'die Ampel', tr: 'trafik ışığı', pron: 'ampıl', article: 'die' },
            { de: 'abbiegen', tr: 'dönmek (ayrılabilen)', pron: 'ap-biigın' },
            { de: 'neben', tr: 'yanında', pron: 'nebın' },
            { de: 'gegenüber', tr: 'karşısında', pron: 'gegenüba' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Emir kipi (Sie) ile yön tarifi',
          explanationMd:
            'Resmî emir = mastar + **Sie**: **Gehen Sie** geradeaus. · **Biegen Sie** links/rechts **ab.** (abbiegen ayrılabilen!) · **Nehmen Sie** die erste Straße rechts. Yer: *an der Ampel, an der Ecke, bis zur Kreuzung.* Sorma: **Wie komme ich zum Bahnhof?**',
          examples: [{ de: 'Gehen Sie geradeaus, dann biegen Sie rechts ab.', tr: 'Düz gidin, sonra sağa dönün.' }],
          pitfalls: [
            'abbiegen ayrılabilen: Biegen Sie links ab.',
            'zum (zu + dem, eril/nötr) / zur (zu + der, dişil): zum Bahnhof, zur Apotheke.',
            'links/rechts yön; linke/rechte sıfat — A1’de yön zarfı yeter.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yol sorma',
          register: 'formell',
          lines: [
            { speaker: 'Sen', de: 'Entschuldigung, wie komme ich zum Bahnhof?', tr: 'Affedersiniz, gara nasıl giderim?' },
            { speaker: 'Yaya', de: 'Gehen Sie geradeaus bis zur Ampel.', tr: 'Işığa kadar düz gidin.' },
            { speaker: 'Sen', de: 'Und dann?', tr: 'Sonra?' },
            { speaker: 'Yaya', de: 'Dann biegen Sie rechts ab. Der Bahnhof ist an der Ecke.', tr: 'Sonra sağa dönün. Gar köşede.' },
            { speaker: 'Sen', de: 'Ist das weit?', tr: 'Uzak mı?' },
            { speaker: 'Yaya', de: 'Nein, fünf Minuten zu Fuß.', tr: 'Hayır, yürüyerek 5 dakika.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            '„Wie komme ich zur Apotheke?" — „Gehen Sie geradeaus, dann die zweite Straße links. Die Apotheke ist gegenüber dem Supermarkt."',
          textTr: '"Eczaneye nasıl giderim?" — "Düz gidin, sonra ikinci caddeyi sola. Eczane marketin karşısında."',
          questions: [
            { q: 'Wohin geht die Person?', a: 'zur Apotheke.' },
            { q: 'Wo ist die Apotheke?', a: 'gegenüber dem Supermarkt.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Düz gidin."', answer: 'Gehen Sie geradeaus' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Sağa dönün." (abbiegen)', answer: 'Biegen Sie rechts ab' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Gara nasıl giderim?"', answer: 'Wie komme ich zum Bahnhof', alts: ['Wie komme ich zum Bahnhof?'] },
            { kind: 'fill', promptMd: 'zum/zur: ___ Bahnhof / ___ Apotheke.', blanks: [{ answer: 'zum' }, { answer: 'zur' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Işığa kadar düz gidin."', answer: 'Gehen Sie geradeaus bis zur Ampel' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Eczane marketin karşısında."', answer: 'Die Apotheke ist gegenüber dem Supermarkt', alts: ['Die Apotheke ist gegenueber dem Supermarkt'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'geradeaus', right: 'düz' }, { left: 'die Ecke', right: 'köşe' }, { left: 'die Kreuzung', right: 'kavşak' }, { left: 'die Ampel', right: 'trafik ışığı' }, { left: 'gegenüber', right: 'karşısında' }] },
            { kind: 'order', promptMd: '„Tren garına nasıl giderim?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'komme', 'ich', 'zum', 'Bahnhof?'], answer: 'Wie komme ich zum Bahnhof?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Yol tarifi ne?', audioText: 'Gehen Sie geradeaus und dann links.', options: ['Düz git, sonra sağa', 'Sağa dön, sonra düz git', 'Düz git, sonra sola'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Die Bank ist an der Ecke, gegenüber vom Park.', statement: 'Die Bank ist neben dem Park.', answer: false, explanation: 'gegenüber = karşısında, neben = yanında → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Evinden en yakın markete giden yolu emir kipiyle tarif et (geradeaus, links/rechts, abbiegen).',
          modelPhrases: ['Gehen Sie geradeaus. = Düz gidin.', 'Biegen Sie an der Ampel rechts ab. = Trafik ışığından sağa dönün.', 'Der Supermarkt ist an der Ecke. = Süpermarket köşede.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Düz gidin', back: 'Gehen Sie geradeaus' },
            { front: 'Sağa dönün', back: 'Biegen Sie rechts ab' },
            { front: 'Gara nasıl giderim?', back: 'Wie komme ich zum Bahnhof?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Yol sorma nezaketi',
          bodyMd:
            'Adres sorarken Avusturyalılar kibarca **"Grüß Gott, ich suche …"** diye başlar. "Entschuldigung, wo ist …?" kalıbı her yerde işe yarar.',
        },
        {
          type: 'task',
          instruction: 'Birine evine nasıl geleceğini anlatan 4 adımlık bir yön tarifi yaz (emir kipiyle).',
        },
      ],
    },
  ],
  test: {
    id: 'm08-test',
    title: 'Modül 8 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'es gibt: In der Stadt gibt es ___ Kino (nötr).', blanks: [{ answer: 'ein' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Eczane nerede?"', answer: 'Wo ist die Apotheke', alts: ['Wo ist die Apotheke?'] },
      { kind: 'fill', promptMd: 'mit dem/der: Ich fahre ___ U-Bahn.', blanks: [{ answer: 'mit der' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"İşe nasıl gidiyorsun?"', answer: 'Wie kommst du zur Arbeit', alts: ['Wie kommst du zur Arbeit?'] },
      { kind: 'fill', promptMd: 'fahren: du ___ , er ___ .', blanks: [{ answer: 'fährst', alts: ['faehrst'] }, { answer: 'fährt', alts: ['faehrt'] }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Düz gidin."', answer: 'Gehen Sie geradeaus' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Sağa dönün." (abbiegen)', answer: 'Biegen Sie rechts ab' },
      { kind: 'mc', promptMd: '🇦🇹 Biletsiz binmenin adı:', options: ['Schwarzfahren', 'Klimaticket', 'umsteigen'], correctIndex: 0 },
    ],
  },
};
