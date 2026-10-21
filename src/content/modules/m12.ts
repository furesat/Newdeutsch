import type { Module } from '@/types/content';

export const m12: Module = {
  id: 'm12',
  order: 12,
  title: 'Hava, Mevsimler ve Giyim',
  titleDe: 'Wetter, Jahreszeiten & Kleidung',
  goal: 'Hava durumunu anlatmak, mevsimlerden bahsetmek, havaya göre giyinmek.',
  icon: 'CloudSun',
  lessons: [
    {
      id: 'm12-l1',
      order: 1,
      title: 'Hava Durumu',
      canDo: 'Bugün havanın nasıl olduğunu söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Hava',
          items: [
            { de: 'das Wetter', tr: 'hava durumu', pron: 'veta', article: 'das' },
            { de: 'die Sonne', tr: 'güneş', pron: 'zone', article: 'die' },
            { de: 'der Regen', tr: 'yağmur', pron: 'reegın', article: 'der' },
            { de: 'der Schnee', tr: 'kar', pron: 'şnee', article: 'der' },
            { de: 'der Wind', tr: 'rüzgâr', pron: 'vint', article: 'der' },
            { de: 'die Wolke', tr: 'bulut', pron: 'volke', article: 'die' },
            { de: 'warm / kalt', tr: 'ılık / soğuk', pron: 'varm / kalt' },
            { de: 'heiß / kühl', tr: 'sıcak / serin', pron: 'hays / kül' },
            { de: 'sonnig / bewölkt', tr: 'güneşli / bulutlu', pron: 'zonih / bevölkt' },
          ],
        },
        {
          type: 'vocab',
          title: 'A1 sınav kelimeleri',
          items: [
            { de: 'regnen', tr: 'yağmur yağmak', pron: 'reegnın' },
            { de: 'scheinen', tr: 'parlamak (güneş)', pron: 'şaynın' },
            { de: 'der Grad', tr: 'derece (sıcaklık)', pron: 'graat', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Hava kalıpları',
          explanationMd:
            'Durum: **Es ist** + sıfat: *Es ist **warm/kalt/sonnig/windig/bewölkt**.* Olay (fiil): **Es regnet** / **Es schneit** / **Die Sonne scheint**. Soru: **Wie ist das Wetter (heute)?** Derece: *Es sind **10 Grad**.* / *minus 5 Grad*.',
          examples: [{ de: 'Es ist kalt und es regnet.', tr: 'Soğuk ve yağmur yağıyor.' }],
          pitfalls: [
            'Es regnet / Es schneit fiildir. "Es ist Regen" YANLIŞ → Es regnet veya Es gibt Regen.',
            'warm (ılık) ≠ heiß (sıcak); kühl (serin) ≠ kalt (soğuk).',
            'Hava cümlelerinde özne hep "es".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hava',
          register: 'informell',
          lines: [
            { speaker: 'Seppi', de: 'Wie ist das Wetter heute?', tr: 'Bugün hava nasıl?' },
            { speaker: 'Fini', de: 'Es ist kalt und es regnet.', tr: 'Soğuk ve yağmur yağıyor.' },
            { speaker: 'Seppi', de: 'Und morgen?', tr: 'Yarın?' },
            { speaker: 'Fini', de: 'Morgen wird es sonnig, aber kühl.', tr: 'Yarın güneşli ama serin olacak.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Heute ist das Wetter in Wien schlecht. Es ist kalt und es regnet. Es sind nur acht Grad. Gülben bleibt zu Hause und trinkt einen Tee.',
          textTr: 'Bugün Viyana’da hava kötü. Soğuk ve yağmur yağıyor. Sadece sekiz derece. Gülben evde kalıp çay içiyor.',
          questions: [
            { q: 'Wie ist das Wetter?', a: 'kalt, es regnet.' },
            { q: 'Wie viel Grad sind es?', a: 'acht Grad.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wie ist das Wetter heute?', answer: 'Wie ist das Wetter heute?', tr: 'Bugün hava nasıl?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Es ist kalt und es ___.', blanks: [{ answer: 'regnet' }], audioText: 'Es ist kalt und es regnet.', hint: 'Soğuk ve yağmur yağıyor.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Güneşli ve sıcak."', answer: 'Es ist sonnig und heiß', alts: ['Es ist sonnig und warm', 'Es ist sonnig und heiss'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yağmur yağıyor."', answer: 'Es regnet' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kar yağıyor."', answer: 'Es schneit' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bugün hava nasıl?"', answer: 'Wie ist das Wetter heute', alts: ['Wie ist das Wetter heute?', 'Wie ist heute das Wetter'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"10 derece."', answer: 'Es sind 10 Grad', alts: ['Es ist 10 Grad', 'Es hat 10 Grad', 'Es sind zehn Grad', 'Es ist zehn Grad', 'Es hat zehn Grad'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Es ist Regen.', answer: 'Es regnet', alts: ['Es gibt Regen'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Regen', right: 'yağmur' }, { left: 'der Schnee', right: 'kar' }, { left: 'die Wolke', right: 'bulut' }, { left: 'der Wind', right: 'rüzgâr' }, { left: 'sonnig', right: 'güneşli' }] },
            { kind: 'order', promptMd: '„Hava nasıl?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'ist', 'das', 'Wetter?'], answer: 'Wie ist das Wetter?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Bugün hava nasıl?', audioText: 'Heute ist es kalt und es schneit.', options: ['Soğuk ve karlı', 'Sıcak ve güneşli', 'Serin ve yağmurlu'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Morgen wird es sonnig und warm.', statement: 'Morgen regnet es.', answer: false, explanation: 'sonnig = güneşli → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bugünkü havayı 3 cümlede anlat (durum + olay + derece).',
          modelPhrases: ['Es ist kalt. = Hava soğuk.', 'Es regnet. = Yağmur yağıyor.', 'Es sind acht Grad. = Hava sekiz derece.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bugün hava nasıl?', back: 'Wie ist das Wetter heute?' },
            { front: 'Yağmur yağıyor', back: 'Es regnet' },
            { front: 'Soğuk', back: 'Es ist kalt' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Wettervorhersage',
          bodyMd:
            'Avusturya’da hava değişkendir; dağ bölgelerinde (Tirol, Salzburg) kışlar sert ve karlı. Hava raporu = **die Wettervorhersage**. "Es schneit" kış aylarında sık duyulur.',
        },
        {
          type: 'task',
          instruction: 'Bu haftanın 3 gününün hava durumunu yaz (Montag: …, Dienstag: …, Mittwoch: …).',
        },
      ],
    },
    {
      id: 'm12-l2',
      order: 2,
      title: 'Mevsimler ve Aylar',
      canDo: 'Mevsim ve ayları söyleyebilir, "…da/…de" diyebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'vocab',
          title: 'Mevsimler & aylar',
          items: [
            { de: 'der Frühling', tr: 'ilkbahar', pron: 'früling', article: 'der' },
            { de: 'der Sommer', tr: 'yaz', pron: 'zoma', article: 'der' },
            { de: 'der Herbst', tr: 'sonbahar', pron: 'herpst', article: 'der' },
            { de: 'der Winter', tr: 'kış', pron: 'vinta', article: 'der' },
            { de: 'Januar (🇦🇹 Jänner)', tr: 'Ocak', pron: 'yanuar / yena' },
            { de: 'Februar (🇦🇹 Feber)', tr: 'Şubat', pron: 'februar / feba' },
            { de: 'März / April / Mai', tr: 'Mart / Nisan / Mayıs', pron: 'merts / april / may' },
            { de: 'Juni / Juli / August', tr: 'Haziran / Temmuz / Ağustos', pron: 'yuni / yuli / august' },
            { de: 'September / Oktober', tr: 'Eylül / Ekim', pron: 'zeptembır / oktoobır' },
            { de: 'November / Dezember', tr: 'Kasım / Aralık', pron: 'novembır / detsembır' },
            { de: 'die Jahreszeit', tr: 'mevsim', pron: 'yaares-tsayt', article: 'die', plural: 'die Jahreszeiten' },
            { de: 'der Geburtstag', tr: 'doğum günü', pron: 'gıburts-taak', article: 'der', plural: 'die Geburtstage' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "im" + mevsim/ay',
          explanationMd:
            'Mevsim/ay için **im**: *Im Sommer ist es heiß. / Im Winter schneit es. / Im Mai ist es schön.* Soru: **Wann hast du Geburtstag?** → *Im Mai. / Am 12. Mai.*',
          examples: [{ de: 'Im Sommer ist es warm, der Winter ist kalt.', tr: 'Yazın ılık, kış soğuk.' }],
          pitfalls: [
            'Mevsim/ay → im; gün/tarih → am (am Montag, am 3. Mai).',
            'Avusturya’da Jänner/Feber; sınavda Januar/Februar da geçerli.',
            'Mevsimler eril: der Sommer, der Winter.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Mevsimler',
          register: 'informell',
          lines: [
            { speaker: 'Gretl', de: 'Welche Jahreszeit magst du?', tr: 'Hangi mevsimi seversin?' },
            { speaker: 'Engelbert', de: 'Ich mag den Sommer. Im Sommer ist es warm und sonnig.', tr: 'Yazı severim. Yazın ılık ve güneşli.' },
            { speaker: 'Gretl', de: 'Und den Winter?', tr: 'Kışı?' },
            { speaker: 'Engelbert', de: 'Nicht so gern, im Winter ist es zu kalt.', tr: 'Pek sevmem, kışın çok soğuk.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'In Österreich gibt es vier Jahreszeiten. Im Frühling wird es warm. Im Sommer ist es heiß. Im Herbst regnet es oft. Im Winter schneit es und es ist sehr kalt.',
          textTr: 'Avusturya’da dört mevsim var. İlkbaharda ısınır. Yazın sıcak olur. Sonbaharda sık yağmur yağar. Kışın kar yağar ve çok soğuk olur.',
          questions: [
            { q: 'Wie ist das Wetter im Herbst?', a: 'es regnet oft.' },
            { q: 'Was passiert im Winter?', a: 'es schneit, sehr kalt.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'im/am: ___ Sommer / ___ Montag / ___ Januar / ___ 3. Mai.', blanks: [{ answer: 'im' }, { answer: 'am' }, { answer: 'im' }, { answer: 'am' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yazın sıcak."', answer: 'Im Sommer ist es heiß', alts: ['Im Sommer ist es warm', 'Im Sommer ist es heiss', 'Es ist im Sommer heiß', 'Es ist im Sommer warm'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kışın kar yağıyor."', answer: 'Im Winter schneit es', alts: ['Es schneit im Winter'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Doğum günün ne zaman?"', answer: 'Wann hast du Geburtstag', alts: ['Wann hast du Geburtstag?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Hangi mevsimi seversin?"', answer: 'Welche Jahreszeit magst du', alts: ['Welche Jahreszeit magst du?', 'Welche Jahreszeit hast du gern'] },
            { kind: 'mc', promptMd: '🇦🇹 "Ocak" Avusturya’da nasıl denir?', options: ['Jänner', 'Juli', 'Feber'], correctIndex: 0 },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Frühling', right: 'ilkbahar' }, { left: 'der Sommer', right: 'yaz' }, { left: 'der Herbst', right: 'sonbahar' }, { left: 'der Winter', right: 'kış' }, { left: 'Jänner', right: 'Ocak (🇦🇹)' }] },
            { kind: 'order', promptMd: '„Hangi mevsimi seversin?“ — kelimeleri doğru sıraya diz.', words: ['Welche', 'Jahreszeit', 'magst', 'du?'], answer: 'Welche Jahreszeit magst du?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Doğum günü hangi ayda?', audioText: 'Mein Geburtstag ist im Mai, im Frühling.', options: ['Mart', 'Mayıs', 'Ağustos'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Im Herbst gibt es oft Wind und Regen.', statement: 'Im Herbst ist es immer sonnig.', answer: false, explanation: 'oft Wind und Regen = sık rüzgâr ve yağmur → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '4 mevsimi tek cümleyle betimle (Im … ist es …).',
          modelPhrases: ['Im Sommer ist es heiß. = Yazın hava sıcaktır.', 'Im Winter ist es kalt. = Kışın hava soğuktur.', 'Im Frühling wird es warm. = İlkbaharda hava ısınır.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'yazın', back: 'im Sommer' },
            { front: 'kışın', back: 'im Winter' },
            { front: '🇦🇹 Ocak', back: 'Jänner' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Jänner, Feber & heuer',
          bodyMd:
            'Resmî Avusturya yazışmasında ve günlük dilde **Jänner** (Ocak) ve sıkça **Feber** (Şubat) kullanılır. **heuer** = bu yıl ("heuer ist der Winter kalt").',
        },
        {
          type: 'task',
          instruction: 'En sevdiğin mevsimi ve nedenini 4 cümleyle anlat (im + hava + bir aktivite).',
        },
      ],
    },
    {
      id: 'm12-l3',
      order: 3,
      title: 'Giyim ve Hava',
      canDo: 'Havaya göre ne giyeceğimi söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Giyim',
          items: [
            { de: 'die Jacke', tr: 'ceket', pron: 'yake', article: 'die' },
            { de: 'der Mantel', tr: 'palto', pron: 'mantıl', article: 'der' },
            { de: 'der Pullover', tr: 'kazak', pron: 'pullova', article: 'der' },
            { de: 'das T-Shirt', tr: 'tişört', pron: 'ti-şört', article: 'das' },
            { de: 'die Hose / die Shorts', tr: 'pantolon / şort', pron: 'hoze / şorts' },
            { de: 'die Mütze', tr: 'bere', pron: 'mütse', article: 'die' },
            { de: 'der Schal', tr: 'atkı', pron: 'şal', article: 'der' },
            { de: 'die Handschuhe', tr: 'eldivenler', pron: 'hant-şue', article: 'die' },
            { de: 'der Regenschirm', tr: 'şemsiye', pron: 'reegın-şirm', article: 'der' },
            { de: 'die Stiefel', tr: 'bot/çizme', pron: 'iştiifıl', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "brauchen / anziehen" + Akkusativ',
          explanationMd:
            'İhtiyaç: *Im Winter **brauche ich einen** Mantel und **eine** Mütze.* (Akkusativ!) Giyinmek (anziehen, ayrılabilen): *Ich **ziehe** eine Jacke **an**.* Hava → giysi: *Es ist kalt, **also** brauche ich eine Jacke.* (also = bu yüzden)',
          examples: [{ de: 'Ich ziehe einen Mantel und eine Mütze an.', tr: 'Bir palto ve bir bere giyiyorum.' }],
          pitfalls: [
            'brauchen + Akkusativ: Ich brauche einen Mantel.',
            'anziehen ayrılabilen: Ich ziehe einen Pullover an.',
            'Çoğul giysiler: die Handschuhe, die Stiefel, die Shorts.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Ne giyiyorsun?',
          register: 'informell',
          lines: [
            { speaker: 'Kathi', de: 'Es ist heute kalt. Was ziehst du an?', tr: 'Bugün soğuk. Ne giyiyorsun?' },
            { speaker: 'Sixtus', de: 'Ich ziehe einen Mantel und eine Mütze an.', tr: 'Bir palto ve bir bere giyiyorum.' },
            { speaker: 'Kathi', de: 'Brauchst du auch einen Schal?', tr: 'Atkıya da ihtiyacın var mı?' },
            { speaker: 'Sixtus', de: 'Ja, und Handschuhe!', tr: 'Evet, bir de eldiven!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Im Winter ist es in Wien sehr kalt. Gülben braucht einen warmen Mantel, eine Mütze und Handschuhe. Im Sommer trägt sie ein T-Shirt und eine Sonnenbrille. Wenn es regnet, nimmt sie einen Regenschirm.',
          textTr: 'Kışın Viyana’da çok soğuk olur. Gülben sıcak bir palto, bir bere ve eldivene ihtiyaç duyar. Yazın tişört ve güneş gözlüğü takar. Yağmur yağdığında şemsiye alır.',
          questions: [
            { q: 'Was braucht Gülben im Winter?', a: 'Mantel, Mütze, Handschuhe.' },
            { q: 'Was nimmt sie bei Regen?', a: 'einen Regenschirm.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Kışın bir palto ve bir bereye ihtiyacım var."', answer: 'Im Winter brauche ich einen Mantel und eine Mütze', alts: ['Im Winter brauche ich einen Mantel und eine Muetze', 'Im Winter brauche ich einen Mantel und eine Haube', 'Ich brauche im Winter einen Mantel und eine Mütze', 'Ich brauche im Winter einen Mantel und eine Haube'] },
            { kind: 'fill', promptMd: 'anziehen: Ich ___ eine Jacke ___ .', blanks: [{ answer: 'ziehe' }, { answer: 'an' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir kazak giyiyorum."', answer: 'Ich ziehe einen Pullover an', alts: ['Ich trage einen Pullover', 'Ich ziehe einen Pulli an', 'Ich trage einen Pulli'] },
            { kind: 'fill', promptMd: 'Akkusativ: Ich brauche ___ Mantel (eril) und ___ Mütze (dişil).', blanks: [{ answer: 'einen' }, { answer: 'eine' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Soğuk, bu yüzden bir cekete ihtiyacım var."', answer: 'Es ist kalt, also brauche ich eine Jacke', alts: ['Es ist kalt also brauche ich eine Jacke', 'Es ist kalt, deshalb brauche ich eine Jacke', 'Es ist kalt, darum brauche ich eine Jacke'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yağmur yağarsa şemsiye alıyorum."', answer: 'Wenn es regnet, nehme ich einen Regenschirm', alts: ['Wenn es regnet nehme ich einen Regenschirm', 'Wenn es regnet, nehme ich einen Schirm', 'Ich nehme einen Regenschirm, wenn es regnet', 'Ich nehme einen Schirm, wenn es regnet'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Mantel', right: 'palto' }, { left: 'die Mütze', right: 'bere' }, { left: 'der Schal', right: 'atkı' }, { left: 'die Handschuhe', right: 'eldivenler' }, { left: 'der Regenschirm', right: 'şemsiye' }] },
            { kind: 'order', promptMd: '„Ne giyiyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'ziehst', 'du', 'an?'], answer: 'Was ziehst du an?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Ne almasını söylüyor?', audioText: 'Nimm einen Regenschirm, es regnet!', options: ['Atkı', 'Bere', 'Şemsiye'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Im Winter trage ich einen Mantel und Handschuhe.', statement: 'Im Winter trägt die Person Shorts.', answer: false, explanation: 'Mantel und Handschuhe = palto ve eldiven → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bugünkü havaya göre ne giydiğini anlat (Es ist … + ich ziehe … an).',
          modelPhrases: ['Es ist kalt. = Hava soğuk.', 'Ich ziehe einen Mantel an. = Bir palto giyerim.', 'Ich brauche auch eine Mütze. = Ayrıca bir bereye ihtiyacım var.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bir ceket giyiyorum', back: 'Ich ziehe eine Jacke an' },
            { front: 'palto', back: 'der Mantel' },
            { front: 'şemsiye', back: 'der Regenschirm' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Kış kıyafeti',
          bodyMd:
            'Avusturya kışı için kaliteli bir **mont (Winterjacke/Mantel)**, **bere, atkı, eldiven** ve su geçirmez **bot (Stiefel)** şarttır. Dağ/kayak bölgelerinde kaymaz ayakkabı önemlidir.',
        },
        {
          type: 'task',
          instruction: 'Kış ve yaz için ayrı ayrı "ne giyerim" listesi yaz (her biri 3 giysi, doğru Akkusativ).',
        },
      ],
    },
  ],
  test: {
    id: 'm12-test',
    title: 'Modül 12 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: '"Bugün hava nasıl?"', answer: 'Wie ist das Wetter heute', alts: ['Wie ist das Wetter heute?', 'Wie ist heute das Wetter'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Yağmur yağıyor."', answer: 'Es regnet' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Kar yağıyor."', answer: 'Es schneit' },
      { kind: 'fill', promptMd: 'im/am: ___ Sommer / ___ Montag.', blanks: [{ answer: 'im' }, { answer: 'am' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Yazın sıcak."', answer: 'Im Sommer ist es heiß', alts: ['Im Sommer ist es heiss', 'Im Sommer ist es warm', 'Es ist im Sommer heiß', 'Es ist im Sommer warm'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Kışın bir palto ve bereye ihtiyacım var."', answer: 'Im Winter brauche ich einen Mantel und eine Mütze', alts: ['Im Winter brauche ich einen Mantel und eine Muetze', 'Im Winter brauche ich einen Mantel und eine Haube', 'Ich brauche im Winter einen Mantel und eine Mütze', 'Ich brauche im Winter einen Mantel und eine Haube'] },
      { kind: 'fill', promptMd: 'anziehen: Ich ___ eine Jacke ___ .', blanks: [{ answer: 'ziehe' }, { answer: 'an' }] },
      { kind: 'mc', promptMd: '🇦🇹 "Ocak" ve "Şubat":', options: ['Jänner / Feber', 'Juli / August', 'Mai / Juni'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Yazın hava nasıl?', audioText: 'Im Sommer ist es heiß und sonnig.', options: ['Soğuk ve karlı', 'Serin ve rüzgârlı', 'Sıcak ve güneşli'], correctIndex: 2 },
      { kind: 'tf', textDe: 'Es ist kalt. Ich ziehe einen Mantel und eine Mütze an.', statement: 'Die Person zieht ein T-Shirt an.', answer: false, explanation: 'Mantel und Mütze = palto ve bere → falsch.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Schnee', right: 'kar' }, { left: 'die Sonne', right: 'güneş' }, { left: 'der Schal', right: 'atkı' }, { left: 'der Winter', right: 'kış' }, { left: 'der Geburtstag', right: 'doğum günü' }] },
      { kind: 'order', promptMd: '„Bugün ne giyiyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'ziehst', 'du', 'heute', 'an?'], answer: 'Was ziehst du heute an?' },
    ],
  },
};
