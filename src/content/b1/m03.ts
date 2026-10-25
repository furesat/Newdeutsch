import type { Module } from '@/types/content';

// B1 · Modül 3 — birlikte yaşamak: Relativsätze (Nom/Akk/Dat, edatlı, dessen/deren), was/wo/wo(r)-; WG, ev kuralları, arıza bildirimi.
// Metinler, ilanlar ve diyaloglar özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m03: Module = {
  id: 'b1-m03',
  order: 3,
  title: 'Birlikte Yaşamak',
  titleDe: 'Wohnen & Zusammenleben',
  goal: 'Bir oda ya da ev ilanını anlayabilir, ortak yaşam kurallarını konuşabilir ve bir arızayı yazılı bildirebilirim; kişi ve şeyleri ilgi cümleleriyle (der/den/dem, mit dem, was, wo, worüber) ayrıntılı tarif edebilirim.',
  icon: 'Home',
  lessons: [
    {
      id: 'b1-m03-l1',
      order: 1,
      title: 'Oda Aramak: Relativsätze (Nom, Akk, Dat)',
      canDo: 'Bir WG ya da kiralık ev ilanını anlayabilir; kişi ve yerleri der/den/dem/denen ile başlayan ilgi cümleleriyle tarif edebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Wohnungssuche',
          items: [
            { de: 'die Wohngemeinschaft', tr: 'paylaşımlı ev (WG)', pron: 'voon-ge-maynşaft', article: 'die', plural: 'die Wohngemeinschaften' },
            { de: 'der Mitbewohner', tr: 'ev arkadaşı (erkek)', pron: 'mit-bı-voonır', article: 'der', plural: 'die Mitbewohner' },
            { de: 'die Mitbewohnerin', tr: 'ev arkadaşı (kadın)', pron: 'mit-bı-voonırin', article: 'die', plural: 'die Mitbewohnerinnen' },
            { de: 'die Untermiete', tr: 'alt kiracılık (kiracıdan kiralama)', pron: 'untır-miite', article: 'die' },
            { de: 'der Mietvertrag', tr: 'kira sözleşmesi', pron: 'miit-fer-traak', article: 'der', plural: 'die Mietverträge' },
            { de: 'die Wohnungsbesichtigung', tr: 'ev gezme (kiralamadan önce)', pron: 'voonungs-bı-zihtigung', article: 'die', plural: 'die Wohnungsbesichtigungen' },
            { de: 'die Fläche', tr: 'alan, yüzölçümü', pron: 'flêhe', article: 'die', plural: 'die Flächen' },
            { de: 'der Aufzug', tr: 'asansör', pron: 'auf-tsuuk', article: 'der', plural: 'die Aufzüge' },
            { de: 'barrierefrei', tr: 'engelsiz, engelli erişimine uygun', pron: 'bari-eere-fray' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Relativsatz: der, den, dem, denen …',
          explanationMd:
            'İlgi cümlesi bir ismi açıklar; **ilgi zamiri** ismin **cinsiyetini ve sayısını** alır, **hâlini** ise ilgi cümlesindeki görevinden alır. Fiil **en sona** gider ve önüne virgül konur: *Das ist die Wohnung, **die** ich gestern besichtigt **habe**.* Çoğu biçim belirli artikelle aynıdır; farklı olanlar: Dativ çoğul **denen**, Genitiv **dessen / deren** (Ders 2).',
          tables: [
            {
              headers: ['', 'der (m)', 'die (f)', 'das (n)', 'die (Pl)'],
              rows: [
                ['Nominativ', 'der', 'die', 'das', 'die'],
                ['Akkusativ', 'den', 'die', 'das', 'die'],
                ['Dativ', 'dem', 'der', 'dem', 'denen'],
              ],
            },
          ],
          examples: [
            { de: 'Ich suche ein Zimmer, das nicht zu teuer ist.', tr: 'Çok pahalı olmayan bir oda arıyorum. (Nom)' },
            { de: 'Der Mitbewohner, den wir suchen, sollte ruhig sein.', tr: 'Aradığımız ev arkadaşı sakin olmalı. (Akk)' },
            { de: 'Das ist die Vermieterin, der die Wohnung gehört.', tr: 'Bu, evin sahibi olan kiraya veren kadın. (Dat: gehören + Dativ)' },
            { de: 'Die Leute, denen ich geholfen habe, wohnen im Erdgeschoss.', tr: 'Yardım ettiğim insanlar zemin katta oturuyor. (Dat Pl)' },
          ],
          pitfalls: [
            'Zamirin hâli ilgi cümlesindeki fiile bakar: der Mann, den ich kenne (kennen + Akk).',
            'Dativ çoğul denen: die Kinder, denen … (den ✗).',
            'Fiil sonda, yardımcı fiil en sonda: …, die ich besichtigt habe.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'WG’de oda gezmek',
          register: 'informell',
          lines: [
            { speaker: 'Fini', de: 'Hallo, komm rein! Das ist das Zimmer, das ab März frei wird.', tr: 'Merhaba, gel içeri! Bu, marttan itibaren boşalacak oda.' },
            { speaker: 'Mert', de: 'Schön hell! Wie groß ist die Fläche?', tr: 'Çok aydınlık! Alanı ne kadar?' },
            { speaker: 'Fini', de: 'Vierzehn Quadratmeter. Und das ist Wastl, mit dem du dir das Bad teilen würdest.', tr: 'On dört metrekare. Bu da Wastl; banyoyu onunla paylaşırdın.' },
            { speaker: 'Wastl', de: 'Servus! Wir suchen jemanden, der auch mal mitkocht und nicht nur Pizza bestellt.', tr: 'Selam! Arada yemeğe de katılan, sadece pizza söylemeyen birini arıyoruz.' },
            { speaker: 'Mert', de: 'Kein Problem, ich koche gern. Ist das eigentlich Untermiete, oder bekomme ich einen eigenen Mietvertrag?', tr: 'Sorun değil, yemek yapmayı severim. Bu aslında alt kiracılık mı, yoksa kendi kira sözleşmemi alır mıyım?' },
            { speaker: 'Fini', de: 'Untermiete. Die Vermieterin, der die Wohnung gehört, ist aber einverstanden.', tr: 'Alt kiracılık. Ama evin sahibi olan kiraya veren hanım bunu kabul ediyor.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Zimmer in netter WG',
          textDe:
            'Wir sind drei Leute zwischen 24 und 31, die in einer Altbauwohnung in Graz wohnen. Ab 1. März wird ein Zimmer frei, das 14 Quadratmeter hat und zum Innenhof liegt. Die Wohnung hat einen Aufzug, ist aber leider nicht barrierefrei. Wir suchen eine Mitbewohnerin oder einen Mitbewohner, die oder der gern gemeinsam kocht und Ordnung in der Küche nicht für ein Fremdwort hält. Die Miete beträgt 420 Euro inklusive Nebenkosten und Internet. Wer Lust auf eine Wohnungsbesichtigung hat, schreibt uns bitte ein paar Sätze über sich.',
          textTr:
            'Graz’da eski yapı bir dairede oturan, 24 ile 31 yaş arası üç kişiyiz. 1 Mart’tan itibaren 14 metrekarelik, iç avluya bakan bir oda boşalıyor. Dairede asansör var ama ne yazık ki engelli erişimine uygun değil. Ortak yemek yapmayı seven ve mutfakta düzeni yabancı bir kelime saymayan bir ev arkadaşı (kadın ya da erkek) arıyoruz. Kira, yan giderler ve internet dahil 420 Euro. Evi görmek isteyen bize kendisi hakkında birkaç cümle yazsın.',
          questions: [
            { q: 'Was ist in der Miete schon enthalten?', a: 'Die Nebenkosten und das Internet.' },
            { q: 'Was sollen Interessierte schicken?', a: 'Ein paar Sätze über sich.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich suche ein Zimmer, das nicht zu teuer ist.', answer: 'Ich suche ein Zimmer, das nicht zu teuer ist.', tr: 'Çok pahalı olmayan bir oda arıyorum.' },
            { kind: 'fill', promptMd: '"Aradığımız ev arkadaşı sakin olmalı." → Der Mitbewohner, ___ wir suchen, sollte ruhig sein.', blanks: [{ answer: 'den' }] },
            { kind: 'fill', promptMd: '"Yardım ettiğim insanlar …" → Die Leute, ___ ich geholfen habe, …', blanks: [{ answer: 'denen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Das ist das Zimmer, das ab März frei ___ .', blanks: [{ answer: 'wird' }], audioText: 'Das ist das Zimmer, das ab März frei wird.', hint: 'Bu, marttan itibaren boşalacak oda.' },
            { kind: 'mc', promptMd: '"Das ist die Vermieterin, ___ die Wohnung gehört." (gehören + Dativ)', options: ['der', 'die', 'den'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(İlan) Oda nereye bakıyor?', options: ['İç avluya', 'Caddeye', 'Parka'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ortak yemek yapmayı seven birini arıyoruz."', answer: 'Wir suchen jemanden, der gern gemeinsam kocht', alts: ['Wir suchen jemanden, der gerne gemeinsam kocht'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Wohngemeinschaft', right: 'paylaşımlı ev' }, { left: 'der Mietvertrag', right: 'kira sözleşmesi' }, { left: 'der Aufzug', right: 'asansör' }, { left: 'die Fläche', right: 'alan' }, { left: 'barrierefrei', right: 'engelsiz' }] },
            { kind: 'order', promptMd: '„Dün gezdiğim ev çok aydınlık.“', words: ['Die', 'Wohnung,', 'die', 'ich', 'gestern', 'besichtigt', 'habe,', 'ist', 'sehr', 'hell.'], answer: 'Die Wohnung, die ich gestern besichtigt habe, ist sehr hell.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Mert banyoyu kiminle paylaşırdı?', audioText: 'Und das ist Wastl, mit dem du dir das Bad teilen würdest.', options: ['Wastl ile', 'Fini ile', 'Kiraya verenle'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Die Wohnung hat einen Aufzug, ist aber leider nicht barrierefrei.', statement: 'Die Wohnung ist für Rollstuhlfahrer gut geeignet.', answer: false, explanation: 'engelli erişimine uygun değil → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Hayalindeki odayı ya da evi 1 dakika anlat; en az üç ilgi cümlesi kullan (… ein Zimmer, das …; Mitbewohner, die …; eine Küche, in der …).',
          modelPhrases: [
            'Ich suche ein Zimmer, das hell und ruhig ist. = Aydınlık ve sakin bir oda arıyorum.',
            'Ich möchte mit Leuten wohnen, die gern zusammen kochen. = Birlikte yemek yapmayı seven insanlarla oturmak istiyorum.',
            'Wichtig ist eine Wohnung, die einen Aufzug hat. = Asansörü olan bir ev önemli.',
            'Der Vermieter, den ich angerufen habe, war sehr freundlich. = Aradığım ev sahibi çok nazikti.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir WG’ye kendini tanıtan kısa bir mesaj yaz (6–8 cümle): kim olduğun, nasıl bir oda aradığın, nasıl bir ev arkadaşı olduğun; en az üç ilgi cümlesi kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Hangi ilgi zamiri?',
              buckets: ['der', 'den', 'dem', 'denen'],
              items: [{ text: 'der Mitbewohner, ___ hier wohnt', bucket: 0 }, { text: 'der Kurs, ___ morgen beginnt', bucket: 0 }, { text: 'der Mitbewohner, ___ ich kenne', bucket: 1 }, { text: 'der Tisch, ___ ich gekauft habe', bucket: 1 }, { text: 'der Vermieter, ___ ich die Miete zahle', bucket: 2 }, { text: 'der Mitbewohner, ___ ich helfe', bucket: 2 }, { text: 'die Nachbarn, ___ ich vertraue', bucket: 3 }, { text: 'die Leute, ___ ich die Schlüssel gebe', bucket: 3 }],
              explanation: 'Cinsiyet ve sayı isimden; hâl ilgi cümlesindeki görevden gelir.',
            },
            {
              kind: 'spot',
              sentence: 'Das ist die Wohnung, der ich gestern besichtigt habe.',
              wrongIndex: 4,
              fix: 'die',
              explanation: 'die Wohnung, Akkusativ dişil → die.',
            },
            {
              kind: 'spot',
              sentence: 'Der Mitbewohner, den hier wohnt, ist sehr nett.',
              wrongIndex: 2,
              fix: 'der',
              explanation: 'İlgi cümlesinde özne (Nominativ) → der.',
            },
            {
              kind: 'spot',
              promptMd: 'Fiil (helfen) doğru; zamiri düzelt.',
              sentence: 'Die Nachbarn, die ich oft helfe, sind schon alt.',
              wrongIndex: 2,
              fix: 'denen',
              explanation: 'helfen + Dativ, çoğul → denen.',
            },
            {
              kind: 'speak',
              text: 'Das ist die Wohnung, die ich gestern besichtigt habe.',
              tr: 'Bu, dün gezdiğim daire.',
            },
            {
              kind: 'speak',
              text: 'Wie heißt der Mitbewohner, den du gestern getroffen hast?',
              tr: 'Dün tanıştığın ev arkadaşının adı ne?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m03-l2',
      order: 2,
      title: 'Ortak Kurallar: Edatlı Relativsatz, dessen / deren',
      canDo: 'Evdeki ortak kuralları konuşup bir uzlaşma önerebilir; edatlı ilgi cümleleri (mit dem, über die, in der) ve dessen / deren kullanabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Zusammenleben',
          items: [
            { de: 'die Rücksicht', tr: 'saygı, başkalarını gözetme', pron: 'rük-ziht', article: 'die' },
            { de: 'rücksichtsvoll', tr: 'düşünceli, başkalarını gözeten', pron: 'rük-zihts-fol' },
            { de: 'die Regel', tr: 'kural', pron: 'reegıl', article: 'die', plural: 'die Regeln' },
            { de: 'der Putzplan', tr: 'temizlik planı', pron: 'puts-plaan', article: 'der', plural: 'die Putzpläne' },
            { de: 'abwechselnd', tr: 'sırayla, dönüşümlü', pron: 'ap-vekslınt' },
            { de: 'vereinbaren', tr: 'kararlaştırmak, anlaşmak', pron: 'fer-ayn-baarın' },
            { de: 'der Kompromiss', tr: 'uzlaşma, orta yol', pron: 'kompro-mis', article: 'der', plural: 'die Kompromisse' },
            { de: 'der Streit', tr: 'kavga, anlaşmazlık', pron: 'ştrayt', article: 'der' },
            { de: 'sich kümmern um', tr: '-ile ilgilenmek (+ Akk)', pron: 'zih kümırn um' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Edatlı ilgi cümlesi · dessen / deren',
          explanationMd:
            'Fiil bir edat istiyorsa (**sprechen über + Akk, wohnen mit + Dat, sich kümmern um + Akk**) edat **ilgi zamirinin önüne** gelir ve zamirin hâlini belirler: *der Plan, **über den** wir gesprochen haben*; *die Mitbewohnerin, **mit der** ich mich gut verstehe*. **Genitiv** (sahiplik) için **dessen** (der/das) ve **deren** (die, çoğul) kullanılır; ardından gelen isim artikelsizdir: *der Nachbar, **dessen** Hund immer bellt*; *die Familie, **deren** Kinder im Hof spielen*.',
          tables: [
            {
              headers: ['Fiil + edat', 'İlgi cümlesi'],
              rows: [
                ['sprechen über + Akk', 'die Regeln, über die wir gesprochen haben'],
                ['wohnen mit + Dat', 'die Leute, mit denen ich wohne'],
                ['sich kümmern um + Akk', 'der Mitbewohner, um den sich alle kümmern'],
                ['Genitiv (m/n)', 'der Nachbar, dessen Auto im Hof steht'],
                ['Genitiv (f/Pl)', 'die WG, deren Küche sehr klein ist'],
              ],
            },
          ],
          examples: [
            { de: 'Das ist der Putzplan, auf den wir uns geeinigt haben.', tr: 'Bu, üzerinde anlaştığımız temizlik planı.' },
            { de: 'Die Mitbewohnerin, mit der ich mich am besten verstehe, zieht leider aus.', tr: 'En iyi anlaştığım ev arkadaşım ne yazık ki taşınıyor.' },
            { de: 'Der Nachbar, dessen Musik so laut ist, ist eigentlich sehr nett.', tr: 'Müziği o kadar yüksek olan komşu aslında çok iyi biri.' },
          ],
          pitfalls: [
            'Edat zamirin önünde: mit dem ich wohne (dem ich wohne mit ✗).',
            'dessen / deren sonrası artikel yok: dessen Hund (dessen der Hund ✗).',
            'deren hem dişil tekil hem çoğul için: die Frau, deren …; die Leute, deren …',
          ],
        },
        {
          type: 'dialogue',
          situation: 'WG toplantısı: mutfak ve temizlik',
          register: 'informell',
          lines: [
            { speaker: 'Theres', de: 'Leute, wir müssen über die Küche reden. Das Geschirr, um das sich niemand kümmert, steht schon seit Tagen da.', tr: 'Arkadaşlar, mutfak hakkında konuşmalıyız. Kimsenin ilgilenmediği bulaşıklar günlerdir orada duruyor.' },
            { speaker: 'Lorenz', de: 'Sorry, das war ich. Ich hatte diese Woche Spätdienst.', tr: 'Kusura bakmayın, bendim. Bu hafta geç vardiyadaydım.' },
            { speaker: 'Theres', de: 'Kein Streit, aber wir brauchen Regeln. Wie wäre ein Putzplan, an den sich alle halten?', tr: 'Kavga değil ama kurallara ihtiyacımız var. Herkesin uyduğu bir temizlik planına ne dersiniz?' },
            { speaker: 'Gülben', de: 'Gute Idee. Wir könnten abwechselnd putzen – jede Woche ist jemand anderer dran.', tr: 'İyi fikir. Sırayla temizleyebiliriz — her hafta başka biri sırada olur.' },
            { speaker: 'Lorenz', de: 'Einverstanden. Und wer Spätdienst hat, tauscht einfach. Ist das ein Kompromiss, mit dem ihr leben könnt?', tr: 'Kabul. Geç vardiyası olan da değiş tokuş yapar. Bu, sizin için kabul edilebilir bir uzlaşma mı?' },
            { speaker: 'Theres', de: 'Ja. Dann vereinbaren wir das so und hängen den Plan an den Kühlschrank.', tr: 'Evet. O zaman böyle kararlaştıralım ve planı buzdolabına asalım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Brief an die Hausgemeinschaft',
          textDe:
            'Liebe Nachbarinnen und Nachbarn, wir wohnen seit Herbst in diesem Haus und fühlen uns hier sehr wohl. Es gibt nur ein Thema, über das wir gern mit Ihnen sprechen möchten: die Fahrräder im Treppenhaus. Für Familien, deren Kinderwagen dort auch Platz brauchen, wird es oft eng. Im Keller gibt es einen Fahrradraum, den leider nur wenige benutzen, weil die Lampe kaputt ist. Wir haben die Hausverwaltung schon gebeten, sich darum zu kümmern. Bis dahin unser Vorschlag: Die Räder, mit denen man täglich fährt, bleiben im Hof, alle anderen kommen in den Keller. Danke für Ihre Rücksicht! Familie Yıldız, 2. Stock',
          textTr:
            'Sevgili komşular, sonbahardan beri bu binada oturuyoruz ve burada kendimizi çok iyi hissediyoruz. Sizinle konuşmak istediğimiz tek bir konu var: merdiven boşluğundaki bisikletler. Bebek arabalarının da orada yere ihtiyacı olan aileler için yer çoğu zaman daralıyor. Bodrumda, lambası bozuk olduğu için ne yazık ki az kişinin kullandığı bir bisiklet odası var. Bina yönetiminden bununla ilgilenmesini zaten rica ettik. O zamana kadar önerimiz şu: her gün kullanılan bisikletler avluda kalsın, diğerlerinin hepsi bodruma insin. Anlayışınız için teşekkürler! Yıldız Ailesi, 2. kat',
          questions: [
            { q: 'Warum benutzen nur wenige den Fahrradraum?', a: 'Weil die Lampe kaputt ist.' },
            { q: 'Welche Räder sollen im Hof bleiben?', a: 'Die Räder, mit denen man täglich fährt.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Das ist der Putzplan, auf den wir uns geeinigt haben.', answer: 'Das ist der Putzplan, auf den wir uns geeinigt haben.', tr: 'Bu, üzerinde anlaştığımız temizlik planı.' },
            { kind: 'fill', promptMd: '"Birlikte oturduğum insanlar …" → Die Leute, mit ___ ich wohne, …', blanks: [{ answer: 'denen' }] },
            { kind: 'fill', promptMd: '"Müziği yüksek olan komşu …" → Der Nachbar, ___ Musik so laut ist, …', blanks: [{ answer: 'dessen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wir könnten ___ putzen.', blanks: [{ answer: 'abwechselnd' }], audioText: 'Wir könnten abwechselnd putzen.', hint: 'Sırayla temizleyebiliriz.' },
            { kind: 'mc', promptMd: '"Die Familie, ___ Kinder im Hof spielen, wohnt im Erdgeschoss."', options: ['deren', 'dessen', 'denen'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Mektup) Yıldız ailesinin önerisi ne?', options: ['Her gün kullanılan bisikletler avluda kalsın, diğerleri bodruma', 'Tüm bisikletler merdiven boşluğunda kalsın', 'Bisiklet odası kapatılsın'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"En iyi anlaştığım ev arkadaşım taşınıyor."', answer: 'Die Mitbewohnerin, mit der ich mich am besten verstehe, zieht aus', alts: ['Der Mitbewohner, mit dem ich mich am besten verstehe, zieht aus'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Rücksicht', right: 'başkalarını gözetme' }, { left: 'der Kompromiss', right: 'uzlaşma' }, { left: 'abwechselnd', right: 'sırayla' }, { left: 'vereinbaren', right: 'kararlaştırmak' }, { left: 'der Streit', right: 'anlaşmazlık' }] },
            { kind: 'order', promptMd: '„Konuştuğumuz kurallar herkes için geçerli.“', words: ['Die', 'Regeln,', 'über', 'die', 'wir', 'gesprochen', 'haben,', 'gelten', 'für', 'alle.'], answer: 'Die Regeln, über die wir gesprochen haben, gelten für alle.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Theres ne öneriyor?', audioText: 'Wie wäre ein Putzplan, an den sich alle halten?', options: ['Herkesin uyduğu bir temizlik planı', 'Bir temizlikçi tutmak', 'Mutfağı kapatmak'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Im Keller gibt es einen Fahrradraum, den leider nur wenige benutzen, weil die Lampe kaputt ist.', statement: 'Den Fahrradraum benutzen fast alle Nachbarn.', answer: false, explanation: 'az kişi kullanıyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Ev arkadaşlarınla (ya da ailenle) bir sorunu konuş ve bir uzlaşma öner (1–2 dakika): sorun ne, ne öneriyorsun, herkes neyi kabul edebilir? En az iki edatlı ilgi cümlesi kullan.',
          modelPhrases: [
            'Es gibt ein Problem, über das wir reden sollten. = Konuşmamız gereken bir sorun var.',
            'Ich schlage vor, dass wir abwechselnd einkaufen. = Sırayla alışveriş yapmamızı öneriyorum.',
            'Das ist ein Kompromiss, mit dem ich gut leben kann. = Bu, rahatça kabul edebileceğim bir uzlaşma.',
            'Lass uns das so vereinbaren. = Bunu böyle kararlaştıralım.',
          ],
        },
        {
          type: 'task',
          instruction: 'Ev arkadaşların ya da komşuların için 5 kurallık bir "ev sözleşmesi" yaz; her kuralda bir ilgi cümlesi olsun (… die Küche, die …; Gäste, mit denen …; der Müll, um den …).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'dessen mi, deren mi?',
              buckets: ['dessen', 'deren'],
              items: [{ text: 'der Nachbar, ___ Hund laut bellt', bucket: 0 }, { text: 'das Haus, ___ Dach kaputt ist', bucket: 0 }, { text: 'der Vermieter, ___ Nummer ich habe', bucket: 0 }, { text: 'die Frau, ___ Auto vor der Tür steht', bucket: 1 }, { text: 'die Mitbewohner, ___ Zimmer klein sind', bucket: 1 }, { text: 'die WG, ___ Küche sehr groß ist', bucket: 1 }],
              explanation: 'Sahip der/das → dessen; sahip die (tekil ya da çoğul) → deren.',
            },
            {
              kind: 'spot',
              sentence: 'Die Mitbewohnerin, mit die ich mich gut verstehe, studiert Medizin.',
              wrongIndex: 3,
              fix: 'der',
              explanation: 'mit + Dativ, dişil → mit der.',
            },
            {
              kind: 'spot',
              promptMd: 'Edat (über) doğru; zamiri düzelt.',
              sentence: 'Der Plan, über dem wir gesprochen haben, ist gut.',
              wrongIndex: 3,
              fix: 'den',
              explanation: 'sprechen über + Akkusativ → über den.',
            },
            {
              kind: 'spot',
              sentence: 'Der Nachbar, deren Hund so laut bellt, wohnt im dritten Stock.',
              wrongIndex: 2,
              fix: 'dessen',
              explanation: 'der Nachbar (eril) → dessen.',
            },
            {
              kind: 'speak',
              text: 'Das ist der Plan, über den wir gesprochen haben.',
              tr: 'Bu, konuştuğumuz plan.',
            },
            {
              kind: 'speak',
              text: 'Der Nachbar, dessen Hund laut bellt, wohnt oben.',
              tr: 'Köpeği yüksek sesle havlayan komşu üst katta oturuyor.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m03-l3',
      order: 3,
      title: 'Evde Sorun Var: was, wo, wo(r)- ve Arıza Bildirimi',
      canDo: 'Evdeki bir arızayı bina yönetimine yazılı ve sözlü bildirebilir; alles, was … / der Ort, wo … / etwas, worüber … gibi ilgi cümlelerini kullanabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Probleme im Haus',
          items: [
            { de: 'die Hausverwaltung', tr: 'bina yönetimi (şirket)', pron: 'haus-fer-valtung', article: 'die', plural: 'die Hausverwaltungen' },
            { de: 'der Eigentümer', tr: 'mal sahibi', pron: 'aygın-tüümır', article: 'der', plural: 'die Eigentümer' },
            { de: 'zuständig', tr: 'yetkili, sorumlu (bir iş için)', pron: 'tsuu-ştendih' },
            { de: 'der Schaden', tr: 'hasar, zarar', pron: 'şaadın', article: 'der', plural: 'die Schäden' },
            { de: 'der Schimmel', tr: 'küf', pron: 'şimıl', article: 'der' },
            { de: 'die Feuchtigkeit', tr: 'nem, rutubet', pron: 'foyhtih-kayt', article: 'die' },
            { de: 'lüften', tr: 'havalandırmak', pron: 'lüftın' },
            { de: 'das Treppenhaus', tr: 'merdiven boşluğu, apartman koridoru', pron: 'trepın-haus', article: 'das', plural: 'die Treppenhäuser' },
            { de: 'stören', tr: 'rahatsız etmek', pron: 'ştöörın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 was, wo ve wo(r)- ile ilgi cümlesi',
          explanationMd:
            '**was**: *alles, etwas, nichts, vieles, das* ve bütün bir cümleye atıfta: *Das ist **alles, was** ich weiß.* · *Die Heizung ist kaputt, **was** im Winter sehr unangenehm ist.* **wo**: yer ve zaman isimlerinden sonra (*in dem / in der* yerine): *die Stadt, **wo** ich wohne*. **wo(r) + edat**: *was*’a edat gerekirse: *etwas, **worüber** ich mich ärgere* (sich ärgern über), *das, **wofür** ich zuständig bin*. Ünlüyle başlayan edatlardan önce **r** eklenir: wor**über**, wor**an**, wor**auf**.',
          tables: [
            {
              headers: ['Atıf', 'İlgi sözcüğü', 'Örnek'],
              rows: [
                ['alles / etwas / nichts', 'was', 'Gibt es etwas, was ich tun kann?'],
                ['bütün cümle', 'was', 'Er lüftet nie, was zu Schimmel führt.'],
                ['yer / zaman', 'wo', 'der Keller, wo die Waschmaschine steht'],
                ['was + edat', 'wo(r)-', 'das Einzige, worüber wir streiten'],
              ],
            },
          ],
          examples: [
            { de: 'Ich habe Ihnen alles aufgeschrieben, was kaputt ist.', tr: 'Bozuk olan her şeyi sizin için yazdım.' },
            { de: 'Im Bad gibt es Schimmel, was mir große Sorgen macht.', tr: 'Banyoda küf var, bu da beni çok endişelendiriyor.' },
            { de: 'Das ist genau das, worum ich Sie bitten wollte.', tr: 'Sizden rica etmek istediğim tam olarak bu.' },
          ],
          pitfalls: [
            'alles / nichts / etwas sonrası was: alles, was … (alles, das ✗).',
            'Kişilerde wo(r)- kullanılmaz: der Mann, über den ich spreche (worüber ✗).',
            'wo yalnız yer/zaman için: das Haus, wo ich wohne; das Problem, wo … ✗ → das Problem, das …',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Bina yönetimini telefonla aramak',
          register: 'formell',
          lines: [
            { speaker: 'Frau Huber', de: 'Hausverwaltung Huber, guten Tag. Was kann ich für Sie tun?', tr: 'Huber Bina Yönetimi, iyi günler. Sizin için ne yapabilirim?' },
            { speaker: 'Gülben', de: 'Guten Tag, Gülben Demir aus der Gartengasse 7, Tür 12. Im Bad gibt es seit Wochen Schimmel, obwohl wir jeden Tag lüften.', tr: 'İyi günler, Gartengasse 7, kapı 12’den Gülben Demir. Her gün havalandırmamıza rağmen banyoda haftalardır küf var.' },
            { speaker: 'Frau Huber', de: 'Das tut mir leid. Wo genau ist die Feuchtigkeit – an der Außenwand?', tr: 'Çok üzgünüm. Nem tam olarak nerede — dış duvarda mı?' },
            { speaker: 'Gülben', de: 'Ja, an der Wand, wo die Dusche ist. Ich glaube, das ist ein Schaden, für den der Eigentümer zuständig ist.', tr: 'Evet, duşun olduğu duvarda. Sanırım bu, mal sahibinin sorumlu olduğu bir hasar.' },
            { speaker: 'Frau Huber', de: 'Das prüfen wir. Schicken Sie uns bitte Fotos und alles, was Sie schon beobachtet haben, per E-Mail.', tr: 'Bunu inceleyeceğiz. Lütfen fotoğrafları ve şimdiye kadar fark ettiğiniz her şeyi e-postayla gönderin.' },
            { speaker: 'Gülben', de: 'Mache ich. Wann kann jemand vorbeikommen?', tr: 'Yaparım. Biri ne zaman gelebilir?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Schadensmeldung per E-Mail',
          textDe:
            'Sehr geehrte Frau Huber, wie heute telefonisch besprochen, melde ich Ihnen einen Schaden in meiner Wohnung (Gartengasse 7, Tür 12). An der Außenwand im Bad, wo die Dusche steht, gibt es seit etwa drei Wochen dunkle Flecken. Wir lüften täglich mehrmals, was leider nichts geändert hat. Außerdem funktioniert im Treppenhaus das Licht im 3. Stock nicht, was am Abend gefährlich ist. Im Anhang finden Sie Fotos von allem, was mir aufgefallen ist. Ich bin werktags ab 16 Uhr zu Hause; bitte teilen Sie mir mit, wann ein Handwerker kommen kann. Mit freundlichen Grüßen, Gülben Demir',
          textTr:
            'Sayın Frau Huber, bugün telefonda konuştuğumuz gibi dairemdeki (Gartengasse 7, kapı 12) bir hasarı bildiriyorum. Banyoda duşun bulunduğu dış duvarda yaklaşık üç haftadır koyu lekeler var. Her gün birkaç kez havalandırıyoruz, bu da ne yazık ki bir şey değiştirmedi. Ayrıca merdiven boşluğunda 3. kattaki ışık çalışmıyor, bu da akşamları tehlikeli. Ekte dikkatimi çeken her şeyin fotoğraflarını bulabilirsiniz. Hafta içi saat 16’dan sonra evdeyim; lütfen bir ustanın ne zaman gelebileceğini bana bildirin. Saygılarımla, Gülben Demir',
          questions: [
            { q: 'Seit wann gibt es die Flecken im Bad?', a: 'Seit etwa drei Wochen.' },
            { q: 'Welches zweite Problem meldet Gülben?', a: 'Das Licht im Treppenhaus im 3. Stock funktioniert nicht.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich habe Ihnen alles aufgeschrieben, was kaputt ist.', answer: 'Ich habe Ihnen alles aufgeschrieben, was kaputt ist.', tr: 'Bozuk olan her şeyi sizin için yazdım.' },
            { kind: 'fill', promptMd: '"Bildiğim her şey bu." → Das ist alles, ___ ich weiß.', blanks: [{ answer: 'was' }] },
            { kind: 'fill', promptMd: '"Çamaşır makinesinin durduğu bodrum" → der Keller, ___ die Waschmaschine steht', blanks: [{ answer: 'wo' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wir lüften täglich, ___ leider nichts geändert hat.', blanks: [{ answer: 'was' }], audioText: 'Wir lüften täglich, was leider nichts geändert hat.', hint: 'Her gün havalandırıyoruz, bu da ne yazık ki bir şey değiştirmedi.' },
            { kind: 'mc', promptMd: '"Das ist etwas, ___ ich mich wirklich ärgere." (sich ärgern über)', options: ['worüber', 'über das', 'wo'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(E-posta) Gülben ne zaman evde?', options: ['Hafta içi 16’dan sonra', 'Yalnızca hafta sonu', 'Her sabah'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Banyoda küf var, bu da beni çok endişelendiriyor."', answer: 'Im Bad gibt es Schimmel, was mir große Sorgen macht', alts: ['Im Badezimmer gibt es Schimmel, was mir große Sorgen macht', 'Im Bad gibt es Schimmel, und das macht mir große Sorgen', 'Im Bad ist Schimmel, was mir große Sorgen macht', 'Im Bad ist Schimmel, und das macht mir große Sorgen', 'Im Badezimmer gibt es Schimmel, und das macht mir große Sorgen', 'Im Badezimmer ist Schimmel, was mir große Sorgen macht', 'Im Badezimmer ist Schimmel, und das macht mir große Sorgen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Hausverwaltung', right: 'bina yönetimi' }, { left: 'der Schimmel', right: 'küf' }, { left: 'lüften', right: 'havalandırmak' }, { left: 'zuständig', right: 'sorumlu' }, { left: 'der Schaden', right: 'hasar' }] },
            { kind: 'order', promptMd: '„Mal sahibinin sorumlu olduğu bir hasar bu.“', words: ['Das', 'ist', 'ein', 'Schaden,', 'für', 'den', 'der', 'Eigentümer', 'zuständig', 'ist.'], answer: 'Das ist ein Schaden, für den der Eigentümer zuständig ist.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Küf nerede?', audioText: 'An der Wand, wo die Dusche ist.', options: ['Duşun olduğu duvarda', 'Mutfak penceresinde', 'Yatak odasının tavanında'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Außerdem funktioniert im Treppenhaus das Licht im 3. Stock nicht, was am Abend gefährlich ist.', statement: 'Das Licht im Treppenhaus ist im 3. Stock kaputt.', answer: true, explanation: '3. kattaki ışık çalışmıyor → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bina yönetimini ara ve bir sorunu bildir (1–2 dakika): kim olduğun, adres, sorun ne, ne zamandan beri, ne yaptın, ne istiyorsun. was / wo / wo(r)- en az bir kez kullan.',
          modelPhrases: [
            'Ich rufe wegen eines Schadens in meiner Wohnung an. = Dairemdeki bir hasar nedeniyle arıyorum.',
            'In der Küche, wo der Herd steht, tropft Wasser von der Decke. = Ocağın durduğu mutfakta tavandan su damlıyor.',
            'Ich habe alles fotografiert, was mir aufgefallen ist. = Dikkatimi çeken her şeyin fotoğrafını çektim.',
            'Wer ist dafür zuständig, und wann kann jemand kommen? = Bundan kim sorumlu ve biri ne zaman gelebilir?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da kira: Gemeindebau, Genossenschaft, Makler',
          bodyMd:
            'Viyana’da birçok kişi belediyeye ait **Gemeindebau** dairelerinde, Avusturya genelinde de çoğu zaman **Genossenschaft** (konut kooperatifi) dairelerinde oturur; başvuru koşulları ve bekleme süreleri şehirden şehre değişir. Kiralık evlerde 2023’ten beri **Bestellerprinzip** geçerlidir: emlakçıyı (*Makler*) kim görevlendirdiyse komisyonu o öder. **Kaution** (depozito), sözleşme süresi ve yan giderler sözleşmeye göre değişir. Hasarlarda kimin sorumlu olduğu (kiracı mı, mal sahibi mi) da sözleşmeye ve yasaya bağlıdır — **sözleşmeni ve resmî danışma sayfalarını kontrol et**.',
        },
        {
          type: 'task',
          instruction: 'Bina yönetimine bir arıza bildirimi e-postası yaz (8–10 cümle): hitap, adres, sorun(lar), ne zamandan beri, ne denedin, ne zaman evdesin, kapanış. En az iki kez was / wo / wo(r)- kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'was mı, wo mu?',
              buckets: ['was', 'wo'],
              items: [{ text: 'Das ist alles, ___ ich weiß.', bucket: 0 }, { text: 'Es gibt nichts, ___ mich stört.', bucket: 0 }, { text: 'Die Heizung ist kaputt, ___ im Winter unangenehm ist.', bucket: 0 }, { text: 'die Stadt, ___ ich wohne', bucket: 1 }, { text: 'das Café, ___ wir uns treffen', bucket: 1 }, { text: 'in der Zeit, ___ ich in Wien gelebt habe', bucket: 1 }],
              explanation: 'alles / nichts / etwas / bütün cümle → was; yer ve zaman → wo.',
            },
            {
              kind: 'spot',
              sentence: 'Das ist alles, das ich weiß.',
              wrongIndex: 3,
              fix: 'was',
              explanation: 'alles, was …',
            },
            {
              kind: 'spot',
              sentence: 'Die Stadt, was ich wohne, ist sehr schön.',
              wrongIndex: 2,
              fix: 'wo',
              explanation: 'Yer: die Stadt, wo ich wohne.',
            },
            {
              kind: 'spot',
              sentence: 'Es gibt etwas, wofür ich mit Ihnen sprechen möchte.',
              wrongIndex: 3,
              fix: 'worüber',
              explanation: 'sprechen über → worüber.',
            },
            {
              kind: 'speak',
              text: 'Die Heizung ist kaputt, was im Winter sehr unangenehm ist.',
              tr: 'Kalorifer bozuk, bu da kışın çok rahatsız edici.',
            },
            {
              kind: 'speak',
              text: 'Das ist alles, was ich weiß.',
              tr: 'Bildiğim her şey bu.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m03-test',
    title: 'Modül 3 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Ich suche eine Wohnung, ___ einen Balkon hat."', options: ['die', 'der', 'den'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Dün tanıştığım ev arkadaşı …" → Der Mitbewohner, ___ ich gestern kennengelernt habe, …', blanks: [{ answer: 'den' }] },
      { kind: 'mc', promptMd: '"Die Kinder, ___ wir Nachhilfe geben, wohnen nebenan." (Dativ çoğul)', options: ['denen', 'den', 'die'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Birlikte oturduğum kadın …" → Die Frau, mit ___ ich wohne, …', blanks: [{ answer: 'der' }] },
      { kind: 'mc', promptMd: '"Der Nachbar, ___ Hund nachts bellt, …"', options: ['dessen', 'deren', 'denen'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Das ist alles, ___ ich dazu sagen kann."', options: ['was', 'das', 'wo'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Doğduğum şehir" → die Stadt, ___ ich geboren bin', blanks: [{ answer: 'wo', alts: ['in der'] }] },
      { kind: 'mc', promptMd: '"Gibt es etwas, ___ du dich freust?" (sich freuen auf)', options: ['worauf', 'auf das', 'was'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Herkesin uyduğu bir temizlik planına ihtiyacımız var."', answer: 'Wir brauchen einen Putzplan, an den sich alle halten', alts: ['Wir brauchen einen Putzplan, an den alle sich halten'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Wohngemeinschaft', right: 'paylaşımlı ev' }, { left: 'die Rücksicht', right: 'başkalarını gözetme' }, { left: 'die Hausverwaltung', right: 'bina yönetimi' }, { left: 'der Schimmel', right: 'küf' }] },
      { kind: 'order', promptMd: '„Konuştuğumuz sorun hâlâ çözülmedi.“', words: ['Das', 'Problem,', 'über', 'das', 'wir', 'gesprochen', 'haben,', 'ist', 'noch', 'nicht', 'gelöst.'], answer: 'Das Problem, über das wir gesprochen haben, ist noch nicht gelöst.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Kira neleri kapsıyor?', audioText: 'Die Miete beträgt vierhundertzwanzig Euro inklusive Nebenkosten und Internet.', options: ['Yan giderleri ve interneti', 'Yalnız elektriği', 'Hiçbir şeyi, her şey ayrı'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Ev arkadaşları ne kararlaştırıyor?', audioText: 'Wir putzen ab jetzt abwechselnd, und der Plan hängt am Kühlschrank.', options: ['Sırayla temizlemeyi', 'Bir temizlikçi tutmayı', 'Mutfağı kilitlemeyi'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Wir lüften täglich mehrmals, was leider nichts geändert hat.', statement: 'Seit sie mehr lüften, ist das Problem gelöst.', answer: false, explanation: 'havalandırma bir şey değiştirmedi → falsch.' },
    ],
  },
};
