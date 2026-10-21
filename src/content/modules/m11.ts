import type { Module } from '@/types/content';

export const m11: Module = {
  id: 'm11',
  order: 11,
  title: 'Vücut, Sağlık ve Doktor',
  titleDe: 'Körper, Gesundheit & Arzt',
  goal: 'Vücut bölümlerini bilmek, neremin ağrıdığını söylemek, doktordan randevu almak.',
  icon: 'Stethoscope',
  lessons: [
    {
      id: 'm11-l1',
      order: 1,
      title: 'Vücut Bölümleri',
      canDo: 'Vücut bölümlerini sayabilir, tekil/çoğul kullanabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Vücut',
          items: [
            { de: 'der Kopf', tr: 'baş', pron: 'kopf', article: 'der', plural: 'die Köpfe' },
            { de: 'das Auge', tr: 'göz', pron: 'auge', article: 'das', plural: 'die Augen' },
            { de: 'das Ohr', tr: 'kulak', pron: 'oor', article: 'das', plural: 'die Ohren' },
            { de: 'die Nase', tr: 'burun', pron: 'naze', article: 'die' },
            { de: 'der Mund', tr: 'ağız', pron: 'munt', article: 'der' },
            { de: 'der Arm', tr: 'kol', pron: 'arm', article: 'der', plural: 'die Arme' },
            { de: 'die Hand', tr: 'el', pron: 'hant', article: 'die', plural: 'die Hände' },
            { de: 'das Bein', tr: 'bacak', pron: 'bayn', article: 'das', plural: 'die Beine' },
            { de: 'der Fuß', tr: 'ayak', pron: 'fus', article: 'der', plural: 'die Füße' },
            { de: 'der Bauch', tr: 'karın', pron: 'bauh', article: 'der' },
            { de: 'der Rücken', tr: 'sırt', pron: 'rükın', article: 'der' },
            { de: 'der Hals', tr: 'boğaz/boyun', pron: 'hals', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Sahiplik + çoğul',
          explanationMd:
            '*Ich habe **zwei** Augen, **zwei** Ohren und **eine** Nase.* İyelikle: *Mein Kopf, deine Hand, sein Bauch.* Çoğullar düzensiz olabilir (umlaut!): Hand → **Hände**, Fuß → **Füße**, Kopf → **Köpfe**.',
          examples: [{ de: 'Mit den Augen sehen wir, mit dem Mund sprechen wir.', tr: 'Gözlerle görür, ağızla konuşuruz.' }],
          pitfalls: [
            'Bazı çoğullar umlaut alır: Hände, Füße, Bäuche.',
            'das Auge → die Augen (-n), das Ohr → die Ohren (-en).',
            'Cinsiyetler karışık: der Kopf, das Auge, die Hand.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Rahatsızlık',
          register: 'informell',
          lines: [
            { speaker: 'Loisl', de: 'Was ist los?', tr: 'Ne oldu?' },
            { speaker: 'Mirzl', de: 'Mein Kopf und mein Hals tun weh.', tr: 'Başım ve boğazım ağrıyor.' },
            { speaker: 'Loisl', de: 'Oje! Hast du auch Fieber?', tr: 'Olamaz! Ateşin de var mı?' },
            { speaker: 'Mirzl', de: 'Ja, ein bisschen.', tr: 'Evet, biraz.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Der Mensch hat einen Kopf, zwei Arme, zwei Beine und zwei Hände. Mit den Augen sehen wir, mit den Ohren hören wir und mit dem Mund sprechen wir.',
          textTr: 'İnsanın bir başı, iki kolu, iki bacağı ve iki eli var. Gözlerle görür, kulaklarla duyar, ağızla konuşuruz.',
          questions: [
            { q: 'Womit sehen wir?', a: 'mit den Augen.' },
            { q: 'Womit sprechen wir?', a: 'mit dem Mund.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Was ist los?', answer: 'Was ist los?', tr: 'Ne oldu?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: ___ Kopf und mein Hals tun weh.', blanks: [{ answer: 'Mein' }], audioText: 'Mein Kopf und mein Hals tun weh.', hint: 'Başım ve boğazım ağrıyor.' },
            { kind: 'translate', direction: 'tr-de', prompt: 'die Hand → çoğul', answer: 'die Hände', alts: ['die Haende'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'der Fuß → çoğul', answer: 'die Füße', alts: ['die Fuesse', 'die Füsse'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'das Auge → çoğul', answer: 'die Augen' },
            { kind: 'translate', direction: 'tr-de', prompt: '"İki gözüm ve bir burnum var."', answer: 'Ich habe zwei Augen und eine Nase' },
            { kind: 'fill', promptMd: 'Artikel: ___ Kopf, ___ Auge, ___ Hand.', blanks: [{ answer: 'der' }, { answer: 'das' }, { answer: 'die' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Gözlerle görürüz."', answer: 'Mit den Augen sehen wir', alts: ['Wir sehen mit den Augen'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'das Auge', right: 'göz' }, { left: 'das Ohr', right: 'kulak' }, { left: 'die Nase', right: 'burun' }, { left: 'das Bein', right: 'bacak' }, { left: 'der Rücken', right: 'sırt' }] },
            { kind: 'order', promptMd: '„Ne oldu?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'ist', 'los?'], answer: 'Was ist los?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Neresi ağrıyor?', audioText: 'Mein Rücken und mein Bein tun weh.', options: ['Sırtı ve bacağı', 'Başı ve boğazı', 'Kolu ve eli'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Ich habe Kopfschmerzen, aber kein Fieber.', statement: 'Die Person hat Fieber.', answer: false, explanation: 'kein Fieber = ateşi yok → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Vücudundaki 6 bölümü işaret ederek artikeliyle söyle (der Kopf, die Hand...).',
          modelPhrases: ['der Kopf = baş', 'die Hand = el', 'der Fuß = ayak', 'das Auge = göz', 'das Ohr = kulak', 'der Arm = kol'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'el / eller', back: 'die Hand / die Hände' },
            { front: 'göz / gözler', back: 'das Auge / die Augen' },
            { front: 'ayak / ayaklar', back: 'der Fuß / die Füße' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'e-card',
          bodyMd:
            'Sağlık sigortası kartı = **e-card**’ı her zaman yanında taşı (doktor/eczane için gerekir). Avusturya’da kamu sağlık sigortası kurumu **ÖGK**’dir.',
        },
        {
          type: 'task',
          instruction: '8 vücut bölümünü artikeli + çoğuluyla bir liste hâlinde yaz.',
        },
      ],
    },
    {
      id: 'm11-l2',
      order: 2,
      title: 'Ağrı ve Hastalık',
      canDo: 'Neremin ağrıdığını ve nasıl hissettiğimi söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Hastalık',
          items: [
            { de: 'krank / gesund', tr: 'hasta / sağlıklı', pron: 'krank / gezunt' },
            { de: 'das Fieber', tr: 'ateş', pron: 'fiiba', article: 'das' },
            { de: 'der Husten', tr: 'öksürük', pron: 'hustın', article: 'der' },
            { de: 'der Schnupfen', tr: 'nezle', pron: 'şnupfın', article: 'der' },
            { de: 'die Erkältung', tr: 'soğuk algınlığı', pron: 'erkeltung', article: 'die' },
            { de: 'die Schmerzen', tr: 'ağrılar', pron: 'şmertsın', article: 'die' },
            { de: 'müde', tr: 'yorgun', pron: 'müde' },
            { de: 'die Grippe', tr: 'grip', pron: 'gripe', article: 'die' },
            { de: 'die Tablette', tr: 'hap', pron: 'tablete', article: 'die' },
            { de: 'sich ausruhen', tr: 'dinlenmek', pron: 'zih aus-ruuın' },
            { de: 'weh tun', tr: 'ağrımak', pron: 'vee tuun' },
            { de: 'die Kopfschmerzen', tr: 'baş ağrısı', pron: 'kopf-şmertsın', article: 'die' },
            { de: 'die Bauchschmerzen', tr: 'karın ağrısı', pron: 'bauh-şmertsın', article: 'die' },
            { de: 'die Halsschmerzen', tr: 'boğaz ağrısı', pron: 'hals-şmertsın', article: 'die' },
          ],
        },
        {
          type: 'vocab',
          title: 'A1 sınav kelimeleri',
          items: [
            { de: 'die Hilfe', tr: 'yardım (Hilfe!)', pron: 'hilfe', article: 'die' },
            { de: 'besser', tr: 'daha iyi', pron: 'besır' },
            { de: 'schlecht', tr: 'kötü', pron: 'şleht' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 İki ağrı kalıbı',
          explanationMd:
            '**1) "tut weh":** **… tut weh** (tekil) / **… tun weh** (çoğul). *Mein Kopf **tut weh**. / Meine Füße **tun weh**.*\n\n**2) "Ich habe …schmerzen":** vücut + Schmerzen birleşik. *Ich habe **Kopfschmerzen** / **Bauchschmerzen** / **Halsschmerzen**.* Hastalık: *Ich habe **Fieber/Husten**. / Ich bin **krank/müde**.*',
          examples: [{ de: 'Ich habe Fieber und Halsschmerzen.', tr: 'Ateşim ve boğaz ağrım var.' }],
          pitfalls: [
            'Tekil tut weh, çoğul tun weh: Meine Beine tun weh.',
            '"Ich habe Halsschmerzen" (birleşik, çoğul).',
            'Ich bin krank (sein) ama Ich habe Fieber (haben).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hasta',
          register: 'informell',
          lines: [
            { speaker: 'Ottokar', de: 'Wie geht es dir? Du siehst müde aus.', tr: 'Nasılsın? Yorgun görünüyorsun.' },
            { speaker: 'Hedwig', de: 'Ich bin krank. Ich habe Fieber und Halsschmerzen.', tr: 'Hastayım. Ateşim ve boğaz ağrım var.' },
            { speaker: 'Ottokar', de: 'Hast du Tabletten genommen?', tr: 'Hap aldın mı?' },
            { speaker: 'Hedwig', de: 'Ja, und ich ruhe mich aus.', tr: 'Evet, ve dinleniyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben fühlt sich heute nicht gut. Sie hat Kopfschmerzen und einen Schnupfen. Sie hat eine Erkältung. Heute arbeitet sie nicht — sie bleibt zu Hause und ruht sich aus.',
          textTr: 'Gülben bugün kendini iyi hissetmiyor. Baş ağrısı ve nezlesi var. Soğuk algınlığı var. Bugün çalışmıyor — evde kalıp dinleniyor.',
          questions: [
            { q: 'Was hat Gülben?', a: 'Kopfschmerzen, Schnupfen (Erkältung).' },
            { q: 'Was macht sie heute?', a: 'bleibt zu Hause, ruht sich aus.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Başım ağrıyor."', answer: 'Mein Kopf tut weh', alts: ['Ich habe Kopfschmerzen', 'Der Kopf tut mir weh', 'Mir tut der Kopf weh'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ayaklarım ağrıyor." (tun weh)', answer: 'Meine Füße tun weh', alts: ['Meine Fuesse tun weh', 'Meine Füsse tun weh', 'Mir tun die Füße weh', 'Mir tun die Füsse weh', 'Die Füße tun mir weh'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Boğaz ağrım var."', answer: 'Ich habe Halsschmerzen', alts: ['Mein Hals tut weh', 'Der Hals tut mir weh', 'Ich habe Halsweh'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Hastayım."', answer: 'Ich bin krank' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ateşim var."', answer: 'Ich habe Fieber' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Meine Beine tut weh.', answer: 'Meine Beine tun weh' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Husten', right: 'öksürük' }, { left: 'der Schnupfen', right: 'nezle' }, { left: 'die Erkältung', right: 'soğuk algınlığı' }, { left: 'die Tablette', right: 'hap' }, { left: 'müde', right: 'yorgun' }] },
            { kind: 'order', promptMd: '„Hap aldın mı?“ — kelimeleri doğru sıraya diz.', words: ['Hast', 'du', 'Tabletten', 'genommen?'], answer: 'Hast du Tabletten genommen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Hangisi onda yok?', audioText: 'Ich habe Husten und Schnupfen, aber ich bin nicht müde.', options: ['Öksürük', 'Yorgunluk', 'Nezle'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Ich habe die Grippe. Ich bleibe heute zu Hause.', statement: 'Die Person geht heute arbeiten.', answer: false, explanation: 'zu Hause bleiben = evde kalmak → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '"Hasta" rolünü oyna: 3 şikâyet söyle (tut weh + …schmerzen + bir hastalık).',
          modelPhrases: ['Mein Kopf tut weh. = Başım ağrıyor.', 'Ich habe Halsschmerzen. = Boğazım ağrıyor.', 'Ich habe eine Erkältung. = Üşüttüm / nezle oldum.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Başım ağrıyor', back: 'Mein Kopf tut weh' },
            { front: 'Boğaz ağrım var', back: 'Ich habe Halsschmerzen' },
            { front: 'Hastayım', back: 'Ich bin krank' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Apotheke & acil',
          bodyMd:
            'Hap/ilaç eczanede = **Apotheke** (reçeteli = **rezeptpflichtig**). Aile hekimi = **Hausarzt**. Acil ambulans = **144**, genel acil = **112**. Hafif rahatsızlıkta önce eczacıya danışmak yaygındır.',
        },
        {
          type: 'task',
          instruction: 'Hasta olduğun bir günü anlatan 4 cümle yaz (şikâyetler + ne yaptığın).',
        },
      ],
    },
    {
      id: 'm11-l3',
      order: 3,
      title: 'Doktor ve Randevu',
      canDo: 'Doktordan telefonla randevu alabilir, muayenede temel cümleler kurabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Doktor',
          items: [
            { de: 'der Arzt / die Ärztin', tr: 'doktor', pron: 'artst / ertstin' },
            { de: 'die Praxis', tr: 'muayenehane', pron: 'praksis', article: 'die' },
            { de: 'der Termin', tr: 'randevu', pron: 'termin', article: 'der' },
            { de: 'das Rezept', tr: 'reçete', pron: 'retsept', article: 'das' },
            { de: 'das Medikament', tr: 'ilaç', pron: 'medikament', article: 'das' },
            { de: 'die Versicherung / die e-card', tr: 'sigorta / sigorta kartı', pron: 'ferzihrung / i-kart' },
            { de: 'untersuchen', tr: 'muayene etmek', pron: 'unter-zuhın' },
            { de: 'verschreiben', tr: 'reçete yazmak', pron: 'fer-şraybın' },
            { de: 'gute Besserung', tr: 'geçmiş olsun', pron: 'gute beserung' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Randevu & muayene kalıpları',
          explanationMd:
            'Randevu: *Ich **brauche einen Termin**.* / *Kann ich **einen Termin** haben?* Şikâyet: *Ich habe **seit zwei Tagen** Halsschmerzen.* (seit = -den beri) Doktorun sorusu: *Was **fehlt** Ihnen? / Was haben Sie?* Kapanış: doktor *Gute Besserung!* der.',
          examples: [{ de: 'Ich brauche einen Termin.', tr: 'Bir randevuya ihtiyacım var.' }],
          pitfalls: [
            'einen Termin brauchen/haben (eril → einen).',
            'Was fehlt Ihnen? = şikâyetiniz ne (kalıp olarak öğren).',
            'Gute Besserung hastaya söylenir; "Danke" diye cevaplanır.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Telefonla randevu',
          register: 'formell',
          lines: [
            { speaker: 'Sekreter', de: 'Praxis Dr. Bauer, guten Tag!', tr: 'Dr. Bauer muayenehanesi, iyi günler!' },
            { speaker: 'Sen', de: 'Guten Tag, ich bin krank und brauche einen Termin.', tr: 'İyi günler, hastayım ve randevuya ihtiyacım var.' },
            { speaker: 'Sekreter', de: 'Was haben Sie?', tr: 'Şikâyetiniz ne?' },
            { speaker: 'Sen', de: 'Ich habe seit zwei Tagen Fieber und Husten.', tr: 'İki gündür ateşim ve öksürüğüm var.' },
            { speaker: 'Sekreter', de: 'Können Sie heute um 15 Uhr kommen?', tr: 'Bugün 15’te gelebilir misiniz?' },
            { speaker: 'Sen', de: 'Ja, das passt. Vielen Dank!', tr: 'Evet, uygun. Çok teşekkürler!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Mert geht zum Arzt. Der Arzt untersucht ihn und sagt: „Sie haben eine Grippe." Er verschreibt ein Medikament. Mert holt es in der Apotheke. Der Arzt sagt: „Gute Besserung!"',
          textTr: 'Mert doktora gider. Doktor onu muayene eder ve "Gripsiniz" der. Bir ilaç yazar. Mert ilacı eczaneden alır. Doktor "Geçmiş olsun!" der.',
          questions: [
            { q: 'Was hat Mert?', a: 'eine Grippe.' },
            { q: 'Wo holt er das Medikament?', a: 'in der Apotheke.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir randevuya ihtiyacım var."', answer: 'Ich brauche einen Termin', alts: ['Ich brauche einen Arzttermin'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"İki gündür ateşim var." (seit)', answer: 'Ich habe seit zwei Tagen Fieber', alts: ['Seit zwei Tagen habe ich Fieber'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Doktorun sorusu (şikâyet)', answer: 'Was haben Sie', alts: ['Was haben Sie?', 'Was fehlt Ihnen', 'Was fehlt Ihnen?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Geçmiş olsun!"', answer: 'Gute Besserung', alts: ['Gute Besserung!'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bugün 15’te gelebilir misiniz?"', answer: 'Können Sie heute um 15 Uhr kommen', alts: ['Können Sie heute um 15 Uhr kommen?', 'Koennen Sie heute um 15 Uhr kommen', 'Könnten Sie heute um 15 Uhr kommen', 'Können Sie heute um fünfzehn Uhr kommen', 'Können Sie heute um drei Uhr kommen'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"İlacı eczaneden alıyorum."', answer: 'Ich hole das Medikament in der Apotheke', alts: ['Ich kaufe das Medikament in der Apotheke', 'Ich hole das Medikament aus der Apotheke', 'Ich hole mir das Medikament in der Apotheke'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Termin', right: 'randevu' }, { left: 'das Rezept', right: 'reçete' }, { left: 'das Medikament', right: 'ilaç' }, { left: 'die Praxis', right: 'muayenehane' }, { left: 'Gute Besserung', right: 'geçmiş olsun' }] },
            { kind: 'order', promptMd: '„Bugün saat 15\'te gelebilir misiniz?“ — kelimeleri doğru sıraya diz.', words: ['Können', 'Sie', 'heute', 'um', '15', 'Uhr', 'kommen?'], answer: 'Können Sie heute um 15 Uhr kommen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Randevu ne zaman?', audioText: 'Ihr Termin ist am Montag um neun Uhr.', options: ['Pazartesi saat 19', 'Salı saat 9', 'Pazartesi saat 9'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Die Ärztin schreibt ein Rezept für Tabletten.', statement: 'Die Person bekommt ein Rezept.', answer: true, explanation: 'Rezept = reçete, doktor reçete yazıyor → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Doktordan telefonla randevu aldığın 5 satırlık diyaloğu canlandır.',
          modelPhrases: ['Ich brauche einen Termin. = Bir randevuya ihtiyacım var.', 'Ich habe seit zwei Tagen Fieber. = İki gündür ateşim var.', 'Ja, das passt. Vielen Dank! = Evet, uygun. Çok teşekkürler!'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bir randevuya ihtiyacım var', back: 'Ich brauche einen Termin' },
            { front: 'Şikâyetiniz ne?', back: 'Was haben Sie?' },
            { front: 'Geçmiş olsun!', back: 'Gute Besserung!' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'e-card & Rezept',
          bodyMd:
            'Doktora gidince **e-card** istenir. Reçete = **Rezept**; reçeteli ilaçta küçük bir katkı payı (**Rezeptgebühr**) olabilir. Acil dışı durumda önce **Hausarzt**’a, mesai dışı **Ärztefunkdienst 141** hattına başvurulur.',
        },
        {
          type: 'task',
          instruction: 'Doktor randevusu + muayene içeren 6 satırlık bir diyalog yaz (şikâyet + randevu saati + "Gute Besserung").',
        },
      ],
    },
  ],
  test: {
    id: 'm11-test',
    title: 'Modül 11 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Çoğul: die Hand → ___ , der Fuß → ___ .', blanks: [{ answer: 'die Hände', alts: ['die Haende'] }, { answer: 'die Füße', alts: ['die Fuesse', 'die Füsse'] }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Başım ağrıyor."', answer: 'Mein Kopf tut weh', alts: ['Ich habe Kopfschmerzen', 'Der Kopf tut mir weh', 'Mir tut der Kopf weh'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Ayaklarım ağrıyor."', answer: 'Meine Füße tun weh', alts: ['Meine Fuesse tun weh', 'Meine Füsse tun weh', 'Mir tun die Füße weh', 'Mir tun die Füsse weh', 'Die Füße tun mir weh'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Boğaz ağrım var."', answer: 'Ich habe Halsschmerzen', alts: ['Mein Hals tut weh', 'Der Hals tut mir weh', 'Ich habe Halsweh'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Hastayım."', answer: 'Ich bin krank' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bir randevuya ihtiyacım var."', answer: 'Ich brauche einen Termin', alts: ['Ich brauche einen Arzttermin'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Geçmiş olsun!"', answer: 'Gute Besserung', alts: ['Gute Besserung!'] },
      { kind: 'mc', promptMd: '🇦🇹 Sigorta kartının adı:', options: ['die e-card', 'der Termin', 'das Rezept'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Nesi var?', audioText: 'Ich habe Halsschmerzen und Husten.', options: ['Baş ağrısı ve ateş', 'Boğaz ağrısı ve öksürük', 'Karın ağrısı ve nezle'], correctIndex: 1 },
      { kind: 'tf', textDe: 'Ich brauche einen Termin beim Arzt.', statement: 'Die Person braucht einen Termin.', answer: true, explanation: 'einen Termin brauchen = randevuya ihtiyacı olmak → richtig.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Kopf', right: 'baş' }, { left: 'die Hand', right: 'el' }, { left: 'der Fuß', right: 'ayak' }, { left: 'krank', right: 'hasta' }, { left: 'das Rezept', right: 'reçete' }] },
      { kind: 'order', promptMd: '„Ateşin var mı?“ — kelimeleri doğru sıraya diz.', words: ['Hast', 'du', 'Fieber?'], answer: 'Hast du Fieber?' },
    ],
  },
};
