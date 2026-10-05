import type { Module } from '@/types/content';

export const m09: Module = {
  id: 'm09',
  order: 9,
  title: 'Boş Zaman ve Hobiler',
  titleDe: 'Freizeit & Hobbys',
  goal: 'Hobileri anlatmak, ne sıklıkla yapıldığını söylemek, birini davet etmek.',
  icon: 'Music',
  lessons: [
    {
      id: 'm09-l1',
      order: 1,
      title: 'Hobiler ve "gern"',
      canDo: 'Ne yapmaktan hoşlandığımı "gern" ile söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Hobiler',
          items: [
            { de: 'Musik hören', tr: 'müzik dinlemek', pron: 'muzik höörın' },
            { de: 'Filme schauen', tr: 'film izlemek', pron: 'filme şauın' },
            { de: 'Sport machen', tr: 'spor yapmak', pron: 'şport mahın' },
            { de: 'lesen', tr: 'okumak', pron: 'leezın' },
            { de: 'reisen', tr: 'seyahat etmek', pron: 'rayzın' },
            { de: 'kochen', tr: 'yemek yapmak', pron: 'kohın' },
            { de: 'fotografieren', tr: 'fotoğraf çekmek', pron: 'foto-grafiirın' },
            { de: 'malen', tr: 'resim yapmak', pron: 'maalın' },
            { de: 'schwimmen', tr: 'yüzmek', pron: 'şvimın' },
            { de: 'tanzen', tr: 'dans etmek', pron: 'tantsın' },
            { de: 'Videos machen', tr: 'video çekmek', pron: 'videos mahın' },
            { de: 'spazieren gehen', tr: 'yürüyüşe çıkmak', pron: 'şpatsiirın geen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "gern" (severek)',
          explanationMd:
            '**gern** fiilden sonra gelir: *Ich **lese gern**.* Nesneyle: *Ich **mache gern** Videos.* Olumsuz: *Ich **koche nicht gern**.* Derece: *sehr gern* / *nicht so gern*. Soru: **Was machst du gern?**',
          examples: [{ de: 'Ich mache gern Videos und ich reise sehr gern.', tr: 'Video çekmeyi ve seyahat etmeyi çok severim.' }],
          pitfalls: [
            'gern fiille; "Ich gern lese" YANLIŞ → Ich lese gern.',
            'mögen (sevmek) + isim; gern + fiil: Ich mag Musik / Ich höre gern Musik.',
            '"spazieren gehen", "Sport machen" kalıplarını bütün öğren.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hobiler',
          register: 'informell',
          lines: [
            { speaker: 'Poldi', de: 'Was machst du gern in der Freizeit?', tr: 'Boş zamanında ne yapmayı seversin?' },
            { speaker: 'Gülben', de: 'Ich mache gern Videos und ich reise sehr gern. Und du?', tr: 'Video çekmeyi ve seyahat etmeyi çok severim. Ya sen?' },
            { speaker: 'Poldi', de: 'Ich lese gern und ich koche gern.', tr: 'Okumayı ve yemek yapmayı severim.' },
            { speaker: 'Gülben', de: 'Machst du auch Sport?', tr: 'Spor da yapar mısın?' },
            { speaker: 'Poldi', de: 'Nicht so gern.', tr: 'Pek sevmem.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben ist Content Creatorin. Sie fotografiert sehr gern und macht gern Videos. Am Wochenende geht sie gern spazieren. Sie kocht nicht so gern, aber sie isst gern.',
          textTr: 'Gülben içerik üreticisi. Fotoğraf çekmeyi çok sever ve video çekmeyi sever. Hafta sonu yürüyüşe çıkmayı sever. Yemek yapmayı pek sevmez ama yemek yemeyi sever.',
          questions: [
            { q: 'Was macht Gülben sehr gern?', a: 'fotografieren.' },
            { q: 'Kocht sie gern?', a: 'Nein, nicht so gern.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Was machst du gern in der Freizeit?', answer: 'Was machst du gern in der Freizeit?', tr: 'Boş zamanında ne yapmayı seversin?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Ich mache gern ___ und ich reise sehr gern. Und du?', blanks: [{ answer: 'Videos' }], audioText: 'Ich mache gern Videos und ich reise sehr gern. Und du?', hint: 'Video çekmeyi ve seyahat etmeyi çok severim. Ya sen?' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Müzik dinlemeyi severim."', answer: 'Ich höre gern Musik', alts: ['Ich hoere gern Musik'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Video çekmeyi severim."', answer: 'Ich mache gern Videos' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yemek yapmayı sevmem."', answer: 'Ich koche nicht gern' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ne yapmayı seversin?"', answer: 'Was machst du gern', alts: ['Was machst du gern?'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich gern lese.', answer: 'Ich lese gern' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Seyahat etmeyi çok severim."', answer: 'Ich reise sehr gern' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'schwimmen', right: 'yüzmek' }, { left: 'tanzen', right: 'dans etmek' }, { left: 'malen', right: 'resim yapmak' }, { left: 'reisen', right: 'seyahat etmek' }, { left: 'lesen', right: 'okumak' }] },
            { kind: 'order', promptMd: '„Boş zamanında ne yapmayı seversin?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'machst', 'du', 'gern', 'in', 'der', 'Freizeit?'], answer: 'Was machst du gern in der Freizeit?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Neyi sevmiyor?', audioText: 'Ich tanze gern, aber ich schwimme nicht gern.', options: ['Yüzmeyi', 'Dans etmeyi', 'Okumayı'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Gülben macht gern Videos und reist sehr gern.', statement: 'Gülben reist nicht gern.', answer: false, explanation: 'reist sehr gern = seyahat etmeyi çok sever → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '4 hobini "Ich … gern" ile say; birini "nicht gern" yap.',
          modelPhrases: ['Ich mache gern Videos. = Video çekmeyi severim.', 'Ich reise sehr gern. = Seyahat etmeyi çok severim.', 'Ich koche nicht gern. = Yemek yapmayı sevmem.', 'Ich lese gern. = Kitap okumayı severim.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Ne yapmayı seversin?', back: 'Was machst du gern?' },
            { front: 'Video çekmeyi severim', back: 'Ich mache gern Videos' },
            { front: 'pek sevmem', back: 'nicht so gern' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'wandern & Ski fahren',
          bodyMd:
            'Avusturyalılar doğayı çok sever: **wandern** (dağ/doğa yürüyüşü) ve kışın **Ski fahren** (kayak) çok yaygındır. "Heuer gehe ich oft wandern" (heuer = bu yıl).',
        },
        {
          type: 'task',
          instruction: 'Hobilerini anlatan 5 cümlelik bir "tanışma postu" yaz (gern/sehr gern/nicht gern karışık).',
        },
      ],
    },
    {
      id: 'm09-l2',
      order: 2,
      title: 'Sıklık ve "wie oft"',
      canDo: 'Bir şeyi ne sıklıkla yaptığımı söyleyebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'vocab',
          title: 'Sıklık ifadeleri',
          items: [
            { de: 'immer', tr: 'her zaman', pron: 'ima' },
            { de: 'oft', tr: 'sık sık', pron: 'oft' },
            { de: 'manchmal', tr: 'bazen', pron: 'manhmal' },
            { de: 'selten', tr: 'nadiren', pron: 'zeltın' },
            { de: 'nie', tr: 'asla', pron: 'nii' },
            { de: 'einmal / zweimal pro Woche', tr: 'haftada bir/iki kez', pron: 'aynmal / tsvaymal pro voohe' },
            { de: 'am Wochenende', tr: 'hafta sonu', pron: 'am voohenende' },
            { de: 'normalerweise', tr: 'genelde', pron: 'normalavayze' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "wie oft" + sıklık',
          explanationMd:
            'Soru: **Wie oft machst du Sport?** Cevaplar: *Ich mache **dreimal pro Woche** Sport.* / *Ich gehe **oft** ins Kino.* "…mal pro Woche": einmal (1×), zweimal (2×), dreimal (3×). Cümle başında zaman → fiil 2.: *Am Wochenende **mache ich** oft Sport.*',
          examples: [{ de: 'Wie oft machst du Sport? – Dreimal pro Woche.', tr: 'Ne sıklıkla spor yaparsın? – Haftada üç kez.' }],
          pitfalls: [
            'einmal/zweimal bitişik yazılır: einmal ("ein Mal" değil).',
            'pro Woche/Monat = haftada/ayda; "in Woche" değil.',
            'Sıklık zarfı fiilden sonra: Ich gehe oft ins Kino.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Sıklık',
          register: 'informell',
          lines: [
            { speaker: 'Wastl', de: 'Wie oft machst du Sport?', tr: 'Ne sıklıkla spor yaparsın?' },
            { speaker: 'Kunigunde', de: 'Dreimal pro Woche. Und du?', tr: 'Haftada üç kez. Ya sen?' },
            { speaker: 'Wastl', de: 'Nicht so oft, vielleicht einmal pro Woche.', tr: 'Pek sık değil, belki haftada bir.' },
            { speaker: 'Kunigunde', de: 'Und wie oft reist du?', tr: 'Ne sıklıkla seyahat edersin?' },
            { speaker: 'Wastl', de: 'Manchmal, im Sommer.', tr: 'Bazen, yazın.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Mert macht jeden Tag Sport. Er geht zweimal pro Woche schwimmen und einmal pro Woche ins Kino. Am Wochenende kocht er oft für Freunde.',
          textTr: 'Mert her gün spor yapar. Haftada iki kez yüzmeye, haftada bir kez sinemaya gider. Hafta sonu sık sık arkadaşları için yemek yapar.',
          questions: [
            { q: 'Wie oft geht Mert schwimmen?', a: 'zweimal pro Woche.' },
            { q: 'Was macht er am Wochenende?', a: 'kocht für Freunde.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Ne sıklıkla spor yaparsın?"', answer: 'Wie oft machst du Sport', alts: ['Wie oft machst du Sport?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Haftada üç kez spor yaparım."', answer: 'Ich mache dreimal pro Woche Sport' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bazen sinemaya giderim."', answer: 'Ich gehe manchmal ins Kino' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Her gün Almanca öğreniyorum."', answer: 'Ich lerne jeden Tag Deutsch' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich mache Sport ein Mal pro Woche.', answer: 'Ich mache einmal pro Woche Sport' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Hafta sonu sık sık yemek yaparım."', answer: 'Am Wochenende koche ich oft' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'einmal pro Woche', right: 'haftada bir kez' }, { left: 'am Wochenende', right: 'hafta sonu' }, { left: 'normalerweise', right: 'genelde' }, { left: 'manchmal', right: 'bazen' }, { left: 'nie', right: 'asla' }] },
            { kind: 'order', promptMd: '„Ne sıklıkla spor yapıyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'oft', 'machst', 'du', 'Sport?'], answer: 'Wie oft machst du Sport?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Ne sıklıkla yüzüyor?', audioText: 'Ich gehe zweimal pro Woche schwimmen.', options: ['Haftada bir kez', 'Haftada iki kez', 'Her gün'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Am Wochenende schlafe ich normalerweise lange.', statement: 'Am Wochenende steht die Person normalerweise früh auf.', answer: false, explanation: 'lange schlafen = geç saate kadar uyumak → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '3 aktivitenin sıklığını söyle (jeden Tag / …mal pro Woche / manchmal).',
          modelPhrases: ['Ich mache jeden Tag Sport. = Her gün spor yaparım.', 'Ich gehe zweimal pro Woche schwimmen. = Haftada iki kez yüzmeye giderim.', 'Ich reise manchmal. = Bazen seyahat ederim.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Ne sıklıkla?', back: 'Wie oft?' },
            { front: 'haftada iki kez', back: 'zweimal pro Woche' },
            { front: 'her gün', back: 'jeden Tag' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Hafta sonu',
          bodyMd:
            'Hafta sonu = **das Wochenende**; "am Wochenende" = hafta sonu. Pazar günü çoğu yer kapalı olduğu için sosyal/doğa aktiviteleri (wandern, kahve, gezi) hafta sonuna yoğunlaşır.',
        },
        {
          type: 'task',
          instruction: 'Haftalık rutinini sıklık ifadeleriyle 5 cümlede anlat.',
        },
      ],
    },
    {
      id: 'm09-l3',
      order: 3,
      title: 'Davet ve Öneri',
      canDo: 'Birini bir şeye davet edebilir, davete cevap verebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Davet',
          items: [
            { de: 'Lust haben', tr: 'canı istemek', pron: 'lust haabın' },
            { de: 'Zeit haben', tr: 'vakti olmak', pron: 'tsayt haabın' },
            { de: 'zusammen', tr: 'birlikte', pron: 'tsuzamın' },
            { de: 'ins Kino gehen', tr: 'sinemaya gitmek', pron: 'ins kino geen' },
            { de: 'treffen', tr: 'buluşmak', pron: 'trefın' },
            { de: 'das Treffen', tr: 'buluşma', pron: 'trefın', article: 'das' },
            { de: 'Gern! / Klar!', tr: 'memnuniyetle! / tabii!', pron: 'gern / klar' },
            { de: 'Leider nicht', tr: 'maalesef olmaz', pron: 'layda niht' },
            { de: 'vielleicht', tr: 'belki', pron: 'fiilayht' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Davet kalıpları',
          explanationMd:
            'Davet: **Möchtest du** ins Kino gehen? · **Hast du Lust**, einen Kaffee zu trinken? (Lust haben + **zu** + mastar) · **Hast du am Samstag Zeit?** Cevaplar: olumlu *Ja, gern! / Klar!* · olumsuz *Nein, leider nicht. Ich habe keine Zeit.*',
          examples: [{ de: 'Möchtest du am Samstag ins Kino gehen? – Gern!', tr: 'Cumartesi sinemaya gitmek ister misin? – Memnuniyetle!' }],
          pitfalls: [
            'Lust haben + zu + mastar: Hast du Lust, zu kochen?',
            'möchtest du + mastar (sonda): Möchtest du ins Kino gehen?',
            'Leider = maalesef (kibar ret); bir sebep eklemek nazik olur.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Davet',
          register: 'informell',
          lines: [
            { speaker: 'Leonhard', de: 'Hast du am Samstag Zeit?', tr: 'Cumartesi vaktin var mı?' },
            { speaker: 'Walburga', de: 'Ja, warum?', tr: 'Evet, neden?' },
            { speaker: 'Leonhard', de: 'Möchtest du ins Kino gehen?', tr: 'Sinemaya gitmek ister misin?' },
            { speaker: 'Walburga', de: 'Gern! Wann treffen wir uns?', tr: 'Memnuniyetle! Ne zaman buluşalım?' },
            { speaker: 'Leonhard', de: 'Um sieben vor dem Kino.', tr: 'Yedide sinemanın önünde.' },
            { speaker: 'Walburga', de: 'Perfekt, bis Samstag!', tr: 'Mükemmel, cumartesiye!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben schreibt eine Nachricht: „Hallo Lena, hast du am Sonntag Lust, einen Kaffee zu trinken? Wir können uns um 15 Uhr treffen." Lena antwortet: „Gern! Bis Sonntag."',
          textTr: 'Gülben bir mesaj yazar: "Merhaba Lena, pazar kahve içmeye ne dersin? Saat 15’te buluşabiliriz." Lena cevap verir: "Memnuniyetle! Pazara."',
          questions: [
            { q: 'Wann möchten sie sich treffen?', a: 'am Sonntag um 15 Uhr.' },
            { q: 'Sagt Lena ja oder nein?', a: 'ja (Gern!).' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Sinemaya gitmek ister misin?"', answer: 'Möchtest du ins Kino gehen', alts: ['Möchtest du ins Kino gehen?', 'Moechtest du ins Kino gehen'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Cumartesi vaktin var mı?"', answer: 'Hast du am Samstag Zeit', alts: ['Hast du am Samstag Zeit?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kahve içmeye ne dersin?" (Lust haben)', answer: 'Hast du Lust, einen Kaffee zu trinken', alts: ['Hast du Lust einen Kaffee zu trinken', 'Hast du Lust, einen Kaffee zu trinken?'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Olumlu davet cevabı yaz', answer: 'Ja, gern', alts: ['Ja gern', 'Klar', 'Gern'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Kibar ret: "Maalesef olmaz, vaktim yok."', answer: 'Nein, leider nicht. Ich habe keine Zeit', alts: ['Nein leider nicht. Ich habe keine Zeit'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ne zaman buluşalım?"', answer: 'Wann treffen wir uns', alts: ['Wann treffen wir uns?'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'Lust haben', right: 'canı istemek' }, { left: 'Zeit haben', right: 'vakti olmak' }, { left: 'zusammen', right: 'birlikte' }, { left: 'vielleicht', right: 'belki' }, { left: 'treffen', right: 'buluşmak' }] },
            { kind: 'order', promptMd: '„Ne zaman buluşuyoruz?“ — kelimeleri doğru sıraya diz.', words: ['Wann', 'treffen', 'wir', 'uns?'], answer: 'Wann treffen wir uns?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Sinema hangi gün?', audioText: 'Hast du am Freitag Zeit? Wir gehen ins Kino.', options: ['Cumartesi', 'Perşembe', 'Cuma'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Ich habe leider keine Zeit, ich muss arbeiten.', statement: 'Die Person kommt mit ins Kino.', answer: false, explanation: 'keine Zeit = vakti yok → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir arkadaşını hafta sonu bir etkinliğe davet et; hem davet hem cevap repliklerini söyle.',
          modelPhrases: ['Hast du am Samstag Zeit? = Cumartesi vaktin var mı?', 'Möchtest du ins Kino gehen? = Sinemaya gitmek ister misin?', 'Ja, gern! Wann treffen wir uns? = Evet, memnuniyetle! Ne zaman buluşalım?'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Sinemaya gitmek ister misin?', back: 'Möchtest du ins Kino gehen?' },
            { front: 'Memnuniyetle!', back: 'Gern!' },
            { front: 'Maalesef olmaz', back: 'Leider nicht' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Auf einen Kaffee gehen',
          bodyMd:
            'Buluşma için kafe kültürü merkezîdir — *"Gehen wir auf einen Kaffee?"* (bir kahveye gidelim mi?) çok doğal bir davettir. "Auf einen Kaffee/ein Bier gehen" kalıbı yaygındır.',
        },
        {
          type: 'task',
          instruction: 'Bir arkadaşına davet mesajı + onun cevabı şeklinde 4 satırlık bir yazışma yaz.',
        },
      ],
    },
  ],
  test: {
    id: 'm09-test',
    title: 'Modül 9 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: '"Ne yapmayı seversin?"', answer: 'Was machst du gern', alts: ['Was machst du gern?'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Video çekmeyi severim."', answer: 'Ich mache gern Videos' },
      { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich gern koche.', answer: 'Ich koche gern' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Ne sıklıkla spor yaparsın?"', answer: 'Wie oft machst du Sport', alts: ['Wie oft machst du Sport?'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Haftada iki kez yüzerim."', answer: 'Ich schwimme zweimal pro Woche' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Sinemaya gitmek ister misin?"', answer: 'Möchtest du ins Kino gehen', alts: ['Möchtest du ins Kino gehen?', 'Moechtest du ins Kino gehen'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Cumartesi vaktin var mı?"', answer: 'Hast du am Samstag Zeit', alts: ['Hast du am Samstag Zeit?'] },
      { kind: 'mc', promptMd: '🇦🇹 "Bu yıl" anlamına gelen kelime:', options: ['heuer', 'immer', 'gestern'], correctIndex: 0 },
    ],
  },
};
