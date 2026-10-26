// Estate Wars — 32 original cards (16 Şans + 16 Topluluk). Effects follow the classic card types.
import type { Card } from './types';

export const CARDS: Card[] = [
  // ——— Şans ———
  { id: 'c01', deck: 'chance', title: 'Erken Kalkan', text: 'Alarmın çalmadan uyandın. Başlangıç noktasına ilerle ve 200 al.', effect: { type: 'moveTo', tile: 0, passGo: true } },
  { id: 'c02', deck: 'chance', title: 'Güney Rüzgârı', text: 'Canın deniz istedi. Antalya Kaleiçi’ne ilerle. Başlangıç’tan geçersen 200 al.', effect: { type: 'moveTo', tile: 24, passGo: true } },
  { id: 'c03', deck: 'chance', title: 'Tuna Gezisi', text: 'Linz Limanı’na ilerle. Başlangıç’tan geçersen 200 al.', effect: { type: 'moveTo', tile: 11, passGo: true } },
  { id: 'c04', deck: 'chance', title: 'Fatura Günü', text: 'En yakın şirkete ilerle. Sahipsizse satın alabilirsin; sahibi varsa zar at ve sonucun 10 katını öde.', effect: { type: 'nearest', kind: 'utility' } },
  { id: 'c05', deck: 'chance', title: 'Son Tren', text: 'En yakın gara koş. Sahipsizse satın alabilirsin; sahibi varsa iki katı kira öde.', effect: { type: 'nearest', kind: 'rail' } },
  { id: 'c06', deck: 'chance', title: 'Aktarma', text: 'En yakın gara ilerle. Sahipsizse satın alabilirsin; sahibi varsa iki katı kira öde.', effect: { type: 'nearest', kind: 'rail' } },
  { id: 'c07', deck: 'chance', title: 'Temettü', text: 'Küçük yatırımın meyvesini verdi. Bankadan 50 al.', effect: { type: 'money', amount: 50 } },
  { id: 'c08', deck: 'chance', title: 'Torpil', text: 'Hapishaneden ücretsiz çık. Bu kartı saklayabilir ya da takas edebilirsin.', effect: { type: 'jailFree' } },
  { id: 'c09', deck: 'chance', title: 'Unutulan Anahtar', text: 'Anahtarını evde unuttun. 3 kare geri git.', effect: { type: 'back', steps: 3 } },
  { id: 'c10', deck: 'chance', title: 'Yakalandın', text: 'Doğrudan hapse gir. Başlangıç’tan geçmezsin, 200 alamazsın.', effect: { type: 'jail' } },
  { id: 'c11', deck: 'chance', title: 'Genel Bakım', text: 'Mülklerinin bakım zamanı: her ev için 25, her otel için 100 öde.', effect: { type: 'repairs', perHouse: 25, perHotel: 100 } },
  { id: 'c12', deck: 'chance', title: 'Radar', text: 'Hız sınırını aştın. 15 ceza öde.', effect: { type: 'money', amount: -15 } },
  { id: 'c13', deck: 'chance', title: 'Kalkış Peronu', text: 'Haydarpaşa Garı’na ilerle. Başlangıç’tan geçersen 200 al.', effect: { type: 'moveTo', tile: 5, passGo: true } },
  { id: 'c14', deck: 'chance', title: 'Boğaz Manzarası', text: 'Boğaziçi Yalısı’na ilerle.', effect: { type: 'moveTo', tile: 39, passGo: true } },
  { id: 'c15', deck: 'chance', title: 'Yönetim Kurulu', text: 'Başkan seçildin! Diğer her oyuncuya 50 öde.', effect: { type: 'payEach', amount: 50 } },
  { id: 'c16', deck: 'chance', title: 'Kredi Vadesi', text: 'İnşaat kredin vadesini doldurdu. Bankadan 150 al.', effect: { type: 'money', amount: 150 } },
  // ——— Topluluk ———
  { id: 'k01', deck: 'community', title: 'Yeni Sayfa', text: 'Başlangıç noktasına ilerle ve 200 al.', effect: { type: 'moveTo', tile: 0, passGo: true } },
  { id: 'k02', deck: 'community', title: 'Banka Hatası', text: 'Banka hesabına yanlışlıkla para yatırdı. 200 al.', effect: { type: 'money', amount: 200 } },
  { id: 'k03', deck: 'community', title: 'Diş Hekimi', text: 'Muayene ücreti: 50 öde.', effect: { type: 'money', amount: -50 } },
  { id: 'k04', deck: 'community', title: 'Hisse Satışı', text: 'Elindeki hisseleri iyi fiyata sattın. 50 al.', effect: { type: 'money', amount: 50 } },
  { id: 'k05', deck: 'community', title: 'Avukat Dostu', text: 'Hapishaneden ücretsiz çık. Bu kartı saklayabilir ya da takas edebilirsin.', effect: { type: 'jailFree' } },
  { id: 'k06', deck: 'community', title: 'Yanlış Adres', text: 'Doğrudan hapse gir. Başlangıç’tan geçmezsin, 200 alamazsın.', effect: { type: 'jail' } },
  { id: 'k07', deck: 'community', title: 'Tatil Birikimi', text: 'Kumbaran doldu. 100 al.', effect: { type: 'money', amount: 100 } },
  { id: 'k08', deck: 'community', title: 'Vergi İadesi', text: 'Fazla ödediğin vergi geri geldi. 20 al.', effect: { type: 'money', amount: 20 } },
  { id: 'k09', deck: 'community', title: 'Doğum Günü', text: 'Bugün senin günün! Diğer her oyuncudan 10 al.', effect: { type: 'collectEach', amount: 10 } },
  { id: 'k10', deck: 'community', title: 'Sigorta', text: 'Hayat sigortan olgunlaştı. 100 al.', effect: { type: 'money', amount: 100 } },
  { id: 'k11', deck: 'community', title: 'Hastane', text: 'Kayak kazası! Hastane masrafı olarak 100 öde.', effect: { type: 'money', amount: -100 } },
  { id: 'k12', deck: 'community', title: 'Kurs Ücreti', text: 'Dil kursu taksiti: 50 öde.', effect: { type: 'money', amount: -50 } },
  { id: 'k13', deck: 'community', title: 'Danışmanlık', text: 'Komşuna emlak tavsiyesi verdin. 25 al.', effect: { type: 'money', amount: 25 } },
  { id: 'k14', deck: 'community', title: 'Sokak Onarımı', text: 'Mahallenin yolları yenileniyor: her ev için 40, her otel için 115 öde.', effect: { type: 'repairs', perHouse: 40, perHotel: 115 } },
  { id: 'k15', deck: 'community', title: 'Pasta Yarışması', text: 'Yaptığın baklava ikinci oldu. 10 al.', effect: { type: 'money', amount: 10 } },
  { id: 'k16', deck: 'community', title: 'Miras', text: 'Uzak bir akrabandan miras kaldı. 100 al.', effect: { type: 'money', amount: 100 } },
];

const BY_ID = new Map(CARDS.map((c) => [c.id, c]));

export function card(id: string): Card {
  const c = BY_ID.get(id);
  if (!c) throw new Error(`bad card ${id}`);
  return c;
}

export function deckCards(deck: Card['deck']): string[] {
  return CARDS.filter((c) => c.deck === deck).map((c) => c.id);
}
