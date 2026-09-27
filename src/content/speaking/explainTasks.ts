// Explain It + Repeat Better görevleri (SPEAKING_LAB_SPEC §5.3): karmaşık bir olayı
// 120 → 90 → 60 sn'de anlat. İçerik noktaları kapsam kontrolü içindir (öz değerlendirme).
// Olay ayrıntıları yalnızca dil örneğidir; gerçek otel bilgisi değildir. Hitap du/ihr.
import { REAL_LIFE_SCENARIOS, type LocalText } from './realLife';
import { PRACTICE_COPY } from './practiceCopy';

export type ExplainAudience = 'guest' | 'manager' | 'colleague' | 'friend' | 'interviewer';

export interface ExplainTask {
  id: string;
  title: string;
  /** Kime anlatıyorsun + durum (TR). */
  situation: string;
  audience: ExplainAudience;
  /** Kapsanması gereken içerik noktaları (TR). */
  points: string[];
  /** İlk turda gösterilen çerçeve kalıplarının id'leri (SPEAKING_CHUNKS). */
  frameIds: string[];
  transfer?: LocalText;
}

export const AUDIENCE_LABELS: Record<ExplainAudience, string> = {
  guest: 'Misafire (du/ihr)',
  manager: 'Şefine (du)',
  colleague: 'Meslektaşına (du)',
  friend: 'Bir arkadaşına (du)',
  interviewer: PRACTICE_COPY.interviewer.tr,
};

export const EXPLAIN_TASKS: ExplainTask[] = [

  {
    id: 'ex-hot-water',
    title: '902 numaralı odada sıcak su yok',
    situation: 'Bir aile resepsiyona geliyor: odalarında iki saattir sıcak su yok. Onlara durumu anlat.',
    audience: 'guest',
    points: [
      'Ne olduğunu kabul et ve özür dile',
      'Nedeni: kazanda teknik arıza',
      'Ne yapılıyor: teknik ekip çalışıyor, akşama kadar düzelmesi bekleniyor',
      'Bu arada çözüm: spa duşları ya da başka bir oda',
    ],
    frameIds: ['fn-explain-problem-01', 'fn-apologize-02', 'fn-offer-solution-01'],
  },
  {
    id: 'ex-overbooking',
    title: 'Çift rezervasyon (overbooking)',
    situation: 'Şefine telefonda anlat: aynı oda iki aileye verilmiş, bir aile lobide bekliyor.',
    audience: 'manager',
    points: [
      'Ne oldu: aynı oda iki rezervasyona düştü',
      'Şu anki durum: bir aile lobide bekliyor',
      'Senin önerin: daha büyük odaya yükseltme ya da başka çözüm',
      'Senden ne istiyorsun: şefin kararı/onayı',
    ],
    frameIds: ['fn-explain-problem-03', 'fn-give-reason-02', 'fn-escalate-03'],
  },
  {
    id: 'ex-kidsclub',
    title: 'Çocuk kulübü nasıl işliyor',
    situation: 'Yeni gelen bir aileye çocuk kulübünün nasıl işlediğini anlat.',
    audience: 'guest',
    points: [
      'Kayıt: resepsiyonda ya da kulüpte',
      'Yaş grupları ve program (haftalık programda)',
      'Bırakma ve alma kuralı',
      'Soruları olursa nereye gelebilecekleri',
    ],
    frameIds: ['rc-explain-01', 'rc-explain-02', 'rc-explain-08'],
  },
  {
    id: 'ex-late-checkout',
    title: 'Geç çıkış bugün mümkün değil',
    situation: 'Bir misafir saat 14’e kadar kalmak istiyor. Neden olmadığını açıkla ve alternatif sun.',
    audience: 'guest',
    points: [
      'Anlayış göster',
      'Neden: otel dolu, yeni misafirler öğleden sonra geliyor',
      'Alternatif: bavulları bırakma, spa/duş kullanımı',
      'Kısa özet ve kibar kapanış',
    ],
    frameIds: ['fn-decline-politely-02', 'fn-give-reason-03', 'fn-summarize-02'],
  },
  {
    id: 'ex-handover',
    title: 'Vardiya devri',
    situation: 'Akşam vardiyasındaki meslektaşına günün üç önemli konusunu devret.',
    audience: 'colleague',
    points: [
      '214: bebek yatağı hâlâ bekleniyor',
      '305: aile gürültüden şikâyet etti, oda değişikliği teklif edildi',
      'Yarın saat 6: havalimanı taksisi',
      'Acil bir şey olursa seni arayabileceği',
    ],
    frameIds: ['fn-handover-01', 'fn-handover-03', 'fn-summarize-04'],
  },
  {
    id: 'ex-bill-dispute',
    title: 'Faturada hata',
    situation: 'Bir misafir akşam yemeğinin faturada iki kez yazıldığını söylüyor. Haklı. Durumu ve çözümü anlat.',
    audience: 'guest',
    points: [
      'Hatayı kabul et ve teşekkür et',
      'Nasıl olduğunu kısaca açıkla',
      'Düzeltme: yeni fatura, fark iadesi',
      'Tekrar olmaması için ne yapacağın',
    ],
    frameIds: ['fn-apologize-04', 'rc-explain-01', 'fn-offer-solution-03'],
  },
  {
    id: 'ex-lost-item',
    title: 'Kayıp eşya süreci',
    situation: 'Çıkış yapmış bir misafir telefonda arıyor: odada bir oyuncak unutmuşlar. Süreci anlat.',
    audience: 'guest',
    points: [
      'Hangi bilgilere ihtiyacın var (oda, eşya, tarif)',
      'Kat hizmetleri kontrol edecek',
      'Bulunursa ne olacak (posta ile gönderim)',
      'Ne zaman ve nasıl geri döneceğin',
    ],
    frameIds: ['rc-explain-01', 'rc-explain-04', 'rc-complaint-07'],
  },
  {
    id: 'ex-my-path',
    title: 'Kendi yolun (C1 köprüsü)',
    situation: 'Bir arkadaşına neden üniversiteyi bırakıp Avusturya’da otelde çalıştığını anlat.',
    audience: 'friend',
    points: ['Önceki durum (Almanya, Kıbrıs, üniversite)', 'Kararın nedenleri', 'Şu anki işin ve sevdiğin/zorlandığın yanlar', 'Gelecek planın'],
    frameIds: ['fn-give-reason-02', 'fn-contrast-04', 'fn-summarize-04'],
  },
  ...REAL_LIFE_SCENARIOS.map((s) => ({
    id: s.id, title: s.title.tr, situation: s.brief.tr, audience: s.role,
    points: s.points.map((p) => p.tr), frameIds: s.frames, transfer: s.transfer,
  })),
];
