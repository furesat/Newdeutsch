import type { TopicExtras } from './types';

// A1 enrichment: more examples, a longer practice set, related topics and the course modules
// where the topic is practised. Answers are literal text, never display positions.
export const A1_EXTRAS: Record<string, TopicExtras> = {
  '3.1': {
    examples: [['Wir wohnen in Graz. Und ihr?', 'Biz Graz’da oturuyoruz. Ya siz?'], ['Das ist Lena. Sie kommt aus Linz.', 'Bu Lena. Linz’den geliyor.']],
    checks: [
      { prompt: 'Lena und ich, ___ lernen Deutsch.', options: ['wir', 'ihr', 'sie'], answer: 'wir', explanation: '“Lena ve ben” konuşanı da içerir: wir.' },
      { prompt: 'Tom und Anna, woher kommt ___? (iki arkadaşa samimi soru)', options: ['ihr', 'du', 'Sie'], answer: 'ihr', explanation: 'Birden fazla kişiye samimi hitap: ihr. Fiil -t alır: kommt.' },
      { prompt: 'Das ist Jonas. ___ ist Lehrer.', options: ['Er', 'Sie', 'Es'], answer: 'Er', explanation: 'Jonas tek bir erkek kişi: er.' },
    ],
    related: ['3.2', '3.3', '3.24'],
    modules: ['m01'],
  },
  '3.2': {
    examples: [['Wir spielen am Samstag Fußball.', 'Cumartesi futbol oynuyoruz.'], ['Arbeitest du heute?', 'Bugün çalışıyor musun?']],
    checks: [
      { prompt: 'Ihr ___ in Wien. (wohnen)', options: ['wohnt', 'wohnen', 'wohnst'], answer: 'wohnt', explanation: 'ihr → kök + -t: ihr wohnt.' },
      { prompt: 'Er ___ jeden Tag. (arbeiten)', options: ['arbeitet', 'arbeit', 'arbeiten'], answer: 'arbeitet', explanation: 'Kök -t/-d ile bitince araya -e- girer: er arbeitet.' },
      { prompt: 'Wir ___ Deutsch. (lernen)', options: ['lernen', 'lernt', 'lerne'], answer: 'lernen', explanation: 'wir biçimi mastarla aynıdır: wir lernen.' },
    ],
    related: ['3.1', '3.4', '3.3'],
    modules: ['m01', 'm10'],
  },
  '3.3': {
    examples: [['Bist du müde? – Nein, ich habe Durst.', 'Yorgun musun? – Hayır, susadım.'], ['Wir sind Kollegen und haben heute frei.', 'Biz iş arkadaşıyız ve bugün izinliyiz.']],
    checks: [
      { prompt: 'Du ___ sehr nett.', options: ['bist', 'hast', 'ist'], answer: 'bist', explanation: 'Durum/özellik → sein; du → bist.' },
      { prompt: 'Sie (o, kadın) ___ zwei Kinder.', options: ['hat', 'ist', 'habt'], answer: 'hat', explanation: 'Sahiplik → haben; sie (tekil) → hat.' },
      { prompt: 'Wir ___ aus der Türkei.', options: ['sind', 'haben', 'seid'], answer: 'sind', explanation: 'Köken: sein; wir → sind (seid = ihr).' },
    ],
    related: ['3.25', '3.2', '3.18'],
    modules: ['m02', 'm03'],
  },
  '3.4': {
    examples: [['Du fährst zu schnell!', 'Çok hızlı sürüyorsun!'], ['Sie spricht drei Sprachen.', 'O üç dil konuşuyor.']],
    checks: [
      { prompt: 'Du ___ gern Pizza. (essen)', options: ['isst', 'esst', 'essen'], answer: 'isst', explanation: 'essen: e → i; du isst (ss + t birleşir).' },
      { prompt: 'Er ___ den Bus. (nehmen)', options: ['nimmt', 'nehmt', 'nehmet'], answer: 'nimmt', explanation: 'nehmen düzensizdir: er nimmt.' },
      { prompt: 'Wir ___ nach Graz. (fahren)', options: ['fahren', 'fähren', 'fährt'], answer: 'fahren', explanation: 'Ses değişimi yalnızca du ve er/sie/es biçiminde: wir fahren.' },
    ],
    related: ['3.2', '3.11'],
    modules: ['m09'],
  },
  '3.5': {
    examples: [['Die Lampe ist neu, der Tisch ist alt.', 'Lamba yeni, masa eski.'], ['Das ist ein Hotel, kein Hostel.', 'Bu bir otel, hostel değil.']],
    checks: [
      { prompt: '___ Zeitung liegt auf dem Tisch. (die Zeitung)', options: ['Die', 'Der', 'Das'], answer: 'Die', explanation: '-ung ile biten isimler dişildir: die Zeitung.' },
      { prompt: 'Das ist ___ Tisch. (bir masa)', options: ['ein', 'eine', 'einen'], answer: 'ein', explanation: 'der Tisch, Nominativ: ein Tisch.' },
      { prompt: 'Hangi isim kesinlikle nötrdür (das)?', options: ['Brötchen', 'Zeitung', 'Löffel'], answer: 'Brötchen', explanation: '-chen (ve -lein) küçültme ekleri ismi nötr yapar: das Brötchen.' },
    ],
    related: ['3.6', '3.7', '3.14'],
    modules: ['m03', 'm05'],
  },
  '3.6': {
    examples: [['Ich habe zwei Brüder und eine Schwester.', 'İki erkek kardeşim ve bir kız kardeşim var.'], ['Die Kinder spielen im Garten.', 'Çocuklar bahçede oynuyor.']],
    checks: [
      { prompt: 'das Auto → die ___', options: ['Autos', 'Autoen', 'Auto'], answer: 'Autos', explanation: '-o ile biten yabancı kökenli isimler çoğunlukla -s alır: die Autos.' },
      { prompt: 'die Frau → die ___', options: ['Frauen', 'Fraus', 'Fräue'], answer: 'Frauen', explanation: 'Dişil isimlerin çoğu -(e)n alır: die Frauen.' },
      { prompt: 'Çoğul isimlerin Nominativ artikeli hangisidir?', options: ['die', 'der', 'das'], answer: 'die', explanation: 'Her cinsiyette çoğul Nominativ: die.' },
    ],
    related: ['3.5', '3.22'],
    modules: ['m11'],
  },
  '3.7': {
    examples: [['Ich trinke einen Kaffee und esse ein Brot.', 'Bir kahve içiyorum ve bir ekmek yiyorum.'], ['Der Hund sieht den Mann.', 'Köpek adamı görüyor.']],
    checks: [
      { prompt: 'Ich kaufe ___ Tisch. (bir masa)', options: ['einen', 'ein', 'einem'], answer: 'einen', explanation: 'kaufen Akkusativ ister; eril ein → einen.' },
      { prompt: 'Wir brauchen ___ Lampe. (bir lamba)', options: ['eine', 'einen', 'einer'], answer: 'eine', explanation: 'Dişil Akkusativ değişmez: eine Lampe.' },
      { prompt: '___ Mann kauft das Brot. (özne)', options: ['Der', 'Den', 'Dem'], answer: 'Der', explanation: 'Satın alan kişi özne: Nominativ der.' },
    ],
    related: ['3.15', '3.19', '3.22'],
    modules: ['m05'],
  },
  '3.8': {
    examples: [['Ich habe keine Zeit.', 'Vaktim yok.'], ['Das Essen ist nicht teuer.', 'Yemek pahalı değil.']],
    checks: [
      { prompt: 'Ich trinke ___ Kaffee. (hiç kahve içmem)', options: ['keinen', 'nicht', 'kein'], answer: 'keinen', explanation: 'Artikelsiz/ein’li isim → kein; eril Akkusativ: keinen.' },
      { prompt: 'Er kommt heute ___.', options: ['nicht', 'kein', 'keine'], answer: 'nicht', explanation: 'Fiili olumsuzlarken nicht.' },
      { prompt: 'Das ist ___ Problem.', options: ['kein', 'keine', 'nicht'], answer: 'kein', explanation: 'das Problem nötr, Nominativ: kein Problem.' },
    ],
    related: ['3.7', '3.9'],
    modules: ['m03'],
  },
  '3.9': {
    examples: [['Morgen fahre ich nach Salzburg.', 'Yarın Salzburg’a gidiyorum.'], ['Um sieben Uhr frühstücken wir.', 'Saat yedide kahvaltı yapıyoruz.']],
    checks: [
      { prompt: '“Bugün Almanca öğreniyorum.” Hangisi doğru?', options: ['Heute lerne ich Deutsch.', 'Heute ich lerne Deutsch.', 'Heute Deutsch ich lerne.'], answer: 'Heute lerne ich Deutsch.', explanation: 'Baştaki öge ne olursa olsun çekimli fiil 2. sırada.' },
      { prompt: '“Lena pazartesi çalışıyor.” (zaman başta) Hangisi doğru?', options: ['Am Montag arbeitet Lena.', 'Am Montag Lena arbeitet.', 'Lena am Montag arbeitet.'], answer: 'Am Montag arbeitet Lena.', explanation: '“Am Montag” bir öge; fiil hemen ardından gelir.' },
      { prompt: 'Evet/hayır sorusunda fiil nerede durur?', options: ['başta', 'ikinci sırada', 'sonda'], answer: 'başta', explanation: 'Kommst du heute? — fiil 1. sırada.' },
    ],
    related: ['3.10', '3.11', '3.12', 'satzklammer-felder'],
    modules: ['m04'],
  },
  '3.10': {
    examples: [['Wann beginnt der Kurs?', 'Kurs ne zaman başlıyor?'], ['Wie viel kostet das?', 'Bu ne kadar?']],
    checks: [
      { prompt: '___ wohnst du? – In Linz.', options: ['Wo', 'Wohin', 'Woher'], answer: 'Wo', explanation: 'Bulunulan yeri soruyorsun: wo (nerede?).' },
      { prompt: '___ fährst du? – Nach Wien.', options: ['Wohin', 'Wo', 'Wann'], answer: 'Wohin', explanation: 'Gidilen yönü soruyorsun: wohin (nereye?).' },
      { prompt: '___ heißt du? – Tom.', options: ['Wie', 'Was', 'Wer'], answer: 'Wie', explanation: 'İsim sorusu kalıbı: Wie heißt du?' },
    ],
    related: ['3.9', 'indirekte-fragen'],
    modules: ['m02'],
  },
  '3.11': {
    examples: [['Kannst du mir helfen?', 'Bana yardım edebilir misin?'], ['Hier darf man nicht rauchen.', 'Burada sigara içilmez.']],
    checks: [
      { prompt: 'Ich ___ heute arbeiten. (zorunluluk)', options: ['muss', 'kann', 'darf'], answer: 'muss', explanation: 'Zorunluluk: müssen → ich muss.' },
      { prompt: '“Doktor olmak istiyor.” Hangisi doğru?', options: ['Er will Arzt werden.', 'Er will werden Arzt.', 'Er wollen Arzt werden.'], answer: 'Er will Arzt werden.', explanation: 'Modal 2. sırada çekimli, asıl fiil mastar olarak sonda.' },
      { prompt: '“Du musst nicht kommen” ne demek?', options: ['Gelmek zorunda değilsin.', 'Gelmemelisin.', 'Gelemezsin.'], answer: 'Gelmek zorunda değilsin.', explanation: 'nicht müssen = zorunlu değil; yasak için nicht dürfen.' },
    ],
    related: ['3.9', '3.12', 'konjunktiv-zwei'],
    modules: ['m10'],
  },
  '3.12': {
    examples: [['Der Zug kommt um acht Uhr an.', 'Tren saat sekizde varıyor.'], ['Ich kaufe im Supermarkt ein.', 'Süpermarkette alışveriş yapıyorum.']],
    checks: [
      { prompt: 'Ich ___ um sieben ___. (aufstehen)', options: ['stehe … auf', 'aufstehe … —', 'stehe … an'], answer: 'stehe … auf', explanation: 'Ayrılabilen ön ek ana cümlede sona gider: Ich stehe um sieben auf.' },
      { prompt: 'Modal fiille: Ich muss morgen früh ___.', options: ['aufstehen', 'stehen auf', 'aufgestanden'], answer: 'aufstehen', explanation: 'Modal varsa mastar bitişik ve sonda: aufstehen.' },
      { prompt: 'einkaufen → Perfekt: Ich habe ___.', options: ['eingekauft', 'geeinkauft', 'einkauft'], answer: 'eingekauft', explanation: 'ge- ön ekle kökün arasına girer: ein-ge-kauft.' },
    ],
    related: ['3.9', '3.17', 'partizip-ii'],
    modules: ['m04'],
  },
  '3.13': {
    examples: [['Mach bitte das Fenster zu!', 'Lütfen pencereyi kapat!'], ['Nehmen Sie den Bus Nummer fünf.', 'Beş numaralı otobüse binin.']],
    checks: [
      { prompt: 'du: ___ bitte! (kommen)', options: ['Komm', 'Kommst', 'Kommen'], answer: 'Komm', explanation: 'du emri: kök, -st ve zamir olmadan: Komm!' },
      { prompt: 'Sie: ___ bitte Platz! (nehmen)', options: ['Nehmen Sie', 'Nimm', 'Nehmt'], answer: 'Nehmen Sie', explanation: 'Resmî emir: fiil + Sie.' },
      { prompt: 'du: ___ langsam! (sprechen)', options: ['Sprich', 'Sprech', 'Sprichst'], answer: 'Sprich', explanation: 'e → i değişen fiiller du emrinde de değişir: Sprich!' },
    ],
    related: ['3.4', '3.11'],
    modules: ['m08'],
  },
  '3.14': {
    examples: [['Das ist mein Bruder und das ist meine Schwester.', 'Bu erkek kardeşim, bu da kız kardeşim.'], ['Wo ist dein Schlüssel?', 'Anahtarın nerede?']],
    checks: [
      { prompt: 'Das ist ___ Mutter. (benim)', options: ['meine', 'mein', 'meinen'], answer: 'meine', explanation: 'die Mutter dişil, Nominativ: meine Mutter.' },
      { prompt: 'Lena sucht ___ Handy. (onun, kadın)', options: ['ihr', 'sein', 'ihre'], answer: 'ihr', explanation: 'Sahip kadın → ihr-; das Handy, Akkusativ: ihr Handy.' },
      { prompt: 'Ich suche ___ Pass. (der Pass, benim)', options: ['meinen', 'mein', 'meine'], answer: 'meinen', explanation: 'Eril Akkusativ: meinen Pass.' },
    ],
    related: ['3.5', '3.7'],
    modules: ['m03'],
  },
  '3.15': {
    examples: [['Kennst du ihn? – Ja, ich kenne ihn gut.', 'Onu tanıyor musun? – Evet, iyi tanırım.'], ['Ich rufe dich morgen an.', 'Seni yarın ararım.']],
    checks: [
      { prompt: 'Ich sehe den Bus. → Ich sehe ___.', options: ['ihn', 'ihm', 'er'], answer: 'ihn', explanation: 'der Bus, Akkusativ → ihn.' },
      { prompt: 'Hörst du ___? (beni)', options: ['mich', 'mir', 'ich'], answer: 'mich', explanation: 'hören Akkusativ ister: mich.' },
      { prompt: 'Ich besuche euch. Kimi?', options: ['sizi (ihr)', 'bizi', 'onları'], answer: 'sizi (ihr)', explanation: 'euch = ihr’in Akkusativ biçimi.' },
    ],
    related: ['3.7', '3.24', 'dativ-akkusativ-objekte'],
  },
  '3.16': {
    examples: [['Ich fahre mit dem Zug zur Arbeit.', 'İşe trenle gidiyorum.'], ['Das Geschenk ist für dich.', 'Hediye senin için.']],
    checks: [
      { prompt: 'Ich gehe ohne ___ Jacke. (die Jacke)', options: ['meine', 'meiner', 'meinen'], answer: 'meine', explanation: 'ohne + Akkusativ; dişil Akkusativ: meine Jacke.' },
      { prompt: 'Wir wohnen bei ___ Eltern.', options: ['unseren', 'unsere', 'unser'], answer: 'unseren', explanation: 'bei + Dativ; çoğul Dativ: unseren Eltern.' },
      { prompt: 'Hangi edat her zaman Akkusativ alır?', options: ['für', 'mit', 'bei'], answer: 'für', explanation: 'für, durch, gegen, ohne, um → Akkusativ.' },
    ],
    related: ['3.22', '3.23', 'wechselpraepositionen', 'zeitpraepositionen'],
    modules: ['m08'],
  },
  '3.17': {
    examples: [['Gestern habe ich lange geschlafen.', 'Dün uzun uyudum.'], ['Wir sind am Sonntag nach Hallstatt gefahren.', 'Pazar günü Hallstatt’a gittik.']],
    checks: [
      { prompt: 'Ich ___ nach Hause gegangen.', options: ['bin', 'habe', 'hat'], answer: 'bin', explanation: 'Yer değiştirme: sein + gegangen.' },
      { prompt: 'Er hat einen Brief ___. (schreiben)', options: ['geschrieben', 'geschreibt', 'schreibt'], answer: 'geschrieben', explanation: 'schreiben güçlü fiil: geschrieben.' },
      { prompt: 'Sie hat ein Museum ___. (besuchen)', options: ['besucht', 'gebesucht', 'besuchen'], answer: 'besucht', explanation: 'be- ön ekli fiiller ge- almaz: besucht.' },
    ],
    related: ['3.25', 'partizip-ii', 'praeteritum', 'plusquamperfekt'],
    modules: ['m13'],
  },
  '3.18': {
    examples: [['Der Film ist spannend.', 'Film heyecanlı.'], ['Ich schwimme gern, aber ich laufe nicht gern.', 'Yüzmeyi severim ama koşmayı sevmem.']],
    checks: [
      { prompt: 'Die Wohnung ist ___.', options: ['groß', 'große', 'großer'], answer: 'groß', explanation: 'sein’den sonra yüklem sıfat ek almaz.' },
      { prompt: '“Kitap okumayı severim.”', options: ['Ich lese gern Bücher.', 'Ich gern lese Bücher.', 'Ich mag lesen gern.'], answer: 'Ich lese gern Bücher.', explanation: 'Fiil + gern: Ich lese gern.' },
      { prompt: 'Bir şeyi (isim) sevmek için hangisi?', options: ['Ich mag Musik.', 'Ich gern Musik.', 'Ich habe gern Musik.'], answer: 'Ich mag Musik.', explanation: 'İsim için mögen: Ich mag Musik.' },
    ],
    related: ['adjektivdeklination', 'komparativ-superlativ'],
    modules: ['m03', 'm09'],
  },
  '3.19': {
    examples: [['Im Dorf gibt es eine Bäckerei.', 'Köyde bir fırın var.'], ['Gibt es hier einen Parkplatz?', 'Burada otopark var mı?']],
    checks: [
      { prompt: 'In der Küche gibt es ___ Kühlschrank.', options: ['einen', 'ein', 'einem'], answer: 'einen', explanation: 'es gibt + Akkusativ; der Kühlschrank → einen.' },
      { prompt: 'Hier gibt es ___ Supermarkt. (yok)', options: ['keinen', 'kein', 'nicht'], answer: 'keinen', explanation: 'es gibt + keinen (eril Akkusativ).' },
      { prompt: '“Bugün balık var.” (restoranda)', options: ['Heute gibt es Fisch.', 'Heute ist es Fisch.', 'Heute hat es Fisch.'], answer: 'Heute gibt es Fisch.', explanation: 'Var olmak/sunulmak: es gibt.' },
    ],
    related: ['3.7', '3.8'],
    modules: ['m07', 'm08'],
  },
  '3.20': {
    examples: [['Ich bleibe zu Hause, denn ich bin krank.', 'Evde kalıyorum, çünkü hastayım.'], ['Das ist nicht mein Auto, sondern dein Auto.', 'Bu benim arabam değil, senin araban.']],
    checks: [
      { prompt: 'Ich komme nicht, ___ ich habe keine Zeit.', options: ['denn', 'weil', 'sondern'], answer: 'denn', explanation: 'denn’den sonra normal sıra (fiil 2.); weil fiili sona gönderirdi.' },
      { prompt: 'Das ist kein Tee, ___ Kaffee.', options: ['sondern', 'aber', 'oder'], answer: 'sondern', explanation: 'Olumsuzdan sonra düzeltme: sondern.' },
      { prompt: 'Möchtest du Tee ___ Kaffee?', options: ['oder', 'und', 'denn'], answer: 'oder', explanation: 'İki seçenek arasında tercih: oder (veya).' },
    ],
    related: ['weil-dass-wenn', 'deshalb-trotzdem'],
    modules: ['m10'],
  },
  '3.21': {
    examples: [['Der Termin ist am Freitag um halb zehn.', 'Randevu cuma günü dokuz buçukta.'], ['Im Sommer fahren wir ans Meer.', 'Yazın denize gidiyoruz.']],
    checks: [
      { prompt: 'Wir treffen uns ___ 18 Uhr.', options: ['um', 'am', 'im'], answer: 'um', explanation: 'Saat bildirirken um kullanılır: um 18 Uhr.' },
      { prompt: 'Mein Geburtstag ist ___ April.', options: ['im', 'am', 'um'], answer: 'im', explanation: 'Ay ve mevsimlerle im kullanılır: im April.' },
      { prompt: '“halb acht” saat kaçtır?', options: ['7.30', '8.30', '8.00'], answer: '7.30', explanation: 'halb acht = sekize yarım kala: 7.30.' },
    ],
    related: ['zeitpraepositionen', '3.16'],
    modules: ['m04', 'm12', 'm13'],
  },
  '3.22': {
    examples: [['Ich gebe dem Kind ein Buch.', 'Çocuğa bir kitap veriyorum.'], ['Wir fahren mit der U-Bahn.', 'Metroyla gidiyoruz.']],
    checks: [
      { prompt: 'Ich fahre mit ___ Bus. (der Bus)', options: ['dem', 'den', 'der'], answer: 'dem', explanation: 'mit + Dativ; eril Dativ: dem.' },
      { prompt: 'Das Buch gehört ___ Frau. (die Frau)', options: ['der', 'die', 'dem'], answer: 'der', explanation: 'gehören + Dativ; dişil Dativ: der.' },
      { prompt: 'Ich helfe den ___. (die Kinder)', options: ['Kindern', 'Kinder', 'Kinds'], answer: 'Kindern', explanation: 'Çoğul Dativ: den + isim -n → Kindern.' },
    ],
    related: ['3.23', '3.24', '3.16', 'dativ-akkusativ-objekte'],
    modules: ['m08'],
  },
  '3.23': {
    examples: [['Die Katze schläft auf dem Sofa.', 'Kedi kanepenin üstünde uyuyor.'], ['Das Bild hängt an der Wand.', 'Resim duvarda asılı.']],
    checks: [
      { prompt: 'Das Buch liegt auf ___ Tisch.', options: ['dem', 'den', 'der'], answer: 'dem', explanation: 'Wo? → Dativ; der Tisch → dem Tisch.' },
      { prompt: 'Die Tasche steht neben ___ Tür.', options: ['der', 'die', 'dem'], answer: 'der', explanation: 'Konum, dişil Dativ: der Tür.' },
      { prompt: 'Wo ist das Auto? – ___ Garage.', options: ['In der', 'In die', 'Im'], answer: 'In der', explanation: 'die Garage, konum: in der Garage.' },
    ],
    related: ['wechselpraepositionen', '3.22'],
    modules: ['m07'],
  },
  '3.24': {
    examples: [['Wie geht es dir? – Danke, mir geht es gut.', 'Nasılsın? – Teşekkürler, iyiyim.'], ['Die Suppe schmeckt mir.', 'Çorbayı beğendim.']],
    checks: [
      { prompt: 'Wie geht es ___? (sana)', options: ['dir', 'dich', 'du'], answer: 'dir', explanation: 'Wie geht es …? kalıbı Dativ ister: du → dir.' },
      { prompt: 'Das Kleid gefällt ___. (ona, kadın)', options: ['ihr', 'sie', 'ihm'], answer: 'ihr', explanation: 'gefallen + Dativ; sie (tekil) → ihr.' },
      { prompt: 'Ich danke ___. (size, resmî)', options: ['Ihnen', 'Sie', 'euch'], answer: 'Ihnen', explanation: 'danken + Dativ; resmî Sie → Ihnen.' },
    ],
    related: ['3.22', '3.15', 'dativ-akkusativ-objekte'],
    modules: ['m05'],
  },
  '3.25': {
    examples: [['Gestern war ich im Kino.', 'Dün sinemadaydım.'], ['Wir hatten keine Zeit.', 'Vaktimiz yoktu.']],
    checks: [
      { prompt: 'Wo ___ du gestern? (sein)', options: ['warst', 'war', 'wart'], answer: 'warst', explanation: 'sein, Präteritum: du → warst.' },
      { prompt: 'Ihr ___ Glück. (haben)', options: ['hattet', 'hatten', 'hattest'], answer: 'hattet', explanation: 'haben, Präteritum: ihr → hattet.' },
      { prompt: 'Letztes Jahr ___ wir in Wien. (sein)', options: ['waren', 'war', 'wart'], answer: 'waren', explanation: 'sein, Präteritum: wir → waren.' },
    ],
    related: ['3.3', '3.17', 'praeteritum'],
    modules: ['m13'],
  },
};
