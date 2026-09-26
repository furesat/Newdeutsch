// Shadow & Rebuild model metinleri (SPEAKING_LAB_SPEC §5.4): ~20 sn'lik doğal konuşma.
// Dinle → eşzamanlı tekrar (shadow) → metin kapanır → aynı fikri kendi cümlenle kur.
// Hitap du/ihr; saat/oda bilgileri yalnızca dil örneğidir.
export interface ShadowText {
  id: string;
  title: string;
  de: string;
  tr: string;
  en: string;
  /** Yeniden kurarken aktarılması gereken ana fikirler (TR). */
  keyIdeas: string[];
}

export const SHADOW_TEXTS: ShadowText[] = [
  {
    id: 'sh-welcome',
    title: 'Aileyi karşılama',
    de: 'Herzlich willkommen bei uns! Euer Zimmer ist im zweiten Stock, der Lift ist gleich hier links. Frühstück gibt es von sieben bis zehn im Restaurant. Der Kinderclub startet morgen um neun, anmelden könnt ihr euch direkt hier bei mir. Wenn ihr etwas braucht, ruft einfach an.',
    tr: 'Hoş geldiniz! Odanız ikinci katta, asansör hemen solda. Kahvaltı yediden ona kadar restoranda. Çocuk kulübü yarın dokuzda başlıyor, kaydı doğrudan bende yaptırabilirsiniz. Bir şeye ihtiyacınız olursa aramanız yeterli.',
    en: 'Welcome! Your room is on the second floor, the lift is right here on the left. Breakfast is from seven to ten in the restaurant. The kids’ club starts tomorrow at nine, and you can sign up right here with me. If you need anything, just call.',
    keyIdeas: ['Oda ikinci katta, asansör solda', 'Kahvaltı 7–10 restoranda', 'Çocuk kulübü yarın 9’da, kayıt resepsiyonda', 'İhtiyaç olursa arayabilirler'],
  },
  {
    id: 'sh-noise-complaint',
    title: 'Gürültü şikâyetine cevap',
    de: 'Danke, dass du mir das sagst. Es tut mir wirklich leid, dass es in der Nacht so laut war. Ich habe schon mit den Nachbarn gesprochen. Wenn du möchtest, kann ich dir heute ein ruhigeres Zimmer auf der Gartenseite geben. Sag mir einfach Bescheid.',
    tr: 'Bunu söylediğin için teşekkürler. Gece o kadar gürültülü olduğu için gerçekten üzgünüm. Komşularla zaten konuştum. İstersen bugün sana bahçe tarafında daha sessiz bir oda verebilirim. Bana haber vermen yeterli.',
    en: 'Thanks for telling me. I’m really sorry it was so loud last night. I’ve already spoken to the neighbours. If you like, I can give you a quieter room on the garden side today. Just let me know.',
    keyIdeas: ['Teşekkür ve özür', 'Komşularla konuşuldu', 'Bahçe tarafında sessiz oda teklifi'],
  },
  {
    id: 'sh-rain-tip',
    title: 'Yağmurlu gün önerisi',
    de: 'Morgen soll es leider den ganzen Tag regnen. Aber keine Sorge, in Salzburg gibt es viel zu tun: Das Haus der Natur ist super für Kinder, und am Nachmittag könnt ihr ins Hallenbad gehen. Ich kann euch auch gern ein paar Museen empfehlen.',
    tr: 'Yarın maalesef bütün gün yağmur yağacakmış. Ama merak etmeyin, Salzburg’da yapacak çok şey var: Haus der Natur çocuklar için harika, öğleden sonra da kapalı havuza gidebilirsiniz. Size birkaç müze de önerebilirim.',
    en: 'Unfortunately it’s supposed to rain all day tomorrow. But don’t worry, there’s lots to do in Salzburg: the Haus der Natur is great for kids, and in the afternoon you can go to the indoor pool. I’m also happy to recommend a few museums.',
    keyIdeas: ['Yarın bütün gün yağmur', 'Haus der Natur çocuklar için iyi', 'Öğleden sonra kapalı havuz', 'Müze önerisi'],
  },
  {
    id: 'sh-handover',
    title: 'Vardiya devri',
    de: 'Kurz zur Übergabe: Heute war es ziemlich ruhig. Zimmer 214 wartet noch auf das Babybett, der Haustechniker bringt es gegen sechs. Die Familie aus 305 reist morgen früh ab und braucht um halb sieben ein Taxi. Sonst ist alles erledigt.',
    tr: 'Devir için kısaca: Bugün oldukça sakindi. 214 hâlâ bebek yatağını bekliyor, teknik görevli altıya doğru getirecek. 305’teki aile yarın sabah ayrılıyor ve altı buçukta taksiye ihtiyacı var. Gerisi tamam.',
    en: 'Quick handover: today was fairly quiet. Room 214 is still waiting for the cot; maintenance will bring it around six. The family in 305 leaves tomorrow morning and needs a taxi at half past six. Everything else is done.',
    keyIdeas: ['Gün sakindi', '214: bebek yatağı altıya doğru', '305: yarın 6:30 taksi', 'Gerisi tamam'],
  },
  {
    id: 'sh-tourism-opinion',
    title: 'Görüş bildirme (C1 köprüsü)',
    de: 'Ich finde, dass der Tourismus für eine Stadt wie Salzburg Vor- und Nachteile hat. Einerseits bringt er Arbeitsplätze und Geld, andererseits werden die Wohnungen für Einheimische immer teurer. Deshalb braucht es meiner Meinung nach klare Regeln, zum Beispiel für Ferienwohnungen.',
    tr: 'Bence turizmin Salzburg gibi bir şehir için avantajları ve dezavantajları var. Bir yandan iş ve para getiriyor, öte yandan yerliler için evler giderek pahalılaşıyor. Bu yüzden bence net kurallar gerekiyor, örneğin tatil evleri için.',
    en: 'I think tourism has advantages and disadvantages for a city like Salzburg. On the one hand it brings jobs and money; on the other, flats are becoming ever more expensive for locals. That’s why, in my opinion, clear rules are needed, for example for holiday flats.',
    keyIdeas: ['Turizmin artı ve eksileri var', 'Artı: iş ve para', 'Eksi: yerliler için pahalı konut', 'Görüş: net kurallar (ör. tatil evleri)'],
  },
  {
    id: 'sh-bill',
    title: 'Faturayı açıklama',
    de: 'Die Rechnung setzt sich aus drei Teilen zusammen: dem Zimmerpreis, der Halbpension und der Ortstaxe. Die Ortstaxe zahlt man pro Person und Nacht an die Gemeinde. Getränke aus der Bar kommen extra dazu. Wenn etwas nicht stimmt, schauen wir uns das gern gemeinsam an.',
    tr: 'Fatura üç kısımdan oluşuyor: oda fiyatı, yarım pansiyon ve Ortstaxe. Ortstaxe kişi ve gece başına belediyeye ödenir. Bardan içecekler ayrıca eklenir. Bir şey yanlışsa memnuniyetle birlikte bakarız.',
    en: 'The bill has three parts: the room rate, half board and the local tourist tax. The tourist tax is paid to the municipality per person and night. Drinks from the bar are added separately. If something isn’t right, we’re happy to go through it together.',
    keyIdeas: ['Üç kısım: oda, yarım pansiyon, Ortstaxe', 'Ortstaxe: kişi/gece başına belediyeye', 'Bar içecekleri ayrıca', 'Hata varsa birlikte bakılır'],
  },
];
