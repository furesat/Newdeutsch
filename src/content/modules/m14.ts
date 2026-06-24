import type { Module } from '@/types/content';

export const m14: Module = {
  id: 'm14',
  order: 14,
  title: 'Tekrar ve Sınav Provası',
  titleDe: 'Wiederholung & Prüfungssimulation',
  goal: 'Tüm A1 konularını birleştirebilir, gerçek bir A1 sınavı formatında pratik yapabilirim.',
  icon: 'Award',
  lessons: [
    {
      id: 'm14-l1',
      order: 1,
      title: 'Karma Tekrar',
      canDo: 'Tüm A1 dil bilgisini karışık alıştırmalarla pekiştirebilirim.',
      estMinutes: 12,
      blocks: [
        {
          type: 'reading',
          title: 'Kapsanan Konular',
          textDe:
            'sein/haben · Präsens · Akkusativ · kein/nicht · Modalverben · trennbare Verben · Perfekt · Possessivartikel · Zahlen · Uhrzeit · Wortstellung.',
          textTr:
            'sein/haben, şimdiki zaman, Akkusativ, kein/nicht, modal fiiller, ayrılabilen fiiller, Perfekt, iyelik, sayılar, saat, cümle sırası.',
          questions: [
            { q: 'Çekimli fiil cümlede kaçıncı sırada?', a: '2. sırada.' },
            { q: 'Perfekt’te yardımcı fiiller neler?', a: 'haben ve sein.' },
          ],
        },
        {
          type: 'exercise',
          title: '🔁 Karma Tekrar Alıştırması',
          items: [
            { kind: 'fill', promptMd: 'Akkusativ: Ich möchte ___ Kaffee, ___ Suppe und ___ Wasser.', blanks: [{ answer: 'einen' }, { answer: 'eine' }, { answer: 'ein' }] },
            { kind: 'fill', promptMd: 'kein mi nicht mi? Ich habe ___ Zeit.', blanks: [{ answer: 'keine' }] },
            { kind: 'fill', promptMd: 'kein mi nicht mi? Das ist ___ richtig.', blanks: [{ answer: 'nicht' }] },
            { kind: 'fill', promptMd: 'Modal: Ich ___ (zorunda) heute arbeiten.', blanks: [{ answer: 'muss' }] },
            { kind: 'fill', promptMd: 'Modal: Ich ___ (istiyorum) ins Kino gehen.', blanks: [{ answer: 'möchte', alts: ['moechte', 'will'] }] },
            { kind: 'fill', promptMd: 'Perfekt: Gestern ___ ich ein Video ___ . (machen)', blanks: [{ answer: 'habe' }, { answer: 'gemacht' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Soru kur: Cevap "Ich komme aus der Türkei."', answer: 'Woher kommst du', alts: ['Woher kommen Sie'] },
            { kind: 'translate', direction: 'tr-de', prompt: '47 (yazıyla)', answer: 'siebenundvierzig' },
            { kind: 'translate', direction: 'tr-de', prompt: '13:30 (günlük söyleyiş)', answer: 'halb zwei' },
            { kind: 'order', promptMd: 'Cümle sırasını düzelt:', words: ['Am', 'Abend', 'mache', 'ich', 'Videos'], answer: 'Am Abend mache ich Videos' },
          ],
        },
      ],
    },
    {
      id: 'm14-l2',
      order: 2,
      title: 'Sınava Hazırlık',
      canDo: 'ÖSD/Goethe A1 sınav formatını ve stratejilerini tanıyabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'grammar',
          title: '📝 ÖSD / Goethe A1 Yapısı',
          explanationMd:
            'Sınav 4 bölümden oluşur, toplam ~100 puan; geçmek için ~%60 gerekir. **Hören** (dinleme ~20dk), **Lesen** (okuma ~25dk), **Schreiben** (yazma ~20dk), **Sprechen** (konuşma ~15dk). Tam bir prova için uygulamadaki **Sınav** sekmesini kullan.',
          tables: [
            {
              headers: ['Bölüm', 'Almanca', 'Ne ölçer'],
              rows: [
                ['Dinleme', 'Hören', 'Kısa diyalog, anons, telefon mesajı'],
                ['Okuma', 'Lesen', 'Kısa metin, ilan, e-posta, tabela'],
                ['Yazma', 'Schreiben', 'Form doldurma + kısa mesaj'],
                ['Konuşma', 'Sprechen', 'Tanışma, soru-cevap, rica'],
              ],
            },
          ],
          examples: [
            { de: 'Ich möchte einen Termin vereinbaren.', tr: 'Bir randevu ayarlamak istiyorum.' },
            { de: 'Können Sie das wiederholen?', tr: 'Tekrar eder misiniz?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'ÖIF Integrationsprüfung',
          bodyMd:
            'Oturum/vatandaşlık için **ÖIF A1** sınavı, dile ek olarak **Avusturya değerleri ve toplum bilgisi** (Werte- und Orientierungswissen) içerir. ÖIF resmî hazırlık materyalleri ücretsizdir; hedefin oturumsa bu sürüme çalış.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Tekrar eder misiniz?', back: 'Können Sie das wiederholen?' },
            { front: 'Üzgünüm', back: 'Tut mir leid.' },
            { front: 'Tabii ki', back: 'Ja, natürlich.' },
          ],
        },
        {
          type: 'task',
          instruction: 'Sınav sekmesinde tam bir A1 provası yap; zayıf çıktığın bölümün modülüne dönüp tekrar et.',
        },
      ],
    },
  ],
  test: {
    id: 'm14-test',
    title: 'Modül 14 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich möchte ___ Kaffee. (eril Akk.)', blanks: [{ answer: 'einen' }] },
      { kind: 'fill', promptMd: 'Gestern ___ ich nach Wien ___ . (fahren → sein)', blanks: [{ answer: 'bin' }, { answer: 'gefahren' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '47 (yazıyla)', answer: 'siebenundvierzig' },
      { kind: 'order', words: ['Am', 'Abend', 'mache', 'ich', 'Videos'], answer: 'Am Abend mache ich Videos' },
      { kind: 'translate', direction: 'tr-de', prompt: 'Soru kur: Cevap "Ich komme aus der Türkei."', answer: 'Woher kommst du', alts: ['Woher kommen Sie'] },
      { kind: 'mc', promptMd: 'A1 sınavında geçme barajı yaklaşık:', options: ['%40', '%60', '%80'], correctIndex: 1 },
    ],
  },
};
