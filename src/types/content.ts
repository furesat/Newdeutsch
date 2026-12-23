// ── Core content model ────────────────────────────────────────────────
// Course → Module → Lesson → Block(s). Mirrors Bölüm 8 of the source pack.

export type Article = 'der' | 'die' | 'das';

export interface Course {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  title: string;
  /** Anlatım dili: 'tr' (varsayılan) Türkçe konuşanlar, 'en' İngilizce konuşanlar için yazılmış kurs.
   *  'en' kursunda içerikteki `tr` alanları öğrencinin dilindeki (İngilizce) anlamı taşır. */
  lang?: 'tr' | 'en' | 'es' | 'de';
  /** Personel kursu (özel bağlantı): seviye seçiminde ve Sözlük'te görünmez. */
  team?: boolean;
  modules: Module[];
}

export interface Module {
  id: string; // "m01"
  order: number;
  title: string; // Türkçe başlık
  titleDe: string; // Begrüßung & Vorstellung
  goal: string; // ⭐ CAN-DO (TR)
  icon: string; // lucide ikon adı
  lessons: Lesson[];
  test: Quiz; // modül sonu testi
}

export interface Lesson {
  id: string; // "m01-l1"
  order: number;
  title: string;
  canDo: string; // 🎯 mikro-hedef (TR)
  blocks: Block[];
  estMinutes: number;
}

export type Block =
  | VocabBlock
  | GrammarBlock
  | DialogueBlock
  | ReadingBlock
  | ExerciseBlock
  | CultureNote
  | FlashcardBlock
  | SpeakingBlock
  | TaskBlock;

export interface VocabItem {
  de: string;
  tr: string;
  pron?: string;
  article?: Article;
  plural?: string;
  example?: { de: string; tr: string };
}
export interface VocabBlock {
  type: 'vocab';
  title?: string;
  items: VocabItem[];
}

export interface GrammarTable {
  headers: string[];
  rows: string[][];
}
export interface GrammarBlock {
  type: 'grammar';
  title: string;
  explanationMd: string; // TR markdown (basit)
  tables?: GrammarTable[];
  examples: { de: string; tr: string }[];
  pitfalls?: string[]; // ⚠️ sık hatalar
}

export interface DialogueLine {
  speaker: string;
  de: string;
  tr: string;
}
export interface DialogueBlock {
  type: 'dialogue';
  situation?: string;
  register?: 'formell' | 'informell';
  lines: DialogueLine[];
}

export interface ReadingBlock {
  type: 'reading';
  title?: string;
  textDe: string;
  textTr?: string;
  /** wrong: verilirse soru çoktan seçmelidir (a = doğru şık); yoksa öğrenci cevabını yazar. */
  questions: { q: string; a: string; wrong?: readonly string[] }[];
}

export interface CultureNote {
  type: 'culture';
  title: string;
  bodyMd: string;
  austria: true; // 🇦🇹
}

export interface FlashcardBlock {
  type: 'flashcards';
  cards: { front: string; back: string }[];
}

export interface TaskBlock {
  type: 'task';
  instruction: string; // 🎯 mini görev
}

// 🗣️ Konuşma alıştırması: yönerge + TTS ile dinlenebilir model cümleler,
// destekleniyorsa mikrofonla pratik (SpeakingBlockView içinde).
export interface SpeakingBlock {
  type: 'speaking';
  prompt: string; // TR yönerge
  modelPhrases: string[]; // örnek DE cümleler
  /** true: yalnız tekrar; "kendi cevabın" bölümü çıkmaz (yeni başlayanlar). */
  repeatOnly?: boolean;
}

// ── Exercise engine ───────────────────────────────────────────────────
export type Exercise =
  | FillBlank
  | MultipleChoice
  | Matching
  | Translation
  | WordOrder
  | DialogueComplete
  | TrueFalse
  | Dictation
  | SpotError
  | SortItems
  | SpeakItem;

export type ExerciseKind = Exercise['kind'];

export interface FillBlank {
  kind: 'fill';
  promptMd: string; // boşluk "___" ile işaretli
  blanks: { answer: string; alts?: string[] }[];
  hint?: string;
  explanation?: string;
  audioText?: string; // verilirse "boşluklu dinleme": TTS bu metni okur
}
export interface MultipleChoice {
  kind: 'mc';
  promptMd: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  audioText?: string; // verilirse dinleme sorusu: TTS önce bu metni okur
}
export interface Matching {
  kind: 'match';
  promptMd?: string;
  pairs: { left: string; right: string }[]; // DE ↔ TR
}
export interface Translation {
  kind: 'translate';
  direction: 'tr-de' | 'de-tr';
  prompt: string;
  answer: string;
  alts?: string[];
  hint?: string;
}
export interface WordOrder {
  kind: 'order';
  promptMd?: string;
  words: string[];
  answer: string;
  /** Aynı kelimelerle kurulan, yine doğru olan başka dizilimler. */
  alts?: string[];
  /** Cümleye girmeyen fazladan kelimeler. */
  extra?: readonly string[];
  audioText?: string; // verilirse önce dinlenir, sonra dizilir
}
export interface DialogueComplete {
  kind: 'dialogue-complete';
  promptMd?: string;
  lines: (DialogueLine | { blank: true; answer: string; alts?: string[]; tr?: string })[];
}
export interface TrueFalse {
  kind: 'tf';
  textDe?: string;
  statement: string;
  answer: boolean;
  explanation?: string;
}
export interface Dictation {
  kind: 'dictation';
  audioText: string; // TTS okur
  answer: string;
  tr?: string;
}

/** Hata avcısı: cümlede tek yanlış kelime var; öğrenci onu bulur ve düzeltir. */
export interface SpotError {
  kind: 'spot';
  promptMd?: string;
  /** Hatalı cümle; kelimeler boşlukla ayrılır (noktalama kelimeye bitişik kalabilir). */
  sentence: string;
  /** Yanlış kelimenin boşlukla bölünmüş sıradaki yeri (0'dan). */
  wrongIndex: number;
  /** Doğru kelime (noktalama olmadan). */
  fix: string;
  /** Verilirse düzeltme yazılmaz, fix ile bu yanlış şıklar arasından seçilir. */
  wrong?: readonly string[];
  alts?: string[];
  explanation?: string;
}
/** Kategorilere ayır: her öğe bir kutuya (ör. der/die/das, resmî/samimi). */
export interface SortItems {
  kind: 'sort';
  promptMd?: string;
  buckets: string[];
  items: { text: string; bucket: number }[];
  explanation?: string;
}

/** Dinle ve söyle: cümleyi sesli söyle; telaffuz kontrolü varsa puanlanır, yoksa yazarak cevap verilir. */
export interface SpeakItem {
  kind: 'speak';
  text: string; // Almanca hedef cümle
  tr: string;
  /** true: önce yalnız Türkçe görünür, cümle hafızadan söylenir (sonra açılır). */
  fromMemory?: boolean;
  /** true: mikrofon yoksa cümle yazılmaz, kelimeleri dizilir. */
  tiles?: boolean;
}

export interface ExerciseBlock {
  type: 'exercise';
  title?: string;
  items: Exercise[];
}

export interface Quiz {
  id: string;
  title: string;
  items: Exercise[];
  passScore: number; // yüzde
}

// Helper: is a dialogue line a "blank" slot?
export function isBlankLine(
  l: DialogueComplete['lines'][number],
): l is { blank: true; answer: string; alts?: string[]; tr?: string } {
  return (l as { blank?: boolean }).blank === true;
}
