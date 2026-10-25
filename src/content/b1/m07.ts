import type { Module } from '@/types/content';

// B1 · Modül 7 — yolculuk ve hareket: Konjunktiv II der Vergangenheit (hätte/wäre + P II), irreale Wünsche, hätte … müssen/sollen.
// Metinler ve diyaloglar özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m07: Module = {
  id: 'b1-m07',
  order: 7,
  title: 'Yolculuk ve Hareket',
  titleDe: 'Reisen & Mobilität',
  goal: 'Ters giden bir yolculuğu anlatabilir, "keşke … olsaydı" diyebilir, geçmişe dönük tavsiye verebilir ve günlük ulaşım seçeneklerini karşılaştırabilirim; Konjunktiv II’nin geçmiş biçimini (hätte / wäre + Partizip II) kullanabilirim.',
  icon: 'Plane',
  lessons: [
    {
      id: 'b1-m07-l1',
      order: 1,
      title: 'Yolda Aksilik: hätte / wäre + Partizip II',
      canDo: 'Bir yolculukta ters giden şeyleri anlatabilir ve gerçekleşmemiş geçmişi "Wenn …, hätte / wäre …" ile ifade edebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Pannen unterwegs',
          items: [
            { de: 'verspätet', tr: 'gecikmeli', pron: 'fer-şpeetıt' },
            { de: 'ausfallen', tr: 'iptal olmak, yapılmamak (tren, ders)', pron: 'aus-falın' },
            { de: 'der Ausfall', tr: 'iptal, devre dışı kalma', pron: 'aus-fal', article: 'der', plural: 'die Ausfälle' },
            { de: 'die Umleitung', tr: 'yol değişikliği, sapma (trafik)', pron: 'um-laytung', article: 'die', plural: 'die Umleitungen' },
            { de: 'die Baustelle', tr: 'şantiye, yol çalışması', pron: 'bau-ştele', article: 'die', plural: 'die Baustellen' },
            { de: 'die Panne', tr: 'arıza (araç)', pron: 'pane', article: 'die', plural: 'die Pannen' },
            { de: 'die Werkstatt', tr: 'tamirhane, atölye', pron: 'verk-ştat', article: 'die', plural: 'die Werkstätten' },
            { de: 'tanken', tr: 'benzin / yakıt almak', pron: 'tankın' },
            { de: 'die Strecke', tr: 'güzergâh, mesafe, hat', pron: 'ştreke', article: 'die', plural: 'die Strecken' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Konjunktiv II Vergangenheit: hätte / wäre + Partizip II',
          explanationMd:
            '**Gerçekleşmemiş geçmiş** ("… olsaydı, … olurdu / yapardım") için **hätte** ya da **wäre** + **Partizip II** kullanılır. Hangisinin geleceği Perfekt’teki gibidir: *haben*-fiilleri → **hätte** (*hätte gekauft*), *sein*-fiilleri → **wäre** (*wäre gefahren*). Kalıp: ***Wenn** ich früher losgefahren **wäre**, **hätte** ich den Zug nicht **verpasst**.* Ana cümle önce de gelebilir: *Ich hätte den Zug nicht verpasst, wenn …* Şimdiki zamanla karşılaştır: *Wenn ich Zeit **hätte**, **würde** ich kommen* (şimdi / genel) ↔ *Wenn ich Zeit **gehabt hätte**, **wäre** ich **gekommen*** (geçmiş).',
          tables: [
            {
              headers: ['', 'haben → hätte', 'sein → wäre'],
              rows: [
                ['ich', 'hätte … getankt', 'wäre … gefahren'],
                ['du', 'hättest … gewusst', 'wärst … gekommen'],
                ['er / sie', 'hätte … gebucht', 'wäre … geblieben'],
                ['wir / sie', 'hätten … verpasst', 'wären … angekommen'],
              ],
            },
          ],
          examples: [
            { de: 'Wenn wir getankt hätten, wären wir nicht auf der Autobahn stehen geblieben.', tr: 'Yakıt almış olsaydık otoyolda kalmazdık.' },
            { de: 'Ohne die Baustelle wären wir eine Stunde früher angekommen.', tr: 'Yol çalışması olmasaydı bir saat erken varırdık.' },
            { de: 'Ich hätte dich angerufen, aber mein Akku war leer.', tr: 'Seni arardım ama şarjım bitmişti.' },
          ],
          pitfalls: [
            'hätte/wäre seçimi Perfekt’teki gibi: ich bin gefahren → ich wäre gefahren (ich hätte gefahren ✗).',
            'Yan cümlede çekimli fiil en sonda: …, wenn ich früher losgefahren wäre.',
            '"würde + haben" yerine hätte kullan: Ich hätte es gewusst (Ich würde es gewusst haben — yazıda çok ağır).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Tatile giderken arabayla aksilik',
          register: 'informell',
          lines: [
            { speaker: 'Burgi', de: 'Na super. Erst die Umleitung wegen der Baustelle, und jetzt auch noch eine Panne.', tr: 'Harika. Önce yol çalışması yüzünden sapma, şimdi de bir arıza.' },
            { speaker: 'Ottokar', de: 'Wenn wir gestern in die Werkstatt gefahren wären, wäre das nicht passiert. Die Lampe hat ja schon geleuchtet.', tr: 'Dün tamirhaneye gitmiş olsaydık bu olmazdı. Lamba zaten yanıyordu.' },
            { speaker: 'Burgi', de: 'Ja, ja. Und wenn du heute früh getankt hättest, hätten wir wenigstens Benzin.', tr: 'Evet, evet. Bir de bu sabah benzin almış olsaydın, en azından yakıtımız olurdu.' },
            { speaker: 'Ottokar', de: 'Okay, okay. Ich rufe jetzt den Pannendienst an. Die Strecke bis zum Hotel ist zum Glück nicht mehr lang.', tr: 'Tamam, tamam. Şimdi yol yardımını arıyorum. Otele kalan mesafe neyse ki artık uzun değil.' },
            { speaker: 'Burgi', de: 'Nächstes Jahr fahren wir mit dem Zug. Da hätten wir jetzt schon Kaffee im Speisewagen.', tr: 'Seneye trenle gidiyoruz. Şimdi yemekli vagonda kahvemizi içiyor olurduk.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Mein chaotischster Reisetag',
          textDe:
            'Eigentlich wollte ich nur zu einer Hochzeit nach Innsbruck. Mein Zug um 7:12 Uhr fiel wegen einer Störung aus, der nächste war 40 Minuten verspätet. In Salzburg habe ich deshalb meinen Anschluss verpasst. Hätte ich am Abend vorher die App gecheckt, hätte ich die Warnung gesehen und einen früheren Zug genommen. Ein Kollege bot mir an, mit dem Auto zu fahren – aber wegen einer Baustelle auf der Strecke standen wir eine Stunde im Stau. Am Ende kam ich genau zum Ende der Zeremonie an. Wäre ich einfach einen Tag früher gefahren, hätte ich mir den ganzen Stress gespart. Die Feier danach war trotzdem wunderschön.',
          textTr:
            'Aslında sadece Innsbruck’ta bir düğüne gitmek istiyordum. Saat 7:12’deki trenim bir arıza yüzünden iptal oldu, bir sonraki 40 dakika gecikmeliydi. Bu yüzden Salzburg’da aktarma trenimi kaçırdım. Bir önceki akşam uygulamaya baksaydım uyarıyı görür ve daha erken bir tren alırdım. Bir iş arkadaşım arabayla gitmeyi teklif etti — ama güzergâhtaki bir yol çalışması yüzünden bir saat trafikte kaldık. Sonunda tam törenin bitişine yetiştim. Bir gün önce gitmiş olsaydım, bütün bu stresten kurtulurdum. Sonraki kutlama yine de çok güzeldi.',
          questions: [
            { q: 'Was hätte die Person tun sollen, um die Warnung zu sehen?', a: 'Am Abend vorher die App checken.' },
            { q: 'Warum standen sie im Stau?', a: 'Wegen einer Baustelle auf der Strecke.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ohne die Baustelle wären wir früher angekommen.', answer: 'Ohne die Baustelle wären wir früher angekommen.', tr: 'Yol çalışması olmasaydı daha erken varırdık.' },
            { kind: 'fill', promptMd: '"Yakıt almış olsaydık …" → Wenn wir getankt ___ , …', blanks: [{ answer: 'hätten' }] },
            { kind: 'fill', promptMd: '"Daha erken yola çıkmış olsaydım …" → Wenn ich früher losgefahren ___ , …', blanks: [{ answer: 'wäre' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich hätte dich ___ , aber mein Akku war leer.', blanks: [{ answer: 'angerufen' }], audioText: 'Ich hätte dich angerufen, aber mein Akku war leer.', hint: 'Seni arardım ama şarjım bitmişti.' },
            { kind: 'mc', promptMd: '"Wenn ich mehr Zeit gehabt hätte, ___ ich länger geblieben."', options: ['wäre', 'hätte', 'würde'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Kişi aktarma trenini nerede kaçırdı?', options: ['Salzburg’da', 'Innsbruck’ta', 'Viyana’da'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Dün tamirhaneye gitmiş olsaydık bu olmazdı."', answer: 'Wenn wir gestern in die Werkstatt gefahren wären, wäre das nicht passiert', alts: ['Wären wir gestern in die Werkstatt gefahren, wäre das nicht passiert', 'Wenn wir gestern in die Werkstatt gegangen wären, wäre das nicht passiert'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'verspätet', right: 'gecikmeli' }, { left: 'die Umleitung', right: 'yol değişikliği' }, { left: 'die Panne', right: 'arıza' }, { left: 'die Werkstatt', right: 'tamirhane' }, { left: 'die Strecke', right: 'güzergâh' }] },
            { kind: 'order', promptMd: '„Bir gün önce gitmiş olsaydım stresten kurtulurdum.“', words: ['Wäre', 'ich', 'einen', 'Tag', 'früher', 'gefahren,', 'hätte', 'ich', 'mir', 'den', 'Stress', 'gespart.'], answer: 'Wäre ich einen Tag früher gefahren, hätte ich mir den Stress gespart.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Neden yol değişikliği var?', audioText: 'Erst die Umleitung wegen der Baustelle, und jetzt auch noch eine Panne.', options: ['Yol çalışması yüzünden', 'Kaza yüzünden', 'Kar yüzünden'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Mein Zug um 7:12 Uhr fiel wegen einer Störung aus, der nächste war 40 Minuten verspätet.', statement: 'Der erste Zug ist pünktlich gefahren.', answer: false, explanation: 'ilk tren iptal oldu → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Ters giden bir yolculuğunu (gerçek ya da hayalî) 1–2 dakika anlat: ne oldu ve ne yapsaydın farklı olurdu? En az üç hätte/wäre + Partizip II cümlesi kur.',
          modelPhrases: [
            'Mein Flug war drei Stunden verspätet. = Uçağım üç saat gecikmeliydi.',
            'Wenn ich das gewusst hätte, wäre ich mit dem Zug gefahren. = Bunu bilseydim trenle giderdim.',
            'Ohne meinen Freund hätte ich das Hotel nie gefunden. = Arkadaşım olmasaydı oteli asla bulamazdım.',
            'Am Ende ist alles gut gegangen – zum Glück! = Sonunda her şey iyi gitti — neyse ki!',
          ],
        },
        {
          type: 'task',
          instruction: '"En kaotik yolculuk günüm" başlıklı kısa bir yazı yaz (8–10 cümle, Präteritum + Perfekt): ne oldu, ne ters gitti ve en az üç cümlede ne yapmış olsaydın farklı olurdu (hätte / wäre + Partizip II).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Konjunktiv II geçmiş: hätte mı, wäre mi?',
              buckets: ['hätte', 'wäre'],
              items: [{ text: 'gekauft', bucket: 0 }, { text: 'gebucht', bucket: 0 }, { text: 'gewusst', bucket: 0 }, { text: 'angerufen', bucket: 0 }, { text: 'gefahren', bucket: 1 }, { text: 'geblieben', bucket: 1 }, { text: 'gekommen', bucket: 1 }, { text: 'gegangen', bucket: 1 }],
              explanation: 'Perfekt’te haben alan fiil → hätte; sein alan fiil → wäre.',
            },
            {
              kind: 'spot',
              sentence: 'Wenn ich früher losgefahren hätte, hätte ich den Zug erreicht.',
              wrongIndex: 4,
              fix: 'wäre',
              explanation: 'losfahren sein alır: losgefahren wäre.',
            },
            {
              kind: 'spot',
              sentence: 'Wenn ich das gewusst hätte, wäre ich ein Taxi genommen.',
              wrongIndex: 5,
              fix: 'hätte',
              explanation: 'nehmen haben alır: hätte … genommen.',
            },
            {
              kind: 'spot',
              sentence: 'Wenn der Zug pünktlich gewesen wäre, hätte ich den Anschluss nicht verpassen.',
              wrongIndex: 11,
              fix: 'verpasst',
              explanation: 'hätte + Partizip II: verpasst.',
            },
            {
              kind: 'speak',
              text: 'Wenn ich früher losgefahren wäre, hätte ich den Zug erreicht.',
              tr: 'Daha erken yola çıksaydım treni yakalardım.',
            },
            {
              kind: 'speak',
              text: 'Wenn ich das gewusst hätte, wäre ich zu Hause geblieben.',
              tr: 'Bunu bilseydim evde kalırdım.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m07-l2',
      order: 2,
      title: 'Uçuş ve Haklar: Keşke … ve hätte … müssen',
      canDo: 'Pişmanlık ve dilekleri (Hätte ich doch …!, Wenn ich nur …!) ifade edebilir, geçmişe dönük tavsiye verebilir (Du hättest … sollen) ve gecikme / iptal için tazminat sorabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Fliegen & Rechte',
          items: [
            { de: 'die Bordkarte', tr: 'biniş kartı', pron: 'bort-karte', article: 'die', plural: 'die Bordkarten' },
            { de: 'das Handgepäck', tr: 'el bagajı', pron: 'hant-ge-pek', article: 'das' },
            { de: 'die Sicherheitskontrolle', tr: 'güvenlik kontrolü', pron: 'zihırhayts-kon-trole', article: 'die', plural: 'die Sicherheitskontrollen' },
            { de: 'die Buchung', tr: 'rezervasyon, kayıt', pron: 'buuhung', article: 'die', plural: 'die Buchungen' },
            { de: 'stornieren', tr: 'iptal etmek (rezervasyon)', pron: 'ştor-niirın' },
            { de: 'die Entschädigung', tr: 'tazminat', pron: 'ent-şeedigung', article: 'die', plural: 'die Entschädigungen' },
            { de: 'der Anspruch', tr: 'hak, talep hakkı (auf + Akk)', pron: 'an-şpruh', article: 'der', plural: 'die Ansprüche' },
            { de: 'erstatten', tr: 'geri ödemek, iade etmek (para)', pron: 'er-ştatın' },
            { de: 'bereuen', tr: 'pişman olmak', pron: 'bı-royın' },
            { de: 'vermeiden', tr: 'kaçınmak, önlemek', pron: 'fer-maydın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Keşke …! · hätte … müssen / sollen / können',
          explanationMd:
            '**Pişmanlık / dilek (geçmiş):** ***Hätte** ich **doch** früher **gebucht**!* · ***Wäre** ich **nur** zu Hause **geblieben**!* · ***Wenn** ich das **doch** **gewusst hätte**!* (doch / nur dileği güçlendirir; fiil en başta ya da wenn ile en sonda). **Geçmişe dönük tavsiye / eleştiri:** **hätte + mastar + modal fiil (mastar hâli)** — *Du **hättest** früher **losfahren sollen**.* (Daha erken yola çıkmalıydın.) · *Wir **hätten** das Handgepäck **wiegen müssen**.* · *Ich **hätte** dich **abholen können**.* Burada modal fiil Partizip değil **mastar** olarak kalır ("çift mastar"). Kibar tavsiye: *An deiner Stelle **hätte** ich die Reise **storniert**.*',
          tables: [
            {
              headers: ['Anlam', 'Kalıp', 'Örnek'],
              rows: [
                ['keşke (geçmiş)', 'Hätte / Wäre … doch / nur + P II!', 'Hätte ich doch eine Versicherung abgeschlossen!'],
                ['…malıydın', 'hätte … + mastar + sollen', 'Du hättest den Flug stornieren sollen.'],
                ['…mak zorundaydık (ama yapmadık)', 'hätte … + mastar + müssen', 'Wir hätten früher einchecken müssen.'],
                ['…abilirdim', 'hätte … + mastar + können', 'Ich hätte dich vom Flughafen abholen können.'],
              ],
            },
          ],
          examples: [
            { de: 'Hätte ich doch die Bordkarte ausgedruckt! Mein Handy ist leer.', tr: 'Keşke biniş kartını çıktı alsaydım! Telefonumun şarjı bitti.' },
            { de: 'Du hättest die Flüssigkeiten in einen Beutel packen sollen.', tr: 'Sıvıları bir poşete koymalıydın.' },
            { de: 'An deiner Stelle hätte ich sofort nach einer Entschädigung gefragt.', tr: 'Senin yerinde olsam hemen tazminat sorardım.' },
          ],
          pitfalls: [
            'Çift mastar: hätte … abholen können (hätte … abholen gekonnt ✗).',
            'Yan cümlede hätte çift mastarın önüne gelir: …, weil ich früher hätte losfahren sollen.',
            '"Keşke" anlamında doch/nur: Hätte ich doch …! (dilek cümlesinde wenn yoksa fiil başta).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Havalimanında iptal edilen uçuş',
          register: 'formell',
          lines: [
            { speaker: 'Gülben', de: 'Entschuldigung, mein Flug nach Istanbul wurde gestrichen. Habe ich Anspruch auf eine Entschädigung?', tr: 'Affedersiniz, İstanbul uçuşum iptal edildi. Tazminat hakkım var mı?' },
            { speaker: 'Mitarbeiterin', de: 'Das hängt vom Grund ab. Bei technischen Problemen meistens ja, bei einem Sturm leider nicht.', tr: 'Bu sebebe bağlı. Teknik sorunlarda çoğu zaman evet, fırtınada maalesef hayır.' },
            { speaker: 'Gülben', de: 'Es hieß, ein technischer Defekt. Und die Kosten für das Hotel heute Nacht?', tr: 'Teknik arıza dediler. Peki bu geceki otel masrafı?' },
            { speaker: 'Mitarbeiterin', de: 'Die werden erstattet. Bitte heben Sie alle Belege auf und stellen Sie den Antrag online.', tr: 'Onlar geri ödenir. Lütfen bütün fişleri saklayın ve başvuruyu internetten yapın.' },
            { speaker: 'Gülben', de: 'Danke. Hätte ich das doch früher gewusst – ich habe schon ein Taxi bezahlt, ohne eine Quittung zu verlangen.', tr: 'Teşekkürler. Keşke bunu daha önce bilseydim — fiş istemeden taksi parasını çoktan ödedim.' },
            { speaker: 'Mitarbeiterin', de: 'Fragen Sie beim Taxiunternehmen nach. Vielleicht können die Ihnen den Beleg noch schicken.', tr: 'Taksi şirketine sorun. Belki fişi size hâlâ gönderebilirler.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Was ich beim nächsten Mal anders mache',
          textDe:
            'Letzten Sommer bin ich zum ersten Mal allein geflogen – und habe fast alles falsch gemacht. Ich hatte zu viel Handgepäck und musste am Gate 70 Euro zahlen. Ich hätte die Regeln der Fluglinie vorher lesen sollen. Bei der Sicherheitskontrolle musste ich meine Wasserflasche wegwerfen; die hätte ich leer mitnehmen können. Und weil mein Rückflug drei Stunden verspätet war, hätte ich vielleicht Anspruch auf eine Entschädigung gehabt – aber ich wusste es nicht. Heute bereue ich vor allem, dass ich keine Reiseversicherung hatte. Mein Tipp: Wer solche Fehler vermeiden will, macht vor der Reise eine kleine Checkliste.',
          textTr:
            'Geçen yaz ilk kez tek başıma uçtum — ve neredeyse her şeyi yanlış yaptım. Çok fazla el bagajım vardı ve kapıda 70 Euro ödemek zorunda kaldım. Havayolunun kurallarını önceden okumalıydım. Güvenlik kontrolünde su şişemi atmak zorunda kaldım; onu boş olarak yanıma alabilirdim. Ve dönüş uçuşum üç saat gecikmeli olduğu için belki tazminat hakkım olurdu — ama bilmiyordum. Bugün en çok seyahat sigortam olmadığına pişmanım. İpucum: Bu tür hatalardan kaçınmak isteyen yolculuktan önce küçük bir kontrol listesi hazırlar.',
          questions: [
            { q: 'Was hätte die Person vorher lesen sollen?', a: 'Die Regeln der Fluglinie.' },
            { q: 'Was bereut sie heute am meisten?', a: 'Dass sie keine Reiseversicherung hatte.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Du hättest früher losfahren sollen.', answer: 'Du hättest früher losfahren sollen.', tr: 'Daha erken yola çıkmalıydın.' },
            { kind: 'fill', promptMd: '"Keşke daha erken rezervasyon yapsaydım!" → Hätte ich ___ früher gebucht!', blanks: [{ answer: 'doch', alts: ['nur'] }] },
            { kind: 'fill', promptMd: '"Seni havalimanından alabilirdim." → Ich hätte dich vom Flughafen abholen ___ .', blanks: [{ answer: 'können' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die Kosten für das Hotel werden ___ .', blanks: [{ answer: 'erstattet' }], audioText: 'Die Kosten für das Hotel werden erstattet.', hint: 'Otel masrafları geri ödenir.' },
            { kind: 'mc', promptMd: '"Wir hätten früher einchecken ___ ."', options: ['müssen', 'gemusst', 'musste'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Kişi kapıda neden 70 Euro ödedi?', options: ['Çok fazla el bagajı yüzünden', 'Biniş kartını unuttuğu için', 'Geç kaldığı için'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Havayolunun kurallarını önceden okumalıydım."', answer: 'Ich hätte die Regeln der Fluglinie vorher lesen sollen', alts: ['Ich hätte vorher die Regeln der Fluglinie lesen sollen', 'Ich hätte die Regeln der Fluggesellschaft vorher lesen sollen', 'Ich hätte vorher die Regeln der Fluggesellschaft lesen sollen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Bordkarte', right: 'biniş kartı' }, { left: 'das Handgepäck', right: 'el bagajı' }, { left: 'stornieren', right: 'iptal etmek' }, { left: 'die Entschädigung', right: 'tazminat' }, { left: 'bereuen', right: 'pişman olmak' }] },
            { kind: 'order', promptMd: '„Senin yerinde olsam hemen tazminat sorardım.“', words: ['An', 'deiner', 'Stelle', 'hätte', 'ich', 'sofort', 'nach', 'einer', 'Entschädigung', 'gefragt.'], answer: 'An deiner Stelle hätte ich sofort nach einer Entschädigung gefragt.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Tazminat neye bağlı?', audioText: 'Das hängt vom Grund ab. Bei technischen Problemen meistens ja, bei einem Sturm leider nicht.', options: ['İptalin sebebine', 'Bilet fiyatına', 'Yolcunun yaşına'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Bei der Sicherheitskontrolle musste ich meine Wasserflasche wegwerfen; die hätte ich leer mitnehmen können.', statement: 'Die Person durfte die volle Wasserflasche mitnehmen.', answer: false, explanation: 'şişeyi atmak zorunda kaldı → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir arkadaşın kötü geçen bir yolculuğunu anlatıyor. Ona 1–2 dakika geçmişe dönük tavsiyeler ver ve kendi pişmanlıklarından birini söyle: Du hättest … sollen / An deiner Stelle hätte ich … / Hätte ich doch …!',
          modelPhrases: [
            'Du hättest die Bordkarte aufs Handy laden sollen. = Biniş kartını telefona yüklemeliydin.',
            'An deiner Stelle hätte ich sofort nach dem Hotel gefragt. = Senin yerinde olsam hemen oteli sorardım.',
            'Hätte ich doch eine Reiseversicherung gehabt! = Keşke seyahat sigortam olsaydı!',
            'Das nächste Mal will ich solche Fehler vermeiden. = Bir dahaki sefere böyle hatalardan kaçınmak istiyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir havayoluna kısa bir tazminat talebi e-postası yaz (8–10 cümle): uçuş numarası ve tarih (uydurabilirsin), ne oldu, ne kadar gecikme, hangi masraflar oldu, ne istiyorsun. En az bir "hätte … müssen/sollen" cümlesi ekle (örn. die Fluglinie hätte uns früher informieren müssen).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Dilek mi, geçmişe dönük tavsiye mi?',
              buckets: ['dilek (keşke)', 'tavsiye / eleştiri'],
              items: [{ text: 'Hätte ich doch früher gebucht!', bucket: 0 }, { text: 'Wäre ich nur zu Hause geblieben!', bucket: 0 }, { text: 'Wenn ich das doch gewusst hätte!', bucket: 0 }, { text: 'Du hättest früher buchen sollen.', bucket: 1 }, { text: 'Ihr hättet ein Taxi nehmen können.', bucket: 1 }, { text: 'Er hätte anrufen müssen.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Du hättest früher buchen gesollt.',
              wrongIndex: 4,
              fix: 'sollen',
              explanation: 'hätte + mastar + modal mastar: buchen sollen.',
            },
            {
              kind: 'spot',
              sentence: 'Hätte ich doch früher gebuchen!',
              wrongIndex: 4,
              fix: 'gebucht',
              explanation: 'buchen → gebucht.',
            },
            {
              kind: 'spot',
              sentence: 'Wäre ich nur zu Hause bleiben!',
              wrongIndex: 5,
              fix: 'geblieben',
              explanation: 'wäre + Partizip II: geblieben.',
            },
            {
              kind: 'speak',
              text: 'Hätte ich doch früher gebucht!',
              tr: 'Keşke daha erken rezervasyon yapsaydım!',
            },
            {
              kind: 'speak',
              text: 'Du hättest mich anrufen sollen.',
              tr: 'Beni araman gerekirdi.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m07-l3',
      order: 3,
      title: 'Günlük Ulaşım: Karşılaştırma ve Tekrar',
      canDo: 'İşe gidiş-geliş seçeneklerini karşılaştırabilir, şimdiki ve geçmiş varsayımları (würde … / hätte … / wäre …) ayırt edebilir ve bir ulaşım kararını gerekçelendirebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Mobil im Alltag',
          items: [
            { de: 'pendeln', tr: 'işe / okula her gün gidip gelmek (şehirler arası)', pron: 'pendıln' },
            { de: 'der Pendler', tr: 'her gün işe gidip gelen kişi (erkek)', pron: 'pendlır', article: 'der', plural: 'die Pendler' },
            { de: 'die Pendlerin', tr: 'her gün işe gidip gelen kişi (kadın)', pron: 'pendlırin', article: 'die', plural: 'die Pendlerinnen' },
            { de: 'die Öffis', tr: 'toplu taşıma (AT, günlük dil; çoğul)', pron: 'öfis', article: 'die' },
            { de: 'die Fahrgemeinschaft', tr: 'araba paylaşımı (birlikte gitmek)', pron: 'faar-ge-maynşaft', article: 'die', plural: 'die Fahrgemeinschaften' },
            { de: 'das Carsharing', tr: 'araç paylaşım hizmeti', pron: 'kaar-şeering', article: 'das' },
            { de: 'das Lastenrad', tr: 'yük bisikleti', pron: 'lastın-raat', article: 'das', plural: 'die Lastenräder' },
            { de: 'der Radweg', tr: 'bisiklet yolu', pron: 'raat-veek', article: 'der', plural: 'die Radwege' },
            { de: 'der Nachtzug', tr: 'gece treni', pron: 'naht-tsuuk', article: 'der', plural: 'die Nachtzüge' },
            { de: 'die Entfernung', tr: 'uzaklık, mesafe', pron: 'ent-fernung', article: 'die', plural: 'die Entfernungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Şimdi mi, geçmiş mi? würde / hätte / wäre',
          explanationMd:
            'Konjunktiv II’nin iki zamanını karıştırmamak için: **şimdi / gelecek varsayım** → **würde + mastar** (ya da *hätte, wäre, könnte* doğrudan): *Wenn es einen Radweg **gäbe**, **würde** ich mit dem Rad **fahren**.* **Geçmiş varsayım** → **hätte / wäre + Partizip II**: *Wenn es damals einen Radweg **gegeben hätte**, **wäre** ich mit dem Rad **gefahren**.* Karışık da olabilir (geçmiş koşul → şimdiki sonuç): *Wenn ich damals den Führerschein **gemacht hätte**, **wäre** ich jetzt flexibler.* Karşılaştırmada Komparativ ve *als* kullanırız: *Mit den Öffis bin ich **schneller als** mit dem Auto.*',
          tables: [
            {
              headers: ['Zaman', 'Koşul (wenn …)', 'Sonuç'],
              rows: [
                ['şimdi', 'Wenn ich näher wohnen würde,', 'würde ich zu Fuß gehen.'],
                ['geçmiş', 'Wenn ich näher gewohnt hätte,', 'wäre ich zu Fuß gegangen.'],
                ['karışık', 'Wenn ich damals umgezogen wäre,', 'müsste ich jetzt nicht pendeln.'],
              ],
            },
          ],
          examples: [
            { de: 'Wenn die Öffis öfter fahren würden, bräuchte ich kein Auto.', tr: 'Toplu taşıma daha sık çalışsaydı arabaya ihtiyacım olmazdı.' },
            { de: 'Hätten wir eine Fahrgemeinschaft gegründet, hätten wir viel Geld gespart.', tr: 'Araba paylaşımı kurmuş olsaydık çok para biriktirirdik.' },
            { de: 'Mit dem Nachtzug wärst du ausgeschlafen in Wien angekommen.', tr: 'Gece treniyle Viyana’ya dinlenmiş olarak varırdın.' },
          ],
          pitfalls: [
            'Geçmişte "würde" yok: Wenn ich das gewusst hätte (Wenn ich das wissen würde = şimdi).',
            'Karışık cümle mümkün: geçmiş koşul → şimdiki sonuç (… müsste ich jetzt nicht …).',
            'Komparativ + als: schneller als (schneller wie ✗ — yazıda).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İki iş arkadaşı işe gidiş yolunu konuşuyor',
          register: 'informell',
          lines: [
            { speaker: 'Rupert', de: 'Ich pendle jeden Tag 45 Kilometer mit dem Auto. Wenn ich das vorher gewusst hätte, hätte ich mir eine Wohnung näher an der Firma gesucht.', tr: 'Her gün arabayla 45 kilometre gidip geliyorum. Bunu önceden bilseydim şirkete daha yakın bir ev arardım.' },
            { speaker: 'Vroni', de: 'Warum fährst du nicht mit den Öffis? Mit dem Zug wärst du in 35 Minuten hier.', tr: 'Neden toplu taşımayla gelmiyorsun? Trenle 35 dakikada burada olurdun.' },
            { speaker: 'Rupert', de: 'Vom Bahnhof bis zu meinem Dorf fährt nur zweimal am Tag ein Bus. Wenn er öfter fahren würde, würde ich sofort umsteigen.', tr: 'İstasyondan köyüme günde sadece iki kez otobüs var. Daha sık çalışsaydı hemen geçerdim.' },
            { speaker: 'Vroni', de: 'Und eine Fahrgemeinschaft? Lorenz wohnt doch auch in deiner Gegend.', tr: 'Peki araba paylaşımı? Lorenz de senin oralarda oturuyor ya.' },
            { speaker: 'Rupert', de: 'Stimmt! Hätten wir das schon letztes Jahr gemacht, hätten wir jeden Monat mindestens hundert Euro gespart.', tr: 'Doğru! Bunu geçen yıl yapmış olsaydık her ay en az yüz Euro biriktirirdik.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Drei Wege zur Arbeit',
          textDe:
            'Leyla wohnt in Graz und fährt seit einem Jahr mit dem Lastenrad zur Arbeit. Bei Regen ist das anstrengend, aber auf dem neuen Radweg ist sie oft schneller als mit dem Auto. Martin pendelt aus einem Dorf nach Linz. Ohne Auto ginge es bei ihm kaum, denn die Entfernung zum nächsten Bahnhof ist zu groß. Seit Kurzem nutzt er aber Carsharing für Einkäufe am Wochenende und hat sein zweites Auto verkauft. Sabine fährt für ihre Firma oft nach Wien und nimmt dafür den Nachtzug. „Früher bin ich am Morgen geflogen und war total müde. Hätte ich den Nachtzug früher entdeckt, hätte ich mir viel Stress erspart“, sagt sie.',
          textTr:
            'Leyla Graz’da oturuyor ve bir yıldır işe yük bisikletiyle gidiyor. Yağmurda bu yorucu ama yeni bisiklet yolunda çoğu zaman arabadan daha hızlı. Martin bir köyden Linz’e gidip geliyor. Onun için arabasız neredeyse olmaz, çünkü en yakın istasyona mesafe çok fazla. Ama kısa süredir hafta sonu alışverişleri için araç paylaşımı kullanıyor ve ikinci arabasını sattı. Sabine şirketi için sık sık Viyana’ya gidiyor ve bunun için gece trenine biniyor. "Eskiden sabah uçardım ve çok yorgun olurdum. Gece trenini daha önce keşfetseydim, kendimi çok stresten kurtarırdım," diyor.',
          questions: [
            { q: 'Warum braucht Martin ein Auto?', a: 'Weil die Entfernung zum nächsten Bahnhof zu groß ist.' },
            { q: 'Was sagt Sabine über den Nachtzug?', a: 'Hätte sie ihn früher entdeckt, hätte sie sich viel Stress erspart.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wenn die Öffis öfter fahren würden, bräuchte ich kein Auto.', answer: 'Wenn die Öffis öfter fahren würden, bräuchte ich kein Auto.', tr: 'Toplu taşıma daha sık çalışsaydı arabaya ihtiyacım olmazdı.' },
            { kind: 'fill', promptMd: '"Daha yakın otursaydım (şimdi) yürüyerek giderdim." → Wenn ich näher wohnen würde, ___ ich zu Fuß gehen.', blanks: [{ answer: 'würde' }] },
            { kind: 'fill', promptMd: '"Daha yakın oturmuş olsaydım (geçmiş) yürüyerek giderdim." → Wenn ich näher gewohnt hätte, ___ ich zu Fuß gegangen.', blanks: [{ answer: 'wäre' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Mit dem Zug wärst du in 35 Minuten ___ .', blanks: [{ answer: 'hier' }], audioText: 'Mit dem Zug wärst du in fünfunddreißig Minuten hier.', hint: 'Trenle 35 dakikada burada olurdun.' },
            { kind: 'mc', promptMd: 'Hangi cümle GEÇMİŞ varsayımdır?', options: ['Wenn ich das gewusst hätte, wäre ich gekommen.', 'Wenn ich Zeit hätte, würde ich kommen.', 'Wenn ich kann, komme ich.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Martin ne sattı?', options: ['İkinci arabasını', 'Bisikletini', 'Evini'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bunu geçen yıl yapmış olsaydık çok para biriktirirdik."', answer: 'Wenn wir das letztes Jahr gemacht hätten, hätten wir viel Geld gespart', alts: ['Hätten wir das letztes Jahr gemacht, hätten wir viel Geld gespart'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'pendeln', right: 'her gün gidip gelmek' }, { left: 'die Öffis', right: 'toplu taşıma' }, { left: 'die Fahrgemeinschaft', right: 'araba paylaşımı' }, { left: 'der Nachtzug', right: 'gece treni' }, { left: 'die Entfernung', right: 'uzaklık' }] },
            { kind: 'order', promptMd: '„Bisiklet yolunda arabadan daha hızlıyım.“', words: ['Auf', 'dem', 'Radweg', 'bin', 'ich', 'schneller', 'als', 'mit', 'dem', 'Auto.'], answer: 'Auf dem Radweg bin ich schneller als mit dem Auto.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Rupert neden toplu taşıma kullanmıyor?', audioText: 'Vom Bahnhof bis zu meinem Dorf fährt nur zweimal am Tag ein Bus.', options: ['Otobüs günde sadece iki kez var', 'Tren çok pahalı', 'Bisikleti var'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Leyla fährt seit einem Jahr mit dem Lastenrad zur Arbeit. Bei Regen ist das anstrengend.', statement: 'Leyla findet das Radfahren bei Regen anstrengend.', answer: true, explanation: 'yağmurda yorucu → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'İşe ya da kursa nasıl gidiyorsun? 1–2 dakika anlat: seçenekleri karşılaştır (schneller / billiger als …), şimdi neyi değiştirirdin (würde …) ve geçmişte neyi farklı yapardın (hätte / wäre …).',
          modelPhrases: [
            'Mit den Öffis bin ich billiger unterwegs als mit dem Auto. = Toplu taşımayla arabaya göre daha ucuza gidiyorum.',
            'Wenn es einen Radweg gäbe, würde ich mit dem Rad fahren. = Bir bisiklet yolu olsaydı bisikletle giderdim.',
            'Wenn ich das früher gewusst hätte, wäre ich näher an die Arbeit gezogen. = Bunu daha önce bilseydim işe daha yakın bir yere taşınırdım.',
            'Für mich ist das die beste Lösung, weil … = Benim için en iyi çözüm bu, çünkü …',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da yolcu hakları ve gece trenleri',
          bodyMd:
            'Avusturya’da günlük dilde toplu taşımaya **Öffis** denir. Uzun yolculuklar için **ÖBB Nightjet** gibi gece trenleri Viyana’dan birçok Avrupa şehrine gider. AB’de **tren yolcularının** büyük gecikmelerde bilet fiyatının bir kısmını geri isteme hakkı vardır (genelde 60 dakikadan itibaren %25, 120 dakikadan itibaren %50). **Uçuşlarda** iptal ya da uzun gecikmelerde, sebebe ve mesafeye göre sabit bir tazminat söz konusu olabilir; olağanüstü durumlarda (örneğin fırtına) bu hak çoğu zaman yoktur. Koşullar değişebilir — **başvurmadan önce resmî sayfaları ve şirketin koşullarını kontrol et**.',
        },
        {
          type: 'task',
          instruction: 'Bir forumdaki "Auto oder Öffis?" sorusuna 8–10 cümlelik bir cevap yaz: kendi durumun, iki seçeneğin karşılaştırması (Komparativ + als), şimdiki bir dileğin (würde …) ve geçmişte farklı yapacağın bir şey (hätte / wäre …).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Şimdi mi, geçmiş mi?',
              buckets: ['şimdiki varsayım', 'geçmiş varsayım'],
              items: [{ text: 'Wenn es einen Radweg gäbe, würde ich mit dem Rad fahren.', bucket: 0 }, { text: 'Ich würde lieber mit dem Zug fahren.', bucket: 0 }, { text: 'Wenn ich Zeit hätte, käme ich mit.', bucket: 0 }, { text: 'Wenn es einen Radweg gegeben hätte, wäre ich mit dem Rad gefahren.', bucket: 1 }, { text: 'Ich wäre lieber mit dem Zug gefahren.', bucket: 1 }, { text: 'Wenn ich Zeit gehabt hätte, wäre ich mitgekommen.', bucket: 1 }],
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Dün yağmur yağmasaydı bisikletle giderdim.“',
              sentence: 'Wenn es gestern nicht geregnet hätte, würde ich mit dem Rad gefahren.',
              wrongIndex: 6,
              fix: 'wäre',
              explanation: 'Geçmiş varsayım: wäre … gefahren.',
            },
            {
              kind: 'spot',
              sentence: 'Mit dem Nachtzug ist die Reise bequemer wie mit dem Auto.',
              wrongIndex: 7,
              fix: 'als',
              explanation: 'Komparativ + als.',
            },
            {
              kind: 'spot',
              sentence: 'Wenn es einen Radweg gäbe, würde ich mit dem Rad fahre.',
              wrongIndex: 10,
              fix: 'fahren',
              explanation: 'würde + mastar: fahren.',
            },
            {
              kind: 'speak',
              text: 'Wenn es einen Radweg gäbe, würde ich mit dem Rad fahren.',
              tr: 'Bisiklet yolu olsaydı bisikletle giderdim.',
            },
            {
              kind: 'speak',
              text: 'Mit dem Zug wäre ich schneller gewesen.',
              tr: 'Trenle daha hızlı olurdum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m07-test',
    title: 'Modül 7 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Wenn ich früher losgefahren ___ , hätte ich den Zug erreicht."', options: ['wäre', 'hätte', 'würde'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bunu bilseydim (geçmiş) …" → Wenn ich das gewusst ___ , …', blanks: [{ answer: 'hätte' }] },
      { kind: 'mc', promptMd: '"Ohne die Baustelle ___ wir früher angekommen."', options: ['wären', 'hätten', 'würden'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Keşke evde kalsaydım!" → Wäre ich doch zu Hause ___ !', blanks: [{ answer: 'geblieben' }] },
      { kind: 'mc', promptMd: '"Du hättest den Flug stornieren ___ ."', options: ['sollen', 'gesollt', 'sollst'], correctIndex: 0 },
      { kind: 'mc', promptMd: 'Hangisi ŞİMDİKİ varsayımdır?', options: ['Wenn ich Zeit hätte, würde ich mitkommen.', 'Wenn ich Zeit gehabt hätte, wäre ich mitgekommen.', 'Ich bin mitgekommen.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Seni alabilirdim." → Ich hätte dich abholen ___ .', blanks: [{ answer: 'können' }] },
      { kind: 'mc', promptMd: '"Mit dem Zug bin ich schneller ___ mit dem Auto."', options: ['als', 'wie', 'dann'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Senin yerinde olsam hemen tazminat sorardım."', answer: 'An deiner Stelle hätte ich sofort nach einer Entschädigung gefragt', alts: ['An deiner Stelle hätte ich gleich nach einer Entschädigung gefragt', 'An deiner Stelle würde ich sofort nach einer Entschädigung fragen', 'An deiner Stelle würde ich gleich nach einer Entschädigung fragen'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Panne', right: 'arıza' }, { left: 'die Bordkarte', right: 'biniş kartı' }, { left: 'pendeln', right: 'her gün gidip gelmek' }, { left: 'erstatten', right: 'geri ödemek' }] },
      { kind: 'order', promptMd: '„Daha erken yola çıkmalıydın.“', words: ['Du', 'hättest', 'früher', 'losfahren', 'sollen.'], answer: 'Du hättest früher losfahren sollen.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Kişi neden aktarmayı kaçırdı?', audioText: 'Mein Zug fiel aus, der nächste war vierzig Minuten verspätet, und deshalb habe ich meinen Anschluss verpasst.', options: ['Tren iptal oldu, sonraki gecikmeliydi', 'Uyuyakaldı', 'Yanlış trene bindi'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Otel masrafı ne olacak?', audioText: 'Die Kosten für das Hotel werden erstattet. Bitte heben Sie alle Belege auf.', options: ['Geri ödenecek, fişler saklanmalı', 'Yolcu kendisi ödeyecek', 'Havayolu oteli iptal etti'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Hätte ich den Nachtzug früher entdeckt, hätte ich mir viel Stress erspart.', statement: 'Sabine fährt schon immer mit dem Nachtzug.', answer: false, explanation: 'gece trenini sonradan keşfetti → falsch.' },
    ],
  },
};
