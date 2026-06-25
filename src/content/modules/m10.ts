import type { Module } from '@/types/content';

export const m10: Module = {
  id: 'm10',
  order: 10,
  title: 'İş, Eğitim ve Üniversite',
  titleDe: 'Arbeit, Bildung & Universität',
  goal: 'Ne iş yaptığımı/ne okuduğumu anlatabilir, üniversite kelimelerini kullanabilirim.',
  icon: 'GraduationCap',
  lessons: [
    {
      id: 'm10-l1',
      order: 1,
      title: 'İş & Üniversite Kelimeleri',
      canDo: 'İş ve üniversite kelimelerini "studieren" ile kullanabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'İş',
          items: [
            { de: 'die Arbeit', tr: 'iş', pron: 'arbayt', article: 'die' },
            { de: 'die Firma', tr: 'şirket', pron: 'firma', article: 'die' },
            { de: 'das Büro', tr: 'ofis', pron: 'büro', article: 'das' },
            { de: 'die Kollegin', tr: 'iş arkadaşı (kadın)', pron: 'kolegin', article: 'die' },
            { de: 'die Chefin', tr: 'patron (kadın)', pron: 'şefin', article: 'die' },
            { de: 'die Besprechung', tr: 'toplantı', pron: 'beşprehung', article: 'die' },
            { de: 'das Projekt', tr: 'proje', pron: 'proyekt', article: 'das' },
            { de: 'der Lebenslauf', tr: 'özgeçmiş (CV)', pron: 'leebıns-lauf', article: 'der' },
            { de: 'die Bewerbung', tr: 'iş başvurusu', pron: 'beverbung', article: 'die' },
            { de: 'selbstständig', tr: 'serbest çalışan', pron: 'zelpşt-iştendih' },
          ],
        },
        {
          type: 'vocab',
          title: 'Üniversite',
          items: [
            { de: 'die Universität', tr: 'üniversite', pron: 'univerzitet', article: 'die' },
            { de: 'studieren', tr: '(üniversitede) okumak', pron: 'iştudiirın' },
            { de: 'das Studium', tr: 'öğrenim', pron: 'iştudyum', article: 'das' },
            { de: 'das Fach', tr: 'bölüm/ders', pron: 'fah', article: 'das' },
            { de: 'die Vorlesung', tr: 'ders (anlatım)', pron: 'for-leezung', article: 'die' },
            { de: 'die Prüfung', tr: 'sınav', pron: 'prüfung', article: 'die' },
            { de: 'die Note', tr: 'not', pron: 'di note', article: 'die' },
            { de: 'das Semester', tr: 'dönem', pron: 'zemesta', article: 'das' },
            { de: 'die Bibliothek', tr: 'kütüphane', pron: 'biblio-teek', article: 'die' },
            { de: 'die Zulassung', tr: 'kabul (admission)', pron: 'tsulasung', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 müssen / möchten + studieren',
          explanationMd:
            '**studieren** düzenli çekilir: ich studiere, du studierst, sie studiert. Modal **müssen** (gerek) ve **möchten** (istek) asıl fiili sona atar. Perfekt: *Ich **habe** studiert* (-ieren → ge- yok).',
          examples: [
            { de: 'Ich möchte an der Universität studieren.', tr: 'Üniversitede okumak istiyorum.' },
            { de: 'Dafür muss ich gut Deutsch lernen.', tr: 'Bunun için iyi Almanca öğrenmem gerek.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Üniversite hedefi',
          register: 'formell',
          lines: [
            { speaker: 'A', de: 'Was machen Sie beruflich?', tr: 'Ne iş yapıyorsunuz?' },
            { speaker: 'B', de: 'Ich arbeite in der IT und ich bin selbstständig.', tr: 'BT’de çalışıyorum ve serbest çalışıyorum.' },
            { speaker: 'A', de: 'Und was möchten Sie in Österreich machen?', tr: 'Avusturya’da ne yapmak istiyorsunuz?' },
            { speaker: 'B', de: 'Ich möchte an der Universität studieren.', tr: 'Üniversitede okumak istiyorum.' },
            { speaker: 'A', de: 'Welches Fach möchten Sie studieren?', tr: 'Hangi bölümü okumak istiyorsunuz?' },
            { speaker: 'B', de: 'Ich möchte Informatik oder Mediendesign studieren.', tr: 'Bilgisayar Bilimi ya da Medya Tasarımı.' },
            { speaker: 'A', de: 'Dafür müssen Sie zuerst gut Deutsch lernen.', tr: 'Bunun için önce iyi Almanca öğrenmeniz gerek.' },
            { speaker: 'B', de: 'Ja, ich lerne jeden Tag Deutsch!', tr: 'Evet, her gün Almanca öğreniyorum!' },
          ],
        },
      ],
    },
    {
      id: 'm10-l2',
      order: 2,
      title: 'Pratik & Üniversite Sistemi',
      canDo: 'studieren, modal fiiller ve Perfekt’i pekiştirebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ Informatik. (studieren, ich)', blanks: [{ answer: 'studiere' }] },
            { kind: 'fill', promptMd: 'Du ___ in Wien. (studieren)', blanks: [{ answer: 'studierst' }] },
            { kind: 'fill', promptMd: 'Ich ___ Deutsch lernen. (gerek)', blanks: [{ answer: 'muss' }] },
            { kind: 'fill', promptMd: 'Ich ___ studieren. (istiyorum)', blanks: [{ answer: 'möchte', alts: ['moechte', 'will'] }] },
            { kind: 'fill', promptMd: 'Perfekt: Ich ___ zwei Jahre ___ . (arbeiten)', blanks: [{ answer: 'habe' }, { answer: 'gearbeitet' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Viyana’da bilgisayar bilimi okumak istiyorum.', answer: 'Ich möchte in Wien Informatik studieren', alts: ['Ich moechte in Wien Informatik studieren'] },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya Üniversite Sistemi',
          bodyMd:
            '- Üniversiteye giriş hakkı = **Matura** (Türk lise diploması + denklik gerekir).\n- Almancası yetmeyenler için hazırlık: **Vorstudienlehrgang (VWU)**.\n- Kayıt = **Inskription/Immatrikulation**; öğrenci birliği = **ÖH**.\n- AB dışı öğrenci harcı = **Studienbeitrag** (~€363 + ÖH).\n- Tech/içerik profili için: **Informatik, Medieninformatik, Publizistik, Mediendesign (FH).**',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Üniversitede okumak istiyorum', back: 'Ich möchte an der Universität studieren.' },
            { front: 'Her gün Almanca öğreniyorum', back: 'Ich lerne jeden Tag Deutsch.' },
            { front: 'üniversite hazırlığı (🇦🇹)', back: 'der Vorstudienlehrgang (VWU)' },
          ],
        },
        {
          type: 'task',
          instruction: '"Neden Avusturya’da okumak istiyorum?" konulu 4 cümlelik basit bir metin yaz (denn kullan).',
        },
      ],
    },
  ],
  test: {
    id: 'm10-test',
    title: 'Modül 10 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Sie ___ Mediendesign. (studieren, o-kadın)', blanks: [{ answer: 'studiert' }] },
      { kind: 'fill', promptMd: 'Ich ___ heute arbeiten. (gerek)', blanks: [{ answer: 'muss' }] },
      { kind: 'match', pairs: [
        { left: 'die Prüfung', right: 'sınav' },
        { left: 'das Studium', right: 'öğrenim' },
        { left: 'die Bewerbung', right: 'iş başvurusu' },
        { left: 'die Bibliothek', right: 'kütüphane' },
      ] },
      { kind: 'fill', promptMd: 'Perfekt: Ich ___ studiert. (haben)', blanks: [{ answer: 'habe' }] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Üniversitede okumak istiyorum.', answer: 'Ich möchte an der Universität studieren', alts: ['Ich moechte an der Universitaet studieren', 'Ich moechte an der Universität studieren'] },
      { kind: 'mc', promptMd: 'Üniversite hazırlık programı (🇦🇹):', options: ['Vorstudienlehrgang', 'Meldezettel', 'Jause'], correctIndex: 0 },
    ],
  },
};
