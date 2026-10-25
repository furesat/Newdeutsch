import type { TopicExtras } from './types';

// B2 and C1 enrichment: more examples, a longer practice set and related topics.
// The course has no B2/C1 modules; some topics link to B1 modules where their basics are taught.
export const B2_C1_EXTRAS: Record<string, TopicExtras> = {
  'adjektive-vollstaendig': {
    examples: [['Bei schönem Wetter sitzen wir draußen.', 'Hava güzel olunca dışarıda oturuyoruz.'], ['Trotz des starken Regens fuhren wir los.', 'Şiddetli yağmura rağmen yola çıktık.']],
    checks: [
      { prompt: 'mit ___ Freunden (alt, artikelsiz, Dativ çoğul)', options: ['alten', 'alte', 'alter'], answer: 'alten', explanation: 'Artikelsiz Dativ çoğul: -en → mit alten Freunden.' },
      { prompt: 'Ich trinke gern ___ Wein. (rot, artikelsiz, Akkusativ)', options: ['roten', 'roter', 'rotes'], answer: 'roten', explanation: 'Artikelsiz eril Akkusativ: -en → roten Wein.' },
      { prompt: 'alle ___ Kinder (klein)', options: ['kleinen', 'kleine', 'kleiner'], answer: 'kleinen', explanation: 'alle belirli artikel gibi davranır: alle kleinen Kinder.' },
    ],
    related: ['adjektivdeklination', 'partizipien-attribute', 'erweiterte-attribute'],
  },
  zustandspassiv: {
    examples: [['Das Geschäft ist sonntags geschlossen.', 'Dükkân pazar günleri kapalı.'], ['Der Antrag ist schon genehmigt worden.', 'Başvuru çoktan onaylandı.']],
    checks: [
      { prompt: 'Sonuç/durum: Die Tür ___ geöffnet. (açık duruyor)', options: ['ist', 'wird', 'wurde'], answer: 'ist', explanation: 'Zustandspassiv: sein + Partizip II, ortaya çıkan durum.' },
      { prompt: 'Perfekt Passiv: Das Haus ist renoviert ___.', options: ['worden', 'geworden', 'werden'], answer: 'worden', explanation: 'Passiv Perfekt’te geworden değil worden kullanılır.' },
      { prompt: 'Das Formular muss ausgefüllt ___. (modal + işlem)', options: ['werden', 'sein', 'worden'], answer: 'werden', explanation: 'Modal + Vorgangspassiv: Partizip II + werden.' },
    ],
    related: ['passiv', 'passiversatz'],
  },
  passiversatz: {
    examples: [['Das Fenster lässt sich nicht öffnen.', 'Pencere açılamıyor.'], ['Die Aufgabe ist bis Freitag zu erledigen.', 'Görev cumaya kadar tamamlanmalı.']],
    checks: [
      { prompt: 'Das Wasser ist trinkbar. ≈', options: ['Man kann das Wasser trinken.', 'Man muss das Wasser trinken.', 'Das Wasser wird getrunken.'], answer: 'Man kann das Wasser trinken.', explanation: '-bar = yapılabilir (können + Passiv).' },
      { prompt: 'Der Text ist leicht zu verstehen. ≈', options: ['Man kann den Text leicht verstehen.', 'Man muss den Text verstehen.', 'Der Text versteht sich.'], answer: 'Man kann den Text leicht verstehen.', explanation: 'sein + zu bağlama göre olanak veya zorunluluk; burada olanak.' },
      { prompt: 'Das Problem ___ sich leicht lösen.', options: ['lässt', 'ist', 'wird'], answer: 'lässt', explanation: 'sich lassen + mastar = -ebilir (edilgen anlam).' },
    ],
    related: ['passiv', 'zustandspassiv'],
    modules: ['b1-m10'],
  },
  'konjunktiv-eins': {
    examples: [['Der Minister sagte, er habe keine Zeit.', 'Bakan vakti olmadığını söyledi.'], ['Sie berichtet, das Projekt sei erfolgreich.', 'Projenin başarılı olduğunu bildiriyor.']],
    checks: [
      { prompt: 'Er sagt, er ___ morgen. (kommen, Konjunktiv I)', options: ['komme', 'kommt', 'käme'], answer: 'komme', explanation: 'Konjunktiv I, er: kök + -e → komme.' },
      { prompt: 'Die Gäste sagen, sie ___ keine Zeit. (haben)', options: ['hätten', 'haben', 'habe'], answer: 'hätten', explanation: 'sie haben (Konj. I) indikativle aynı → Konjunktiv II’ye geçilir: hätten.' },
      { prompt: 'Er sagt, er ___ Arzt. (sein)', options: ['sei', 'ist', 'wäre'], answer: 'sei', explanation: 'sein’in Konjunktiv I biçimi: er sei.' },
    ],
    related: ['indirekte-rede-zeit', 'konjunktiv-zwei'],
  },
  'konjunktiv-zwei-vergangenheit': {
    examples: [['Hätte ich das gewusst, wäre ich gekommen.', 'Bunu bilseydim gelirdim.'], ['Du hättest mich anrufen sollen.', 'Beni araman gerekirdi.']],
    checks: [
      { prompt: 'Wenn ich Zeit gehabt ___, hätte ich dir geholfen.', options: ['hätte', 'wäre', 'habe'], answer: 'hätte', explanation: 'haben + Partizip II → hätte … gehabt.' },
      { prompt: 'Ich wäre gern mitgekommen. Ne anlatır?', options: ['Gelmedim, ama gelmek isterdim.', 'Geldim ve memnunum.', 'Yarın gelmek istiyorum.'], answer: 'Gelmedim, ama gelmek isterdim.', explanation: 'Geçmişte gerçekleşmemiş bir istek.' },
      { prompt: 'Du hättest früher kommen ___.', options: ['sollen', 'gesollt', 'sollst'], answer: 'sollen', explanation: 'Modal + mastar: çift mastar → hättest … kommen sollen.' },
    ],
    related: ['konjunktiv-zwei', 'irreale-kondition-vergleich', 'verbalkomplex-ersatzinfinitiv'],
    modules: ['b1-m07'],
  },
  'subjektive-modalverben': {
    examples: [['Sie dürfte schon zu Hause sein.', 'Muhtemelen çoktan evdedir.'], ['Er soll sehr reich sein.', 'Çok zengin olduğu söyleniyor.']],
    checks: [
      { prompt: '“Er soll krank sein.” ne demek?', options: ['Hasta olduğu söyleniyor.', 'Hasta olmalı (görevi).', 'Hasta olacak.'], answer: 'Hasta olduğu söyleniyor.', explanation: 'Öznel sollen: başkasından duyulan iddia.' },
      { prompt: 'Neredeyse emin tahmin: Das ___ der Briefträger sein.', options: ['muss', 'kann', 'soll'], answer: 'muss', explanation: 'müssen öznel kullanımda güçlü tahmin bildirir.' },
      { prompt: '“Er will alles gewusst haben.” ne demek?', options: ['Her şeyi bildiğini iddia ediyor.', 'Her şeyi bilmek istiyor.', 'Her şeyi bilecek.'], answer: 'Her şeyi bildiğini iddia ediyor.', explanation: 'Öznel wollen: kişinin kendisi hakkındaki iddiası.' },
    ],
    related: ['futur-zwei', '3.11', 'futur-eins'],
  },
  'partizipien-attribute': {
    examples: [['Die steigenden Preise machen vielen Sorgen.', 'Artan fiyatlar birçok kişiyi endişelendiriyor.'], ['Das reparierte Fahrrad steht im Hof.', 'Tamir edilmiş bisiklet avluda duruyor.']],
    checks: [
      { prompt: 'das ___ Kind (schlafen; uyuyan)', options: ['schlafende', 'geschlafene', 'schlafen'], answer: 'schlafende', explanation: 'Süren eylem: Partizip I (mastar + d) + sıfat eki.' },
      { prompt: 'die ___ Rechnung (bezahlen; ödenmiş)', options: ['bezahlte', 'bezahlende', 'bezahlt'], answer: 'bezahlte', explanation: 'Tamamlanmış/edilgen: Partizip II + sıfat eki.' },
      { prompt: 'kommende Woche ne demek?', options: ['gelecek hafta', 'geçen hafta', 'bu hafta'], answer: 'gelecek hafta', explanation: 'kommend = gelen → gelecek hafta.' },
    ],
    related: ['erweiterte-attribute', 'adjektive-vollstaendig'],
    modules: ['b1-m11'],
  },
  nominalisierung: {
    examples: [['Nach dem Essen machen wir einen Spaziergang.', 'Yemekten sonra yürüyüşe çıkıyoruz.'], ['Bei der Ankunft bekommen Sie einen Schlüssel.', 'Varışta bir anahtar alıyorsunuz.']],
    checks: [
      { prompt: '“bevor wir abfahren” → isimli biçim', options: ['vor der Abfahrt', 'nach der Abfahrt', 'bei Abfahren'], answer: 'vor der Abfahrt', explanation: 'bevor → vor + Dativ; abfahren → die Abfahrt.' },
      { prompt: '“obwohl es kalt war” → isimli biçim', options: ['trotz der Kälte', 'wegen der Kälte', 'bei der Kälte'], answer: 'trotz der Kälte', explanation: 'obwohl (karşıtlık) → trotz + Genitiv.' },
      { prompt: '“wenn man das Gerät benutzt” → isimli biçim', options: ['bei der Benutzung des Geräts', 'nach dem Gerät', 'wegen Benutzen'], answer: 'bei der Benutzung des Geräts', explanation: 'wenn (sırasında) → bei; benutzen → die Benutzung.' },
    ],
    related: ['nominalstil-funktionsverbgefuege', 'genitivpraepositionen'],
  },
  'konsekutiv-modal-vergleich': {
    examples: [['Er sprach so leise, dass niemand ihn verstand.', 'O kadar alçak sesle konuştu ki kimse onu anlamadı.'], ['Sie tut so, als ob sie nichts wüsste.', 'Hiçbir şey bilmiyormuş gibi davranıyor.']],
    checks: [
      { prompt: 'Man lernt eine Sprache, ___ man sie jeden Tag benutzt.', options: ['indem', 'sodass', 'als ob'], answer: 'indem', explanation: 'Yöntem (nasıl?): indem = …arak.' },
      { prompt: 'Er ging weg, ___ jemand es merkte. (kimse fark etmeden)', options: ['ohne dass', 'indem', 'sodass'], answer: 'ohne dass', explanation: 'Özne farklı ve beklenen şey olmuyor: ohne dass (kimse fark etmeden).' },
      { prompt: 'Er tut so, als ob er krank ___.', options: ['wäre', 'ist', 'sei gewesen'], answer: 'wäre', explanation: 'als ob genellikle Konjunktiv II ile: wäre.' },
    ],
    related: ['paarige-konnektoren', 'irreale-kondition-vergleich', 'zweck-und-begleitung'],
    modules: ['b1-m12'],
  },
  genitivpraepositionen: {
    examples: [['Wegen des Streiks fällt der Zug aus.', 'Grev nedeniyle tren iptal.'], ['Innerhalb eines Monats müssen Sie zahlen.', 'Bir ay içinde ödemeniz gerekiyor.']],
    checks: [
      { prompt: '___ der Pause darf man nicht telefonieren. (süresince)', options: ['Während', 'Trotz', 'Wegen'], answer: 'Während', explanation: 'Zaman aralığı: während + Genitiv.' },
      { prompt: 'Aufgrund ___ Verspätung … (die Verspätung)', options: ['der', 'die', 'dem'], answer: 'der', explanation: 'aufgrund + Genitiv; dişil: der Verspätung.' },
      { prompt: 'Trotz ___ Regens (der Regen)', options: ['des', 'dem', 'den'], answer: 'des', explanation: 'trotz + Genitiv; eril: des Regens.' },
    ],
    related: ['genitiv', 'nominalisierung', 'konzessiv-konditional'],
    modules: ['b1-m05', 'b1-m10'],
  },
  'futur-zwei': {
    examples: [['Bis Juni werde ich die Prüfung bestanden haben.', 'Hazirana kadar sınavı geçmiş olacağım.'], ['Er wird den Bus verpasst haben.', 'Herhalde otobüsü kaçırmıştır.']],
    checks: [
      { prompt: 'Bis morgen werden wir angekommen ___.', options: ['sein', 'haben', 'werden'], answer: 'sein', explanation: 'ankommen sein ile: werden … angekommen sein.' },
      { prompt: '“Sie wird es vergessen haben.” ne anlatır?', options: ['Geçmişe yönelik tahmin', 'Gelecekte bir plan', 'Bir emir'], answer: 'Geçmişe yönelik tahmin', explanation: 'Futur II çoğu zaman geçmiş hakkında tahmin bildirir.' },
      { prompt: 'Futur II yapısı hangisi?', options: ['werden + Partizip II + haben/sein', 'werden + mastar', 'haben + Partizip II'], answer: 'werden + Partizip II + haben/sein', explanation: 'werden (çekimli) … Partizip II + haben/sein (mastar).' },
    ],
    related: ['futur-eins', 'subjektive-modalverben'],
  },
  'satzklammer-felder': {
    examples: [['Gestern hat mir mein Kollege im Büro sehr geholfen.', 'Dün iş arkadaşım ofiste bana çok yardım etti.'], ['Weil er krank war, konnte er nicht kommen.', 'Hasta olduğu için gelemedi.']],
    checks: [
      { prompt: '“Morgen will ich früh aufstehen.” — sağ cümle köşeli parantezi (rechte Klammer)?', options: ['aufstehen', 'will', 'Morgen'], answer: 'aufstehen', explanation: 'Sol parantez çekimli fiil (will), sağ parantez fiilin kalan kısmı (aufstehen).' },
      { prompt: 'Ön alanda (Vorfeld) kaç öge durabilir?', options: ['bir', 'iki', 'sınırsız'], answer: 'bir', explanation: 'Ana cümlede çekimli fiilden önce yalnız bir öge (bir constituent) bulunur.' },
      { prompt: 'Nachfeld’e hangisi kolayca taşınabilir?', options: ['Ich habe angerufen, weil ich Fragen hatte.', 'Ich habe weil angerufen.', 'Ich angerufen habe.'], answer: 'Ich habe angerufen, weil ich Fragen hatte.', explanation: 'Yan cümleler sıklıkla sağ parantezden sonra, Nachfeld’de durur.' },
    ],
    related: ['3.9', 'verbalkomplex-ersatzinfinitiv', 'kohaesion-register'],
  },
  'verbalkomplex-ersatzinfinitiv': {
    examples: [['Ich habe nicht kommen können.', 'Gelemedim.'], ['…, weil sie das Auto hat reparieren lassen.', '…, çünkü arabayı tamir ettirdi.']],
    checks: [
      { prompt: 'Er hat gestern arbeiten ___. (müssen)', options: ['müssen', 'gemusst', 'musste'], answer: 'müssen', explanation: 'Mastarla birlikte modal Perfekt’te mastar olarak kalır (Ersatzinfinitiv).' },
      { prompt: 'Yan cümle, Perfekt: …, dass er nicht ___ kommen können.', options: ['hat', 'haben', 'hatte'], answer: 'hat', explanation: 'Ersatzinfinitiv’de yardımcı fiil fiil grubunun başına geçer: hat kommen können.' },
      { prompt: 'Ich habe das Fahrrad reparieren ___.', options: ['lassen', 'gelassen', 'lasse'], answer: 'lassen', explanation: 'lassen + mastar: Perfekt’te de lassen (çift mastar).' },
    ],
    related: ['satzklammer-felder', 'konjunktiv-zwei-vergangenheit', '3.11'],
    modules: ['b1-m10'],
  },
  'erweiterte-attribute': {
    examples: [['der seit Jahren leer stehende Laden', 'yıllardır boş duran dükkân'], ['die von der Stadt geplante Brücke', 'belediyenin planladığı köprü']],
    checks: [
      { prompt: '“der gestern gekaufte Tisch” = ?', options: ['der Tisch, der gestern gekauft wurde', 'der Tisch, der gestern kauft', 'der Tisch, der gekauft wird'], answer: 'der Tisch, der gestern gekauft wurde', explanation: 'Partizip II genişletilmiş sıfat = ilgi cümlesinin kısaltması.' },
      { prompt: '“die zu zahlende Gebühr” = ?', options: ['ödenmesi gereken ücret', 'ödenmiş ücret', 'ödeyen ücret'], answer: 'ödenmesi gereken ücret', explanation: 'zu + Partizip I (Gerundiv) = yapılması gereken.' },
      { prompt: 'der in Wien ___ Künstler (leben; yaşayan)', options: ['lebende', 'gelebte', 'lebend'], answer: 'lebende', explanation: 'Partizip I + sıfat eki: der in Wien lebende Künstler.' },
    ],
    related: ['partizipien-attribute', 'nominalstil-funktionsverbgefuege', 'relativsaetze-erweitert'],
  },
  'nominalstil-funktionsverbgefuege': {
    examples: [['Wir müssen eine Lösung finden.', 'Bir çözüm bulmamız gerekiyor.'], ['Der Plan wurde zur Diskussion gestellt.', 'Plan tartışmaya açıldı.']],
    checks: [
      { prompt: 'eine Frage ___ (soru sormak)', options: ['stellen', 'machen', 'geben'], answer: 'stellen', explanation: 'Sabit kalıp: eine Frage stellen.' },
      { prompt: 'in Kraft ___ (yürürlüğe girmek)', options: ['treten', 'gehen', 'kommen'], answer: 'treten', explanation: 'Sabit kalıp: in Kraft treten.' },
      { prompt: 'zur Verfügung ___ (hazır bulundurmak / sunmak)', options: ['stellen', 'legen', 'setzen'], answer: 'stellen', explanation: 'etwas zur Verfügung stellen.' },
    ],
    related: ['nominalisierung', 'kohaesion-register', 'erweiterte-attribute'],
  },
  'negation-fokus-partikeln': {
    examples: [['Komm doch mal vorbei!', 'Bir uğrasana!'], ['Das ist ja interessant!', 'Bu gerçekten ilginçmiş!']],
    checks: [
      { prompt: '“Ich habe nicht das Buch gelesen, sondern den Artikel.” — nicht neyi olumsuzlar?', options: ['das Buch', 'lesen eylemini', 'ich'], answer: 'das Buch', explanation: 'nicht odaklanan ögenin önünde durur; sondern düzeltmeyi verir.' },
      { prompt: '“Wo wohnst du denn?” — denn ne katar?', options: ['İlgili/merak eden soru tonu', 'Çünkü anlamı', 'Olumsuzluk'], answer: 'İlgili/merak eden soru tonu', explanation: 'Soruda denn bir modal partikeldir; çünkü anlamı taşımaz.' },
      { prompt: '“Das habe ich dir doch gesagt!” — doch ne bildirir?', options: ['Karşıdakinin bunu bilmesi gerektiği', 'Bir soru', 'Gelecek zaman'], answer: 'Karşıdakinin bunu bilmesi gerektiği', explanation: 'doch: bilinen/söylenmiş bir şeye hafif sitemle işaret.' },
    ],
    related: ['3.8', 'kohaesion-register'],
  },
  'kohaesion-register': {
    examples: [['Zunächst … Anschließend … Abschließend …', 'Önce … Ardından … Son olarak …'], ['Dies zeigt, dass …', 'Bu, … olduğunu gösteriyor.']],
    checks: [
      { prompt: 'Resmî bir e-postada en uygun kapanış?', options: ['Mit freundlichen Grüßen', 'Tschüss', 'Bis dann'], answer: 'Mit freundlichen Grüßen', explanation: 'Resmî register: Mit freundlichen Grüßen.' },
      { prompt: 'Karşıtlık bildiren bağlantı sözcüğü?', options: ['hingegen', 'folglich', 'außerdem'], answer: 'hingegen', explanation: 'hingegen = buna karşılık; folglich sonuç, außerdem ekleme.' },
      { prompt: '“Der Bericht … Er zeigt …” — Er neye bağlanır?', options: ['der Bericht', 'okuyucu', 'yazar'], answer: 'der Bericht', explanation: 'Zamir önceki eril isme gönderme yaparak metni bağlar.' },
    ],
    related: ['satzklammer-felder', 'nominalstil-funktionsverbgefuege', 'negation-fokus-partikeln'],
  },
  'indirekte-rede-zeit': {
    examples: [['Sie sagte, sie habe den Brief schon geschrieben.', 'Mektubu çoktan yazdığını söyledi.'], ['Er erklärte, er werde später kommen.', 'Daha sonra geleceğini açıkladı.']],
    checks: [
      { prompt: 'Doğrudan: „Ich bin gestern gekommen.“ → Er sagt, er ___ gestern gekommen.', options: ['sei', 'ist', 'wäre gewesen'], answer: 'sei', explanation: 'Geçmiş dolaylı anlatım: Konjunktiv I yardımcı fiil + Partizip II → sei gekommen.' },
      { prompt: 'Doğrudan: „Ich werde anrufen.“ → Sie sagt, sie ___ anrufen.', options: ['werde', 'würde', 'wird'], answer: 'werde', explanation: 'Gelecek: werde + mastar (Konjunktiv I).' },
      { prompt: 'Doğrudan: „Wir haben Zeit.“ → Die Kollegen sagen, sie ___ Zeit.', options: ['hätten', 'haben', 'habe'], answer: 'hätten', explanation: 'Konjunktiv I indikatifle aynıysa Konjunktiv II kullanılır: hätten.' },
    ],
    related: ['konjunktiv-eins', 'zustandspassiv'],
  },
  'irreale-kondition-vergleich': {
    examples: [['Wäre ich an deiner Stelle, würde ich warten.', 'Senin yerinde olsam beklerdim.'], ['Er läuft, als wäre er auf der Flucht.', 'Kaçıyormuş gibi koşuyor.']],
    checks: [
      { prompt: '“Wenn ich das gewusst hätte” → wenn’siz biçim', options: ['Hätte ich das gewusst', 'Ich hätte das gewusst', 'Gewusst hätte ich das'], answer: 'Hätte ich das gewusst', explanation: 'wenn düşerse çekimli fiil başa geçer: Hätte ich das gewusst, …' },
      { prompt: 'Er tut so, als ___ er der Chef. (als + fiil)', options: ['wäre', 'ob wäre', 'ist'], answer: 'wäre', explanation: 'als ob yerine yalnız als kullanılırsa fiil hemen gelir: als wäre er …' },
      { prompt: 'Sie sieht aus, als ob sie nicht geschlafen ___.', options: ['hätte', 'hat', 'wäre'], answer: 'hätte', explanation: 'als ob + Konjunktiv II (geçmiş): hätte … geschlafen.' },
    ],
    related: ['konjunktiv-zwei-vergangenheit', 'konsekutiv-modal-vergleich', 'konjunktiv-zwei'],
  },
};
