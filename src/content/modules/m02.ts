import type { Module } from '@/types/content';

export const m02: Module = {
  id: 'm02',
  order: 2,
  title: 'Kişisel Bilgiler ve Sayılar',
  titleDe: 'Persönliche Daten & Zahlen',
  goal: 'Yaşımı, mesleğimi, telefon/adresimi söyleyebilir, bir formu doldurabilirim.',
  icon: 'IdCard',
  lessons: [
    {
      id: 'm02-l1',
      order: 1,
      title: 'Kelimeler & haben',
      canDo: 'Kişisel bilgi kelimelerini ve "haben" fiilini kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Kişisel Bilgiler',
          items: [
            { de: 'das Alter', tr: 'yaş', pron: 'das alta', article: 'das' },
            { de: 'der Beruf', tr: 'meslek', pron: 'der beruf', article: 'der' },
            { de: 'die Adresse', tr: 'adres', pron: 'di adrese', article: 'die' },
            { de: 'die Telefonnummer', tr: 'telefon numarası', pron: 'telefon-numa', article: 'die' },
            { de: 'die E-Mail', tr: 'e-posta', pron: 'i-meyl', article: 'die' },
            { de: 'verheiratet', tr: 'evli', pron: 'ferhayratet' },
            { de: 'ledig', tr: 'bekâr', pron: 'ledih' },
            { de: 'die Studentin', tr: 'öğrenci (kadın)', pron: 'iştudentin', article: 'die' },
            { de: 'der Student', tr: 'öğrenci (erkek)', pron: 'iştudent', article: 'der' },
            { de: 'arbeiten', tr: 'çalışmak', pron: 'arbaytın' },
            { de: 'wohnen', tr: 'oturmak, ikamet etmek', pron: 'voonın' },
            { de: 'das Handy', tr: 'cep telefonu', pron: 'das hendi', article: 'das' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 haben + iyelik (mein/dein)',
          explanationMd:
            '**haben** = sahip olmak. İyelik: **mein** (benim), **dein** (senin). İsmin önünde "ein" gibi çekilir (dişil → meine). Yaş sormak: **Wie alt …?**',
          tables: [
            {
              headers: ['Zamir', 'haben'],
              rows: [
                ['ich', 'habe'],
                ['du', 'hast'],
                ['er/sie/es', 'hat'],
                ['Sie', 'haben'],
              ],
            },
          ],
          examples: [
            { de: 'Ich bin vierundzwanzig Jahre alt.', tr: '24 yaşındayım.' },
            { de: 'Meine Nummer ist 0660 123 45 67.', tr: 'Numaram 0660 123 45 67.' },
            { de: 'Hast du Zeit?', tr: 'Vaktin var mı?' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Tanışmada bilgi alışverişi',
          register: 'formell',
          lines: [
            { speaker: 'A', de: 'Wie alt sind Sie?', tr: 'Kaç yaşındasınız?' },
            { speaker: 'B', de: 'Ich bin vierundzwanzig Jahre alt.', tr: '24 yaşındayım.' },
            { speaker: 'A', de: 'Was sind Sie von Beruf?', tr: 'Mesleğiniz ne?' },
            { speaker: 'B', de: 'Ich arbeite in der IT und ich mache Content.', tr: 'BT’de çalışıyorum ve içerik üretiyorum.' },
            { speaker: 'A', de: 'Wie ist Ihre Telefonnummer?', tr: 'Telefon numaranız ne?' },
            { speaker: 'B', de: 'Meine Nummer ist 0660 123 45 67.', tr: 'Numaram 0660 123 45 67.' },
          ],
        },
      ],
    },
    {
      id: 'm02-l2',
      order: 2,
      title: 'Pratik & Form',
      canDo: 'Sayıları ve iyelik kelimelerini alıştırmalarla pekiştirebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '24 (yazıyla)', answer: 'vierundzwanzig' },
            { kind: 'translate', direction: 'tr-de', prompt: '31 (yazıyla)', answer: 'einunddreißig', alts: ['einunddreissig'] },
            { kind: 'fill', promptMd: 'Ich ___ ein Handy. (haben)', blanks: [{ answer: 'habe' }] },
            { kind: 'fill', promptMd: 'Du ___ Zeit. (haben)', blanks: [{ answer: 'hast' }] },
            { kind: 'fill', promptMd: '___ Name ist Elif. (benim)', blanks: [{ answer: 'Mein' }] },
            { kind: 'fill', promptMd: 'Wie ist ___ Adresse? (senin)', blanks: [{ answer: 'deine' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'BT’de çalışıyorum.', answer: 'Ich arbeite in der IT' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya Formları',
          bodyMd:
            'Avusturya cep numaraları **0660, 0664, 0699, 0676** gibi başlar; ülke kodu **+43**. Resmî formlarda sık istenenler: *Vorname, Nachname, Geburtsdatum* (doğum tarihi), *Staatsangehörigkeit* (uyruk), *PLZ* (posta kodu), *Meldezettel* (ikamet kaydı — Avusturya’da çok önemli bir belge).',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Kaç yaşındasın?', back: 'Wie alt bist du?' },
            { front: '24 yaşındayım', back: 'Ich bin 24 Jahre alt.' },
            { front: 'Mesleğin ne?', back: 'Was bist du von Beruf?' },
          ],
        },
        {
          type: 'task',
          instruction: 'Hayalî bir Almanca kayıt formu doldur: Vorname, Nachname, Alter, Beruf, Stadt, E-Mail.',
        },
      ],
    },
  ],
  test: {
    id: 'm02-test',
    title: 'Modül 2 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich ___ eine Frage. (haben)', blanks: [{ answer: 'habe' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '17 (yazıyla)', answer: 'siebzehn' },
      { kind: 'fill', promptMd: '___ Name ist Elif. (benim)', blanks: [{ answer: 'Mein' }] },
      { kind: 'match', pairs: [
        { left: 'der Beruf', right: 'meslek' },
        { left: 'das Alter', right: 'yaş' },
        { left: 'ledig', right: 'bekâr' },
        { left: 'arbeiten', right: 'çalışmak' },
      ] },
      { kind: 'translate', direction: 'tr-de', prompt: 'BT’de çalışıyorum.', answer: 'Ich arbeite in der IT' },
      { kind: 'mc', promptMd: 'Avusturya cep numarası nasıl başlar?', options: ['0530', '0660', '0212'], correctIndex: 1 },
    ],
  },
};
