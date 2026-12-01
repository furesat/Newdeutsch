import type { VocabItem } from '@/types/content';
import words from './words.json';

// A1 dersleri mevcut kurstan gelir; sıra ve haftalık görevler bu plana özeldir.
export const WEEKS = [
  { title: 'Tanışma ve ilk cümleler', focus: 'Alfabe, selamlaşma, soru sözcükleri, sein / haben ve kişi zamirleri.', modules: ['m00', 'm01', 'm02'], video: ['Sein ve haben', 'German with Begi Begi', 'YFXBI1-aDsE'], task: 'Kendini, nereli olduğunu ve nerede yaşadığını 5 cümleyle anlat.' },
  { title: 'Aile, artikeller ve iyelik', focus: 'der / die / das, çoğul, mein / dein ve basit olumsuzluk.', modules: ['m03'], video: ['Artikel nedir?', 'German with Begi Begi', 'prCfES7w7wQ'], task: 'Aileni ve bir arkadaşını 5 basit cümleyle tanıt.' },
  { title: 'Günlük hayat ve saat', focus: 'Şimdiki zaman, fiil çekimi, saatler, kelime sırası ve ayrılabilen fiiller.', modules: ['m04'], video: ['Saatler', 'Hadi Almanca', 'IMD9fB6zdws'], task: 'Bir gününü saatleriyle anlat: Ich stehe um sieben Uhr auf.' },
  { title: 'Yemek ve alışveriş', focus: 'Akkusativ, möchten, fiyat sorma ve sipariş verme.', modules: ['m05', 'm06'], video: ['Akkusativ nedir?', 'İleri Eğitim', 'YG7gcM6fSrY'], task: 'Bir alışveriş listesi yaz ve üç ürün için fiyat sor.' },
  { title: 'Ev, şehir ve ulaşım', focus: 'Wo / wohin, basit yönler ve sık kullanılan Dativ edatları.', modules: ['m07', 'm08'], video: ['Dativ nedir?', 'German with Begi Begi', '0v9FefGFG4w'], task: 'Evini anlat ve istasyona nasıl gideceğini sor.' },
  { title: 'Boş zaman, iş ve planlar', focus: 'können, müssen, wollen; modal fiil ve mastarın yeri.', modules: ['m09', 'm10'], video: ['Modal fiiller ve cümle yapısı', "Almanca'nın Kodları", 'yXbvqYCK7vc'], task: 'Neler yapabildiğini, yapmak istediğini ve yapman gerektiğini söyle.' },
  { title: 'Sağlık, hava ve günlük ihtiyaçlar', focus: 'Doktor, vücut, hava, kıyafet ve basit rica cümleleri.', modules: ['m11', 'm12'], video: ['A1 genel tekrar: sorular ve olumsuzluk', 'Master Of Language Hacking | Türkçe', 'Kb1dvpef8H8'], task: 'Randevu iste, bir şikâyetini ve bugünkü havayı anlat.' },
  { title: 'Geçmişe giriş ve tekrar', focus: 'Perfekt: haben / sein ile basit geçmiş; tüm temel konuları kullanma.', modules: ['m13'], video: ['Perfekt: geçmiş zamana giriş', 'Master Of Language Hacking | Türkçe', 'BWcyN6zxMyo'], task: 'Dün ne yaptığını 5 cümleyle anlat; zorlandığın derslere dön.' },
] as const;

// Fixed selection from the existing structured A1 vocabulary, with essential pronouns and questions.
export function planWords(): Pick<VocabItem, 'de' | 'tr' | 'example'>[][] {
  return words;
}

export const EXTRA_VIDEOS: Record<number, { title: string; channel: string; url: string }> = {
  1: { title: 'İyelik: mein / dein', channel: 'Frau Genç ile Almanca', url: 'https://www.youtube.com/watch?v=V0mDky2F0k4' },
  2: { title: 'Ayrılabilen fiiller', channel: "Almanca'nın Kodları", url: 'https://www.youtube.com/watch?v=pVitXxlaSHQ' },
  4: { title: 'Dativ alan edatlar', channel: 'Almanca öğretiyoruz', url: 'https://www.youtube.com/watch?v=14NPBQn0IsE' },
};
