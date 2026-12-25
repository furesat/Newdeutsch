// Resim turlarının metinleri (TR/DE/EN/ES).
import { useAppLang, type AppLang } from '@/i18n';

const tr = {
  title: 'Resimlerle öğren',
  text: 'Çeviri yok: resme bak, dinle ve dokun. Almancaya yeni başlayanlar için en kolay yol.',
  job: 'İşin için',
  others: 'Diğer konular',
  back: 'Konulara dön',
  look: 'Önce dokun ve dinle',
  start: 'Başla',
  stage: { 1: 'Dinle, resmi bul', 2: 'Resme bak, kelimeyi seç', 3: 'Cümleyi dinle, resmi bul' },
  done: '{n} / 3 aşama',
  stageDone: 'tamamlandı',
  which: 'Hangi resim?',
  what: 'Bu nedir?',
  article: 'der, die ya da das?',
  pic: 'Resim {n}',
  next: 'Sonraki aşama',
  pass: '%80 ile aşama tamamlanır.',
  topic: { zimmer: 'Oda', bad: 'Banyo ve temizlik', fruehstueck: 'Kahvaltı', restaurant: 'Restoran', kueche: 'Mutfak eşyaları', gemuese: 'Sebze ve meyve', technik: 'Teknik ve güvenlik', familie: 'İnsanlar ve hayvanlar', unterwegs: 'Yolda', skidepot: 'Kayak ve giysi', natur: 'Doğa ve hava' } as Record<string, string>,
};
type Copy = typeof tr;

const de: Copy = {
  title: 'Mit Bildern lernen',
  text: 'Ohne Übersetzung: anschauen, zuhören, antippen. Der leichteste Weg für den Anfang.',
  job: 'Für deine Arbeit',
  others: 'Andere Themen',
  back: 'Zurück zu den Themen',
  look: 'Zuerst antippen und zuhören',
  start: 'Los geht’s',
  stage: { 1: 'Hören und Bild finden', 2: 'Bild ansehen und Wort wählen', 3: 'Satz hören und Bild finden' },
  done: '{n} von 3 Stufen',
  stageDone: 'geschafft',
  which: 'Welches Bild passt?',
  what: 'Was ist das?',
  article: 'der, die oder das?',
  pic: 'Bild {n}',
  next: 'Nächste Stufe',
  pass: 'Mit 80 % ist eine Stufe geschafft.',
  topic: { zimmer: 'Zimmer', bad: 'Bad und Putzen', fruehstueck: 'Frühstück', restaurant: 'Restaurant', kueche: 'In der Küche', gemuese: 'Gemüse und Obst', technik: 'Technik und Sicherheit', familie: 'Menschen und Tiere', unterwegs: 'Unterwegs', skidepot: 'Ski und Kleidung', natur: 'Natur und Wetter' },
};

const en: Copy = {
  title: 'Learn with pictures',
  text: 'No translation: look, listen and tap. The easiest way to start.',
  job: 'For your job',
  others: 'Other topics',
  back: 'Back to the topics',
  look: 'First tap and listen',
  start: 'Start',
  stage: { 1: 'Listen and find the picture', 2: 'Look and choose the word', 3: 'Hear the sentence, find the picture' },
  done: '{n} of 3 stages',
  stageDone: 'done',
  which: 'Which picture?',
  what: 'What is this?',
  article: 'der, die or das?',
  pic: 'Picture {n}',
  next: 'Next stage',
  pass: 'You complete a stage with 80%.',
  topic: { zimmer: 'Room', bad: 'Bathroom and cleaning', fruehstueck: 'Breakfast', restaurant: 'Restaurant', kueche: 'In the kitchen', gemuese: 'Vegetables and fruit', technik: 'Tools and safety', familie: 'People and animals', unterwegs: 'Getting around', skidepot: 'Skiing and clothes', natur: 'Nature and weather' },
};

const es: Copy = {
  title: 'Aprende con imágenes',
  text: 'Sin traducción: mira, escucha y toca. La forma más fácil de empezar.',
  job: 'Para tu trabajo',
  others: 'Otros temas',
  back: 'Volver a los temas',
  look: 'Primero toca y escucha',
  start: 'Empezar',
  stage: { 1: 'Escucha y busca la imagen', 2: 'Mira y elige la palabra', 3: 'Escucha la frase y busca la imagen' },
  done: '{n} de 3 niveles',
  stageDone: 'hecho',
  which: '¿Qué imagen es?',
  what: '¿Qué es esto?',
  article: '¿der, die o das?',
  pic: 'Imagen {n}',
  next: 'Siguiente nivel',
  pass: 'Con el 80 % completas un nivel.',
  topic: { zimmer: 'Habitación', bad: 'Baño y limpieza', fruehstueck: 'Desayuno', restaurant: 'Restaurante', kueche: 'En la cocina', gemuese: 'Verdura y fruta', technik: 'Técnica y seguridad', familie: 'Personas y animales', unterwegs: 'De camino', skidepot: 'Esquí y ropa', natur: 'Naturaleza y tiempo' },
};

export const PIC_COPY: Record<AppLang, Copy> = { tr, de, en, es };
export const usePicCopy = (): Copy => PIC_COPY[useAppLang()];
