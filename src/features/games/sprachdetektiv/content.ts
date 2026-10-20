import type { UiLang } from '@/i18n';
export type Text = Record<UiLang, string>;
export const t = (de: string, tr: string, en: string): Text => ({ de, tr, en });
export interface Evidence {
  place: string;
  person: string;
  line: string;
  meaning: Text;
  question: string;
  options: [string, string, string];
  answer: number;
  lesson: Text;
}
export interface CaseFile {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  title: Text;
  brief: Text;
  icon: 'key' | 'train' | 'bag' | 'letter' | 'cup' | 'clock';
  evidence: Evidence[];
  question: string;
  options: [string, string, string];
  answer: number;
  explanation: Text;
  phrase: string;
  cue: Text;
  rule: Text;
}
// Original, fictional micro-stories. German evidence is never generated from prose or a dictionary.
export const CASES: CaseFile[] = [
  {
    id: 'schluessel',
    level: 'A1',
    icon: 'key',
    title: t(
      'Der verschwundene Schlüssel',
      'Kaybolan anahtar',
      'The missing key',
    ),
    brief: t(
      'Mia findet ihren Schlüssel nicht. Rekonstruiere ihren Morgen.',
      'Mia anahtarını bulamıyor. Sabah nerelere gittiğini çöz.',
      'Mia cannot find her key. Reconstruct her morning.',
    ),
    evidence: [
      {
        place: 'Bäckerei',
        person: 'Mia',
        line: 'Ich kaufe Brot. Mein Schlüssel ist noch in meiner Tasche.',
        meaning: t(
          'Mia hat den Schlüssel beim Einkaufen noch bei sich.',
          'Ekmek alıyorum. Anahtarım hâlâ çantamda.',
          'I buy bread. My key is still in my bag.',
        ),
        question: 'Wo ist der Schlüssel in der Bäckerei?',
        options: ['In Mias Tasche.', 'Auf dem Tisch.', 'Im Hotel.'],
        answer: 0,
        lesson: t(
          '„Noch“ bedeutet: Der Zustand besteht weiterhin.',
          '„Noch“, durumun hâlâ devam ettiğini anlatır.',
          '“Noch” means the situation still continues.',
        ),
      },
      {
        place: 'Café',
        person: 'Mia',
        line: 'Im Café lege ich den Schlüssel neben meine Tasse.',
        meaning: t(
          'Mia legt ihn direkt neben das Getränk.',
          'Kafede anahtarı fincanımın yanına koyuyorum.',
          'At the café I put the key next to my cup.',
        ),
        question: 'Wohin legt Mia den Schlüssel?',
        options: ['Unter den Stuhl.', 'Neben die Tasse.', 'In den Schrank.'],
        answer: 1,
        lesson: t(
          '„Neben“ beschreibt eine Position direkt an der Seite.',
          '„Neben“ bir şeyin hemen yanını belirtir. „Wohin?“ yön sorar.',
          '“Neben” means next to. “Wohin?” asks about a destination.',
        ),
      },
      {
        place: 'Rezeption',
        person: 'Emil',
        line: 'Mia kommt ohne Schlüssel zurück. Sie geht direkt vom Café zum Hotel.',
        meaning: t(
          'Zwischen Café und Hotel gibt es keinen weiteren Halt.',
          'Mia anahtarsız dönüyor. Kafeden doğrudan otele geliyor.',
          'Mia returns without a key. She goes straight from the café to the hotel.',
        ),
        question: 'Was bedeutet „ohne Schlüssel“?',
        options: [
          'Sie hat zwei Schlüssel.',
          'Sie sucht das Hotel.',
          'Sie hat keinen Schlüssel dabei.',
        ],
        answer: 2,
        lesson: t(
          '„Ohne“ bedeutet: Etwas ist nicht dabei.',
          '„Ohne“, bir şeyin yanında olmadığını belirtir: anahtarsız.',
          '“Ohne” means without: something is not present.',
        ),
      },
    ],
    question: 'Wo soll Mia zuerst nach dem Schlüssel suchen?',
    options: [
      'Im Café neben der Tasse.',
      'In der Bäckerei unter dem Brot.',
      'Im Hotelzimmer im Schrank.',
    ],
    answer: 0,
    explanation: t(
      'Im Café legt Mia ihn ab. Danach kommt sie ohne Schlüssel zurück.',
      'Mia anahtarı kafede bırakıyor. Ardından anahtarsız dönüyor. Son doğrulanan yer kafe.',
      'Mia puts it down at the café and then returns without it. The café is its last confirmed location.',
    ),
    phrase: 'Der Schlüssel liegt neben der Tasse.',
    cue: t(
      'Beschreibe den Fundort: Schlüssel / neben / Tasse.',
      'Anahtar fincanın yanında duruyor.',
      'The key is next to the cup.',
    ),
    rule: t(
      'Wo? → neben + Dativ: neben der Tasse.',
      'Nerede? → neben + Dativ: die Tasse → neben der Tasse.',
      'Where? → neben + dative: die Tasse → neben der Tasse.',
    ),
  },
  {
    id: 'bahnsteig',
    level: 'A1',
    icon: 'train',
    title: t('Das falsche Gleis', 'Yanlış peron', 'The wrong platform'),
    brief: t(
      'Jonas muss nach Salzburg. Sein Ticket allein reicht heute nicht.',
      'Jonas Salzburg’a gidecek. Bugün yalnızca bilete bakması yetmiyor.',
      'Jonas needs to get to Salzburg. Today his ticket is not enough.',
    ),
    evidence: [
      {
        place: 'Fahrkarte',
        person: 'Jonas',
        line: 'Auf meiner Fahrkarte steht: Salzburg, 14 Uhr, Gleis zwei.',
        meaning: t(
          'Das Ticket nennt Ziel, Uhrzeit und ursprüngliches Gleis.',
          'Biletimde Salzburg, saat 14, ikinci peron yazıyor.',
          'My ticket says Salzburg, 2 pm, platform two.',
        ),
        question: 'Wohin fährt Jonas?',
        options: ['Nach Wien.', 'Nach Salzburg.', 'Nach Graz.'],
        answer: 1,
        lesson: t(
          'Bei Städten heißt es meist „nach“: nach Salzburg.',
          'Şehirler için genellikle „nach“ kullanılır: nach Salzburg.',
          'Cities usually take “nach”: nach Salzburg.',
        ),
      },
      {
        place: 'Durchsage',
        person: 'Bahnhof',
        line: 'Achtung! Der Zug nach Salzburg fährt heute von Gleis vier.',
        meaning: t(
          'Die aktuelle Durchsage ändert das Gleis.',
          'Dikkat! Salzburg treni bugün dördüncü perondan kalkıyor.',
          'Attention! Today the train to Salzburg leaves from platform four.',
        ),
        question: 'Von welchem Gleis fährt der Zug heute?',
        options: ['Gleis vier.', 'Gleis zwei.', 'Gleis drei.'],
        answer: 0,
        lesson: t(
          '„Heute“ begrenzt die Änderung auf diesen Tag.',
          '„Heute“ bugün demek. Güncel anons eski bilet bilgisini değiştiriyor.',
          '“Heute” means today. The announcement updates the ticket information.',
        ),
      },
      {
        place: 'Anzeigetafel',
        person: 'Service',
        line: 'Der Zug fährt zehn Minuten später. Neue Abfahrt: 14:10 Uhr.',
        meaning: t(
          'Die neue Abfahrt ist zehn Minuten nach 14 Uhr.',
          'Tren on dakika geç kalkıyor. Yeni kalkış: 14.10.',
          'The train leaves ten minutes later. New departure: 2:10 pm.',
        ),
        question: 'Wann fährt der Zug ab?',
        options: ['Um 13:50 Uhr.', 'Um 14 Uhr.', 'Um 14:10 Uhr.'],
        answer: 2,
        lesson: t(
          '„Später“ heißt nach der ursprünglichen Zeit, nicht davor.',
          '„Später“ daha sonra demek. Zehn Minuten später: on dakika sonra.',
          '“Später” means later, after the original time.',
        ),
      },
    ],
    question: 'Wo und wann muss Jonas sein?',
    options: [
      'Gleis zwei, 14 Uhr.',
      'Gleis vier, 14:10 Uhr.',
      'Gleis vier, 13:50 Uhr.',
    ],
    answer: 1,
    explanation: t(
      'Durchsage und Anzeige sind aktuell: Gleis vier, Abfahrt 14:10.',
      'Anons peronu, ekran saati güncelliyor. İki ipucunu birlikte kullan: peron 4, saat 14.10.',
      'Combine both updates: the announcement changes the platform and the board changes the time.',
    ),
    phrase: 'Der Zug fährt zehn Minuten später ab.',
    cue: t(
      'Sage, dass die Abfahrt zehn Minuten Verspätung hat.',
      'Tren on dakika daha geç kalkıyor.',
      'The train departs ten minutes later.',
    ),
    rule: t(
      '„Abfahren“ ist trennbar: fährt … ab.',
      'Ayrılabilen fiil: abfahren → fährt … ab. „Ab“ cümlenin sonuna gider.',
      '“Abfahren” is separable: fährt … ab. The prefix goes at the end.',
    ),
  },
  {
    id: 'rucksack',
    level: 'A2',
    icon: 'bag',
    title: t(
      'Zwei blaue Rucksäcke',
      'İki mavi sırt çantası',
      'Two blue backpacks',
    ),
    brief: t(
      'Im Fundbüro liegen zwei ähnliche Rucksäcke. Welcher gehört Lea?',
      'Kayıp eşya bürosunda iki benzer çanta var. Hangisi Lea’nın?',
      'Two similar backpacks are in lost property. Which one belongs to Lea?',
    ),
    evidence: [
      {
        place: 'Telefon',
        person: 'Lea',
        line: 'Mein Rucksack ist blau und hat einen roten Reißverschluss.',
        meaning: t(
          'Nicht nur die Farbe, auch der Verschluss ist wichtig.',
          'Çantam mavi ve kırmızı bir fermuarı var.',
          'My backpack is blue and has a red zip.',
        ),
        question: 'Welche Farbe hat der Reißverschluss?',
        options: ['Blau.', 'Schwarz.', 'Rot.'],
        answer: 2,
        lesson: t(
          '„Hat einen“ steht im Akkusativ: der Reißverschluss → einen Reißverschluss.',
          '„Haben“ Akkusativ alır: der Reißverschluss → einen Reißverschluss.',
          '“Haben” takes the accusative: der Reißverschluss → einen Reißverschluss.',
        ),
      },
      {
        place: 'Fundbüro',
        person: 'Nora',
        line: 'Rucksack A hat einen schwarzen Reißverschluss. Rucksack B hat einen roten.',
        meaning: t(
          'Die Verschlüsse unterscheiden die beiden Fundstücke.',
          'A çantasının fermuarı siyah. B çantasınınki kırmızı.',
          'Backpack A has a black zip. Backpack B has a red one.',
        ),
        question: 'Welcher Rucksack passt zu Leas Beschreibung?',
        options: ['Rucksack B.', 'Rucksack A.', 'Keiner.'],
        answer: 0,
        lesson: t(
          '„Einen roten“ ersetzt hier „einen roten Reißverschluss“.',
          '„Einen roten“ ifadesinde Reißverschluss tekrar edilmiyor ama anlamı korunuyor.',
          '“Einen roten” stands for “einen roten Reißverschluss”.',
        ),
      },
      {
        place: 'Inhalt',
        person: 'Lea',
        line: 'In meinem Rucksack ist ein Buch, aber kein Laptop. In B liegt nur ein Buch.',
        meaning: t(
          'Auch der Inhalt von B passt zur Beschreibung.',
          'Çantamda kitap var ama bilgisayar yok. B’de yalnızca bir kitap var.',
          'My backpack has a book but no laptop. B contains only a book.',
        ),
        question: 'Was ist nicht in Leas Rucksack?',
        options: ['Ein Buch.', 'Ein Laptop.', 'Ein Reißverschluss.'],
        answer: 1,
        lesson: t(
          '„Kein“ verneint ein Nomen: kein Laptop.',
          'İsimleri olumsuz yaparken „kein“ kullanılır: kein Laptop.',
          '“Kein” negates a noun: kein Laptop.',
        ),
      },
    ],
    question: 'Welches Fundstück gehört nach diesen Hinweisen Lea?',
    options: [
      'A: schwarzer Reißverschluss.',
      'Beide Rucksäcke.',
      'B: roter Reißverschluss und Buch.',
    ],
    answer: 2,
    explanation: t(
      'Farbe, Reißverschluss und Inhalt passen nur bei B zusammen.',
      'Yalnızca renge bakmak yetmez. Kırmızı fermuar ve kitap birlikte B’yi doğruluyor.',
      'Colour alone is insufficient. The red zip and book both identify B.',
    ),
    phrase: 'In meinem Rucksack ist kein Laptop.',
    cue: t(
      'Verneine, dass ein Laptop in deinem Rucksack ist.',
      'Sırt çantamda dizüstü bilgisayar yok.',
      'There is no laptop in my backpack.',
    ),
    rule: t(
      'Ort: in + Dativ. Negation des Nomens: kein Laptop.',
      'Konum: in + Dativ → meinem Rucksack. Olumsuz isim: kein Laptop.',
      'Location: in + dative → meinem Rucksack. Noun negation: kein Laptop.',
    ),
  },
  {
    id: 'paket',
    level: 'A2',
    icon: 'letter',
    title: t(
      'Die Nachricht an der Tür',
      'Kapıdaki mesaj',
      'The note on the door',
    ),
    brief: t(
      'Ein Paket ist angekommen, aber die Wohnung ist leer. Folge der Nachricht.',
      'Paket gelmiş ama evde kimse yok. Mesajı takip et.',
      'A parcel has arrived, but nobody is home. Follow the note.',
    ),
    evidence: [
      {
        place: 'Haustür',
        person: 'Zusteller',
        line: 'Ich habe das Paket bei Frau Berger im zweiten Stock abgegeben.',
        meaning: t(
          'Eine Nachbarin hat das Paket angenommen.',
          'Paketi ikinci kattaki Bayan Berger’e teslim ettim.',
          'I left the parcel with Ms Berger on the second floor.',
        ),
        question: 'Wer hat das Paket angenommen?',
        options: ['Frau Berger.', 'Der Hausmeister.', 'Der Bäcker.'],
        answer: 0,
        lesson: t(
          '„Bei“ + Dativ bezeichnet hier die Person, bei der etwas liegt.',
          '„Bei“ + Dativ, paketin kimin yanında olduğunu anlatır.',
          '“Bei” + dative identifies the person holding the parcel.',
        ),
      },
      {
        place: 'Notiz',
        person: 'Frau Berger',
        line: 'Ich bin bis 17 Uhr bei der Arbeit. Danach bin ich zu Hause.',
        meaning: t(
          'Vor 17 Uhr ist Frau Berger nicht zu Hause.',
          'Saat 17’ye kadar işteyim. Sonra evdeyim.',
          'I am at work until 5 pm. Afterwards I am at home.',
        ),
        question: 'Wann ist Frau Berger zu Hause?',
        options: ['Vor 17 Uhr.', 'Nach der Arbeit.', 'Den ganzen Tag.'],
        answer: 1,
        lesson: t(
          '„Bis“ markiert ein Ende. „Danach“ heißt nach diesem Zeitpunkt.',
          '„Bis“ bitiş sınırını, „danach“ o zamandan sonrasını anlatır.',
          '“Bis” marks an endpoint; “danach” means afterwards.',
        ),
      },
      {
        place: 'Klingelschild',
        person: 'Hausverwaltung',
        line: 'Berger: zweiter Stock, Tür links. Braun: zweiter Stock, Tür rechts.',
        meaning: t(
          'Die Namen und Seiten müssen zusammenpassen.',
          'Berger: ikinci kat, soldaki kapı. Braun: ikinci kat, sağdaki kapı.',
          'Berger: second floor, left door. Braun: second floor, right door.',
        ),
        question: 'Welche Tür gehört Frau Berger?',
        options: [
          'Erdgeschoss rechts.',
          'Zweiter Stock rechts.',
          'Zweiter Stock links.',
        ],
        answer: 2,
        lesson: t(
          '„Links“ und „rechts“ beschreiben die Richtung.',
          '„Links“ sol, „rechts“ sağ. Kat ve yön bilgisini birlikte oku.',
          '“Links” means left; “rechts” means right. Combine floor and direction.',
        ),
      },
    ],
    question: 'Wie holst du das Paket ab?',
    options: [
      'Vor 17 Uhr bei Braun.',
      'Nach 17 Uhr, zweiter Stock links.',
      'Um 12 Uhr im Erdgeschoss.',
    ],
    answer: 1,
    explanation: t(
      'Das Paket ist bei Berger. Sie ist nach der Arbeit zu Hause, links im zweiten Stock.',
      'Kişi, saat ve kapı eşleşmeli: Berger, 17’den sonra, ikinci kat sol.',
      'Match person, time and door: Berger, after 5 pm, second floor left.',
    ),
    phrase: 'Ich hole das Paket nach der Arbeit ab.',
    cue: t(
      'Sage, dass du das Paket nach der Arbeit abholen wirst.',
      'Paketi işten sonra alacağım.',
      'I will collect the parcel after work.',
    ),
    rule: t(
      'Abholen → hole … ab. Nach + Dativ: nach der Arbeit.',
      'Abholen ayrılır: hole … ab. Nach + Dativ → nach der Arbeit.',
      'Abholen separates: hole … ab. Nach takes the dative: nach der Arbeit.',
    ),
  },
  {
    id: 'cafe',
    level: 'B1',
    icon: 'cup',
    title: t(
      'Die doppelte Reservierung',
      'Çift rezervasyon',
      'The double booking',
    ),
    brief: t(
      'Zwei Gruppen erwarten denselben Tisch. Finde eine passende Lösung.',
      'İki grup aynı masayı bekliyor. Uygun çözümü bul.',
      'Two groups expect the same table. Find a workable solution.',
    ),
    evidence: [
      {
        place: 'E-Mail',
        person: 'Gruppe A',
        line: 'Wir kommen zu sechst. Da eine Person im Rollstuhl sitzt, brauchen wir einen stufenlosen Zugang.',
        meaning: t(
          'Die Gruppe benötigt einen Zugang ohne Stufen.',
          'Altı kişi geliyoruz. Bir kişi tekerlekli sandalyede olduğu için basamaksız giriş gerekiyor.',
          'There are six of us. Since one person uses a wheelchair, we need step-free access.',
        ),
        question: 'Warum braucht Gruppe A einen stufenlosen Zugang?',
        options: [
          'Weil sie draußen sitzen möchte.',
          'Weil eine Person einen Rollstuhl nutzt.',
          'Weil sie zu spät kommt.',
        ],
        answer: 1,
        lesson: t(
          '„Da“ nennt einen Grund. Im Nebensatz steht das Verb am Ende.',
          '„Da“ neden bildirir. Yan cümlede fiil sona gider: … sitzt.',
          '“Da” introduces a reason. The subordinate clause puts the verb last.',
        ),
      },
      {
        place: 'Tischplan',
        person: 'Service',
        line: 'Der Tisch im Erdgeschoss hat sechs Plätze. Die Terrasse hat acht Plätze, ist aber nur über Stufen erreichbar.',
        meaning: t(
          'Nur das Erdgeschoss erfüllt den benötigten Zugang.',
          'Zemin kattaki masa altı kişilik. Teras sekiz kişilik ama yalnızca merdivenle ulaşılabiliyor.',
          'The ground-floor table seats six. The terrace seats eight but is only accessible via steps.',
        ),
        question: 'Welcher Bereich ist für Gruppe A geeignet?',
        options: [
          'Nur die Terrasse.',
          'Keiner der beiden.',
          'Das Erdgeschoss.',
        ],
        answer: 2,
        lesson: t(
          '„Aber“ zeigt einen Gegensatz: genug Plätze, jedoch kein passender Zugang.',
          '„Aber“ karşıtlık kurar. Yer sayısı yeterli olsa da erişim uygun değil.',
          '“Aber” introduces contrast: enough seats, but unsuitable access.',
        ),
      },
      {
        place: 'Telefon',
        person: 'Gruppe B',
        line: 'Wir sind vier Personen und können auch auf der Terrasse sitzen, sofern es dort noch Platz gibt.',
        meaning: t(
          'Gruppe B akzeptiert die Terrasse unter einer Bedingung.',
          'Dört kişiyiz; yer varsa terasta da oturabiliriz.',
          'There are four of us and we can sit on the terrace, provided there is space.',
        ),
        question: 'Unter welcher Bedingung nimmt Gruppe B die Terrasse?',
        options: [
          'Wenn dort Platz ist.',
          'Nur bei Regen.',
          'Wenn es keine Stufen gibt.',
        ],
        answer: 0,
        lesson: t(
          '„Sofern“ bedeutet „wenn / unter der Bedingung, dass“.',
          '„Sofern“ şart bildirir: eğer, şu koşulla ki.',
          '“Sofern” means provided that, introducing a condition.',
        ),
      },
    ],
    question: 'Welche Lösung erfüllt die genannten Bedürfnisse?',
    options: [
      'A ins Erdgeschoss, B auf die Terrasse.',
      'A auf die Terrasse, B ins Erdgeschoss.',
      'Beide Gruppen an den Sechsertisch.',
    ],
    answer: 0,
    explanation: t(
      'A braucht stufenlosen Zugang und sechs Plätze. B passt mit vier Personen auf die freie Achterterrasse.',
      'A için erişim ve altı koltuk gerekli. B’nin dört kişisi sekiz kişilik terasa sığıyor.',
      'A needs step-free access and six seats. B’s four people fit on the eight-seat terrace.',
    ),
    phrase: 'Wir brauchen einen stufenlosen Zugang zum Tisch.',
    cue: t(
      'Bitte um einen Tisch, den man ohne Stufen erreichen kann.',
      'Basamaksız ulaşabileceğimiz bir masaya ihtiyacımız var.',
      'We need a table accessible without steps.',
    ),
    rule: t(
      'Brauchen + Akkusativ: einen stufenlosen Zugang. Zum = zu dem.',
      'Brauchen + Akkusativ: einen stufenlosen Zugang. Zum = zu dem.',
      'Brauchen takes the accusative: einen stufenlosen Zugang. Zum = zu dem.',
    ),
  },
  {
    id: 'termin',
    level: 'B1',
    icon: 'clock',
    title: t(
      'Das unmögliche Alibi',
      'İmkânsız zaman çizelgesi',
      'The impossible timeline',
    ),
    brief: t(
      'Drei Angaben, ein Widerspruch. Prüfe die Zeiten, ohne jemanden vorschnell zu beschuldigen.',
      'Üç bilgi, bir çelişki. Kimseyi acele suçlamadan saatleri kontrol et.',
      'Three statements, one contradiction. Check the times without jumping to accusations.',
    ),
    evidence: [
      {
        place: 'Aussage',
        person: 'Paul',
        line: 'Ich bin erst um 15:20 Uhr vom Büro losgefahren. Vorher war ich die ganze Zeit dort.',
        meaning: t(
          'Paul sagt, dass er bis 15:20 Uhr im Büro war.',
          'Ofisten ancak 15.20’de çıktım. Öncesinde hep oradaydım.',
          'I only left the office at 3:20 pm. Before that I was there the whole time.',
        ),
        question: 'Wann hat Paul laut seiner Aussage das Büro verlassen?',
        options: ['Um 15 Uhr.', 'Um 15:10 Uhr.', 'Um 15:20 Uhr.'],
        answer: 2,
        lesson: t(
          '„Erst“ betont: nicht früher als zu diesem Zeitpunkt.',
          '„Erst“ burada daha önce değil, ancak o saatte anlamını vurgular.',
          '“Erst” stresses not until that time.',
        ),
      },
      {
        place: 'Fahrplan',
        person: 'Verbindung',
        line: 'Vom Büro zum Café dauert der schnellste mögliche Weg mindestens zwanzig Minuten.',
        meaning: t(
          'Auch die schnellste Verbindung braucht zwanzig Minuten.',
          'Ofisten kafeye mümkün olan en hızlı yol en az yirmi dakika sürüyor.',
          'The fastest possible journey from the office to the café takes at least twenty minutes.',
        ),
        question: 'Wann wäre Paul frühestens im Café?',
        options: ['Um 15:20 Uhr.', 'Um 15:40 Uhr.', 'Um 15:30 Uhr.'],
        answer: 1,
        lesson: t(
          '„Mindestens“ bezeichnet eine Untergrenze. 15:20 + 20 Minuten = 15:40.',
          '„Mindestens“ en az demek. 15.20 + 20 dakika = 15.40.',
          '“Mindestens” sets a minimum. 3:20 + 20 minutes = 3:40.',
        ),
      },
      {
        place: 'Quittung',
        person: 'Café',
        line: 'Eine auf Pauls Namen ausgestellte Quittung zeigt 15:30 Uhr. Ob die Uhr richtig eingestellt war, ist unbekannt.',
        meaning: t(
          'Die Quittung liefert eine Zeit, aber ihre Uhr ist nicht überprüft.',
          'Paul adına kesilen fişte 15.30 yazıyor. Saatin doğru ayarlanıp ayarlanmadığı bilinmiyor.',
          'A receipt in Paul’s name shows 3:30 pm. Whether the clock was correct is unknown.',
        ),
        question: 'Was ist noch nicht überprüft?',
        options: [
          'Ob die Uhr richtig ging.',
          'Ob Paul einen Namen hat.',
          'Ob zwanzig Minuten eine Stunde sind.',
        ],
        answer: 0,
        lesson: t(
          '„Ob“ leitet eine indirekte Ja-Nein-Frage ein. Unbekannt heißt nicht falsch.',
          '„Ob“ dolaylı evet-hayır sorusu kurar. Bilinmiyor olması yanlış olduğu anlamına gelmez.',
          '“Ob” introduces an indirect yes/no question. Unknown does not mean false.',
        ),
      },
    ],
    question: 'Welche Schlussfolgerung ist durch die Hinweise gedeckt?',
    options: [
      'Paul lügt mit Sicherheit.',
      'Es gibt keinen Widerspruch.',
      'Die Zeiten widersprechen sich und müssen geprüft werden.',
    ],
    answer: 2,
    explanation: t(
      'Früheste Ankunft: 15:40. Die Quittung zeigt 15:30. Das ist ein Widerspruch, aber kein Beweis für eine Lüge.',
      'En erken varış 15.40, fiş 15.30. Çelişki var; fiş saati doğrulanmadan yalan söylüyor denemez.',
      'Earliest arrival is 3:40, but the receipt says 3:30. This is a contradiction, not proof of a lie.',
    ),
    phrase: 'Die Zeiten müssen noch überprüft werden.',
    cue: t(
      'Sage, dass die Zeitangaben noch nicht verifiziert sind.',
      'Saat bilgilerinin hâlâ kontrol edilmesi gerekiyor.',
      'The times still need to be checked.',
    ),
    rule: t(
      'Passiv mit Modalverb: müssen + Partizip II + werden.',
      'Modal fiilli edilgen: müssen + Partizip II + werden.',
      'Passive with a modal: müssen + past participle + werden.',
    ),
  },
];
