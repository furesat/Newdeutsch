import type { Module } from '@/types/content';

// A2 · Modül 6 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında (+ Vorstellungsgespräch/Teilzeit gibi iş hayatı terimleri); cümleler özgün.
export const a2m06: Module = {
  id: 'a2-m06',
  order: 6,
  title: 'İş ve Meslek Hayatı',
  titleDe: 'Arbeit & Beruf',
  goal: 'İşimi ve nedenlerini (weil) anlatabilir, iş ilanı ve görüşmede fikrimi (dass) söyleyebilir, iş yerindeki durumlarda koşul (wenn) kurabilirim.',
  icon: 'Award',
  lessons: [
    {
      id: 'a2-m06-l1',
      order: 1,
      title: 'İşimi Anlatıyorum: weil',
      canDo: 'İşimi neden sevdiğimi ya da neyin zor olduğunu "weil" ile açıklayabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'İş yerinde',
          items: [
            { de: 'der Mitarbeiter', tr: 'çalışan, personel (erkek); die Mitarbeiterin (kadın)', pron: 'mit-arbaytır', article: 'der', plural: 'die Mitarbeiter' },
            { de: 'die Weiterbildung', tr: 'mesleki eğitim, kurs (işte gelişim)', pron: 'vaytır-bildung', article: 'die', plural: 'die Weiterbildungen' },
            { de: 'die Abteilung', tr: 'bölüm, departman', pron: 'ap-taylung', article: 'die', plural: 'die Abteilungen' },
            { de: 'das Team', tr: 'ekip', pron: 'tiim', article: 'das', plural: 'die Teams' },
            { de: 'die Arbeitszeit', tr: 'çalışma saatleri', pron: 'arbayts-tsayt', article: 'die', plural: 'die Arbeitszeiten' },
            { de: 'das Gehalt', tr: 'maaş', pron: 'gehalt', article: 'das', plural: 'die Gehälter' },
            { de: 'interessant', tr: 'ilginç', pron: 'interesant' },
            { de: 'langweilig', tr: 'sıkıcı', pron: 'lang-vaylih' },
            { de: 'anstrengend', tr: 'yorucu', pron: 'an-ştrengınt' },
            { de: 'stressig', tr: 'stresli', pron: 'ştresih' },
            { de: 'der Stress', tr: 'stres', pron: 'ştres', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 weil: çekimli fiil SONA gider',
          explanationMd:
            '**weil** (çünkü) bir **yan cümle** başlatır: çekimli fiil cümlenin **en sonuna** gider. *Ich mag meinen Job, **weil** das Team nett **ist**.* Modal ya da Perfekt varsa çekimli olan en sona: *…, weil ich früh aufstehen **muss**.* / *…, weil ich lange gearbeitet **habe**.* Ayrılabilen fiil birleşir: *…, weil ich morgen **anfange**.* **denn** da "çünkü" demektir ama ardından normal (fiil 2. sırada) cümle gelir: *…, denn das Team **ist** nett.*',
          tables: [
            {
              headers: ['Ana cümle', 'weil + yan cümle (fiil sonda)'],
              rows: [
                ['Ich arbeite gern hier,', 'weil die Kollegen nett sind.'],
                ['Ich bin müde,', 'weil ich um 5 Uhr aufgestanden bin.'],
                ['Mein Job ist anstrengend,', 'weil ich viel stehen muss.'],
                ['Ich komme später,', 'weil die Besprechung länger dauert.'],
              ],
            },
          ],
          examples: [
            { de: 'Warum arbeitest du im Hotel? – Weil ich gern mit Menschen spreche.', tr: 'Neden otelde çalışıyorsun? – Çünkü insanlarla konuşmayı seviyorum.' },
            { de: 'Ich mag meinen Job, weil die Arbeitszeiten gut sind.', tr: 'İşimi seviyorum çünkü çalışma saatleri iyi.' },
            { de: 'Die Arbeit ist stressig, denn wir haben zu wenig Personal.', tr: 'İş stresli, çünkü personelimiz çok az.' },
          ],
          pitfalls: [
            'weil → fiil sonda: …, weil ich keine Zeit habe (habe ich keine Zeit değil).',
            'denn → fiil 2. sırada: …, denn ich habe keine Zeit.',
            'weil’den önce virgül konur.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yeni bir tanıdıkla iş hakkında',
          register: 'informell',
          lines: [
            { speaker: 'Resi', de: 'Was machst du beruflich?', tr: 'Ne iş yapıyorsun?' },
            { speaker: 'Gülben', de: 'Ich arbeite an der Rezeption in einem Hotel.', tr: 'Bir otelde resepsiyonda çalışıyorum.' },
            { speaker: 'Resi', de: 'Und, gefällt dir die Arbeit?', tr: 'Peki, işini seviyor musun?' },
            { speaker: 'Gülben', de: 'Ja, sehr, weil ich jeden Tag mit Gästen aus vielen Ländern spreche. Aber manchmal ist es stressig, weil alle gleichzeitig kommen.', tr: 'Evet, çok, çünkü her gün birçok ülkeden misafirle konuşuyorum. Ama bazen stresli oluyor, çünkü herkes aynı anda geliyor.' },
            { speaker: 'Resi', de: 'Und die Kollegen?', tr: 'Ya iş arkadaşları?' },
            { speaker: 'Gülben', de: 'Die sind super. Das Team hilft immer.', tr: 'Harikalar. Ekip her zaman yardım ediyor.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Mert arbeitet seit einem Jahr als Koch in einem Restaurant in Salzburg. Er mag seinen Job, weil er kreativ sein kann und weil die Kollegen nett sind. Die Arbeit ist aber anstrengend, weil er oft am Abend und am Wochenende arbeiten muss. Das Gehalt ist in Ordnung. Nächstes Jahr möchte er eine Weiterbildung machen, weil er später Küchenchef werden will.',
          textTr:
            'Mert bir yıldır Salzburg’da bir restoranda aşçı olarak çalışıyor. İşini seviyor, çünkü yaratıcı olabiliyor ve iş arkadaşları iyi. Ama iş yorucu, çünkü sık sık akşamları ve hafta sonları çalışmak zorunda. Maaş fena değil. Gelecek yıl bir mesleki eğitim almak istiyor, çünkü ileride şef aşçı olmak istiyor.',
          questions: [
            { q: 'Warum mag Mert seinen Job?', a: 'Weil er kreativ sein kann und die Kollegen nett sind.' },
            { q: 'Warum ist die Arbeit anstrengend?', a: 'Weil er oft am Abend und am Wochenende arbeiten muss.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich mag meinen Job, weil das Team nett ist.', answer: 'Ich mag meinen Job, weil das Team nett ist.', tr: 'İşimi seviyorum çünkü ekip iyi.' },
            { kind: 'fill', promptMd: '"…çünkü erken kalkmak zorundayım." → …, weil ich früh aufstehen ___ .', blanks: [{ answer: 'muss' }] },
            { kind: 'fill', promptMd: '"…çünkü vaktim yok." → …, weil ich keine Zeit ___ .', blanks: [{ answer: 'habe' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich bin müde, weil ich lange ___ habe.', blanks: [{ answer: 'gearbeitet' }], audioText: 'Ich bin müde, weil ich lange gearbeitet habe.', hint: 'Yorgunum çünkü uzun süre çalıştım.' },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Ich komme nicht, weil ich krank bin.', 'Ich komme nicht, weil bin ich krank.', 'Ich komme nicht, weil ich bin krank.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"…, ___ ich habe heute keine Zeit." (fiil 2. sırada)', options: ['denn', 'weil', 'dass'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"İşimi seviyorum çünkü iş arkadaşlarım iyi."', answer: 'Ich mag meinen Job, weil meine Kollegen nett sind', alts: ['Ich mag meine Arbeit, weil meine Kollegen nett sind', 'Ich mag meinen Job, denn meine Kollegen sind nett', 'Ich mag meine Arbeit, denn meine Kollegen sind nett'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Kollege', right: 'iş arkadaşı' }, { left: 'das Gehalt', right: 'maaş' }, { left: 'anstrengend', right: 'yorucu' }, { left: 'langweilig', right: 'sıkıcı' }, { left: 'die Abteilung', right: 'bölüm' }] },
            { kind: 'order', promptMd: '„Geç geliyorum çünkü toplantı uzun sürüyor.“', words: ['Ich', 'komme', 'später,', 'weil', 'die', 'Besprechung', 'länger', 'dauert.'], answer: 'Ich komme später, weil die Besprechung länger dauert.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi işini neden seviyor?', audioText: 'Ich arbeite gern hier, weil ich jeden Tag etwas Neues lerne.', options: ['Her gün yeni bir şey öğrendiği için', 'Maaş yüksek olduğu için', 'İş kolay olduğu için'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Die Arbeit ist anstrengend, weil er oft am Abend und am Wochenende arbeiten muss.', statement: 'Mert arbeitet nie am Wochenende.', answer: false, explanation: 'oft am Wochenende → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'İşini (ya da hayalindeki işi) anlat ve en az 2 kez "weil" kullan.',
          modelPhrases: [
            'Ich arbeite als Krankenpfleger. = Hasta bakıcı olarak çalışıyorum.',
            'Ich mag meinen Beruf, weil ich Menschen helfe. = Mesleğimi seviyorum çünkü insanlara yardım ediyorum.',
            'Manchmal ist es anstrengend, weil ich nachts arbeiten muss. = Bazen yorucu çünkü geceleri çalışmak zorundayım.',
          ],
        },
        {
          type: 'task',
          instruction: 'İşinin 2 iyi ve 2 zor yanını yaz; her cümlede "weil" kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Fiil nereye gider?',
              buckets: ['weil → fiil sonda', 'denn → fiil 2. sırada'],
              items: [{ text: '…, weil das Team nett ist.', bucket: 0 }, { text: '…, weil ich viel lerne.', bucket: 0 }, { text: '…, weil die Arbeit Spaß macht.', bucket: 0 }, { text: '…, denn das Team ist nett.', bucket: 1 }, { text: '…, denn ich lerne viel.', bucket: 1 }, { text: '…, denn die Arbeit macht Spaß.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich lerne Deutsch, weil ich in Wien arbeiten möchtest.',
              wrongIndex: 8,
              fix: 'möchte',
              explanation: 'ich möchte (du möchtest); weil-cümlesinde de fiil özneye göre çekimlenir.',
            },
            {
              kind: 'spot',
              sentence: 'Ich bin müde, weil ich viel gearbeitet hat.',
              wrongIndex: 7,
              fix: 'habe',
              explanation: 'ich habe … gearbeitet; weil-cümlesinde yardımcı fiil sonda.',
            },
            {
              kind: 'spot',
              sentence: 'Ich mag meinen Job, denn die Kollegen ist nett.',
              wrongIndex: 7,
              fix: 'sind',
              explanation: 'die Kollegen çoğul → sind.',
            },
            {
              kind: 'speak',
              text: 'Ich arbeite gern im Hotel, weil ich gern mit Menschen spreche.',
              tr: 'Otelde çalışmayı seviyorum, çünkü insanlarla konuşmayı seviyorum.',
            },
            {
              kind: 'speak',
              text: 'Warum magst du deinen Job?',
              tr: 'İşini neden seviyorsun?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m06-l2',
      order: 2,
      title: 'İş İlanı ve Görüşme: dass',
      canDo: 'Bir iş ilanını anlayabilir, görüşmede "Ich glaube, dass …" ile fikrimi ve beklentimi söyleyebilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Başvuru',
          items: [
            { de: 'die Stellenanzeige', tr: 'iş ilanı', pron: 'ştelın-an-tsayge', article: 'die', plural: 'die Stellenanzeigen' },
            { de: 'das Vorstellungsgespräch', tr: 'iş görüşmesi, mülakat', pron: 'foor-ştelungs-geşpreeh', article: 'das', plural: 'die Vorstellungsgespräche' },
            { de: 'die Kenntnisse', tr: 'bilgi, beceriler (çoğul): Deutschkenntnisse', pron: 'kentnise' },
            { de: 'befristet', tr: 'süreli (sözleşme)', pron: 'be-fristıt' },
            { de: 'unbefristet', tr: 'süresiz (sözleşme)', pron: 'un-be-fristıt' },
            { de: 'der Vertrag', tr: 'sözleşme', pron: 'fer-traak', article: 'der', plural: 'die Verträge' },
            { de: 'der Job', tr: 'iş (gündelik dil)', pron: 'coop', article: 'der', plural: 'die Jobs' },
            { de: 'das Interesse', tr: 'ilgi', pron: 'interese', article: 'das' },
            { de: 'zuverlässig', tr: 'güvenilir', pron: 'tsuu-fer-lesih' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 dass: fikir, umut, bilgi',
          explanationMd:
            '**dass** ("-dığını / -diğini") da yan cümle başlatır; çekimli fiil **sonda**. Sık kalıplar: *Ich glaube / denke / finde / hoffe / weiß, **dass** …* ve *Es ist wichtig, **dass** …* Örnek: *Ich glaube, **dass** ich gut ins Team **passe**.* Türkçe’de "olduğunu düşünüyorum" der gibi: fikir önce, içerik sonra.',
          tables: [
            {
              headers: ['Almanca', 'Türkçe'],
              rows: [
                ['Ich glaube, dass ich gut ins Team passe.', 'Ekibe iyi uyduğumu düşünüyorum.'],
                ['Ich hoffe, dass ich bald anfangen kann.', 'Yakında başlayabilmeyi umuyorum.'],
                ['Es ist wichtig, dass man pünktlich ist.', 'Dakik olmak önemli.'],
                ['Ich weiß, dass mein Deutsch noch nicht perfekt ist.', 'Almancamın henüz mükemmel olmadığını biliyorum.'],
              ],
            },
          ],
          examples: [
            { de: 'In der Anzeige steht, dass sie eine Rezeptionistin suchen.', tr: 'İlanda bir resepsiyonist aradıkları yazıyor.' },
            { de: 'Ich finde, dass die Stelle sehr interessant ist.', tr: 'Pozisyonun çok ilginç olduğunu düşünüyorum.' },
          ],
          pitfalls: [
            'dass → fiil sonda: …, dass ich Erfahrung habe.',
            'das (artikel/o) ≠ dass (bağlaç).',
            'Modal + dass: …, dass ich am Wochenende arbeiten kann.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İş görüşmesi',
          register: 'formell',
          lines: [
            { speaker: 'Frau Yılmaz', de: 'Warum interessieren Sie sich für diese Stelle?', tr: 'Bu pozisyonla neden ilgileniyorsunuz?' },
            { speaker: 'Mert', de: 'Ich habe drei Jahre Erfahrung in der Küche, und ich glaube, dass ich gut in Ihr Team passe.', tr: 'Mutfakta üç yıl deneyimim var ve ekibinize iyi uyacağımı düşünüyorum.' },
            { speaker: 'Frau Yılmaz', de: 'Wie sind Ihre Deutschkenntnisse?', tr: 'Almancanız nasıl?' },
            { speaker: 'Mert', de: 'Ich weiß, dass mein Deutsch noch nicht perfekt ist, aber ich lerne jeden Tag.', tr: 'Almancamın henüz mükemmel olmadığını biliyorum ama her gün öğreniyorum.' },
            { speaker: 'Frau Yılmaz', de: 'Die Stelle ist Vollzeit, auch am Wochenende. Ist das ein Problem?', tr: 'Pozisyon tam zamanlı, hafta sonu da var. Bu sorun olur mu?' },
            { speaker: 'Mert', de: 'Nein, das ist kein Problem. Ich hoffe, dass ich bald anfangen kann.', tr: 'Hayır, sorun değil. Yakında başlayabilmeyi umuyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Stellenanzeige',
          textDe:
            'Hotel Alpenblick sucht ab sofort eine Rezeptionistin / einen Rezeptionisten in Vollzeit. Sie haben Erfahrung im Hotel, gute Deutsch- und Englischkenntnisse und arbeiten gern im Team. Sie sind freundlich, zuverlässig und können auch am Wochenende arbeiten. Wir bieten einen unbefristeten Vertrag und ein junges Team. Bitte schicken Sie Ihre Bewerbung per E-Mail.',
          textTr:
            'Alpenblick Oteli hemen başlamak üzere tam zamanlı bir resepsiyonist arıyor. Otelcilik deneyiminiz, iyi Almanca ve İngilizce bilginiz var ve ekip içinde çalışmayı seviyorsunuz. Güler yüzlü ve güvenilirsiniz, hafta sonları da çalışabiliyorsunuz. Süresiz bir sözleşme ve genç bir ekip sunuyoruz. Lütfen başvurunuzu e-postayla gönderin.',
          questions: [
            { q: 'Welche Sprachen braucht man?', a: 'Deutsch und Englisch.' },
            { q: 'Wie soll man sich bewerben?', a: 'Per E-Mail.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich glaube, dass ich gut ins Team passe.', answer: 'Ich glaube, dass ich gut ins Team passe.', tr: 'Ekibe iyi uyduğumu düşünüyorum.' },
            { kind: 'fill', promptMd: '"Yakında başlayabilmeyi umuyorum." → Ich hoffe, dass ich bald anfangen ___ .', blanks: [{ answer: 'kann' }] },
            { kind: 'fill', promptMd: '"Dakik olmak önemli." → Es ist wichtig, ___ man pünktlich ist.', blanks: [{ answer: 'dass' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die Stelle ist in ___ .', blanks: [{ answer: 'Teilzeit' }], audioText: 'Die Stelle ist in Teilzeit.', hint: 'Pozisyon yarı zamanlı.' },
            { kind: 'mc', promptMd: '"Ich weiß, dass er morgen ___ ."', options: ['kommt', 'kommen', 'kommt er'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Boşluğa ne gelir? "Ich finde, ___ die Arbeit interessant ist."', options: ['dass', 'das', 'denn'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Almancamın henüz mükemmel olmadığını biliyorum."', answer: 'Ich weiß, dass mein Deutsch noch nicht perfekt ist' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Stellenanzeige', right: 'iş ilanı' }, { left: 'das Vorstellungsgespräch', right: 'iş görüşmesi' }, { left: 'Vollzeit', right: 'tam zamanlı' }, { left: 'der Vertrag', right: 'sözleşme' }, { left: 'zuverlässig', right: 'güvenilir' }] },
            { kind: 'order', promptMd: '„İlanda bir resepsiyonist aradıkları yazıyor.“', words: ['In', 'der', 'Anzeige', 'steht,', 'dass', 'sie', 'eine', 'Rezeptionistin', 'suchen.'], answer: 'In der Anzeige steht, dass sie eine Rezeptionistin suchen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Pozisyon ne zaman başlıyor?', audioText: 'Wir suchen ab dem ersten Juni eine Verkäuferin in Teilzeit.', options: ['1 Haziran', '1 Temmuz', 'Hemen'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Sie sind freundlich, zuverlässig und können auch am Wochenende arbeiten.', statement: 'Am Wochenende muss man nie arbeiten.', answer: false, explanation: 'auch am Wochenende → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir iş görüşmesinde kendini tanıt: deneyimin, dil bilgin ve neden bu işi istediğin (dass, weil).',
          modelPhrases: [
            'Ich habe zwei Jahre Erfahrung im Verkauf. = Satışta iki yıl deneyimim var.',
            'Ich glaube, dass ich gut ins Team passe. = Ekibe iyi uyacağımı düşünüyorum.',
            'Ich möchte hier arbeiten, weil mich die Stelle interessiert. = Burada çalışmak istiyorum çünkü pozisyon ilgimi çekiyor.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Başvuru belgeleri',
          bodyMd:
            'Almanca konuşulan ülkelerde başvuru genelde **Anschreiben** (ön yazı) + **Lebenslauf** (tablo şeklinde özgeçmiş) + varsa diplomalar/iş belgelerinden (**Zeugnisse**) oluşur. Görüşmede dakiklik çok önemlidir; birkaç dakika erken gitmek iyi bir izlenim bırakır. Sözleşmede **befristet** (süreli) ve **unbefristet** (süresiz) farkına dikkat et.',
        },
        {
          type: 'task',
          instruction: 'Hayalindeki işin ilanını 4 cümleyle yaz, sonra "Ich glaube, dass …" ile neden bu iş için uygun olduğunu 2 cümleyle söyle.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'dass mı, weil mi?',
              buckets: ['dass', 'weil'],
              items: [{ text: 'Ich glaube, ___ die Stelle gut ist.', bucket: 0 }, { text: 'Ich hoffe, ___ ich den Job bekomme.', bucket: 0 }, { text: 'Ich weiß, ___ das schwer ist.', bucket: 0 }, { text: 'Ich bewerbe mich, ___ ich Erfahrung habe.', bucket: 1 }, { text: 'Ich bin nervös, ___ das Gespräch morgen ist.', bucket: 1 }, { text: 'Ich lerne Deutsch, ___ ich es im Job brauche.', bucket: 1 }],
              explanation: 'glauben / hoffen / wissen → dass (içerik); sebep → weil.',
            },
            {
              kind: 'spot',
              sentence: 'Ich glaube, dass ich gut ins Team passen.',
              wrongIndex: 7,
              fix: 'passe',
              explanation: 'ich passe; dass-cümlesinde fiil sonda ama yine çekimli.',
            },
            {
              kind: 'spot',
              sentence: 'Ich hoffe, weil Sie mich einladen.',
              wrongIndex: 2,
              fix: 'dass',
              explanation: 'hoffen + dass: Ich hoffe, dass …',
            },
            {
              kind: 'spot',
              sentence: 'Ich finde, dass die Arbeitszeiten flexibel ist.',
              wrongIndex: 6,
              fix: 'sind',
              explanation: 'die Arbeitszeiten çoğul → sind.',
            },
            {
              kind: 'speak',
              text: 'Ich glaube, dass ich gut ins Team passe.',
              tr: 'Ekibe iyi uyacağımı düşünüyorum.',
            },
            {
              kind: 'speak',
              text: 'Ich hoffe, dass ich die Stelle bekomme.',
              tr: 'Umarım işi alırım.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m06-l3',
      order: 3,
      title: 'İş Yerinde Günlük Durumlar: wenn',
      canDo: '"Wenn ich krank bin, rufe ich …" gibi koşullu cümlelerle iş yerindeki kuralları ve çözümleri anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Günlük iş',
          items: [
            { de: 'die Verspätung', tr: 'gecikme', pron: 'fer-şpeetung', article: 'die', plural: 'die Verspätungen' },
            { de: 'die Datei', tr: 'dosya (bilgisayar)', pron: 'datay', article: 'die', plural: 'die Dateien' },
            { de: 'die Kantine', tr: 'personel yemekhanesi', pron: 'kantiine', article: 'die', plural: 'die Kantinen' },
            { de: 'sich krankmelden', tr: 'hastalık bildirmek (işe)', pron: 'zih krank-meldın' },
            { de: 'der Erfolg', tr: 'başarı', pron: 'er-folk', article: 'der', plural: 'die Erfolge' },
            { de: 'Bescheid sagen', tr: 'haber vermek', pron: 'beşayt zaagın' },
            { de: 'die Schicht', tr: 'vardiya', pron: 'şiht', article: 'die', plural: 'die Schichten' },
            { de: 'die Überstunde', tr: 'fazla mesai (saati)', pron: 'über-ştunde', article: 'die', plural: 'die Überstunden' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 wenn: koşul ve "her … -dığında"',
          explanationMd:
            '**wenn** = "-se / -dığında": yan cümle, çekimli fiil **sonda**. Yan cümle başa gelirse ana cümle **fiille başlar**: *Wenn ich krank **bin**, **rufe** ich den Chef an.* (Fiil–fiil ortada buluşur.) Ana cümle önce gelirse normal sıra: *Ich rufe den Chef an, wenn ich krank bin.*',
          tables: [
            {
              headers: ['wenn-cümlesi', 'ana cümle (fiil başta)'],
              rows: [
                ['Wenn ich zu spät komme,', 'sage ich sofort Bescheid.'],
                ['Wenn der Computer nicht funktioniert,', 'rufe ich die IT an.'],
                ['Wenn ich Überstunden mache,', 'bekomme ich einen freien Tag.'],
                ['Wenn du Fragen hast,', 'kannst du mich immer fragen.'],
              ],
            },
          ],
          examples: [
            { de: 'Wenn ich Frühschicht habe, stehe ich um fünf Uhr auf.', tr: 'Sabah vardiyam olduğunda saat beşte kalkıyorum.' },
            { de: 'Sag mir bitte Bescheid, wenn die Datei fertig ist.', tr: 'Dosya hazır olunca lütfen bana haber ver.' },
            { de: 'Ich habe heute keine Lust auf Überstunden.', tr: 'Bugün fazla mesaiye hiç hevesim yok.' },
          ],
          pitfalls: [
            'Wenn … , + fiil: Wenn ich Zeit habe, komme ich (ich komme değil).',
            'wenn şimdiki/gelecek ya da tekrar eden durumlar için; geçmişte tek olay için "als" (B1).',
            'Bescheid sagen + Dativ: Sag mir Bescheid.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Telefonda iş yerine haber verme',
          register: 'formell',
          lines: [
            { speaker: 'Gülben', de: 'Guten Morgen, Frau Pichler. Hier ist Gülben. Ich habe leider eine Verspätung, weil mein Zug nicht fährt.', tr: 'Günaydın Bayan Pichler. Ben Gülben. Maalesef gecikeceğim, çünkü trenim çalışmıyor.' },
            { speaker: 'Frau Pichler', de: 'Danke, dass Sie Bescheid sagen. Wann können Sie da sein?', tr: 'Haber verdiğiniz için teşekkürler. Ne zaman burada olabilirsiniz?' },
            { speaker: 'Gülben', de: 'Wenn der nächste Zug pünktlich ist, bin ich um halb neun im Hotel.', tr: 'Bir sonraki tren zamanında olursa sekiz buçukta otelde olurum.' },
            { speaker: 'Frau Pichler', de: 'In Ordnung. Wenn es länger dauert, rufen Sie bitte noch einmal an.', tr: 'Tamam. Daha uzun sürerse lütfen tekrar arayın.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Infos für neue Mitarbeiter',
          textDe:
            'Willkommen im Team! Wenn Sie krank sind, sagen Sie bitte vor Arbeitsbeginn Ihrer Abteilung Bescheid. Wenn Sie Überstunden machen, schreiben Sie die Stunden in die Liste. Wenn Sie Urlaub möchten, sprechen Sie bitte zwei Wochen vorher mit Ihrer Chefin. Wenn der Computer nicht funktioniert, schreiben Sie eine E-Mail an die IT.',
          textTr:
            'Ekibe hoş geldiniz! Hasta olduğunuzda lütfen iş başlamadan önce bölümünüze haber verin. Fazla mesai yaparsanız saatleri listeye yazın. İzin istiyorsanız lütfen iki hafta önceden şefinizle konuşun. Bilgisayar çalışmazsa bilgi işleme (IT) bir e-posta yazın.',
          questions: [
            { q: 'Was macht man, wenn man krank ist?', a: 'Man sagt vor Arbeitsbeginn der Abteilung Bescheid.' },
            { q: 'Wann soll man über Urlaub sprechen?', a: 'Zwei Wochen vorher.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wenn ich krank bin, rufe ich den Chef an.', answer: 'Wenn ich krank bin, rufe ich den Chef an.', tr: 'Hasta olduğumda patronu ararım.' },
            { kind: 'fill', promptMd: '"Vaktim olursa gelirim." → Wenn ich Zeit habe, ___ ich.', blanks: [{ answer: 'komme' }] },
            { kind: 'fill', promptMd: '"Dosya hazır olunca bana haber ver." → Sag mir Bescheid, wenn die Datei fertig ___ .', blanks: [{ answer: 'ist' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich habe heute keine ___ auf Überstunden.', blanks: [{ answer: 'Lust' }], audioText: 'Ich habe heute keine Lust auf Überstunden.', hint: 'Bugün fazla mesaiye hiç hevesim yok.' },
            { kind: 'mc', promptMd: 'Doğru sıra hangisi?', options: ['Wenn es regnet, fahre ich mit dem Bus.', 'Wenn es regnet, ich fahre mit dem Bus.', 'Wenn regnet es, fahre ich mit dem Bus.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Danke, dass Sie Bescheid ___ ."', options: ['sagen', 'sagt', 'gesagt'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bilgisayar çalışmazsa IT’yi ararım."', answer: 'Wenn der Computer nicht funktioniert, rufe ich die IT an', alts: ['Ich rufe die IT an, wenn der Computer nicht funktioniert', 'Wenn der Computer nicht geht, rufe ich die IT an', 'Ich rufe die IT an, wenn der Computer nicht geht'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Verspätung', right: 'gecikme' }, { left: 'die Schicht', right: 'vardiya' }, { left: 'die Überstunde', right: 'fazla mesai' }, { left: 'der Erfolg', right: 'başarı' }, { left: 'Bescheid sagen', right: 'haber vermek' }] },
            { kind: 'order', promptMd: '„Sorun olursa beni her zaman arayabilirsin.“', words: ['Wenn', 'du', 'Probleme', 'hast,', 'kannst', 'du', 'mich', 'immer', 'anrufen.'], answer: 'Wenn du Probleme hast, kannst du mich immer anrufen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi ne zaman otelde olacak?', audioText: 'Wenn der nächste Zug pünktlich ist, bin ich um halb neun da.', options: ['8:30', '9:30', '8:00'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Wenn Sie Urlaub möchten, sprechen Sie bitte zwei Wochen vorher mit Ihrer Chefin.', statement: 'Man kann Urlaub ohne Gespräch nehmen.', answer: false, explanation: 'iki hafta önce şefle konuşmak gerekiyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'İş yerinde 3 durum için ne yapacağını "wenn" ile söyle (geç kalırsan, hasta olursan, bir şey bozulursa).',
          modelPhrases: [
            'Wenn ich zu spät komme, sage ich sofort Bescheid. = Geç kalırsam hemen haber veririm.',
            'Wenn ich krank bin, rufe ich vor der Arbeit an. = Hasta olursam işten önce ararım.',
            'Wenn der Drucker nicht funktioniert, frage ich einen Kollegen. = Yazıcı çalışmazsa bir iş arkadaşına sorarım.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Hastalık bildirimi (Krankenstand)',
          bodyMd:
            'Avusturya’da hastalık izni **Krankenstand**, Almanya’da **Krankmeldung** diye geçer. Genel kural: hasta olduğunda **iş başlamadan önce** işverene haber verirsin. Kaçıncı günden itibaren doktor raporu gerektiği iş sözleşmesine ve işyeri kurallarına göre değişir; kendi sözleşmene bak ya da işvereninle konuş.',
        },
        {
          type: 'task',
          instruction: 'Yeni gelen bir iş arkadaşı için 4 maddelik "wenn …, dann …" kural listesi yaz.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'wenn-cümlesi başta: ana cümle fiille başlar. Doğru mu?',
              buckets: ['doğru', 'yanlış'],
              items: [{ text: 'Wenn ich krank bin, rufe ich an.', bucket: 0 }, { text: 'Wenn der Bus Verspätung hat, schreibe ich eine Nachricht.', bucket: 0 }, { text: 'Wenn ich Fragen habe, frage ich die Chefin.', bucket: 0 }, { text: 'Wenn ich krank bin, ich rufe an.', bucket: 1 }, { text: 'Wenn es regnet, ich nehme den Bus.', bucket: 1 }, { text: 'Wenn ich Zeit habe, ich helfe gern.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Wenn ich krank bin, ruft ich den Chef an.',
              wrongIndex: 4,
              fix: 'rufe',
              explanation: 'ich rufe … an.',
            },
            {
              kind: 'spot',
              sentence: 'Wenn ich zu spät kommen, sage ich Bescheid.',
              wrongIndex: 4,
              fix: 'komme',
              explanation: 'ich komme; wenn-cümlesinde fiil sonda.',
            },
            {
              kind: 'spot',
              sentence: 'Wenn ich Urlaub möchte, muss ich ihn früh beantragt.',
              wrongIndex: 8,
              fix: 'beantragen',
              explanation: 'muss + mastar: beantragen.',
            },
            {
              kind: 'speak',
              text: 'Wenn ich krank bin, rufe ich vor der Arbeit an.',
              tr: 'Hasta olduğumda işten önce ararım.',
            },
            {
              kind: 'speak',
              text: 'Wenn ich Fragen habe, frage ich meine Kollegin.',
              tr: 'Sorum olduğunda meslektaşıma sorarım.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m06-test',
    title: 'A2 Modül 6 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"…çünkü yorgunum." → …, weil ich müde ___ .', blanks: [{ answer: 'bin' }] },
      { kind: 'mc', promptMd: 'Doğru cümle?', options: ['Ich lerne Deutsch, weil ich in Wien arbeiten möchte.', 'Ich lerne Deutsch, weil ich möchte in Wien arbeiten.', 'Ich lerne Deutsch, weil möchte ich in Wien arbeiten.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"…, ___ ich habe keine Zeit." (fiil 2. sırada)', options: ['denn', 'weil', 'wenn'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Yakında başlayabilmeyi umuyorum." → Ich hoffe, ___ ich bald anfangen kann.', blanks: [{ answer: 'dass' }] },
      { kind: 'mc', promptMd: '"Ich glaube, dass das Team sehr nett ___ ."', options: ['ist', 'sind', 'ist es'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Hasta olursam evde kalırım." → Wenn ich krank bin, ___ ich zu Hause.', blanks: [{ answer: 'bleibe' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Geç kalırsam haber veririm."', answer: 'Wenn ich zu spät komme, sage ich Bescheid', alts: ['Ich sage Bescheid, wenn ich zu spät komme', 'Wenn ich mich verspäte, sage ich Bescheid', 'Ich sage Bescheid, wenn ich mich verspäte'] },
      { kind: 'mc', promptMd: '"Teilzeit" ne demek?', options: ['yarı zamanlı', 'tam zamanlı', 'fazla mesai'], correctIndex: 0 },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Vorstellungsgespräch', right: 'iş görüşmesi' }, { left: 'das Gehalt', right: 'maaş' }, { left: 'die Verspätung', right: 'gecikme' }, { left: 'stressig', right: 'stresli' }] },
      { kind: 'order', promptMd: '„Ekibe iyi uyduğumu düşünüyorum.“', words: ['Ich', 'glaube,', 'dass', 'ich', 'gut', 'ins', 'Team', 'passe.'], answer: 'Ich glaube, dass ich gut ins Team passe.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Pozisyon nasıl?', audioText: 'Die Stelle ist Vollzeit, und man muss auch am Wochenende arbeiten.', options: ['Tam zamanlı, hafta sonu da var', 'Yarı zamanlı, hafta sonu yok', 'Sadece hafta sonu'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Mert mag seinen Job, weil die Kollegen nett sind. Die Arbeit ist aber anstrengend.', statement: 'Mert findet seine Arbeit leicht.', answer: false, explanation: 'anstrengend = yorucu → falsch.' },
    ],
  },
};
