import type { Module } from '@/types/content';

// A2 · Modül 12 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında (+ Jause / Heuriger gibi Avusturya kelimeleri); cümleler özgün.
export const a2m12: Module = {
  id: 'a2-m12',
  order: 12,
  title: 'Yemek, Davet ve Restoran',
  titleDe: 'Essen & Einladungen',
  goal: 'Restoranda kibarca sipariş verip öneri isteyebilir, bir tarifi anlatabilir (Relativsatz önizlemesi) ve bir daveti kabul ya da reddedebilirim.',
  icon: 'UtensilsCrossed',
  lessons: [
    {
      id: 'a2-m12-l1',
      order: 1,
      title: 'Restoranda: Ich hätte gern … / Was würden Sie empfehlen?',
      canDo: 'Restoranda kibar sipariş verebilir, öneri isteyebilir ve alerjimi ya da tercihimi söyleyebilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Restoran',
          items: [
            { de: 'das Gasthaus', tr: 'lokanta (geleneksel, AT/BY)', pron: 'gast-haus', article: 'das', plural: 'die Gasthäuser' },
            { de: 'das Gericht', tr: 'yemek (tabak); mahkeme', pron: 'ge-riht', article: 'das', plural: 'die Gerichte' },
            { de: 'die Hauptspeise', tr: 'ana yemek', pron: 'haupt-şpayze', article: 'die', plural: 'die Hauptspeisen' },
            { de: 'die Nachspeise', tr: 'tatlı (yemek sonu)', pron: 'naah-şpayze', article: 'die', plural: 'die Nachspeisen' },
            { de: 'die Beilage', tr: 'garnitür, yan yemek', pron: 'bay-laage', article: 'die', plural: 'die Beilagen' },
            { de: 'vegetarisch', tr: 'vejetaryen', pron: 'vegetaariş' },
            { de: 'die Allergie', tr: 'alerji', pron: 'alergii', article: 'die', plural: 'die Allergien' },
            { de: 'allergisch (gegen)', tr: '(-e) alerjisi olan', pron: 'alergiş' },
            { de: 'probieren', tr: 'tadına bakmak, denemek', pron: 'probiirın' },
            { de: 'frisch', tr: 'taze', pron: 'friş' },
            { de: 'sauer', tr: 'ekşi; (konuşma dilinde) kızgın', pron: 'zauır' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 würde + mastar: istek, tercih, öneri',
          explanationMd:
            '**würde** + mastar (sonda) isteği ve öneriyi yumuşatır: *Ich **würde** gern den Fisch **probieren**.* Tercih için **würde lieber**: *Ich würde lieber draußen sitzen.* Öneri istemek: *Was **würden** Sie **empfehlen**?* Sipariş için en sık: **Ich hätte gern** + Akkusativ / **Ich nehme** … Garsona: **Könnten wir** bitte **zahlen**?',
          tables: [
            {
              headers: ['Amaç', 'Kalıp'],
              rows: [
                ['Sipariş', 'Ich hätte gern das Schnitzel mit Salat.'],
                ['İstek', 'Ich würde gern die Nachspeise probieren.'],
                ['Tercih', 'Wir würden lieber am Fenster sitzen.'],
                ['Öneri istemek', 'Was würden Sie heute empfehlen?'],
              ],
            },
          ],
          examples: [
            { de: 'Ich bin allergisch gegen Nüsse. Ist in der Soße etwas drin?', tr: 'Fındık/fıstığa alerjim var. Sosta öyle bir şey var mı?' },
            { de: 'Haben Sie auch etwas Vegetarisches?', tr: 'Vejetaryen bir şeyiniz de var mı?' },
            { de: 'Könnten wir bitte getrennt zahlen?', tr: 'Ayrı ayrı ödeyebilir miyiz lütfen?' },
          ],
          pitfalls: [
            'Ich würde gern … probieren → mastar sonda.',
            'allergisch gegen + Akkusativ: gegen den Fisch, gegen Milch.',
            'Ich möchte / Ich hätte gern ikisi de kibar; "Ich will" sert durur.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Bir Gasthaus’ta',
          register: 'formell',
          lines: [
            { speaker: 'Kellnerin', de: 'Grüß Gott! Haben Sie schon gewählt?', tr: 'Merhaba! Seçiminizi yaptınız mı?' },
            { speaker: 'Gülben', de: 'Noch nicht ganz. Was würden Sie heute empfehlen?', tr: 'Tam değil. Bugün ne önerirsiniz?' },
            { speaker: 'Kellnerin', de: 'Der Zander ist ganz frisch, mit Kartoffeln als Beilage.', tr: 'Uzunlevrek çok taze, garnitür olarak patatesle.' },
            { speaker: 'Gülben', de: 'Gut, den hätte ich gern. Und meine Freundin Emma ist Vegetarierin. Haben Sie eine vegetarische Hauptspeise?', tr: 'İyi, onu alayım. Arkadaşım Emma da vejetaryen. Vejetaryen bir ana yemeğiniz var mı?' },
            { speaker: 'Kellnerin', de: 'Ja, die Käsespätzle. Und als Nachspeise würde ich den Kaiserschmarrn empfehlen.', tr: 'Evet, peynirli Spätzle. Tatlı olarak da Kaiserschmarrn’ı öneririm.' },
            { speaker: 'Emma', de: 'Den würde ich gern probieren. Aber ich bin allergisch gegen Nüsse. Sind da Nüsse drin?', tr: 'Onu denemek isterim. Ama fındık/fıstığa alerjim var. İçinde var mı?' },
            { speaker: 'Kellnerin', de: 'Nein, aber ich frage in der Küche noch einmal nach.', tr: 'Hayır, ama mutfağa bir kez daha soracağım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Speisekarte',
          textDe:
            'Gasthaus Zur Linde – Tagesmenü. Vorspeise: Frittatensuppe. Hauptspeise: Wiener Schnitzel mit Erdäpfelsalat oder Gemüselaibchen mit Reis (vegetarisch). Nachspeise: Apfelstrudel. Hinweis: Bitte fragen Sie unser Personal nach Allergenen. Montag Ruhetag.',
          textTr:
            'Gasthaus Zur Linde – Günün menüsü. Başlangıç: Frittaten çorbası (krep şeritli et suyu). Ana yemek: Patates salatalı Viyana şnitzeli ya da pirinçli sebze köftesi (vejetaryen). Tatlı: Elmalı strudel. Not: Alerjenleri lütfen personelimize sorun. Pazartesi kapalı.',
          questions: [
            { q: 'Welche Hauptspeise ist vegetarisch?', a: 'Gemüselaibchen mit Reis.' },
            { q: 'Wann ist das Gasthaus geschlossen?', a: 'Am Montag.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Was würden Sie heute empfehlen?', answer: 'Was würden Sie heute empfehlen?', tr: 'Bugün ne önerirsiniz?' },
            { kind: 'fill', promptMd: '"Tatlıyı denemek isterim." → Ich ___ gern die Nachspeise probieren.', blanks: [{ answer: 'würde' }] },
            { kind: 'fill', promptMd: '"Fındığa alerjim var." → Ich bin allergisch ___ Nüsse.', blanks: [{ answer: 'gegen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Der Fisch ist ganz ___ .', blanks: [{ answer: 'frisch' }], audioText: 'Der Fisch ist ganz frisch.', hint: 'Balık çok taze.' },
            { kind: 'mc', promptMd: '"Dışarıda oturmayı tercih ederiz."', options: ['Wir würden lieber draußen sitzen.', 'Wir würden draußen lieber sitzen zu.', 'Wir lieber würden draußen sitzen.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"die Beilage" ne demek?', options: ['garnitür', 'tatlı', 'hesap'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Vejetaryen bir ana yemeğiniz var mı?"', answer: 'Haben Sie eine vegetarische Hauptspeise', alts: ['Haben Sie ein vegetarisches Hauptgericht'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Hauptspeise', right: 'ana yemek' }, { left: 'die Nachspeise', right: 'tatlı' }, { left: 'probieren', right: 'tadına bakmak' }, { left: 'frisch', right: 'taze' }, { left: 'die Allergie', right: 'alerji' }] },
            { kind: 'order', promptMd: '„Ayrı ayrı ödeyebilir miyiz lütfen?“', words: ['Könnten', 'wir', 'bitte', 'getrennt', 'zahlen?'], answer: 'Könnten wir bitte getrennt zahlen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Garson ne öneriyor?', audioText: 'Als Nachspeise würde ich heute den Apfelstrudel empfehlen.', options: ['Elmalı strudel', 'Balık', 'Çorba'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Hinweis: Bitte fragen Sie unser Personal nach Allergenen. Montag Ruhetag.', statement: 'Das Gasthaus hat am Montag geöffnet.', answer: false, explanation: 'Ruhetag = kapalı gün → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Restoranda: öneri iste, bir ana yemek ve tatlı sipariş et, bir alerji ya da tercih söyle, hesabı iste.',
          modelPhrases: [
            'Was würden Sie empfehlen? = Ne önerirsiniz?',
            'Ich hätte gern die Suppe und danach das Schnitzel. = Çorba, ardından da şnitzel alayım.',
            'Ich bin allergisch gegen Milch. = Süte alerjim var.',
            'Könnten wir bitte zahlen? = Hesabı alabilir miyiz lütfen?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da yemek kültürü',
          bodyMd:
            'Öğle saatlerinde iş yerinde sık duyulan selam **"Mahlzeit!"**dir. Ara öğüne **Jause**, tatlı ve hamur işlerine **Mehlspeise** denir; Viyana çevresindeki şarap tavernalarına **Heuriger** adı verilir. Restoranlarda bahşiş zorunlu değildir; hesabı yuvarlamak ya da yaklaşık %5–10 eklemek yaygındır ve ödeme sırasında söylenir: *"Machen Sie 30 Euro."* Restoranlar alerjen bilgisini sorulduğunda vermek zorundadır; emin değilsen mutlaka sor.',
        },
        {
          type: 'task',
          instruction: 'Kendi "Tagesmenü"nü yaz (başlangıç, ana yemek, vejetaryen seçenek, tatlı) ve garsonla 4 cümlelik bir sipariş diyaloğu kur.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Sipariş mi, öneri isteme mi?',
              buckets: ['sipariş / istek', 'öneri isteme'],
              items: [{ text: 'Ich würde gern den Fisch probieren.', bucket: 0 }, { text: 'Ich hätte gern ein Wasser.', bucket: 0 }, { text: 'Ich würde lieber draußen sitzen.', bucket: 0 }, { text: 'Was würden Sie empfehlen?', bucket: 1 }, { text: 'Was können Sie empfehlen?', bucket: 1 }, { text: 'Was ist heute besonders gut?', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich würde gern den Fisch probiere.',
              wrongIndex: 5,
              fix: 'probieren',
              explanation: 'würde + mastar sonda: probieren.',
            },
            {
              kind: 'spot',
              sentence: 'Was würdest Sie empfehlen?',
              wrongIndex: 1,
              fix: 'würden',
              explanation: 'Sie → würden.',
            },
            {
              kind: 'spot',
              sentence: 'Ich würde lieber drinnen sitzt.',
              wrongIndex: 4,
              fix: 'sitzen',
              explanation: 'würde + mastar: sitzen.',
            },
            {
              kind: 'speak',
              text: 'Ich würde gern die Suppe probieren.',
              tr: 'Çorbayı denemek isterim.',
            },
            {
              kind: 'speak',
              text: 'Was würden Sie empfehlen?',
              tr: 'Ne önerirsiniz?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m12-l2',
      order: 2,
      title: 'Mutfakta: Tarif ve Relativsatz',
      canDo: 'Basit bir tarifi adım adım anlatabilir ve "das Rezept, das …" gibi ilgi cümlesiyle bir şeyi tanımlayabilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Mutfak',
          items: [
            { de: 'die Zutat', tr: 'malzeme (yemek)', pron: 'tsuu-taat', article: 'die', plural: 'die Zutaten' },
            { de: 'schneiden', tr: 'kesmek, doğramak', pron: 'şnaydın' },
            { de: 'braten', tr: '(tavada) kızartmak', pron: 'braatın' },
            { de: 'das Gewürz', tr: 'baharat', pron: 'ge-vürts', article: 'das', plural: 'die Gewürze' },
            { de: 'der Topf', tr: 'tencere', pron: 'topf', article: 'der', plural: 'die Töpfe' },
            { de: 'die Pfanne', tr: 'tava', pron: 'pfane', article: 'die', plural: 'die Pfannen' },
            { de: 'das Mehl', tr: 'un', pron: 'meel', article: 'das' },
            { de: 'die Zwiebel', tr: 'soğan', pron: 'tsviibıl', article: 'die', plural: 'die Zwiebeln' },
            { de: 'der Knoblauch', tr: 'sarımsak', pron: 'knoob-lauh', article: 'der' },
            { de: 'der Pfeffer', tr: 'karabiber', pron: 'pfefır', article: 'der' },
            { de: 'die Soße', tr: 'sos', pron: 'zoose', article: 'die', plural: 'die Soßen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Relativsatz (önizleme): der / die / das + fiil sonda',
          explanationMd:
            'İlgi cümlesi bir ismi açıklar ("…-en/-an"): *Das ist das Rezept, **das** meine Oma immer **gekocht hat**.* İlgi zamiri ismin **cinsiyeti/sayısı**nı alır, **hâli** ise yan cümledeki görevine göre belirlenir. Yan cümle virgülle ayrılır, çekimli fiil **sonda**. A2’de en sık: **Nominativ** (özne) ve **Akkusativ** (nesne).',
          tables: [
            {
              headers: ['İsim', 'Nominativ (özne)', 'Akkusativ (nesne)'],
              rows: [
                ['der Topf', 'der Topf, der auf dem Herd steht', 'der Topf, den ich gekauft habe'],
                ['die Soße', 'die Soße, die sehr scharf ist', 'die Soße, die du gemacht hast'],
                ['das Gericht', 'das Gericht, das allen schmeckt', 'das Gericht, das ich am liebsten koche'],
                ['die Zutaten (Pl.)', 'die Zutaten, die man braucht', 'die Zutaten, die wir haben'],
              ],
            },
          ],
          examples: [
            { de: 'Menemen ist ein Gericht, das man in der Pfanne macht.', tr: 'Menemen tavada yapılan bir yemektir.' },
            { de: 'Hast du den Käse, den ich mitgebracht habe?', tr: 'Getirdiğim peynir sende mi?' },
            { de: 'Schneiden Sie zuerst die Zwiebel und braten Sie sie in Öl.', tr: 'Önce soğanı doğrayın ve yağda kavurun.' },
          ],
          pitfalls: [
            'Akkusativ yalnız erkekte değişir: der → den (die/das aynı kalır).',
            'Relativsatz → fiil sonda: …, das man in der Pfanne macht.',
            'Tarifte resmi emir: Schneiden Sie … / samimi: Schneid(e) …',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Birlikte yemek yapma',
          register: 'informell',
          lines: [
            { speaker: 'Resi', de: 'Was ist das für ein Gericht, das du heute kochst?', tr: 'Bugün pişirdiğin bu yemek ne?' },
            { speaker: 'Mert', de: 'Menemen, ein türkisches Frühstück, das man in der Pfanne macht.', tr: 'Menemen, tavada yapılan bir Türk kahvaltısı.' },
            { speaker: 'Resi', de: 'Und welche Zutaten brauchst du?', tr: 'Hangi malzemelere ihtiyacın var?' },
            { speaker: 'Mert', de: 'Eier, Tomaten, Paprika und eine Zwiebel. Manche nehmen keine Zwiebel, das ist eine alte Diskussion!', tr: 'Yumurta, domates, biber ve bir soğan. Bazıları soğan koymuyor, bu eski bir tartışma!' },
            { speaker: 'Resi', de: 'Und die Gewürze?', tr: 'Ya baharatlar?' },
            { speaker: 'Mert', de: 'Salz, Pfeffer und ein bisschen Chili. Kannst du schon mal die Paprika schneiden?', tr: 'Tuz, karabiber ve biraz pul biber. Biberleri doğrayabilir misin şimdiden?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein einfaches Rezept',
          textDe:
            'Linsensuppe für vier Personen. Zutaten: 250 g rote Linsen, eine Zwiebel, eine Karotte, ein Esslöffel Mehl, Öl, Salz und Pfeffer. Schneiden Sie die Zwiebel und die Karotte klein. Braten Sie sie im Topf kurz in Öl an. Geben Sie die Linsen und einen Liter Wasser dazu und kochen Sie alles 20 Minuten. Zum Schluss mixen Sie die Suppe. Dazu passt Zitrone, die man frisch darüber gibt.',
          textTr:
            'Dört kişilik mercimek çorbası. Malzemeler: 250 g kırmızı mercimek, bir soğan, bir havuç, bir yemek kaşığı un, yağ, tuz ve karabiber. Soğanı ve havucu küçük doğrayın. Tencerede yağda kısa süre kavurun. Mercimeği ve bir litre suyu ekleyin, her şeyi 20 dakika pişirin. En sonunda çorbayı blenderdan geçirin. Yanına taze sıkılan limon yakışır.',
          questions: [
            { q: 'Wie lange kocht die Suppe?', a: '20 Minuten.' },
            { q: 'Was passt dazu?', a: 'Zitrone.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Das ist das Rezept, das meine Oma immer gekocht hat.', answer: 'Das ist das Rezept, das meine Oma immer gekocht hat.', tr: 'Bu, büyükannemin hep pişirdiği tarif.' },
            { kind: 'fill', promptMd: '"Aldığım tencere" → der Topf, ___ ich gekauft habe', blanks: [{ answer: 'den' }] },
            { kind: 'fill', promptMd: '"Çok acı olan sos" → die Soße, ___ sehr scharf ist', blanks: [{ answer: 'die' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: ___ Sie zuerst die Zwiebel klein.', blanks: [{ answer: 'Schneiden' }], audioText: 'Schneiden Sie zuerst die Zwiebel klein.', hint: 'Önce soğanı küçük doğrayın.' },
            { kind: 'mc', promptMd: '"Das ist ein Gericht, ___ allen schmeckt."', options: ['das', 'der', 'den'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Doğru Relativsatz hangisi?', options: ['…, den ich mitgebracht habe.', '…, den ich habe mitgebracht.', '…, ich den mitgebracht habe.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Menemen tavada yapılan bir yemektir."', answer: 'Menemen ist ein Gericht, das man in der Pfanne macht' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Zutat', right: 'malzeme' }, { left: 'schneiden', right: 'doğramak' }, { left: 'die Pfanne', right: 'tava' }, { left: 'der Knoblauch', right: 'sarımsak' }, { left: 'das Gewürz', right: 'baharat' }] },
            { kind: 'order', promptMd: '„Getirdiğim peynir sende mi?“', words: ['Hast', 'du', 'den', 'Käse,', 'den', 'ich', 'mitgebracht', 'habe?'], answer: 'Hast du den Käse, den ich mitgebracht habe?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Çorba kaç dakika pişiyor?', audioText: 'Geben Sie die Linsen dazu und kochen Sie alles zwanzig Minuten.', options: ['20 dakika', '12 dakika', '2 dakika'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Schneiden Sie die Zwiebel und die Karotte klein. Braten Sie sie im Topf kurz in Öl an.', statement: 'Die Zwiebel brät man im Ofen.', answer: false, explanation: 'im Topf in Öl → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Ülkenden bir yemeği tanıt: ne olduğunu bir Relativsatz ile söyle, malzemeleri ve 3 adımı anlat.',
          modelPhrases: [
            'Mercimek ist eine Suppe, die man im Winter oft isst. = Mercimek kışın sık yenen bir çorbadır.',
            'Man braucht Linsen, eine Zwiebel und Gewürze. = Mercimek, bir soğan ve baharat gerekir.',
            'Zuerst schneidet man die Zwiebel, dann … = Önce soğan doğranır, sonra …',
          ],
        },
        {
          type: 'task',
          instruction: 'En sevdiğin yemeğin tarifini yaz: malzeme listesi + 4 adım (Sie-emir kipi) + bir Relativsatz.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'İlgi zamiri (Nominativ): ismin cinsiyeti',
              buckets: ['der', 'die', 'das'],
              items: [{ text: 'der Kuchen, ___ hier steht', bucket: 0 }, { text: 'der Salat, ___ sehr gesund ist', bucket: 0 }, { text: 'die Suppe, ___ heiß ist', bucket: 1 }, { text: 'die Torte, ___ gut schmeckt', bucket: 1 }, { text: 'das Rezept, ___ einfach ist', bucket: 2 }, { text: 'das Brot, ___ frisch ist', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Das ist das Rezept, der meine Oma immer gekocht hat.',
              wrongIndex: 4,
              fix: 'das',
              explanation: 'das Rezept → das (ilgi zamiri ismin cinsiyetini alır).',
            },
            {
              kind: 'spot',
              sentence: 'Der Kuchen, der ich gebacken habe, ist für dich.',
              wrongIndex: 2,
              fix: 'den',
              explanation: 'Yan cümlede nesne (Akkusativ): den ich gebacken habe.',
            },
            {
              kind: 'spot',
              sentence: 'Das ist der Salat, der sehr gesund sind.',
              wrongIndex: 7,
              fix: 'ist',
              explanation: 'der Salat tekil → ist (sonda).',
            },
            {
              kind: 'speak',
              text: 'Das ist das Rezept, das meine Oma immer gekocht hat.',
              tr: 'Bu, büyükannemin hep pişirdiği tarif.',
            },
            {
              kind: 'speak',
              text: 'Das ist der Kuchen, den ich gebacken habe.',
              tr: 'Bu, benim yaptığım pasta.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m12-l3',
      order: 3,
      title: 'Davet: Kabul Etmek, Reddetmek, Misafirlik',
      canDo: 'Bir davete kibarca evet ya da hayır diyebilir, ne getireyim diye sorabilir ve sofrada uygun kalıpları kullanabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Davet ve sofra',
          items: [
            { de: 'der Gastgeber', tr: 'ev sahibi (davette); die Gastgeberin', pron: 'gast-geebır', article: 'der', plural: 'die Gastgeber' },
            { de: 'zusagen', tr: '(davete) evet demek, katılacağını bildirmek', pron: 'tsuu-zaagın' },
            { de: 'anstoßen (auf)', tr: 'kadeh kaldırmak, tokuşturmak', pron: 'an-ştoosın' },
            { de: 'der Teller', tr: 'tabak', pron: 'telır', article: 'der', plural: 'die Teller' },
            { de: 'das Besteck', tr: 'çatal-bıçak takımı', pron: 'be-ştek', article: 'das' },
            { de: 'die Gabel', tr: 'çatal', pron: 'gaabıl', article: 'die', plural: 'die Gabeln' },
            { de: 'das Messer', tr: 'bıçak', pron: 'mesır', article: 'das', plural: 'die Messer' },
            { de: 'der Löffel', tr: 'kaşık', pron: 'löfıl', article: 'der', plural: 'die Löffel' },
            { de: 'die Serviette', tr: 'peçete', pron: 'servyete', article: 'die', plural: 'die Servietten' },
            { de: 'die Jause', tr: 'ara öğün, hafif yemek (AT)', pron: 'yauze', article: 'die', plural: 'die Jausen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Davete cevap: zusagen, absagen, öneri',
          explanationMd:
            'Kabul: *Danke für die Einladung, ich komme gern!* / *Da bin ich gern dabei.* Ret (kibar, gerekçeli): *Ich würde gern kommen, **aber** ich kann leider nicht, **weil** …* Konjunktiv II ile yumuşatma: ***Es wäre** schön, wenn wir uns bald sehen.* Bir şey getirmeyi teklif etmek: ***Soll ich** etwas **mitbringen**?* — **sollen** burada "ister misin … yapayım?" anlamında.',
          tables: [
            {
              headers: ['Durum', 'Kalıp'],
              rows: [
                ['Kabul', 'Danke, ich komme sehr gern!'],
                ['Ret', 'Ich würde gern kommen, aber ich habe leider schon etwas vor.'],
                ['Teklif', 'Soll ich einen Salat mitbringen?'],
                ['Sofrada', 'Das schmeckt wunderbar! Darf ich noch etwas nehmen?'],
              ],
            },
          ],
          examples: [
            { de: 'Auf die Gastgeberin! Prost!', tr: 'Ev sahibimizin şerefine! Şerefe!' },
            { de: 'Könntest du mir bitte das Brot geben?', tr: 'Ekmeği verebilir misin lütfen?' },
            { de: 'Es wäre schön, wenn ihr auch kommt.', tr: 'Siz de gelirseniz çok güzel olur.' },
          ],
          pitfalls: [
            'zusagen = evet; absagen = iptal / hayır (A1’den bildiğin kelime).',
            'Soll ich …? → yardım teklifi; mastar sonda.',
            'Prost! içkiyle; yemekte "Guten Appetit!" ya da AT öğlen "Mahlzeit!"',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Telefonda davet',
          register: 'informell',
          lines: [
            { speaker: 'Fini', de: 'Hallo Gülben! Ich mache am Samstag ein kleines Essen für meinen Geburtstag. Hast du Zeit?', tr: 'Merhaba Gülben! Cumartesi doğum günüm için küçük bir yemek veriyorum. Vaktin var mı?' },
            { speaker: 'Gülben', de: 'Oh, wie schön! Danke für die Einladung, ich komme sehr gern. Soll ich etwas mitbringen?', tr: 'Ah, ne güzel! Davetin için teşekkürler, seve seve gelirim. Bir şey getireyim mi?' },
            { speaker: 'Fini', de: 'Vielleicht eine Nachspeise? Du machst doch diesen Grießkuchen, den alle so lieben.', tr: 'Belki bir tatlı? Herkesin çok sevdiği o irmikli keki yapıyorsun ya.' },
            { speaker: 'Gülben', de: 'Gerne! Und Emma? Sie würde auch gern kommen, aber sie arbeitet leider bis neun.', tr: 'Seve seve! Ya Emma? O da gelmek ister ama maalesef dokuza kadar çalışıyor.' },
            { speaker: 'Fini', de: 'Kein Problem, sie kann ja später kommen. Es wäre schön, wenn sie noch auf einen Sprung vorbeischaut.', tr: 'Sorun değil, sonra gelebilir. Kısa bir süreliğine uğrarsa çok güzel olur.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Einladung',
          textDe:
            'Liebe Nachbarn, am Samstag, dem 14. Juni, feiern wir im Hof unser Sommerfest! Ab 17 Uhr gibt es eine Jause und Getränke. Jeder, der möchte, kann etwas zum Buffet mitbringen. Teller und Besteck haben wir. Bitte sagt bis Mittwoch zu oder ab, damit wir genug Stühle haben. Wir freuen uns auf euch! Familie Pichler, 2. Stock',
          textTr:
            'Sevgili komşular, 14 Haziran cumartesi günü avluda yaz şenliğimizi kutluyoruz! Saat 17’den itibaren hafif yemek ve içecek var. İsteyen herkes büfeye bir şey getirebilir. Tabak ve çatal-bıçak bizde var. Yeterli sandalyemiz olsun diye lütfen çarşambaya kadar gelip gelmeyeceğinizi bildirin. Sizi bekliyoruz! Pichler ailesi, 2. kat',
          questions: [
            { q: 'Was muss man nicht mitbringen?', a: 'Teller und Besteck.' },
            { q: 'Bis wann soll man zu- oder absagen?', a: 'Bis Mittwoch.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Danke für die Einladung, ich komme sehr gern.', answer: 'Danke für die Einladung, ich komme sehr gern.', tr: 'Davet için teşekkürler, seve seve gelirim.' },
            { kind: 'fill', promptMd: '"Bir salata getireyim mi?" → ___ ich einen Salat mitbringen?', blanks: [{ answer: 'Soll' }] },
            { kind: 'fill', promptMd: '"Gelmek isterdim ama…" → Ich ___ gern kommen, aber ich kann leider nicht.', blanks: [{ answer: 'würde' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Teller und ___ haben wir.', blanks: [{ answer: 'Besteck' }], audioText: 'Teller und Besteck haben wir.', hint: 'Tabak ve çatal-bıçak bizde var.' },
            { kind: 'mc', promptMd: '"zusagen" ne demek?', options: ['davete evet demek', 'iptal etmek', 'davet etmek'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Kibar ret hangisi?', options: ['Ich würde gern kommen, aber ich habe leider schon etwas vor.', 'Nein, ich komme nicht.', 'Ich will nicht kommen.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Siz de gelirseniz çok güzel olur."', answer: 'Es wäre schön, wenn ihr auch kommt', alts: ['Es wäre schön, wenn ihr auch kommen würdet', 'Es wäre schön, wenn Sie auch kommen', 'Es wäre schön, wenn Sie auch kommen würden'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Teller', right: 'tabak' }, { left: 'die Gabel', right: 'çatal' }, { left: 'der Löffel', right: 'kaşık' }, { left: 'die Serviette', right: 'peçete' }, { left: 'der Gastgeber', right: 'ev sahibi' }] },
            { kind: 'order', promptMd: '„Ekmeği verebilir misin lütfen?“', words: ['Könntest', 'du', 'mir', 'bitte', 'das', 'Brot', 'geben?'], answer: 'Könntest du mir bitte das Brot geben?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Şenlik ne zaman başlıyor?', audioText: 'Unser Sommerfest beginnt am Samstag um siebzehn Uhr im Hof.', options: ['Cumartesi saat 17’de', 'Cuma saat 17’de', 'Cumartesi saat 7’de'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Jeder, der möchte, kann etwas zum Buffet mitbringen. Teller und Besteck haben wir.', statement: 'Man muss eigene Teller mitbringen.', answer: false, explanation: 'tabaklar onlarda var → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'İki davete cevap ver: birini kabul et (bir şey getirmeyi teklif et), birini kibarca reddet (gerekçeyle).',
          modelPhrases: [
            'Danke für die Einladung! Ich komme gern. = Davet için teşekkürler! Seve seve gelirim.',
            'Soll ich etwas mitbringen, vielleicht einen Kuchen? = Bir şey getireyim mi, belki bir kek?',
            'Ich würde gern kommen, aber ich muss leider arbeiten. = Gelmek isterdim ama maalesef çalışmam gerekiyor.',
            'Es wäre schön, wenn wir uns bald sehen. = Yakında görüşsek çok güzel olur.',
          ],
        },
        {
          type: 'task',
          instruction: 'Komşularına kısa bir davet yaz (ne, ne zaman, nerede, ne getirsinler, ne zamana kadar cevap versinler) ve birinin ret cevabını da yaz.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Davete evet mi, hayır mı?',
              buckets: ['kabul', 'ret'],
              items: [{ text: 'Danke für die Einladung, ich komme gern!', bucket: 0 }, { text: 'Da bin ich gern dabei.', bucket: 0 }, { text: 'Super, ich freue mich!', bucket: 0 }, { text: 'Ich würde gern kommen, aber ich kann leider nicht.', bucket: 1 }, { text: 'Leider habe ich am Samstag keine Zeit.', bucket: 1 }, { text: 'Tut mir leid, an dem Tag bin ich verreist.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Soll ich etwas mitbringe?',
              wrongIndex: 3,
              fix: 'mitbringen',
              explanation: 'soll + mastar: mitbringen.',
            },
            {
              kind: 'spot',
              sentence: 'Danke für der Einladung!',
              wrongIndex: 2,
              fix: 'die',
              explanation: 'für + Akkusativ: für die Einladung.',
            },
            {
              kind: 'spot',
              sentence: 'Es wäre schön, wenn wir uns bald sehe.',
              wrongIndex: 7,
              fix: 'sehen',
              explanation: 'wir sehen; wenn-cümlesinde fiil sonda.',
            },
            {
              kind: 'speak',
              text: 'Danke für die Einladung, ich komme gern!',
              tr: 'Davet için teşekkürler, memnuniyetle gelirim!',
            },
            {
              kind: 'speak',
              text: 'Soll ich etwas mitbringen?',
              tr: 'Bir şey getireyim mi?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m12-test',
    title: 'A2 Modül 12 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"Ne önerirsiniz?" → Was ___ Sie empfehlen?', blanks: [{ answer: 'würden', alts: ['könnten'] }] },
      { kind: 'mc', promptMd: '"Şnitzel alayım." (kibar sipariş)', options: ['Ich hätte gern das Schnitzel.', 'Ich habe das Schnitzel.', 'Ich will das Schnitzel haben jetzt.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Süte alerjim var." → Ich bin allergisch ___ Milch.', blanks: [{ answer: 'gegen' }] },
      { kind: 'mc', promptMd: '"der Topf, ___ ich gekauft habe"', options: ['den', 'der', 'das'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"das Gericht, ___ allen schmeckt"', options: ['das', 'den', 'die'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bir tatlı getireyim mi?" → ___ ich eine Nachspeise mitbringen?', blanks: [{ answer: 'Soll' }] },
      { kind: 'mc', promptMd: '"Jause" ne demek (Avusturya)?', options: ['ara öğün', 'tatlı', 'şarap tavernası'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Gelmek isterdim ama maalesef çalışmam gerekiyor."', answer: 'Ich würde gern kommen, aber ich muss leider arbeiten', alts: ['Ich würde gern kommen, aber leider muss ich arbeiten', 'Ich würde gerne kommen, aber ich muss leider arbeiten', 'Ich würde gerne kommen, aber leider muss ich arbeiten'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Beilage', right: 'garnitür' }, { left: 'die Zwiebel', right: 'soğan' }, { left: 'das Messer', right: 'bıçak' }, { left: 'zusagen', right: 'davete evet demek' }] },
      { kind: 'order', promptMd: '„Bu, büyükannemin hep pişirdiği tarif.“', words: ['Das', 'ist', 'das', 'Rezept,', 'das', 'meine', 'Oma', 'immer', 'gekocht', 'hat.'], answer: 'Das ist das Rezept, das meine Oma immer gekocht hat.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Vejetaryen yemek hangisi?', audioText: 'Die vegetarische Hauptspeise ist heute Gemüselaibchen mit Reis.', options: ['Pirinçli sebze köftesi', 'Şnitzel', 'Balık'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Bitte sagt bis Mittwoch zu oder ab, damit wir genug Stühle haben.', statement: 'Man muss bis Freitag antworten.', answer: false, explanation: 'çarşambaya kadar → falsch.' },
    ],
  },
};
