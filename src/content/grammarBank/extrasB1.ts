import type { TopicExtras } from './types';

// B1 enrichment: more examples, a longer practice set, related topics and course modules.
export const B1_EXTRAS: Record<string, TopicExtras> = {
  genitiv: {
    examples: [['Das ist die Wohnung meiner Eltern.', 'Bu annemle babamın dairesi.'], ['Der Name des Hotels ist schwer.', 'Otelin adı zor.']],
    checks: [
      { prompt: 'Die Farbe ___ Autos gefällt mir. (das Auto)', options: ['des', 'dem', 'der'], answer: 'des', explanation: 'Nötr Genitiv: des Autos (isim -s alır).' },
      { prompt: 'Das Büro ___ Chefin ist oben. (die Chefin)', options: ['der', 'des', 'die'], answer: 'der', explanation: 'Dişil Genitiv: der Chefin (isim ek almaz).' },
      { prompt: 'Annas Auto — kesme işareti gerekir mi?', options: ['Hayır: Annas Auto', 'Evet: Anna’s Auto', 'Evet: Annas’ Auto'], answer: 'Hayır: Annas Auto', explanation: 'Almancada özel isim Genitivi normalde kesme işaretsiz yazılır: Annas Auto.' },
    ],
    related: ['genitivpraepositionen', 'n-deklination', '3.22'],
    modules: ['b1-m05'],
  },
  'n-deklination': {
    examples: [['Ich frage den Kollegen.', 'İş arkadaşına soruyorum.'], ['Der Arzt hilft dem Patienten.', 'Doktor hastaya yardım ediyor.']],
    checks: [
      { prompt: 'Ich helfe dem ___. (der Kunde)', options: ['Kunden', 'Kunde', 'Kundes'], answer: 'Kunden', explanation: 'n-Deklination: Nominativ dışında -n: dem Kunden.' },
      { prompt: 'Kennst du Herrn Berger? — “Herrn” neden?', options: ['Herr n-Deklination ile çekimlenir', 'Yazım hatası', 'Çoğul biçim'], answer: 'Herr n-Deklination ile çekimlenir', explanation: 'der Herr → den/dem/des Herrn.' },
      { prompt: 'Wie ist Ihr ___? (der Name, Nominativ)', options: ['Name', 'Namen', 'Names'], answer: 'Name', explanation: 'Nominativ ek almaz: der Name; Genitiv özel: des Namens.' },
    ],
    related: ['genitiv', '3.7'],
    modules: ['b1-m05'],
  },
  plusquamperfekt: {
    examples: [['Nachdem wir gegessen hatten, gingen wir spazieren.', 'Yemek yedikten sonra yürüyüşe çıktık.'], ['Ich hatte den Schlüssel vergessen.', 'Anahtarı unutmuştum.']],
    checks: [
      { prompt: 'Nachdem er die Arbeit beendet ___, ging er nach Hause.', options: ['hatte', 'hat', 'war'], answer: 'hatte', explanation: 'beenden haben ile; daha önceki geçmiş: hatte … beendet.' },
      { prompt: 'Der Zug ___ schon abgefahren.', options: ['war', 'hatte', 'ist'], answer: 'war', explanation: 'abfahren (hareket) sein ile: war … abgefahren.' },
      { prompt: 'Hangisi daha önce oldu? “Als ich ankam, hatte der Film schon begonnen.”', options: ['Filmin başlaması', 'Benim varmam', 'İkisi aynı anda'], answer: 'Filmin başlaması', explanation: 'Plusquamperfekt (hatte begonnen) öbür geçmiş olaydan önceyi anlatır.' },
    ],
    related: ['praeteritum', '3.17', 'temporalsaetze'],
    modules: ['b1-m01'],
  },
  'futur-eins': {
    examples: [['Morgen wird es regnen.', 'Yarın yağmur yağacak.'], ['Ich werde dir helfen, versprochen!', 'Sana yardım edeceğim, söz!']],
    checks: [
      { prompt: 'Du ___ das schaffen! (söz/tahmin)', options: ['wirst', 'wird', 'werdet'], answer: 'wirst', explanation: 'werden, du: wirst + mastar.' },
      { prompt: 'Hangisi Passiv, Futur değil?', options: ['Das Haus wird gebaut.', 'Er wird kommen.', 'Wir werden reisen.'], answer: 'Das Haus wird gebaut.', explanation: 'werden + Partizip II = Passiv; werden + mastar = Futur.' },
      { prompt: 'Er sagt, dass er morgen kommen ___.', options: ['wird', 'werden', 'wurde'], answer: 'wird', explanation: 'Yan cümlede çekimli werden sona gider: … kommen wird.' },
    ],
    related: ['passiv', 'futur-zwei', 'subjektive-modalverben'],
    modules: ['b1-m09'],
  },
  'konjunktiv-zwei': {
    examples: [['Ich hätte gern ein Glas Wasser.', 'Bir bardak su rica ederim.'], ['Wenn ich du wäre, würde ich das Angebot annehmen.', 'Senin yerinde olsam teklifi kabul ederdim.']],
    checks: [
      { prompt: '___ Sie mir bitte helfen? (kibar, können)', options: ['Könnten', 'Können', 'Konnten'], answer: 'Könnten', explanation: 'Kibar rica: Konjunktiv II könnten (konnten = geçmiş).' },
      { prompt: 'Wenn ich reich ___, würde ich reisen.', options: ['wäre', 'war', 'bin'], answer: 'wäre', explanation: 'Gerçek dışı koşul: sein → wäre.' },
      { prompt: 'Du ___ mehr schlafen. (tavsiye)', options: ['solltest', 'sollst', 'solltet'], answer: 'solltest', explanation: 'Tavsiye: sollen, Konjunktiv II, du → solltest.' },
    ],
    related: ['konjunktiv-zwei-vergangenheit', 'irreale-kondition-vergleich', 'indirekte-fragen'],
    modules: ['a2-m10', 'b1-m07'],
  },
  passiv: {
    examples: [['Hier wird Deutsch gesprochen.', 'Burada Almanca konuşulur.'], ['Das Paket wurde gestern geliefert.', 'Paket dün teslim edildi.']],
    checks: [
      { prompt: 'Die Briefe ___ morgen verschickt. (çoğul)', options: ['werden', 'wird', 'wurden'], answer: 'werden', explanation: 'Özne çoğul (die Briefe): werden + Partizip II.' },
      { prompt: 'Die Brücke ___ 1990 gebaut. (geçmiş)', options: ['wurde', 'wird', 'ist'], answer: 'wurde', explanation: 'Präteritum Passiv: wurde + Partizip II.' },
      { prompt: 'Das Medikament muss zweimal täglich eingenommen ___.', options: ['werden', 'wird', 'worden'], answer: 'werden', explanation: 'Modal + Passiv: … Partizip II + werden (mastar).' },
    ],
    related: ['zustandspassiv', 'passiversatz', 'futur-eins'],
    modules: ['b1-m04'],
  },
  'infinitiv-zu': {
    examples: [['Es ist wichtig, pünktlich zu sein.', 'Dakik olmak önemli.'], ['Ich habe keine Lust, heute zu kochen.', 'Bugün yemek yapmaya hevesim yok.']],
    checks: [
      { prompt: 'Ich versuche, dich ___. (anrufen)', options: ['anzurufen', 'zu anrufen', 'anrufen zu'], answer: 'anzurufen', explanation: 'Ayrılan fiilde zu ön ekle kökün arasına girer: anzurufen.' },
      { prompt: 'Hangisinde zu gelmez?', options: ['Ich kann schwimmen.', 'Ich habe Zeit, zu schwimmen.', 'Ich vergesse, zu schwimmen.'], answer: 'Ich kann schwimmen.', explanation: 'Modal fiillerden sonra zu kullanılmaz.' },
      { prompt: 'Du brauchst nicht ___ kommen.', options: ['zu', 'um', '—'], answer: 'zu', explanation: 'nicht brauchen + zu + mastar: Du brauchst nicht zu kommen.' },
    ],
    related: ['zweck-und-begleitung', '3.11'],
    modules: ['b1-m02'],
  },
  'zweck-und-begleitung': {
    examples: [['Ich spare, um ein Auto zu kaufen.', 'Araba almak için para biriktiriyorum.'], ['Er ging, ohne Tschüss zu sagen.', 'Hoşça kal demeden gitti.']],
    checks: [
      { prompt: 'Ich lerne Deutsch, ___ in Wien zu arbeiten.', options: ['um', 'damit', 'ohne'], answer: 'um', explanation: 'Özne aynı (ich) → um … zu.' },
      { prompt: 'Ich spreche laut, ___ alle mich hören.', options: ['damit', 'um', 'statt'], answer: 'damit', explanation: 'Özne farklı (ich / alle) → damit + yan cümle.' },
      { prompt: '___ zu arbeiten, spielt er am Handy. (çalışacağına)', options: ['Statt', 'Um', 'Ohne'], answer: 'Statt', explanation: 'Bir eylemin yerine başka eylem: statt … zu.' },
    ],
    related: ['infinitiv-zu', 'weil-dass-wenn'],
    modules: ['a2-m07', 'b1-m02'],
  },
  temporalsaetze: {
    examples: [['Während ich koche, hört sie Musik.', 'Ben yemek yaparken o müzik dinliyor.'], ['Bevor du gehst, mach bitte das Licht aus.', 'Gitmeden önce lütfen ışığı kapat.']],
    checks: [
      { prompt: '___ ich ein Kind war, wohnten wir in Izmir. (bir kez, geçmiş)', options: ['Als', 'Wenn', 'Wann'], answer: 'Als', explanation: 'Geçmişte tek seferlik dönem/olay: als.' },
      { prompt: 'Immer ___ es regnet, bleibe ich zu Hause.', options: ['wenn', 'als', 'wann'], answer: 'wenn', explanation: 'Tekrarlanan durum: (immer) wenn.' },
      { prompt: '___ ich in Wien wohne, fahre ich Rad. (…den beri)', options: ['Seitdem', 'Bevor', 'Bis'], answer: 'Seitdem', explanation: 'Geçmişte başlayıp süren durum: seit(dem).' },
    ],
    related: ['plusquamperfekt', 'zeitpraepositionen', 'weil-dass-wenn'],
    modules: ['a2-m11', 'b1-m01'],
  },
  'konzessiv-konditional': {
    examples: [['Obwohl es spät war, arbeitete sie weiter.', 'Geç olmasına rağmen çalışmaya devam etti.'], ['Falls du Hilfe brauchst, ruf mich an.', 'Yardıma ihtiyacın olursa beni ara.']],
    checks: [
      { prompt: 'Er kommt mit, ___ er müde ist.', options: ['obwohl', 'trotzdem', 'weil'], answer: 'obwohl', explanation: 'Yan cümle + fiil sonda + karşıtlık: obwohl.' },
      { prompt: 'Er ist müde. ___ kommt er mit.', options: ['Trotzdem', 'Obwohl', 'Falls'], answer: 'Trotzdem', explanation: 'Ana cümlede, fiil hemen sonra: trotzdem.' },
      { prompt: '___ es morgen regnet, bleiben wir zu Hause. (olursa diye)', options: ['Falls', 'Obwohl', 'Trotzdem'], answer: 'Falls', explanation: 'Olası koşul: falls (≈ wenn).' },
    ],
    related: ['deshalb-trotzdem', 'weil-dass-wenn', 'genitivpraepositionen'],
    modules: ['b1-m12'],
  },
  'relativsaetze-erweitert': {
    examples: [['Das ist der Kollege, dessen Frau Ärztin ist.', 'Bu, karısı doktor olan iş arkadaşı.'], ['Die Stadt, in der ich lebe, ist klein.', 'Yaşadığım şehir küçük.']],
    checks: [
      { prompt: 'Das ist die Frau, ___ ich geholfen habe.', options: ['der', 'die', 'denen'], answer: 'der', explanation: 'helfen + Dativ, dişil: der.' },
      { prompt: 'Das ist der Nachbar, ___ Hund immer bellt.', options: ['dessen', 'deren', 'dem'], answer: 'dessen', explanation: 'Sahip eril (der Nachbar) → dessen.' },
      { prompt: 'Alles, ___ du sagst, stimmt.', options: ['was', 'das', 'wo'], answer: 'was', explanation: 'alles, etwas, nichts, das Beste … → ilgi zamiri was.' },
    ],
    related: ['relativsaetze-basis', 'genitiv'],
    modules: ['b1-m03'],
  },
  'paarige-konnektoren': {
    examples: [['Ich trinke weder Kaffee noch Tee.', 'Ne kahve ne çay içerim.'], ['Je länger ich in Wien wohne, desto besser gefällt es mir.', 'Viyana’da ne kadar uzun yaşarsam o kadar çok hoşuma gidiyor.']],
    checks: [
      { prompt: 'Entweder wir fahren mit dem Zug ___ mit dem Auto.', options: ['oder', 'noch', 'als auch'], answer: 'oder', explanation: 'entweder … oder: ya … ya da.' },
      { prompt: 'Sie spricht nicht nur Deutsch, ___ auch Englisch.', options: ['sondern', 'aber', 'oder'], answer: 'sondern', explanation: 'nicht nur … sondern auch.' },
      { prompt: 'Je mehr ich übe, ___ besser spreche ich.', options: ['desto', 'als', 'so'], answer: 'desto', explanation: 'je + Komparativ …, desto/umso + Komparativ.' },
    ],
    related: ['konsekutiv-modal-vergleich', '3.20'],
    modules: ['b1-m08'],
  },
};
