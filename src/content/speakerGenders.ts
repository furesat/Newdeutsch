// Diyalog konuşmacılarının sesi için cinsiyet (yalnızca TTS ses seçimi; içerikte gösterilmez).
// Listede olmayan adlar/roller (Garson, Satıcı, Sen…) sırayla kadın/erkek seslere dağıtılır.
import type { SpeakerGender } from '@/lib/azureSpeech';

const FEMALE = new Set([
  'Gülben', 'Aylin', 'Lena', 'Frau Yılmaz', 'Resi', 'Walburga', 'Wiebke', 'Vroni', 'Traudl', 'Theres', 'Roswitha', 'Rosl',
  'Ottilie', 'Mirzl', 'Mirl', 'Liesl', 'Kunigunde', 'Kathi', 'Irmgard', 'Hedwig', 'Hedi', 'Hannelore', 'Gundula',
  'Gretl', 'Frieda', 'Fini', 'Burgi',
]);
const MALE = new Set([
  'Mert', 'Jonas', 'Herr Pichler', 'Wastl', 'Vinzenz', 'Poldi', 'Leonhard', 'Hartmut', 'Benedikt', 'Wendelin', 'Veit',
  'Sixtus', 'Seppi', 'Rupert', 'Quirin', 'Ottokar', 'Maxl', 'Lorenz', 'Loisl', 'Leopold', 'Korbinian', 'Kilian',
  'Engelbert', 'Balthasar', 'Alois', 'Ferdl', 'Anselm',
]);

export function speakerGender(speaker: string): SpeakerGender {
  const s = speaker.trim();
  if (FEMALE.has(s) || /^Frau\s/.test(s)) return 'f';
  if (MALE.has(s) || /^Herr\s/.test(s)) return 'm';
  return undefined;
}
