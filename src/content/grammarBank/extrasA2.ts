import type { TopicExtras } from './types';

// A2 enrichment: more examples, a longer practice set, related topics and course modules.
export const A2_EXTRAS: Record<string, TopicExtras> = {
  wechselpraepositionen: {
    examples: [['Ich lege den Schlüssel auf den Tisch. – Der Schlüssel liegt auf dem Tisch.', 'Anahtarı masaya koyuyorum. – Anahtar masanın üstünde duruyor.'], ['Wir gehen in den Park und spielen im Park.', 'Parka gidiyoruz ve parkta oynuyoruz.']],
    checks: [
      { prompt: 'Das Bild hängt an ___ Wand.', options: ['der', 'die', 'den'], answer: 'der', explanation: 'hängen (asılı durmak) konum bildirir → Dativ: an der Wand.' },
      { prompt: 'Ich hänge das Bild an ___ Wand.', options: ['die', 'der', 'dem'], answer: 'die', explanation: 'hängen (asmak) hedef bildirir → Akkusativ: an die Wand.' },
      { prompt: 'Die Kinder spielen ___ Garten. (bahçede)', options: ['im', 'in den', 'ins'], answer: 'im', explanation: 'Bahçenin içinde hareket etmek yine konumdur → Dativ: im (in dem) Garten.' },
    ],
    related: ['3.23', '3.22', '3.16'],
    modules: ['a2-m03'],
  },
  'reflexive-verben': {
    examples: [['Erinnerst du dich an unseren Urlaub?', 'Tatilimizi hatırlıyor musun?'], ['Wir treffen uns um acht vor dem Kino.', 'Saat sekizde sinemanın önünde buluşuyoruz.']],
    checks: [
      { prompt: 'Beeil ___! Der Bus kommt. (du)', options: ['dich', 'dir', 'sich'], answer: 'dich', explanation: 'sich beeilen, du emri: Beeil dich!' },
      { prompt: 'Wir freuen ___ auf das Wochenende.', options: ['uns', 'euch', 'sich'], answer: 'uns', explanation: 'wir → uns: Wir freuen uns auf …' },
      { prompt: 'Ich putze ___ die Zähne.', options: ['mir', 'mich', 'sich'], answer: 'mir', explanation: 'die Zähne Akkusativ nesne olduğu için dönüşlü zamir Dativ: mir.' },
    ],
    related: ['verben-mit-praepositionen', '3.24', '3.15'],
    modules: ['a2-m05'],
  },
  praeteritum: {
    examples: [['Als Kind wohnte ich in Ankara.', 'Çocukken Ankara’da oturuyordum.'], ['Wir mussten lange warten, denn der Zug kam spät.', 'Uzun süre beklemek zorunda kaldık, çünkü tren geç geldi.']],
    checks: [
      { prompt: 'Er ___ gestern lange arbeiten. (müssen)', options: ['musste', 'müsste', 'muss'], answer: 'musste', explanation: 'müssen’in geçmişinde umlaut düşer: musste (müsste = Konjunktiv II).' },
      { prompt: 'gehen → ich ___', options: ['ging', 'gehte', 'gang'], answer: 'ging', explanation: 'gehen güçlü bir fiildir: ich ging.' },
      { prompt: 'Wir ___ keine Zeit. (haben)', options: ['hatten', 'habten', 'hätten'], answer: 'hatten', explanation: 'haben, Präteritum, wir: hatten (hätten = Konjunktiv II).' },
    ],
    related: ['3.25', 'partizip-ii', 'plusquamperfekt'],
    modules: ['a2-m01', 'a2-m07'],
  },
  'partizip-ii': {
    examples: [['Hast du die Hausaufgaben gemacht?', 'Ödevlerini yaptın mı?'], ['Der Film hat um acht angefangen.', 'Film saat sekizde başladı.']],
    checks: [
      { prompt: 'telefonieren → Ich habe ___.', options: ['telefoniert', 'getelefoniert', 'telefoniergt'], answer: 'telefoniert', explanation: '-ieren ile biten fiiller ge- almaz: telefoniert.' },
      { prompt: 'aufmachen → Ich habe das Fenster ___.', options: ['aufgemacht', 'geaufmacht', 'aufmachte'], answer: 'aufgemacht', explanation: 'Ayrılan ön ek + ge + kök: auf-ge-macht.' },
      { prompt: 'verstehen → Ich habe dich nicht ___.', options: ['verstanden', 'geverstanden', 'verstehet'], answer: 'verstanden', explanation: 'ver- ayrılmayan ön ektir, ge- almaz; güçlü fiil: verstanden.' },
    ],
    related: ['3.17', '3.12', 'praeteritum'],
    modules: ['a2-m01', 'a2-m08'],
  },
  'weil-dass-wenn': {
    examples: [['Ich bleibe zu Hause, weil ich krank bin.', 'Evde kalıyorum, çünkü hastayım.'], ['Wenn du Zeit hast, ruf mich an.', 'Vaktin olursa beni ara.']],
    checks: [
      { prompt: 'Ich lerne Deutsch, weil ich in Wien ___. (arbeiten möchte)', options: ['arbeiten möchte', 'möchte arbeiten', 'arbeite möchte'], answer: 'arbeiten möchte', explanation: 'Yan cümlede çekimli fiil (möchte) en sona gider.' },
      { prompt: 'Wenn es regnet, ___ wir zu Hause.', options: ['bleiben', 'wir bleiben', 'bleibt'], answer: 'bleiben', explanation: 'Yan cümle başta → ana cümle fiille başlar: …, bleiben wir zu Hause.' },
      { prompt: 'Ich hoffe, ___ du bald kommst.', options: ['dass', 'weil', 'wenn'], answer: 'dass', explanation: 'hoffen/glauben/wissen + dass: düşüncenin içeriği.' },
    ],
    related: ['3.20', 'deshalb-trotzdem', 'temporalsaetze', 'konzessiv-konditional'],
    modules: ['a2-m06', 'a2-m11'],
  },
  'komparativ-superlativ': {
    examples: [['Der Zug ist schneller als der Bus.', 'Tren otobüsten daha hızlı.'], ['Im Sommer ist es hier am schönsten.', 'Burası en güzel yazın.']],
    checks: [
      { prompt: 'gut → ___', options: ['besser', 'guter', 'güter'], answer: 'besser', explanation: 'gut düzensizdir: gut – besser – am besten.' },
      { prompt: 'Mein Bruder ist so groß ___ ich.', options: ['wie', 'als', 'dann'], answer: 'wie', explanation: 'Eşitlik: so … wie; fark: Komparativ + als.' },
      { prompt: 'Das ist der ___ Tag des Jahres. (lang)', options: ['längste', 'langste', 'längere'], answer: 'längste', explanation: 'Superlativ sıfat olarak: der längste Tag (umlaut + -ste).' },
    ],
    related: ['adjektivdeklination', '3.18'],
    modules: ['a2-m09'],
  },
  adjektivdeklination: {
    examples: [['Ich trinke einen heißen Tee.', 'Sıcak bir çay içiyorum.'], ['Mit dem neuen Auto fahren wir nach Italien.', 'Yeni arabayla İtalya’ya gidiyoruz.']],
    checks: [
      { prompt: 'Der ___ Mantel ist teuer. (neu)', options: ['neue', 'neuer', 'neuen'], answer: 'neue', explanation: 'der’den sonra Nominativ eril: -e → der neue Mantel.' },
      { prompt: 'Ich kaufe einen ___ Mantel. (warm)', options: ['warmen', 'warmer', 'warme'], answer: 'warmen', explanation: 'einen (Akkusativ eril) → sıfat -en: einen warmen Mantel.' },
      { prompt: 'Das ist ein ___ Buch. (gut)', options: ['gutes', 'gute', 'guten'], answer: 'gutes', explanation: 'ein + nötr Nominativ: cinsiyeti sıfat gösterir → ein gutes Buch.' },
    ],
    related: ['adjektive-vollstaendig', 'komparativ-superlativ', '3.18'],
    modules: ['a2-m04'],
  },
  'dativ-akkusativ-objekte': {
    examples: [['Ich schenke meiner Mutter Blumen.', 'Anneme çiçek hediye ediyorum.'], ['Kannst du mir das Salz geben? – Ja, ich gebe es dir.', 'Bana tuzu verir misin? – Evet, sana veriyorum.']],
    checks: [
      { prompt: 'Ich zeige ___ die Stadt. (dem Gast)', options: ['ihm', 'ihn', 'er'], answer: 'ihm', explanation: 'Kime? → Dativ: dem Gast → ihm.' },
      { prompt: 'Ich schenke ihr das Buch. → Ich schenke ___.', options: ['es ihr', 'ihr es', 'sie ihm'], answer: 'es ihr', explanation: 'İki zamir: önce Akkusativ (es), sonra Dativ (ihr).' },
      { prompt: 'Er bringt ___ einen Kaffee. (der Frau)', options: ['der Frau', 'die Frau', 'den Frau'], answer: 'der Frau', explanation: 'Alıcı kişi Dativ; dişil: der Frau.' },
    ],
    related: ['3.22', '3.24', '3.15'],
    modules: ['a2-m02'],
  },
  'verben-mit-praepositionen': {
    examples: [['Ich warte auf den Bus.', 'Otobüsü bekliyorum.'], ['Wir sprechen über das Wochenende.', 'Hafta sonu hakkında konuşuyoruz.']],
    checks: [
      { prompt: 'Ich interessiere mich ___ Musik.', options: ['für', 'an', 'über'], answer: 'für', explanation: 'Kalıp: sich interessieren für + Akkusativ.' },
      { prompt: 'Sie denkt oft ___ ihre Familie.', options: ['an', 'auf', 'über'], answer: 'an', explanation: 'Kalıp: denken an + Akkusativ (birini düşünmek).' },
      { prompt: 'Wir freuen uns ___ den Urlaub. (gelecekte)', options: ['auf', 'über', 'für'], answer: 'auf', explanation: 'Beklenen bir şey: sich freuen auf; olmuş bir şey: über.' },
    ],
    related: ['reflexive-verben', '3.16'],
    modules: ['b1-m06'],
  },
  zeitpraepositionen: {
    examples: [['Vor zwei Jahren bin ich nach Wien gekommen.', 'İki yıl önce Viyana’ya geldim.'], ['In einer Woche habe ich Urlaub.', 'Bir hafta sonra izindeyim.']],
    checks: [
      { prompt: 'İki gün önce: ___ zwei Tagen', options: ['vor', 'seit', 'in'], answer: 'vor', explanation: 'Geçmişte bir an: vor + Dativ.' },
      { prompt: 'Üç gün sonra (şimdiden): ___ drei Tagen', options: ['in', 'nach', 'vor'], answer: 'in', explanation: 'Şimdiden ileriye: in + Dativ → in drei Tagen.' },
      { prompt: 'Der Laden ist ___ 20 Uhr geöffnet. (saat 20’ye kadar)', options: ['bis', 'seit', 'ab'], answer: 'bis', explanation: 'Bir sürenin bitiş noktası: bis 20 Uhr.' },
    ],
    related: ['3.21', 'temporalsaetze'],
    modules: ['a2-m01'],
  },
  'indirekte-fragen': {
    examples: [['Können Sie mir sagen, wo der Bahnhof ist?', 'Bana istasyonun nerede olduğunu söyleyebilir misiniz?'], ['Ich weiß nicht, ob er morgen kommt.', 'Yarın gelip gelmeyeceğini bilmiyorum.']],
    checks: [
      { prompt: 'Wissen Sie, wann der Zug ___?', options: ['abfährt', 'fährt ab', 'ab fährt'], answer: 'abfährt', explanation: 'Dolaylı soruda fiil sona gider; ayrılan fiil bitişik yazılır: abfährt.' },
      { prompt: 'Können Sie mir sagen, wie viel das ___?', options: ['kostet', 'kosten', 'kostet das'], answer: 'kostet', explanation: 'Soru kelimesi + özne + … + çekimli fiil (sonda).' },
      { prompt: 'Evet/hayır sorusu dolaylı: Ich frage, ___ das Museum offen ist.', options: ['ob', 'wenn', 'dass'], answer: 'ob', explanation: 'Soru kelimesi yoksa dolaylı soru ob ile başlar.' },
    ],
    related: ['3.10', 'weil-dass-wenn', 'konjunktiv-zwei'],
    modules: ['a2-m10'],
  },
  'relativsaetze-basis': {
    examples: [['Das ist die Frau, die neben mir wohnt.', 'Bu yanımda oturan kadın.'], ['Das Buch, das du mir gegeben hast, ist super.', 'Bana verdiğin kitap harika.']],
    checks: [
      { prompt: 'Das ist die Kollegin, ___ aus Graz kommt.', options: ['die', 'der', 'den'], answer: 'die', explanation: 'die Kollegin, ilgi cümlesinde özne → Nominativ: die.' },
      { prompt: 'Der Film, ___ wir gesehen haben, war lang.', options: ['den', 'der', 'dem'], answer: 'den', explanation: 'der Film, ilgi cümlesinde nesne (sehen) → Akkusativ: den.' },
      { prompt: 'Das ist das Hotel, das sehr ruhig ___.', options: ['ist', 'ist es', 'es ist'], answer: 'ist', explanation: 'İlgi cümlesinde çekimli fiil sona gider: …, das sehr ruhig ist.' },
    ],
    related: ['relativsaetze-erweitert', 'weil-dass-wenn'],
    modules: ['a2-m12'],
  },
  'unbestimmte-pronomen': {
    examples: [['Hat jemand meinen Schlüssel gesehen?', 'Biri anahtarımı gördü mü?'], ['Ich habe nichts gehört.', 'Hiçbir şey duymadım.']],
    checks: [
      { prompt: 'Ist ___ zu Hause? – Nein, niemand.', options: ['jemand', 'etwas', 'nichts'], answer: 'jemand', explanation: 'Kişi için: jemand (biri) / niemand (hiç kimse).' },
      { prompt: 'Möchtest du ___ trinken?', options: ['etwas', 'jemand', 'man'], answer: 'etwas', explanation: 'Şey için: etwas (bir şey) / nichts (hiçbir şey).' },
      { prompt: 'In Österreich ___ man oft „Grüß Gott“.', options: ['sagt', 'sagen', 'sagst'], answer: 'sagt', explanation: 'man üçüncü tekil kişi gibi çekilir: man sagt.' },
    ],
    related: ['3.1', '3.8'],
  },
  'deshalb-trotzdem': {
    examples: [['Ich war müde, deshalb bin ich früh ins Bett gegangen.', 'Yorgundum, bu yüzden erken yattım.'], ['Das Wetter war schlecht. Trotzdem haben wir gegrillt.', 'Hava kötüydü. Yine de mangal yaptık.']],
    checks: [
      { prompt: 'Ich habe Hunger, deshalb ___ ich ein Brot.', options: ['esse', 'ich esse', 'essen'], answer: 'esse', explanation: 'deshalb ana cümlenin ilk ögesi → fiil hemen ardından: deshalb esse ich.' },
      { prompt: 'Es ist kalt. ___ trägt er nur ein T-Shirt. (yine de)', options: ['Trotzdem', 'Deshalb', 'Weil'], answer: 'Trotzdem', explanation: 'Beklenenin tersi bir sonuç: trotzdem.' },
      { prompt: 'Aynı anlam: „Ich bin krank, deshalb bleibe ich zu Hause.“', options: ['Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause, obwohl ich krank bin.', 'Ich bin krank, trotzdem bleibe ich zu Hause.'], answer: 'Ich bleibe zu Hause, weil ich krank bin.', explanation: 'deshalb (sonuç) ↔ weil (sebep) aynı ilişkiyi farklı yönden anlatır.' },
    ],
    related: ['weil-dass-wenn', 'konzessiv-konditional', '3.20'],
    modules: ['a2-m07', 'a2-m11'],
  },
};
