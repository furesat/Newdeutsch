import type { Module } from '@/types/content';

export const m11: Module = {
  id: 'm11',
  order: 11,
  title: 'Vücut, Sağlık ve Doktor',
  titleDe: 'Körper, Gesundheit & Arzt',
  goal: 'Neremin ağrıdığını söyleyebilir, doktordan randevu alabilirim.',
  icon: 'Stethoscope',
  lessons: [
    {
      id: 'm11-l1',
      order: 1,
      title: 'Vücut & "tut weh"',
      canDo: 'Vücut kelimelerini ve "ağrıyor" kalıbını kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Vücut & Sağlık',
          items: [
            { de: 'der Kopf', tr: 'baş', pron: 'kopf', article: 'der' },
            { de: 'der Bauch', tr: 'karın', pron: 'bauh', article: 'der' },
            { de: 'der Hals', tr: 'boğaz/boyun', pron: 'hals', article: 'der' },
            { de: 'der Rücken', tr: 'sırt', pron: 'rükın', article: 'der' },
            { de: 'der Arm', tr: 'kol', pron: 'arm', article: 'der', plural: 'die Arme' },
            { de: 'das Bein', tr: 'bacak', pron: 'bayn', article: 'das' },
            { de: 'die Hand', tr: 'el', pron: 'hant', article: 'die' },
            { de: 'der Fuß', tr: 'ayak', pron: 'fus', article: 'der' },
            { de: 'das Auge', tr: 'göz', pron: 'auge', article: 'das', plural: 'die Augen' },
            { de: 'krank', tr: 'hasta', pron: 'krank' },
            { de: 'gesund', tr: 'sağlıklı', pron: 'gezunt' },
            { de: 'die Ärztin', tr: 'doktor (kadın)', pron: 'ertstin', article: 'die' },
            { de: 'die Apotheke', tr: 'eczane', pron: 'apoteke', article: 'die' },
            { de: 'das Medikament', tr: 'ilaç', pron: 'medikament', article: 'das' },
            { de: 'der Termin', tr: 'randevu', pron: 'termin', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "tut weh" + haben',
          explanationMd:
            'Ağrı için iki kalıp: **… tut weh** (… ağrıyor) ve **Ich habe …schmerzen** (… ağrım var). *Mein Kopf tut weh.* = Başım ağrıyor. *Ich habe Kopfschmerzen.* = Baş ağrım var.',
          examples: [
            { de: 'Mein Rücken tut weh.', tr: 'Sırtım ağrıyor.' },
            { de: 'Ich habe Halsschmerzen und Fieber.', tr: 'Boğazım ağrıyor ve ateşim var.' },
            { de: 'Ich brauche einen Termin.', tr: 'Bir randevuya ihtiyacım var.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Doktordan randevu (telefon)',
          register: 'formell',
          lines: [
            { speaker: 'Sekreter', de: 'Praxis Dr. Bauer, guten Tag!', tr: 'Dr. Bauer muayenehanesi, iyi günler!' },
            { speaker: 'Sen', de: 'Guten Tag, ich bin krank. Ich brauche einen Termin.', tr: 'İyi günler, hastayım. Bir randevuya ihtiyacım var.' },
            { speaker: 'Sekreter', de: 'Was haben Sie?', tr: 'Şikâyetiniz ne?' },
            { speaker: 'Sen', de: 'Ich habe Halsschmerzen und Fieber.', tr: 'Boğazım ağrıyor ve ateşim var.' },
            { speaker: 'Sekreter', de: 'Können Sie heute um 15 Uhr kommen?', tr: 'Bugün 15’te gelebilir misiniz?' },
            { speaker: 'Sen', de: 'Ja, das passt. Danke!', tr: 'Evet, uygun. Teşekkürler!' },
          ],
        },
      ],
    },
    {
      id: 'm11-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: '"tut weh", haben ve çoğulu pekiştirebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: 'Sırtım ağrıyor.', answer: 'Mein Rücken tut weh', alts: ['Mein Ruecken tut weh'] },
            { kind: 'fill', promptMd: 'Ich ___ Kopfschmerzen. (haben)', blanks: [{ answer: 'habe' }] },
            { kind: 'fill', promptMd: 'Haben ___ Fieber? (Sie, resmî)', blanks: [{ answer: 'Sie' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'das Auge → çoğul', answer: 'die Augen' },
            { kind: 'translate', direction: 'tr-de', prompt: 'der Arm → çoğul', answer: 'die Arme' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Bir randevuya ihtiyacım var.', answer: 'Ich brauche einen Termin' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'e-card & Acil 144',
          bodyMd:
            'Sağlık sigortası = **e-card** (yanında taşı). Aile hekimi = **praktischer Arzt / Hausarzt**. Eczane = **Apotheke** (yeşil "A"); nöbetçi = **Bereitschaftsapotheke**. Acil = **144** (ambulans), genel acil **112**. Reçete = **Rezept**.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Hastayım', back: 'Ich bin krank.' },
            { front: 'Başım ağrıyor', back: 'Ich habe Kopfschmerzen.' },
            { front: 'sağlık sigortası kartı (🇦🇹)', back: 'die e-card' },
          ],
        },
        {
          type: 'task',
          instruction: 'Doktordan telefonla randevu aldığın 5 satırlık bir diyalog yaz.',
        },
      ],
    },
  ],
  test: {
    id: 'm11-test',
    title: 'Modül 11 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: 'Başım ağrıyor. (schmerzen)', answer: 'Ich habe Kopfschmerzen' },
      { kind: 'fill', promptMd: 'Ich ___ Fieber. (haben)', blanks: [{ answer: 'habe' }] },
      { kind: 'match', pairs: [
        { left: 'der Kopf', right: 'baş' },
        { left: 'der Bauch', right: 'karın' },
        { left: 'krank', right: 'hasta' },
        { left: 'der Termin', right: 'randevu' },
      ] },
      { kind: 'translate', direction: 'tr-de', prompt: 'das Auge → çoğul', answer: 'die Augen' },
      { kind: 'mc', promptMd: 'Avusturya’da ambulans acil numarası:', options: ['144', '155', '110'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: 'Bir randevuya ihtiyacım var.', answer: 'Ich brauche einen Termin' },
    ],
  },
};
