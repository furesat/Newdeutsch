import type { Module } from '@/types/content';

// B1 · Modül 11 — kültür ve boş zaman: artikelsiz sıfat çekimi (frischer Kaffee, mit lauter Musik), Partizip I
// sıfat olarak (das lachende Publikum, kommende Woche), Partizip II sıfat olarak (das renovierte Museum).
// Metinler ve diyaloglar özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m11: Module = {
  id: 'b1-m11',
  order: 11,
  title: 'Kültür ve Boş Zaman',
  titleDe: 'Kultur & Freizeit',
  goal: 'Bir kültür etkinliğini, tiyatro oyununu ya da sergiyi tanıtıp değerlendirebilir, boş zaman uğraşlarımı anlatabilirim; artikelsiz sıfat çekimini ve Partizip I / II’yi sıfat olarak kullanabilirim.',
  icon: 'Music',
  lessons: [
    {
      id: 'b1-m11-l1',
      order: 1,
      title: 'Şehir Festivali: Artikelsiz Sıfat Çekimi',
      canDo: 'Bir etkinlik programını okuyup anlatabilir, artikel olmadan sıfat kullanabilirim (frischer Kaffee, mit live gespielter Musik, viele junge Leute).',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Veranstaltungen',
          items: [
            { de: 'die Veranstaltung', tr: 'etkinlik, organizasyon', pron: 'fer-anştaltung', article: 'die', plural: 'die Veranstaltungen' },
            { de: 'die Bühne', tr: 'sahne', pron: 'büüne', article: 'die', plural: 'die Bühnen' },
            { de: 'das Publikum', tr: 'seyirci kitlesi, izleyiciler', pron: 'puub-li-kum', article: 'das' },
            { de: 'der Auftritt', tr: 'sahneye çıkış, gösteri', pron: 'auf-trit', article: 'der', plural: 'die Auftritte' },
            { de: 'das Straßenfest', tr: 'sokak festivali', pron: 'ştraasın-fest', article: 'das', plural: 'die Straßenfeste' },
            { de: 'die Lesung', tr: 'okuma etkinliği (yazarın eserinden okuması)', pron: 'leezung', article: 'die', plural: 'die Lesungen' },
            { de: 'das Kulturangebot', tr: 'kültür etkinlikleri yelpazesi', pron: 'kul-tuur-angı-boot', article: 'das', plural: 'die Kulturangebote' },
            { de: 'kostenlos', tr: 'ücretsiz, bedava', pron: 'kostın-loos' },
            { de: 'regional', tr: 'yöresel, bölgesel', pron: 're-gio-naal' },
            { de: 'gemütlich', tr: 'rahat, keyifli, samimi (ortam)', pron: 'gı-müütlih' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Artikelsiz sıfat çekimi (Nullartikel)',
          explanationMd:
            'Önünde artikel yoksa, cinsiyet ve hâli **sıfat** gösterir; sonek artikelin sonuna benzer: **der → -er**, **die → -e**, **das → -es**. Nominativ: *frisch**er** Kaffee, kalt**e** Limonade, frisch**es** Brot, alt**e** Freunde*. Akkusativ’de yalnız eril değişir: *Ich trinke frisch**en** Kaffee.* Dativ: *mit laut**em** Applaus, mit warm**er** Suppe, mit frisch**em** Brot*, çoğul *mit alt**en** Freunden*. Genitiv eril/nötr **-en**: *trotz schlecht**en** Wetters*. Sayılardan ve *viele, einige, mehrere, wenige*’den sonra da aynı kural: *drei groß**e** Bühnen, viele jung**e** Leute*. Kalıplaşmış örnekler: *Mit freundlich**en** Grüßen*, *Lieb**er** Jonas*, *Viel**en** Dank*.',
          tables: [
            {
              headers: ['Hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
              rows: [
                ['Nom.', 'guter Wein', 'frische Luft', 'kaltes Wasser', 'nette Leute'],
                ['Akk.', 'guten Wein', 'frische Luft', 'kaltes Wasser', 'nette Leute'],
                ['Dat.', 'mit gutem Wein', 'mit frischer Luft', 'mit kaltem Wasser', 'mit netten Leuten'],
                ['Gen.', 'trotz schlechten Wetters', 'wegen starker Kälte', 'trotz schlechten Wetters', 'trotz hoher Preise'],
              ],
            },
          ],
          examples: [
            { de: 'Es gibt regionales Essen, kaltes Bier und süße Mehlspeisen.', tr: 'Yöresel yemekler, soğuk bira ve tatlı hamur işleri var.' },
            { de: 'Auf drei großen Bühnen spielen junge Bands aus der Region.', tr: 'Üç büyük sahnede bölgeden genç gruplar çalıyor.' },
            { de: 'Trotz schlechten Wetters kamen viele begeisterte Gäste.', tr: 'Kötü havaya rağmen birçok heyecanlı misafir geldi.' },
          ],
          pitfalls: [
            'Akkusativ eril: Ich trinke heißen Tee (heißer Tee ✗ — o Nominativ).',
            'Dativ eril/nötr -em: mit frischem Brot (mit frischen Brot ✗).',
            'Artikel varsa kural değişir: der frische Kaffee, ein frischer Kaffee — burada sadece artikelsiz durum.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hafta sonu planı: şehir festivali',
          register: 'informell',
          lines: [
            { speaker: 'Hedi', de: 'Hast du das Programm vom Straßenfest gesehen? Am Samstag gibt es Live-Musik auf drei großen Bühnen.', tr: 'Sokak festivalinin programını gördün mü? Cumartesi üç büyük sahnede canlı müzik var.' },
            { speaker: 'Kilian', de: 'Ja! Und der Eintritt ist kostenlos. Gibt es auch etwas zu essen?', tr: 'Evet! Giriş de ücretsiz. Yiyecek bir şey de var mı?' },
            { speaker: 'Hedi', de: 'Klar: regionale Spezialitäten, frisches Brot vom Holzofen und hausgemachte Limonade.', tr: 'Tabii: yöresel spesiyaliteler, odun fırınından taze ekmek ve ev yapımı limonata.' },
            { speaker: 'Kilian', de: 'Klingt gemütlich. Um 18 Uhr ist auch eine Lesung im Park – mit leiser Gitarrenmusik.', tr: 'Keyifli görünüyor. Saat 18’de parkta bir okuma etkinliği de var — sakin gitar müziğiyle.' },
            { speaker: 'Hedi', de: 'Perfekt. Und bei schlechtem Wetter? Dann gehen wir einfach ins Zelt.', tr: 'Mükemmel. Peki hava kötü olursa? O zaman çadıra gireriz.' },
            { speaker: 'Kilian', de: 'Gute Idee. Ich frage noch ein paar alte Freunde, ob sie mitkommen.', tr: 'İyi fikir. Birkaç eski arkadaşa da gelip gelmeyeceklerini soracağım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Programm – Stadtfest am Fluss',
          textDe:
            'Großes Stadtfest am Fluss – Samstag, 14 bis 23 Uhr. Freuen Sie sich auf ein buntes Kulturangebot für Jung und Alt: Live-Musik auf drei Bühnen, Kindertheater mit lustigen Figuren und um 18 Uhr eine Lesung mit bekannten Autorinnen aus der Region. Für das leibliche Wohl sorgen kleine Stände mit regionalen Spezialitäten, frischem Obst und hausgemachten Kuchen. Der Eintritt ist kostenlos. Bitte kommen Sie mit öffentlichen Verkehrsmitteln, denn es gibt nur wenige Parkplätze. Bei starkem Regen finden die Auftritte im großen Zelt am Marktplatz statt.',
          textTr:
            'Nehir kıyısında büyük şehir festivali — Cumartesi, 14.00–23.00. Gençler ve büyükler için rengârenk bir kültür programını kaçırmayın: üç sahnede canlı müzik, komik karakterlerle çocuk tiyatrosu ve saat 18’de bölgeden tanınmış kadın yazarlarla bir okuma etkinliği. Yeme içme için yöresel lezzetler, taze meyve ve ev yapımı keklerle küçük stantlar var. Giriş ücretsizdir. Lütfen toplu taşımayla gelin, çünkü az sayıda park yeri var. Şiddetli yağmurda gösteriler pazar yerindeki büyük çadırda yapılacak.',
          questions: [
            { q: 'Was passiert bei starkem Regen?', a: 'Die Auftritte finden im großen Zelt am Marktplatz statt.' },
            { q: 'Warum soll man mit öffentlichen Verkehrsmitteln kommen?', a: 'Weil es nur wenige Parkplätze gibt.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Es gibt frisches Brot und kalte Limonade.', answer: 'Es gibt frisches Brot und kalte Limonade.', tr: 'Taze ekmek ve soğuk limonata var.' },
            { kind: 'fill', promptMd: '"Sıcak çay içiyorum." → Ich trinke heiß___ Tee.', blanks: [{ answer: 'en' }] },
            { kind: 'fill', promptMd: '"Taze ekmekle" → mit frisch___ Brot', blanks: [{ answer: 'em' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Auf drei ___ Bühnen spielen junge Bands.', blanks: [{ answer: 'großen' }], audioText: 'Auf drei großen Bühnen spielen junge Bands.', hint: 'Üç büyük sahnede genç gruplar çalıyor.' },
            { kind: 'mc', promptMd: '"Trotz schlecht___ Wetters kamen viele Gäste."', options: ['schlechten', 'schlechtes', 'schlechter'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Viele ___ Leute kamen zum Fest."', options: ['junge', 'jungen', 'junger'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Giriş ücreti ne kadar?', options: ['Ücretsiz', '5 euro', 'Çocuklar için ücretsiz'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yöresel yemekler ve soğuk içecekler var."', answer: 'Es gibt regionales Essen und kalte Getränke', alts: ['Es gibt regionale Speisen und kalte Getränke', 'Es gibt regionales Essen und kühle Getränke'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Bühne', right: 'sahne' }, { left: 'das Publikum', right: 'izleyiciler' }, { left: 'die Lesung', right: 'okuma etkinliği' }, { left: 'kostenlos', right: 'ücretsiz' }, { left: 'gemütlich', right: 'keyifli' }] },
            { kind: 'order', promptMd: '„Bir sürü genç insan geldi.“', words: ['Es', 'kamen', 'viele', 'junge', 'Leute.'], answer: 'Es kamen viele junge Leute.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Okuma etkinliği saat kaçta?', audioText: 'Um 18 Uhr ist auch eine Lesung im Park – mit leiser Gitarrenmusik.', options: ['18.00’de', '14.00’te', '23.00’te'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Bitte kommen Sie mit öffentlichen Verkehrsmitteln, denn es gibt nur wenige Parkplätze.', statement: 'Es gibt sehr viele Parkplätze.', answer: false, explanation: 'az sayıda park yeri var → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Şehrinde ya da köyünde yapılan bir festivali veya etkinliği 1 dakika tanıt: ne zaman, nerede, ne var, ne kadar? Artikelsiz en az dört sıfat kullan (frisches …, live gespielte …, viele nette …).',
          modelPhrases: [
            'Jedes Jahr im Sommer gibt es bei uns ein großes Straßenfest. = Her yaz bizde büyük bir sokak festivali olur.',
            'Es gibt regionales Essen und frisch gepressten Saft. = Yöresel yemek ve taze sıkılmış meyve suyu var.',
            'Viele junge Bands spielen auf kleinen Bühnen. = Birçok genç grup küçük sahnelerde çalıyor.',
            'Der Eintritt ist kostenlos, nur die Getränke kosten etwas. = Giriş ücretsiz, sadece içecekler ücretli.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir arkadaşına hafta sonu bir etkinliğe davet e-postası yaz (6–8 cümle): ne, ne zaman, nerede, neler var? Artikelsiz en az beş sıfat kullan ve ortak bir buluşma yeri öner.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Artikelsiz, Nominativ: hangi ek?',
              buckets: ['-er', '-e', '-es'],
              items: [{ text: 'frisch___ Kaffee', bucket: 0 }, { text: 'gut___ Wein', bucket: 0 }, { text: 'kalt___ Milch', bucket: 1 }, { text: 'warm___ Suppe', bucket: 1 }, { text: 'frisch___ Brot', bucket: 2 }, { text: 'kalt___ Wasser', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Es gibt frisches Kaffee und Kuchen.',
              wrongIndex: 2,
              fix: 'frischen',
              explanation: 'es gibt + Akkusativ, eril: frischen Kaffee.',
            },
            {
              kind: 'spot',
              sentence: 'Mit live gespielte Musik feiern wir bis Mitternacht.',
              wrongIndex: 2,
              fix: 'gespielter',
              explanation: 'mit + Dativ, dişil, artikelsiz: gespielter Musik.',
            },
            {
              kind: 'spot',
              sentence: 'Viele jungen Leute kommen zum Fest.',
              wrongIndex: 1,
              fix: 'junge',
              explanation: 'viele + sıfat güçlü çekim alır: viele junge Leute.',
            },
            {
              kind: 'speak',
              text: 'Es gibt frischen Kaffee und selbst gebackenen Kuchen.',
              tr: 'Taze kahve ve ev yapımı kek var.',
            },
            {
              kind: 'speak',
              text: 'Bei schönem Wetter feiern wir draußen.',
              tr: 'Hava güzel olursa dışarıda kutlarız.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m11-l2',
      order: 2,
      title: 'Tiyatro Gecesi: Partizip I',
      canDo: 'Bir tiyatro oyununu ya da konseri anlatıp değerlendirebilir, Partizip I’i sıfat olarak kullanabilirim (das lachende Publikum, die spielenden Kinder, kommende Woche).',
      estMinutes: 15,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Theater',
          items: [
            { de: 'die Aufführung', tr: 'temsil, gösterim (oyun)', pron: 'auf-füürung', article: 'die', plural: 'die Aufführungen' },
            { de: 'die Premiere', tr: 'ilk gösterim, gala', pron: 'prım-yeere', article: 'die', plural: 'die Premieren' },
            { de: 'die Handlung', tr: 'olay örgüsü, konu', pron: 'handlung', article: 'die', plural: 'die Handlungen' },
            { de: 'die Hauptrolle', tr: 'başrol', pron: 'haupt-rolle', article: 'die', plural: 'die Hauptrollen' },
            { de: 'der Regisseur', tr: 'yönetmen', pron: 're-ji-söör', article: 'der', plural: 'die Regisseure' },
            { de: 'die Kritik', tr: 'eleştiri; eleştiri yazısı', pron: 'kri-tiik', article: 'die', plural: 'die Kritiken' },
            { de: 'ausverkauft', tr: 'kapalı gişe, tükenmiş', pron: 'aus-fer-kauft' },
            { de: 'begeistert', tr: 'çok beğenmiş, heyecanlı', pron: 'bı-gaystırt' },
            { de: 'überzeugend', tr: 'ikna edici, başarılı', pron: 'üübır-tsoygınd' },
            { de: 'applaudieren', tr: 'alkışlamak', pron: 'ap-lau-diirın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Partizip I sıfat olarak',
          explanationMd:
            '**Partizip I = mastar + d**: *lachen → lachen**d***, *spielen → spielen**d***, *steigen → steigen**d***. Bir şeyin **o anda / sürekli yaptığını** anlatır ve Türkçedeki **-an / -en** sıfatına benzer: *das **lachende** Publikum* (gülen seyirciler) = das Publikum, das lacht. Sıfat olarak kullanınca normal **sıfat sonekleri** alır: *ein **spannender** Abend, mit **klatschenden** Händen, die **wartenden** Gäste*. Zaman ifadesi: ***kommende** Woche / am **kommenden** Wochenende* (önümüzdeki). Bazı Partizip I’ler artık bağımsız sıfat: *spannend, überzeugend, entscheidend, dringend*. Partizip I zarf olarak da kullanılabilir (sonek almaz): *Sie erzählte **lachend** von der Premiere.*',
          tables: [
            {
              headers: ['Yan cümleyle', 'Partizip I ile', 'Türkçe'],
              rows: [
                ['das Publikum, das lacht', 'das lachende Publikum', 'gülen seyirciler'],
                ['die Preise, die steigen', 'die steigenden Preise', 'artan fiyatlar'],
                ['das Kind, das spielt', 'das spielende Kind', 'oynayan çocuk'],
                ['die Gäste, die warten', 'die wartenden Gäste', 'bekleyen misafirler'],
              ],
            },
          ],
          examples: [
            { de: 'Das begeisterte, laut applaudierende Publikum wollte nicht nach Hause gehen.', tr: 'Çok beğenmiş, yüksek sesle alkışlayan seyirciler eve gitmek istemedi.' },
            { de: 'Die Premiere war ein spannender Abend mit überzeugenden Schauspielern.', tr: 'Prömiyer, ikna edici oyuncularla heyecanlı bir akşamdı.' },
            { de: 'Kommende Woche gibt es noch zwei Aufführungen.', tr: 'Önümüzdeki hafta iki temsil daha var.' },
          ],
          pitfalls: [
            'Partizip I = mastar + d: lachend (lachent ✗, gelacht = Partizip II).',
            'Sıfat olarak sonek şart: ein spannender Film (ein spannend Film ✗).',
            'Partizip I etken ve süren eylem: die singende Frau (şarkı söyleyen kadın); Partizip II çoğunlukla tamamlanmış/edilgen: das gesungene Lied (söylenmiş şarkı).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Tiyatro çıkışında',
          register: 'informell',
          lines: [
            { speaker: 'Theres', de: 'Wow, was für ein Abend! Hast du das lachende Publikum in der zweiten Hälfte gehört?', tr: 'Vay, ne akşamdı! İkinci yarıda gülen seyircileri duydun mu?' },
            { speaker: 'Leonhard', de: 'Ja, die Hauptrolle war wirklich überzeugend. Am Ende haben alle stehend applaudiert.', tr: 'Evet, başrol gerçekten başarılıydı. Sonunda herkes ayakta alkışladı.' },
            { speaker: 'Theres', de: 'Die Handlung fand ich am Anfang etwas verwirrend, aber dann wurde es richtig spannend.', tr: 'Konuyu başta biraz kafa karıştırıcı buldum ama sonra gerçekten heyecanlı oldu.' },
            { speaker: 'Leonhard', de: 'Kein Wunder, dass die Premiere ausverkauft war. Die Kritik in der Zeitung war auch begeistert.', tr: 'Prömiyerin kapalı gişe olmasına şaşmamalı. Gazetedeki eleştiri de övgü doluydu.' },
            { speaker: 'Theres', de: 'Kommende Woche spielen sie noch zweimal. Meine Schwester möchte unbedingt mitkommen.', tr: 'Önümüzdeki hafta iki kez daha oynuyorlar. Kız kardeşim mutlaka gelmek istiyor.' },
            { speaker: 'Leonhard', de: 'Dann kauft die Karten lieber gleich online – die wartenden Leute an der Kasse waren heute endlos.', tr: 'O zaman biletleri hemen internetten alın — bugün gişede bekleyenlerin sonu yoktu.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Kritik – „Die vergessene Insel“',
          textDe:
            'Die Premiere von „Die vergessene Insel“ am Stadttheater war ein überzeugender Erfolg. Der junge Regisseur erzählt die Geschichte einer Familie, die nach Jahren auf eine kleine Insel zurückkehrt. Die Handlung ist ruhig, aber nie langweilig: In den entscheidenden Szenen spürt man die wachsende Spannung zwischen den Figuren. Besonders die Hauptdarstellerin spielt die zweifelnde Mutter mit großer Wärme. Etwas schwächer ist die laute Musik am Schluss, die manche Zuschauer störte. Trotzdem: Das begeisterte Publikum applaudierte minutenlang. Die nächsten Vorstellungen sind fast ausverkauft – wer Karten möchte, sollte schnell sein.',
          textTr:
            '"Unutulmuş Ada" oyununun Şehir Tiyatrosu’ndaki prömiyeri ikna edici bir başarıydı. Genç yönetmen, yıllar sonra küçük bir adaya dönen bir ailenin hikâyesini anlatıyor. Konu sakin ama asla sıkıcı değil: Belirleyici sahnelerde karakterler arasındaki artan gerilim hissediliyor. Özellikle başroldeki kadın oyuncu, şüphe içindeki anneyi büyük bir sıcaklıkla oynuyor. Biraz daha zayıf olan, sondaki yüksek müzik; bazı seyircileri rahatsız etti. Yine de çok beğenen seyirciler dakikalarca alkışladı. Sonraki temsiller neredeyse tükendi — bilet isteyen acele etmeli.',
          questions: [
            { q: 'Was gefiel manchen Zuschauern nicht?', a: 'Die laute Musik am Schluss.' },
            { q: 'Wie reagierte das Publikum?', a: 'Es applaudierte minutenlang.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Das lachende Publikum applaudierte minutenlang.', answer: 'Das lachende Publikum applaudierte minutenlang.', tr: 'Gülen seyirciler dakikalarca alkışladı.' },
            { kind: 'fill', promptMd: '"bekleyen misafirler" → die warten___ Gäste', blanks: [{ answer: 'den' }] },
            { kind: 'fill', promptMd: '"heyecanlı bir akşam" → ein spannend___ Abend', blanks: [{ answer: 'er' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: ___ Woche spielen sie noch zweimal.', blanks: [{ answer: 'Kommende', alts: ['kommende'] }], audioText: 'Kommende Woche spielen sie noch zweimal.', hint: 'Önümüzdeki hafta iki kez daha oynuyorlar.' },
            { kind: 'mc', promptMd: '"steigen" fiilinin Partizip I hâli hangisi?', options: ['steigend', 'gestiegen', 'steigt'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"die singende Frau" ne demek?', options: ['şarkı söyleyen kadın', 'şarkı söylemiş kadın', 'şarkı söyletilen kadın'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Eleştiride neyi zayıf buluyor?', options: ['Sondaki yüksek müziği', 'Başrol oyuncusunu', 'Konuyu'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Artan fiyatlar herkesi rahatsız ediyor."', answer: 'Die steigenden Preise stören alle', alts: ['Die steigenden Preise stören jeden', 'Die steigenden Preise ärgern alle'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Aufführung', right: 'temsil' }, { left: 'die Hauptrolle', right: 'başrol' }, { left: 'der Regisseur', right: 'yönetmen' }, { left: 'ausverkauft', right: 'kapalı gişe' }, { left: 'applaudieren', right: 'alkışlamak' }] },
            { kind: 'order', promptMd: '„Prömiyer heyecanlı bir akşamdı.“', words: ['Die', 'Premiere', 'war', 'ein', 'spannender', 'Abend.'], answer: 'Die Premiere war ein spannender Abend.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Sonunda seyirciler ne yaptı?', audioText: 'Am Ende haben alle stehend applaudiert.', options: ['Ayakta alkışladılar', 'Erken çıktılar', 'Sessiz kaldılar'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Die nächsten Vorstellungen sind fast ausverkauft – wer Karten möchte, sollte schnell sein.', statement: 'Es gibt noch sehr viele Karten.', answer: false, explanation: 'neredeyse tükendi → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Son izlediğin bir film, oyun ya da konseri 1–2 dakika anlat ve değerlendir: konu, oyuncular, müzik, seyirciler. En az üç Partizip I kullan (spannend, überzeugend, das lachende Publikum …) ve tavsiye edip etmediğini söyle.',
          modelPhrases: [
            'Letzte Woche habe ich ein spannendes Theaterstück gesehen. = Geçen hafta heyecanlı bir tiyatro oyunu izledim.',
            'Die Hauptrolle war sehr überzeugend. = Başrol çok başarılıydı.',
            'Am Ende hat das begeisterte Publikum lange applaudiert. = Sonunda çok beğenen seyirciler uzun süre alkışladı.',
            'Ich kann die Aufführung nur empfehlen. = Bu temsili kesinlikle tavsiye ederim.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir web sitesi için kısa bir eleştiri yaz (8–10 cümle): ne izledin, konu ne, neyi beğendin, neyi beğenmedin, kime tavsiye edersin? En az üç Partizip I ve iki artikelsiz sıfat kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Partizip I mi, Partizip II mi?',
              buckets: ['Partizip I (yapan, süren)', 'Partizip II (yapılmış, bitmiş)'],
              items: [{ text: 'das lachende Publikum', bucket: 0 }, { text: 'die spielenden Kinder', bucket: 0 }, { text: 'kommende Woche', bucket: 0 }, { text: 'das renovierte Museum', bucket: 1 }, { text: 'die vergessene Insel', bucket: 1 }, { text: 'der gebackene Kuchen', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Das lachend Publikum klatschte laut.',
              wrongIndex: 1,
              fix: 'lachende',
              explanation: 'İsim önünde sıfat gibi çekimlenir: das lachende Publikum.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Gelecek hafta prömiyer var.“',
              sentence: 'Gekommene Woche ist die Premiere.',
              wrongIndex: 0,
              fix: 'Kommende',
              explanation: 'gelecek = kommend (Partizip I): kommende Woche.',
            },
            {
              kind: 'spot',
              sentence: 'Die spielende Kinder lachen laut.',
              wrongIndex: 1,
              fix: 'spielenden',
              explanation: 'die + çoğul isim: -en (die spielenden Kinder).',
            },
            {
              kind: 'speak',
              text: 'Das lachende Publikum hat laut geklatscht.',
              tr: 'Gülen seyirciler yüksek sesle alkışladı.',
            },
            {
              kind: 'speak',
              text: 'Kommende Woche gehen wir ins Theater.',
              tr: 'Gelecek hafta tiyatroya gidiyoruz.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m11-l3',
      order: 3,
      title: 'Müze ve Hobiler: Partizip II',
      canDo: 'Bir müze ziyaretini ve hobilerimi anlatabilir, Partizip II’yi sıfat olarak kullanabilirim (das renovierte Museum, frisch gebackener Kuchen, die gesammelten Bilder).',
      estMinutes: 15,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Kunst & Hobbys',
          items: [
            { de: 'das Gemälde', tr: 'tablo, yağlıboya resim', pron: 'gı-meelde', article: 'das', plural: 'die Gemälde' },
            { de: 'die Skulptur', tr: 'heykel', pron: 'skulp-tuur', article: 'die', plural: 'die Skulpturen' },
            { de: 'das Kunstwerk', tr: 'sanat eseri', pron: 'kunst-verk', article: 'das', plural: 'die Kunstwerke' },
            { de: 'die Galerie', tr: 'galeri', pron: 'ga-lı-rii', article: 'die', plural: 'die Galerien' },
            { de: 'der Chor', tr: 'koro', pron: 'koor', article: 'der', plural: 'die Chöre' },
            { de: 'die Probe', tr: 'prova', pron: 'proobe', article: 'die', plural: 'die Proben' },
            { de: 'die Leidenschaft', tr: 'tutku', pron: 'laydın-şaft', article: 'die', plural: 'die Leidenschaften' },
            { de: 'sammeln', tr: 'toplamak, biriktirmek (koleksiyon)', pron: 'zamıln' },
            { de: 'die Mitgliedschaft', tr: 'üyelik', pron: 'mitgliit-şaft', article: 'die', plural: 'die Mitgliedschaften' },
            { de: 'empfehlenswert', tr: 'tavsiye edilir, görülmeye değer', pron: 'emp-feelıns-veert' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Partizip II sıfat olarak',
          explanationMd:
            '**Partizip II** (gemacht, renoviert, gebacken) sıfat olarak kullanılınca çoğunlukla **tamamlanmış** ya da **edilgen** bir durumu anlatır; Türkçedeki **-miş / -ilmiş / -(y)an** sıfatına benzer: *das **renovierte** Museum* = das Museum, das renoviert wurde (yenilenmiş müze). Normal **sıfat sonekleri** alır: *ein **renoviertes** Museum, mit **frisch gebackenem** Kuchen, die **gesammelten** Briefmarken*. Önüne zarf ya da tümleç gelebilir: *das **im 19. Jahrhundert gebaute** Haus*. *sein* ile kalıcı durumlar: *Das Museum ist renoviert.* Bazıları bağımsız sıfat olmuştur: *begeistert, verheiratet, bekannt, geschlossen*.',
          tables: [
            {
              headers: ['Yan cümleyle', 'Partizip II ile', 'Türkçe'],
              rows: [
                ['das Museum, das renoviert wurde', 'das renovierte Museum', 'yenilenmiş müze'],
                ['der Kuchen, der frisch gebacken ist', 'der frisch gebackene Kuchen', 'taze pişmiş kek'],
                ['die Bilder, die gestohlen wurden', 'die gestohlenen Bilder', 'çalınmış resimler'],
                ['die Karten, die ich gebucht habe', 'die gebuchten Karten', 'rezerve edilmiş biletler'],
              ],
            },
          ],
          examples: [
            { de: 'Das renovierte Museum zeigt Gemälde aus fünf Jahrhunderten.', tr: 'Yenilenmiş müze beş yüzyıldan tablolar sergiliyor.' },
            { de: 'In der Pause gab es frisch gebackenen Kuchen.', tr: 'Arada taze pişmiş kek vardı.' },
            { de: 'Meine gesammelten Konzertkarten hängen an der Wand.', tr: 'Biriktirdiğim konser biletleri duvarda asılı.' },
          ],
          pitfalls: [
            'Sonek unutulmaz: das renovierte Museum (das renoviert Museum ✗) — ama sein ile sonek yok: Das Museum ist renoviert.',
            '-ieren fiillerinde ge- yok: renoviert, restauriert (gerenoviert ✗).',
            'Partizip II ≈ bitmiş/edilgen: die geschlossene Tür (kapatılmış/kapalı kapı); Partizip I süren eylem: die schließende Tür (kapanan kapı).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Müzeden sonra kafede',
          register: 'informell',
          lines: [
            { speaker: 'Vroni', de: 'Das renovierte Museum ist wirklich empfehlenswert. Die alten Gemälde sehen aus wie neu.', tr: 'Yenilenmiş müze gerçekten görülmeye değer. Eski tablolar yeni gibi görünüyor.' },
            { speaker: 'Rupert', de: 'Mir haben die Skulpturen im Garten am besten gefallen. Und die gut erklärte Führung!', tr: 'Bana en çok bahçedeki heykeller hoşuna gitti. Bir de iyi anlatılmış rehberli tur!' },
            { speaker: 'Vroni', de: 'Stimmt. Sag mal, singst du eigentlich noch im Chor?', tr: 'Doğru. Söylesene, hâlâ koroda şarkı söylüyor musun?' },
            { speaker: 'Rupert', de: 'Ja, jeden Dienstag ist Probe. Musik ist einfach meine Leidenschaft. Und du – sammelst du noch alte Postkarten?', tr: 'Evet, her salı prova var. Müzik benim tutkum. Ya sen — hâlâ eski kartpostal biriktiriyor musun?' },
            { speaker: 'Vroni', de: 'Natürlich! Meine gesammelten Karten aus ganz Österreich füllen schon drei Alben.', tr: 'Tabii! Avusturya’nın her yerinden biriktirdiğim kartlar şimdiden üç albümü dolduruyor.' },
            { speaker: 'Rupert', de: 'Dann bring sie doch nächstes Mal mit – zusammen mit deinem berühmten, frisch gebackenen Apfelstrudel!', tr: 'O zaman bir dahaki sefere getir — meşhur, taze pişmiş elmalı strudelinle birlikte!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Tag im Museum',
          textDe:
            'Nach zwei Jahren Umbau ist das Stadtmuseum wieder geöffnet. Im renovierten Hauptgebäude, einem im 19. Jahrhundert gebauten Palais, sieht man jetzt Gemälde und Skulpturen aus der Region. Neu ist ein heller Raum für junge Künstlerinnen und Künstler: Die dort gezeigten Kunstwerke wechseln jeden Monat. Für Familien gibt es ein gut durchdachtes Programm mit Mal-Workshops. Wer öfter kommen möchte, kann eine Mitgliedschaft abschließen; Mitglieder bekommen Einladungen zu jeder Eröffnung. Unser Tipp: Besuchen Sie das Café im Innenhof – der frisch gebackene Kuchen ist allein schon den Weg wert.',
          textTr:
            'İki yıllık tadilattan sonra şehir müzesi yeniden açıldı. 19. yüzyılda inşa edilmiş bir saray olan yenilenmiş ana binada artık bölgeden tablolar ve heykeller görülüyor. Yeni olan, genç sanatçılar için aydınlık bir salon: Orada sergilenen eserler her ay değişiyor. Aileler için resim atölyeleriyle iyi düşünülmüş bir program var. Daha sık gelmek isteyen üyelik alabilir; üyeler her açılışa davet ediliyor. Önerimiz: İç avludaki kafeyi ziyaret edin — taze pişmiş kek tek başına bile yola değer.',
          questions: [
            { q: 'Was ist neu im Museum?', a: 'Ein heller Raum für junge Künstlerinnen und Künstler.' },
            { q: 'Was bekommen Mitglieder?', a: 'Einladungen zu jeder Eröffnung.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Das renovierte Museum ist wieder geöffnet.', answer: 'Das renovierte Museum ist wieder geöffnet.', tr: 'Yenilenmiş müze yeniden açıldı.' },
            { kind: 'fill', promptMd: '"taze pişmiş kekle" → mit frisch gebacken___ Kuchen', blanks: [{ answer: 'em' }] },
            { kind: 'fill', promptMd: '"rezerve edilmiş biletler" → die ___ Karten (buchen)', blanks: [{ answer: 'gebuchten' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Musik ist einfach meine ___ .', blanks: [{ answer: 'Leidenschaft' }], audioText: 'Musik ist einfach meine Leidenschaft.', hint: 'Müzik benim tutkum.' },
            { kind: 'mc', promptMd: '"renovieren" fiilinin Partizip II hâli hangisi?', options: ['renoviert', 'gerenoviert', 'renovierend'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"die geschlossene Tür" ne demek?', options: ['kapalı (kapatılmış) kapı', 'kapanmakta olan kapı', 'kapatan kapı'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Genç sanatçıların eserleri ne sıklıkla değişiyor?', options: ['Her ay', 'Her hafta', 'Her yıl'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yenilenmiş müze görülmeye değer."', answer: 'Das renovierte Museum ist empfehlenswert', alts: ['Das renovierte Museum ist sehenswert', 'Das renovierte Museum lohnt sich'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Gemälde', right: 'tablo' }, { left: 'die Skulptur', right: 'heykel' }, { left: 'der Chor', right: 'koro' }, { left: 'die Probe', right: 'prova' }, { left: 'sammeln', right: 'biriktirmek' }] },
            { kind: 'order', promptMd: '„Arada taze pişmiş kek vardı.“', words: ['In', 'der', 'Pause', 'gab', 'es', 'frisch', 'gebackenen', 'Kuchen.'], answer: 'In der Pause gab es frisch gebackenen Kuchen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Koro provası ne zaman?', audioText: 'Ja, jeden Dienstag ist Probe.', options: ['Her salı', 'Her cuma', 'Her pazar'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Wer öfter kommen möchte, kann eine Mitgliedschaft abschließen.', statement: 'Im Museum gibt es keine Mitgliedschaft.', answer: false, explanation: 'üyelik alınabiliyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Hobilerini ve son gittiğin bir müze, sergi ya da kültür mekânını 1–2 dakika anlat: ne yapıyorsun, ne zamandır, neden seviyorsun? En az üç Partizip II sıfatı kullan (das renovierte …, meine gesammelten …, frisch gebackener …).',
          modelPhrases: [
            'Seit drei Jahren singe ich in einem Chor. = Üç yıldır bir koroda şarkı söylüyorum.',
            'Meine gesammelten Fotos zeige ich gern meinen Freunden. = Biriktirdiğim fotoğrafları arkadaşlarıma göstermeyi severim.',
            'Das renovierte Museum in unserer Stadt ist sehr empfehlenswert. = Şehrimizdeki yenilenmiş müze çok görülmeye değer.',
            'Musik ist meine große Leidenschaft. = Müzik benim büyük tutkum.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da kültür hayatı ve dernekler',
          bodyMd:
            'Avusturya’da boş zaman çoğu zaman **Verein** (dernek) çatısı altında geçer: köylerde ve şehirlerde **Musikverein** (bando), korolar, spor ve doğa dernekleri yaygındır; yeni gelenler için de çevre edinmenin iyi bir yoludur. Birçok şehirde yılda bir **Lange Nacht der Museen** düzenlenir; tek biletle bir gecede pek çok müze gezilebilir. Bazı kurumlar düşük gelirli kişiler için ücretsiz ya da indirimli giriş sunar (ör. **Kulturpass** girişimi). Tarihler, katılım koşulları ve fiyatlar değişebilir — güncel bilgi için ilgili resmî sayfalara bakın.',
        },
        {
          type: 'task',
          instruction: 'Bir derneğe ya da kursa kısa bir e-posta yaz (6–8 cümle): kendini tanıt, neden katılmak istediğini, deneyimini anlat; prova/ders saatleri ve üyelik hakkında soru sor. En az iki Partizip II ve bir Partizip I kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Partizip II sıfat olarak: hangi ek?',
              buckets: ['-e', '-en'],
              items: [{ text: 'das renoviert___ Museum', bucket: 0 }, { text: 'die geöffnet___ Tür', bucket: 0 }, { text: 'der verkauft___ Wagen', bucket: 0 }, { text: 'die gesammelt___ Bilder', bucket: 1 }, { text: 'im renoviert___ Museum', bucket: 1 }, { text: 'mit der geöffnet___ Tür', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Wir besuchen das renoviertes Museum.',
              wrongIndex: 3,
              fix: 'renovierte',
              explanation: 'das + sıfat (Akkusativ, nötr): -e → das renovierte Museum.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Fırından yeni çıkmış kek var.“',
              sentence: 'Es gibt frisch backenden Kuchen.',
              wrongIndex: 3,
              fix: 'gebackenen',
              explanation: 'pişmiş = Partizip II: frisch gebackenen Kuchen.',
            },
            {
              kind: 'spot',
              sentence: 'Die gesammelte Bilder hängen im Flur.',
              wrongIndex: 1,
              fix: 'gesammelten',
              explanation: 'die + çoğul isim: -en (die gesammelten Bilder).',
            },
            {
              kind: 'speak',
              text: 'Das renovierte Museum ist wieder geöffnet.',
              tr: 'Yenilenen müze yeniden açık.',
            },
            {
              kind: 'speak',
              text: 'Ich zeige dir meine gesammelten Bilder.',
              tr: 'Sana topladığım resimleri göstereyim.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m11-test',
    title: 'Modül 11 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Ich trinke gern heiß___ Tee."', options: ['en', 'er', 'es'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"soğuk suyla" → mit kalt___ Wasser', blanks: [{ answer: 'em' }] },
      { kind: 'mc', promptMd: '"Viele ___ Bands spielen auf dem Fest."', options: ['junge', 'jungen', 'junges'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Trotz ___ Wetters kamen viele Gäste."', options: ['schlechten', 'schlechtes', 'schlechtem'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"gülen seyirciler" → das lachen___ Publikum', blanks: [{ answer: 'de' }] },
      { kind: 'mc', promptMd: '"kommende Woche" ne demek?', options: ['önümüzdeki hafta', 'geçen hafta', 'bu hafta sonu'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Das ___ Museum ist wieder geöffnet." (renovieren)', options: ['renovierte', 'renovierende', 'gerenovierte'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"taze pişmiş kek" → frisch ___ Kuchen (backen, Nom.)', blanks: [{ answer: 'gebackener' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Prömiyer kapalı gişeydi."', answer: 'Die Premiere war ausverkauft', alts: ['Die Premiere ist ausverkauft gewesen'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Bühne', right: 'sahne' }, { left: 'die Handlung', right: 'olay örgüsü' }, { left: 'das Gemälde', right: 'tablo' }, { left: 'die Leidenschaft', right: 'tutku' }] },
      { kind: 'order', promptMd: '„Sonunda herkes ayakta alkışladı.“', words: ['Am', 'Ende', 'haben', 'alle', 'stehend', 'applaudiert.'], answer: 'Am Ende haben alle stehend applaudiert.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Festivalde ne var?', audioText: 'Klar: regionale Spezialitäten, frisches Brot vom Holzofen und hausgemachte Limonade.', options: ['Yöresel lezzetler, taze ekmek ve limonata', 'Sadece içecekler', 'Hiç yiyecek yok'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Müzede en çok ne beğenildi?', audioText: 'Mir haben die Skulpturen im Garten am besten gefallen.', options: ['Bahçedeki heykeller', 'Kafedeki kek', 'Eski kartpostallar'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Etwas schwächer ist die laute Musik am Schluss, die manche Zuschauer störte.', statement: 'Alle Zuschauer fanden die Musik am Schluss super.', answer: false, explanation: 'bazı seyircileri rahatsız etti → falsch.' },
    ],
  },
};
