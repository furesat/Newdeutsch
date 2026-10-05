import type { Module } from '@/types/content';

export const m07: Module = {
  id: 'm07',
  order: 7,
  title: 'Ev ve Yaşam',
  titleDe: 'Wohnen',
  goal: 'Evi/odayı tarif etmek, eşyaların yerini söylemek, ev/kira ile ilgili temel konuşmalar yapmak.',
  icon: 'Home',
  lessons: [
    {
      id: 'm07-l1',
      order: 1,
      title: 'Oda ve Ev Türleri',
      canDo: 'Evimin odalarını sayabilir, kaç odası olduğunu söyleyebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Odalar',
          items: [
            { de: 'die Wohnung', tr: 'daire', pron: 'voonung', article: 'die' },
            { de: 'das Haus', tr: 'ev', pron: 'haus', article: 'das' },
            { de: 'das Zimmer', tr: 'oda', pron: 'tsima', article: 'das', plural: 'die Zimmer' },
            { de: 'die Küche', tr: 'mutfak', pron: 'kühe', article: 'die' },
            { de: 'das Schlafzimmer', tr: 'yatak odası', pron: 'şlaf-tsima', article: 'das' },
            { de: 'das Wohnzimmer', tr: 'oturma odası', pron: 'voon-tsima', article: 'das' },
            { de: 'das Bad / das Badezimmer', tr: 'banyo', pron: 'bat', article: 'das' },
            { de: 'das WC / die Toilette', tr: 'tuvalet', pron: 've-tse / tualete' },
            { de: 'der Balkon', tr: 'balkon', pron: 'balkon', article: 'der' },
            { de: 'der Garten', tr: 'bahçe', pron: 'gartın', article: 'der' },
            { de: 'das Dorf', tr: 'köy', pron: 'dorf', article: 'das', plural: 'die Dörfer' },
            { de: 'der Stock', tr: 'kat (binada)', pron: 'ştok', article: 'der' },
            { de: 'der Aufzug / der Lift', tr: 'asansör', pron: 'auf-tsuuk / lift', article: 'der' },
            { de: 'die Treppe', tr: 'merdiven', pron: 'trepe', article: 'die', plural: 'die Treppen' },
            { de: 'der Keller', tr: 'bodrum', pron: 'kelır', article: 'der', plural: 'die Keller' },
            { de: 'hell / dunkel', tr: 'aydınlık / karanlık', pron: 'hel / dunkıl' },
            { de: 'neu / alt', tr: 'yeni / eski', pron: 'noy / alt' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "es gibt" + Akkusativ ve "haben"',
          explanationMd:
            'Var: **es gibt + Akkusativ.** *In der Wohnung gibt es **einen** Balkon.* Sahiplik: **Die Wohnung hat …** *Die Wohnung hat zwei Zimmer, eine Küche und ein Bad.* Soru: *Wie viele Zimmer hat die Wohnung?*',
          examples: [{ de: 'Es gibt zwei Zimmer und einen Balkon.', tr: 'İki oda ve bir balkon var.' }],
          pitfalls: [
            'es gibt her zaman Akkusativ: Es gibt einen Garten.',
            'Zimmer tekil=çoğul aynı: ein Zimmer / zwei Zimmer.',
            'Oda sayısına mutfak/banyo dahil değil (Zwei-Zimmer-Wohnung).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yeni daire',
          register: 'informell',
          lines: [
            { speaker: 'Alois', de: 'Wie ist deine neue Wohnung?', tr: 'Yeni dairen nasıl?' },
            { speaker: 'Mirl', de: 'Sie ist schön! Es gibt zwei Zimmer und einen Balkon.', tr: 'Güzel! İki oda ve bir balkon var.' },
            { speaker: 'Alois', de: 'Und eine Küche?', tr: 'Mutfak?' },
            { speaker: 'Mirl', de: 'Ja, eine Küche und ein Bad.', tr: 'Evet, bir mutfak ve bir banyo.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Mert wohnt in einer kleinen Wohnung in Wien. Die Wohnung hat ein Schlafzimmer, ein Wohnzimmer und eine Küche. Es gibt auch einen Balkon, aber keinen Garten.',
          textTr: 'Mert Viyana’da küçük bir dairede oturur. Dairede bir yatak odası, bir oturma odası ve bir mutfak var. Bir de balkon var ama bahçe yok.',
          questions: [
            { q: 'Wie viele Zimmer hat die Wohnung?', a: 'zwei (Schlaf- + Wohnzimmer).' },
            { q: 'Gibt es einen Garten?', a: 'Nein, keinen Garten.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wie ist deine neue Wohnung?', answer: 'Wie ist deine neue Wohnung?', tr: 'Yeni dairen nasıl?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Sie ist schön! Es gibt zwei ___ und einen Balkon.', blanks: [{ answer: 'Zimmer' }], audioText: 'Sie ist schön! Es gibt zwei Zimmer und einen Balkon.', hint: 'Güzel! İki oda ve bir balkon var.' },
            { kind: 'fill', promptMd: 'es gibt: In der Wohnung gibt es ___ Balkon (eril) und ___ Küche (dişil).', blanks: [{ answer: 'einen' }, { answer: 'eine' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Dairenin iki odası var."', answer: 'Die Wohnung hat zwei Zimmer' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kaç odası var?"', answer: 'Wie viele Zimmer hat die Wohnung', alts: ['Wie viele Zimmer hat die Wohnung?'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'das Zimmer → çoğul', answer: 'die Zimmer' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bahçe yok."', answer: 'Es gibt keinen Garten' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Küche', right: 'mutfak' }, { left: 'das Schlafzimmer', right: 'yatak odası' }, { left: 'das Wohnzimmer', right: 'oturma odası' }, { left: 'der Garten', right: 'bahçe' }, { left: 'das Bad', right: 'banyo' }] },
            { kind: 'order', promptMd: '„Yeni dairen nasıl?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'ist', 'deine', 'neue', 'Wohnung?'], answer: 'Wie ist deine neue Wohnung?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Dairede kaç oda var?', audioText: 'Die Wohnung hat drei Zimmer, eine Küche und einen Balkon.', options: ['Üç', 'İki', 'Dört'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Wir haben keinen Garten, aber einen Balkon.', statement: 'Es gibt einen Garten.', answer: false, explanation: 'keinen Garten = bahçe yok → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Kendi evini "Es gibt …" ve "Die Wohnung hat …" ile 4 cümlede anlat.',
          modelPhrases: ['Es gibt zwei Zimmer. = İki oda var.', 'Die Wohnung hat eine Küche und ein Bad. = Dairede bir mutfak ve bir banyo var.', 'Es gibt auch einen Balkon. = Ayrıca bir balkon var.', 'Es gibt keinen Garten. = Bahçe yok.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Kaç odası var?', back: 'Wie viele Zimmer hat die Wohnung?' },
            { front: 'bir balkon var', back: 'Es gibt einen Balkon' },
            { front: 'bahçe yok', back: 'keinen Garten' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'WG & oda sayısı',
          bodyMd:
            'İlanlarda oda sayısı verilir (örn. "2-Zimmer-Wohnung"); mutfak ayrı sayılır. **WG (Wohngemeinschaft)** = ev arkadaşlığıyla paylaşımlı daire; öğrenciler için yaygın ve ekonomik.',
        },
        {
          type: 'task',
          instruction: 'Hayalindeki daireyi 5 cümleyle anlat (odalar + balkon/bahçe + büyük/küçük).',
        },
      ],
    },
    {
      id: 'm07-l2',
      order: 2,
      title: 'Mobilya ve Eşyanın Yeri',
      canDo: 'Mobilyaları sayabilir, bir eşyanın hangi odada olduğunu söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Mobilya',
          items: [
            { de: 'der Tisch', tr: 'masa', pron: 'tiş', article: 'der' },
            { de: 'der Stuhl', tr: 'sandalye', pron: 'iştul', article: 'der' },
            { de: 'das Bett', tr: 'yatak', pron: 'bet', article: 'das' },
            { de: 'das Sofa', tr: 'kanepe', pron: 'zofa', article: 'das' },
            { de: 'der Schrank', tr: 'dolap', pron: 'iştrank', article: 'der' },
            { de: 'das Regal', tr: 'raf', pron: 'regal', article: 'das' },
            { de: 'die Lampe', tr: 'lamba', pron: 'lampe', article: 'die' },
            { de: 'der Fernseher', tr: 'televizyon', pron: 'fernzea', article: 'der' },
            { de: 'der Kühlschrank', tr: 'buzdolabı', pron: 'kül-şrank', article: 'der' },
            { de: 'das Fenster / die Tür', tr: 'pencere / kapı', pron: 'fensta / tür' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Basit yer ifadesi ("in" + oda)',
          explanationMd:
            '**in + Dativ** kalıbını hazır öğren: *Der Fernseher ist **im** Wohnzimmer.* (im = in dem) · *Der Herd ist **in der** Küche.* (dişil → in der) Soru: **Wo ist …?** Sıfatla: *Das Sofa ist **groß** und **bequem**.*',
          examples: [{ de: 'Wo ist der Tisch? – In der Küche.', tr: 'Masa nerede? – Mutfakta.' }],
          pitfalls: [
            'im = in dem (eril/nötr oda): im Wohnzimmer. Dişil → in der Küche.',
            'Wo? yer sorar (Dativ); A1’de Wo + in yeter.',
            'Mobilya cinsiyetleri değişir: der Tisch, das Bett, die Lampe.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Eşyanın yeri',
          register: 'informell',
          lines: [
            { speaker: 'Lorenz', de: 'Wo ist der Fernseher?', tr: 'Televizyon nerede?' },
            { speaker: 'Gundula', de: 'Im Wohnzimmer, neben dem Sofa.', tr: 'Oturma odasında, kanepenin yanında.' },
            { speaker: 'Lorenz', de: 'Und wo ist der Kühlschrank?', tr: 'Buzdolabı nerede?' },
            { speaker: 'Gundula', de: 'Natürlich in der Küche!', tr: 'Tabii ki mutfakta!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülbens Zimmer ist klein, aber gemütlich. Es gibt ein Bett, einen Schrank und einen Tisch. Auf dem Tisch steht eine Lampe. Das Fenster ist groß und das Zimmer ist hell.',
          textTr: 'Gülben’in odası küçük ama rahat. Bir yatak, bir dolap ve bir masa var. Masanın üstünde bir lamba var. Pencere büyük ve oda aydınlık.',
          questions: [
            { q: 'Was steht auf dem Tisch?', a: 'eine Lampe.' },
            { q: 'Wie ist das Zimmer?', a: 'klein, aber hell/gemütlich.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Televizyon oturma odasında."', answer: 'Der Fernseher ist im Wohnzimmer' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Buzdolabı mutfakta."', answer: 'Der Kühlschrank ist in der Küche', alts: ['Der Kuehlschrank ist in der Kueche'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Masa nerede?"', answer: 'Wo ist der Tisch', alts: ['Wo ist der Tisch?'] },
            { kind: 'fill', promptMd: 'im/in der: ___ Schlafzimmer / ___ Küche.', blanks: [{ answer: 'im' }, { answer: 'in der' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kanepe büyük ve rahat."', answer: 'Das Sofa ist groß und bequem', alts: ['Das Sofa ist gross und bequem'] },
            { kind: 'fill', promptMd: 'Artikel: ___ Tisch, ___ Bett, ___ Lampe.', blanks: [{ answer: 'der' }, { answer: 'das' }, { answer: 'die' }] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Stuhl', right: 'sandalye' }, { left: 'das Bett', right: 'yatak' }, { left: 'der Schrank', right: 'dolap' }, { left: 'das Regal', right: 'raf' }, { left: 'der Kühlschrank', right: 'buzdolabı' }] },
            { kind: 'order', promptMd: '„Buzdolabı nerede?“ — kelimeleri doğru sıraya diz.', words: ['Wo', 'ist', 'der', 'Kühlschrank?'], answer: 'Wo ist der Kühlschrank?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Yatak nerede?', audioText: 'Das Bett steht neben dem Fenster.', options: ['Kapının yanında', 'Pencerenin yanında', 'Kanepenin yanında'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Der Fernseher ist im Wohnzimmer.', statement: 'Der Fernseher ist in der Küche.', answer: false, explanation: 'Wohnzimmer = oturma odası → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Odandaki 5 eşyayı say ve her birinin hangi odada olduğunu "ist im/in der …" ile söyle.',
          modelPhrases: ['Der Tisch ist in der Küche. = Masa mutfakta.', 'Das Bett ist im Schlafzimmer. = Yatak yatak odasında.', 'Der Fernseher ist im Wohnzimmer. = Televizyon oturma odasında.', 'Der Schrank ist im Schlafzimmer. = Dolap yatak odasında.', 'Der Kühlschrank ist in der Küche. = Buzdolabı mutfakta.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Masa nerede?', back: 'Wo ist der Tisch?' },
            { front: 'mutfakta', back: 'in der Küche' },
            { front: 'oturma odasında', back: 'im Wohnzimmer' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'möbliert / unmöbliert',
          bodyMd:
            'Birçok kiralık daire **mobilyasız (unmöbliert)** verilir — bazen mutfak bile dahil olmaz. İlanlarda **"möbliert"** (mobilyalı) / **"teilmöbliert"** (kısmen mobilyalı) ifadelerine dikkat et.',
        },
        {
          type: 'task',
          instruction: 'Odanı betimleyen 5 cümle yaz (eşyalar + yerleri + büyük/küçük/aydınlık).',
        },
      ],
    },
    {
      id: 'm07-l3',
      order: 3,
      title: 'Ev Arama ve Kira',
      canDo: 'Bir ilanı anlayabilir, kira sorabilir, ev hakkında temel sorular sorabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Kira & ilan',
          items: [
            { de: 'die Miete', tr: 'kira', pron: 'miite', article: 'die' },
            { de: 'die Kaution', tr: 'depozito', pron: 'kautsyon', article: 'die' },
            { de: 'die Nebenkosten / Betriebskosten', tr: 'aidat/giderler', pron: 'neben-kostın', article: 'die' },
            { de: 'das Inserat / die Anzeige', tr: 'ilan', pron: 'inzerat / antsayge' },
            { de: 'möbliert / unmöbliert', tr: 'mobilyalı / mobilyasız', pron: 'möbliirt' },
            { de: 'der Quadratmeter (m²)', tr: 'metrekare', pron: 'kvadrat-meta', article: 'der' },
            { de: 'pro Monat', tr: 'aylık', pron: 'pro monat' },
            { de: 'die Lage', tr: 'konum', pron: 'laage', article: 'die' },
            { de: 'ruhig / zentral', tr: 'sakin / merkezi', pron: 'ruih / tsentral' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Kira & ilan kalıpları',
          explanationMd:
            '*Wie hoch ist die **Miete**?* → *Die Miete ist **700 Euro pro Monat**.* · *Ist die Wohnung **möbliert**?* · *Wie groß ist die Wohnung?* → *50 Quadratmeter.* · *Wann kann ich die Wohnung **sehen**?*',
          examples: [{ de: '750 Euro pro Monat, plus Nebenkosten.', tr: 'Aylık 750 euro, artı giderler.' }],
          pitfalls: [
            'Kaltmiete (sadece kira) ≠ Warmmiete (kira + giderler). İlanı dikkatli oku.',
            'pro Monat = aylık; "in Monat" değil.',
            'Kaution depozitodur (genelde 3 aylık kira); geri alınabilir.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Ev sahibini arama',
          register: 'formell',
          lines: [
            { speaker: 'Sen', de: 'Guten Tag, ich rufe wegen der Wohnung an.', tr: 'İyi günler, daire için arıyorum.' },
            { speaker: 'Sahip', de: 'Ja, gern. Was möchten Sie wissen?', tr: 'Tabii. Ne öğrenmek istersiniz?' },
            { speaker: 'Sen', de: 'Wie hoch ist die Miete?', tr: 'Kira ne kadar?' },
            { speaker: 'Sahip', de: '750 Euro pro Monat, plus Nebenkosten.', tr: 'Aylık 750 euro, artı giderler.' },
            { speaker: 'Sen', de: 'Und ist sie möbliert?', tr: 'Mobilyalı mı?' },
            { speaker: 'Sahip', de: 'Nein, sie ist unmöbliert.', tr: 'Hayır, mobilyasız.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma (ilan)',
          textDe:
            '2-Zimmer-Wohnung in Wien, 55 m², 2. Stock. Miete: 720 €/Monat + 120 € Betriebskosten. Kaution: 3 Monatsmieten. Unmöbliert, ruhige Lage, Balkon.',
          textTr: 'Viyana’da 2 odalı daire, 55 m², 2. kat. Kira: 720 €/ay + 120 € aidat. Depozito: 3 aylık kira. Mobilyasız, sakin konum, balkon.',
          questions: [
            { q: 'Wie groß ist die Wohnung?', a: '55 m².' },
            { q: 'Wie hoch ist die Kaution?', a: '3 Monatsmieten.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Kira ne kadar?"', answer: 'Wie hoch ist die Miete', alts: ['Wie hoch ist die Miete?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Daire mobilyalı mı?"', answer: 'Ist die Wohnung möbliert', alts: ['Ist die Wohnung möbliert?', 'Ist die Wohnung moebliert'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Daire kaç m²?"', answer: 'Wie groß ist die Wohnung', alts: ['Wie groß ist die Wohnung?', 'Wie gross ist die Wohnung'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kira aylık 700 euro."', answer: 'Die Miete ist 700 Euro pro Monat' },
            { kind: 'mc', promptMd: 'Kaltmiete ile Warmmiete farkı:', options: ['Kaltmiete sadece kira; Warmmiete giderler dahil', 'Aynı şey', 'Warmmiete daha ucuz'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Daireyi ne zaman görebilirim?"', answer: 'Wann kann ich die Wohnung sehen', alts: ['Wann kann ich die Wohnung sehen?'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Miete', right: 'kira' }, { left: 'die Kaution', right: 'depozito' }, { left: 'die Anzeige', right: 'ilan' }, { left: 'möbliert', right: 'mobilyalı' }, { left: 'die Lage', right: 'konum' }] },
            { kind: 'order', promptMd: '„Kira ne kadar?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'hoch', 'ist', 'die', 'Miete?'], answer: 'Wie hoch ist die Miete?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kira ne kadar?', audioText: 'Die Miete ist 800 Euro pro Monat, und die Wohnung ist möbliert.', options: ['Aylık 750 €', 'Aylık 900 €', 'Aylık 800 €'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Die Wohnung ist zentral, aber nicht ruhig.', statement: 'Die Wohnung ist sehr ruhig.', answer: false, explanation: 'nicht ruhig = sakin değil → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir ev sahibini aradığını canlandır: selam → kira sor → m² sor → mobilya sor.',
          modelPhrases: ['Ich rufe wegen der Wohnung an. = Daire için arıyorum.', 'Wie hoch ist die Miete? = Kira ne kadar?', 'Ist die Wohnung möbliert? = Daire eşyalı mı?'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Kira ne kadar?', back: 'Wie hoch ist die Miete?' },
            { front: 'depozito', back: 'die Kaution' },
            { front: 'aylık', back: 'pro Monat' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Meldezettel & yurt',
          bodyMd:
            'Yeni adrese taşınınca **3 iş günü içinde** belediyeye kayıt = **Meldezettel/Anmeldung** (yasal zorunluluk). Öğrenciler için **Studierendenheim** (yurt) ve **WG** ekonomik seçeneklerdir.',
        },
        {
          type: 'task',
          instruction: 'Kendi hayalî kiralık ilanını Almanca yaz (m², kira, kat, mobilya durumu, konum).',
        },
      ],
    },
  ],
  test: {
    id: 'm07-test',
    title: 'Modül 7 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'es gibt: In der Wohnung gibt es ___ Balkon (eril).', blanks: [{ answer: 'einen' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Kaç odası var?"', answer: 'Wie viele Zimmer hat die Wohnung', alts: ['Wie viele Zimmer hat die Wohnung?'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Televizyon oturma odasında."', answer: 'Der Fernseher ist im Wohnzimmer' },
      { kind: 'fill', promptMd: 'im/in der: ___ Bad / ___ Küche.', blanks: [{ answer: 'im' }, { answer: 'in der' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Masa nerede?"', answer: 'Wo ist der Tisch', alts: ['Wo ist der Tisch?'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Kira ne kadar?"', answer: 'Wie hoch ist die Miete', alts: ['Wie hoch ist die Miete?'] },
      { kind: 'fill', promptMd: 'Artikel: ___ Tisch, ___ Bett, ___ Lampe.', blanks: [{ answer: 'der' }, { answer: 'das' }, { answer: 'die' }] },
      { kind: 'mc', promptMd: '🇦🇹 Yeni adres kaydı belgesi:', options: ['der Meldezettel', 'die Kaution', 'das Inserat'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Dairede ne var?', audioText: 'Die Wohnung hat einen Balkon, aber keinen Garten.', options: ['Balkon', 'Bahçe', 'Asansör'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Im Schlafzimmer stehen ein Bett und ein Schrank.', statement: 'Im Schlafzimmer gibt es ein Sofa.', answer: false, explanation: 'Bett und Schrank = yatak ve dolap → falsch.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Lampe', right: 'lamba' }, { left: 'das Sofa', right: 'kanepe' }, { left: 'die Miete', right: 'kira' }, { left: 'das Haus', right: 'ev' }, { left: 'die Treppe', right: 'merdiven' }] },
      { kind: 'order', promptMd: '„Banyo nerede?“ — kelimeleri doğru sıraya diz.', words: ['Wo', 'ist', 'das', 'Badezimmer?'], answer: 'Wo ist das Badezimmer?' },
    ],
  },
};
