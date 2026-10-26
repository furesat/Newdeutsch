// Diyalog konuşmacılarının sesi için cinsiyet (yalnızca TTS ses seçimi; içerikte gösterilmez).
// Listede olmayan adlar/roller (Garson, Satıcı, Sen…) sırayla kadın/erkek seslere dağıtılır.
import type { SpeakerGender } from '@/lib/azureSpeech';

const FEMALE = new Set([
  'Clara', 'Laura', 'Gülben', 'Aylin', 'Lena', 'Emma', 'Frau Yılmaz', 'Resi', 'Walburga', 'Wiebke', 'Vroni', 'Traudl', 'Theres', 'Roswitha', 'Rosl',
  'Ottilie', 'Mirzl', 'Mirl', 'Liesl', 'Kunigunde', 'Kathi', 'Irmgard', 'Hedwig', 'Hedi', 'Hannelore', 'Gundula',
  'Gretl', 'Frieda', 'Fini', 'Burgi',
  // Goethe B1 dinleme metinleri
  'Nora', 'Anna', 'Petra', 'Sabine', 'Ivana', 'Eva', 'Ines', 'Jule', 'Teresa', 'Amina', 'Sofia', 'Mara', 'Julia',
  'Yasemin', 'Katja', 'Zeynep', 'Oma', 'Mutter',
]);
const MALE = new Set([
  'Mert', 'Jonas', 'Herr Pichler', 'Wastl', 'Vinzenz', 'Poldi', 'Leonhard', 'Hartmut', 'Benedikt', 'Wendelin', 'Veit',
  'Sixtus', 'Seppi', 'Rupert', 'Quirin', 'Ottokar', 'Maxl', 'Lorenz', 'Loisl', 'Leopold', 'Korbinian', 'Kilian',
  'Engelbert', 'Balthasar', 'Alois', 'Ferdl', 'Anselm',
  // Goethe B1 dinleme metinleri
  'Lukas', 'Tom', 'Oliver', 'Murat', 'Daniel', 'Malik', 'Felix', 'Robin', 'Cem', 'Martin', 'Vater', 'Opa', 'Enkel',
]);
// Konuşmacı olmayan ama kendini tanıtan adlar (A1 örnekleri, Goethe sınavı dinleme metinleri).
// Deniz, Alex gibi iki cinsiyette de kullanılan adlar bilerek yok — meslek ipucu karar verir.
const FEMALE_NAMES = new Set([...FEMALE, 'Sara', 'Elif', 'Ayşe', 'Mira', 'Maria', 'Julia', 'Hana', 'Emma', 'Sina', 'Anna']);
const MALE_NAMES = new Set([...MALE, 'Tom', 'Paul', 'Pablo', 'Martin', 'Thomas']);
const MALE_JOBS = new Set([
  'Koch', 'Student', 'Lehrer', 'Arzt', 'Verkäufer', 'Kellner', 'Ingenieur', 'Krankenpfleger', 'Designer',
  'Programmierer', 'Mechaniker', 'Fahrer', 'Friseur', 'Polizist', 'Bäcker', 'Creator', 'Schaffner', 'Apotheker',
  'Moderator', 'Mitarbeiter',
]);
const NOT_FEMININE = new Set(['Martin', 'Kevin', 'Benjamin', 'Berlin', 'Termin', 'Erwin', 'Edwin']);

export function speakerGender(speaker: string): SpeakerGender {
  const s = speaker.trim();
  if (FEMALE.has(s) || /^Frau\s/.test(s)) return 'f';
  if (MALE.has(s) || /^Herr\s/.test(s)) return 'm';
  // Meslek rolleri: Verkäufer → m, Verkäuferin / Ärztin → f.
  if (MALE_JOBS.has(s)) return 'm';
  if (s.endsWith('in')) {
    const base = s.slice(0, -2);
    if (MALE_JOBS.has(base) || MALE_JOBS.has(base.replace('Ä', 'A').replace('ä', 'a'))) return 'f';
  }
  return undefined;
}

// "Ich heiße X", "Mein Name ist X", "Ich bin X / Studentin", "Hier ist / spricht X", "Hier ist Frau/Herr X".
const SELF_CUE =
  /\b(?:[Ii]ch heiße|[Mm]ein Name ist|[Ii]ch bin|[Hh]ier ist|[Hh]ier spricht)\s+(Frau|Herr|[A-ZÄÖÜ][\wäöüßıışğç]*(?:\s+[A-ZÄÖÜ][\wäöüßıışğç]*)?)/g;

function cueGender(cue: string, viaIchBin: boolean): SpeakerGender {
  if (cue === 'Frau') return 'f';
  if (cue === 'Herr') return 'm';
  const words = cue.split(/\s+/);
  const first = words[0];
  const last = words[words.length - 1];
  if (FEMALE_NAMES.has(first)) return 'f';
  if (MALE_NAMES.has(first)) return 'm';
  if (!viaIchBin) return undefined;
  if (last.length > 4 && last.endsWith('in') && !NOT_FEMININE.has(last)) return 'f';
  if (MALE_JOBS.has(last)) return 'm';
  return undefined;
}

/** Metni kim söylüyor? Kendini tanıtan ilk kesin ipucuna göre cinsiyet; ipucu yoksa undefined. */
export function textGender(text: string): SpeakerGender {
  for (const m of text.matchAll(SELF_CUE)) {
    const g = cueGender(m[1], /ich bin/i.test(m[0]));
    if (g) return g;
  }
  return undefined;
}

/** Diyalog konuşmacısı: adından, ad bilinmiyorsa (Sen, A, Garson…) kendi repliklerinden. */
export function dialogueSpeakerGender(speaker: string, lines: { speaker: string; de: string }[]): SpeakerGender {
  const byName = speakerGender(speaker);
  if (byName) return byName;
  for (const l of lines) {
    if (l.speaker !== speaker) continue;
    const g = textGender(l.de);
    if (g) return g;
  }
  return undefined;
}
