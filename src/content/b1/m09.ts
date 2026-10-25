import type { Module } from '@/types/content';

// B1 · Modül 9 — çevre ve toplum: Futur I (werden + Infinitiv), tahmin (wohl / wahrscheinlich / vermutlich),
// fikir savunma kalıpları (einerseits … andererseits, Dafür / Dagegen spricht, dass …). Metinler ve diyaloglar
// özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m09: Module = {
  id: 'b1-m09',
  order: 9,
  title: 'Çevre ve Toplum',
  titleDe: 'Umwelt & Gesellschaft',
  goal: 'İklim ve gelecek hakkında tahmin yapabilir, bir durumu tahmin ederek açıklayabilir ve bir tartışmada artıları ve eksileri tartıp fikrimi gerekçelendirebilirim; Futur I’i (werden + Infinitiv) ve tahmin kalıplarını kullanabilirim.',
  icon: 'CloudSun',
  lessons: [
    {
      id: 'b1-m09-l1',
      order: 1,
      title: 'İklim ve Gelecek: Futur I',
      canDo: 'Gelecekle ilgili tahminleri, sözleri ve niyetleri "werden + Infinitiv" ile söyleyebilir ve iklim değişikliği hakkında basit bir haberi anlayabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Klima & Energie',
          items: [
            { de: 'der Klimawandel', tr: 'iklim değişikliği', pron: 'kliima-vandıl', article: 'der' },
            { de: 'die Erderwärmung', tr: 'küresel ısınma', pron: 'eert-er-vermung', article: 'die' },
            { de: 'erneuerbar', tr: 'yenilenebilir', pron: 'er-noy-ır-baar' },
            { de: 'die Energiewende', tr: 'enerji dönüşümü (yenilenebilir enerjiye geçiş)', pron: 'ener-gii-vende', article: 'die' },
            { de: 'die Solaranlage', tr: 'güneş enerjisi sistemi', pron: 'zo-laar-an-laage', article: 'die', plural: 'die Solaranlagen' },
            { de: 'der Verbrauch', tr: 'tüketim', pron: 'fer-brauh', article: 'der' },
            { de: 'die Hitzewelle', tr: 'sıcak hava dalgası', pron: 'hitse-vele', article: 'die', plural: 'die Hitzewellen' },
            { de: 'die Dürre', tr: 'kuraklık', pron: 'düre', article: 'die', plural: 'die Dürren' },
            { de: 'das Hochwasser', tr: 'sel, taşkın', pron: 'hooh-vasır', article: 'das' },
            { de: 'die Prognose', tr: 'tahmin, öngörü (bilimsel)', pron: 'prog-nooze', article: 'die', plural: 'die Prognosen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Futur I: werden + Infinitiv',
          explanationMd:
            '**Futur I** = çekimli **werden** + cümle sonunda **mastar**: *Es **wird** im Sommer mehr Hitzewellen **geben**.* Kullanım: **tahmin / öngörü** (*Die Preise werden steigen*), **söz ve kararlılık** (*Ich **werde** ab morgen mit dem Rad **fahren**!*). Günlük konuşmada **plan** için çoğu zaman **Präsens + zaman ifadesi** yeterlidir: *Nächstes Jahr **bauen** wir eine Solaranlage.* Yan cümlede **werden en sona** gelir: *Ich glaube, dass es heißer werden **wird**.* Modal fiille iki mastar sona gider: *Wir werden mehr Energie **sparen müssen**.*',
          tables: [
            {
              headers: ['', 'werden', 'Örnek'],
              rows: [
                ['ich', 'werde', 'Ich werde weniger fliegen.'],
                ['du', 'wirst', 'Du wirst den Unterschied merken.'],
                ['er / sie / es', 'wird', 'Es wird mehr Dürren geben.'],
                ['wir / sie / Sie', 'werden', 'Wir werden eine Solaranlage bauen.'],
                ['ihr', 'werdet', 'Ihr werdet weniger Strom verbrauchen.'],
              ],
            },
          ],
          examples: [
            { de: 'Viele Fachleute glauben, dass die Hitzewellen länger werden.', tr: 'Birçok uzman sıcak hava dalgalarının uzayacağını düşünüyor.' },
            { de: 'Wir werden den Verbrauch im Winter genau beobachten.', tr: 'Kışın tüketimi yakından takip edeceğiz.' },
            { de: 'Ich verspreche dir: Ich werde das Licht nicht mehr brennen lassen.', tr: 'Sana söz veriyorum: Işığı bir daha açık bırakmayacağım.' },
          ],
          pitfalls: [
            'Es wird heiß = ısınıyor (werden "olmak") · Es wird heiß werden = ısınacak (Futur I).',
            'Futur I ≠ Passiv: werden + Infinitiv (wird bauen) / werden + Partizip II (wird gebaut).',
            'Yan cümlede werden en sonda: …, dass es mehr regnen wird (…, dass es wird mehr regnen ✗).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Mutfakta enerji faturası ve güneş paneli',
          register: 'informell',
          lines: [
            { speaker: 'Liesl', de: 'Schau mal, die Stromrechnung. Wenn das so weitergeht, werden wir im Winter richtig viel zahlen.', tr: 'Şuna bak, elektrik faturası. Böyle giderse kışın gerçekten çok ödeyeceğiz.' },
            { speaker: 'Leonhard', de: 'Deshalb will ich ja eine Solaranlage aufs Dach bauen. Die wird sich in ein paar Jahren rechnen.', tr: 'Ben de bu yüzden çatıya bir güneş enerjisi sistemi kurmak istiyorum. Birkaç yılda kendini amorti edecek.' },
            { speaker: 'Liesl', de: 'Und im Sommer? Nach der letzten Hitzewelle war der Garten total trocken.', tr: 'Peki yaz? Son sıcak hava dalgasından sonra bahçe tamamen kurumuştu.' },
            { speaker: 'Leonhard', de: 'Laut Prognose wird es noch öfter so heiß werden. Wir werden Regenwasser sammeln müssen.', tr: 'Tahmine göre daha sık bu kadar sıcak olacak. Yağmur suyu toplamak zorunda kalacağız.' },
            { speaker: 'Liesl', de: 'Gut. Und ich werde ab jetzt die Waschmaschine nur noch voll laufen lassen. Versprochen!', tr: 'Tamam. Ben de bundan sonra çamaşır makinesini sadece dolu çalıştıracağım. Söz!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Wie wird unser Sommer im Jahr 2050?',
          textDe:
            'In unserer Schülerzeitung haben wir eine Klimaforscherin gefragt, wie die Sommer in Zukunft aussehen werden. Ihre Antwort: Es wird wahrscheinlich mehr Hitzewellen geben, und in manchen Regionen werden Dürren länger dauern. Gleichzeitig wird es öfter starke Gewitter und Hochwasser geben. „Der Klimawandel wird nicht morgen enden“, sagt sie, „aber wir können die Erderwärmung bremsen.“ Wichtig seien erneuerbare Energien, weniger Verbrauch und gut isolierte Häuser. Für unsere Schule bedeutet das: Wir werden im nächsten Jahr eine Solaranlage auf das Turnsaaldach bauen. Unsere Klasse wird den Stromverbrauch messen und die Ergebnisse veröffentlichen.',
          textTr:
            'Okul gazetemizde bir iklim araştırmacısına yazların gelecekte nasıl olacağını sorduk. Cevabı: Muhtemelen daha çok sıcak hava dalgası olacak ve bazı bölgelerde kuraklıklar daha uzun sürecek. Aynı zamanda daha sık şiddetli fırtına ve sel olacak. "İklim değişikliği yarın bitmeyecek," diyor, "ama küresel ısınmayı yavaşlatabiliriz." Önemli olanın yenilenebilir enerjiler, daha az tüketim ve iyi yalıtılmış evler olduğunu söylüyor. Okulumuz için bunun anlamı şu: Gelecek yıl spor salonunun çatısına bir güneş enerjisi sistemi kuracağız. Sınıfımız elektrik tüketimini ölçecek ve sonuçları yayımlayacak.',
          questions: [
            { q: 'Was wird es laut der Forscherin öfter geben?', a: 'Hitzewellen, starke Gewitter und Hochwasser.' },
            { q: 'Was wird die Klasse machen?', a: 'Den Stromverbrauch messen und die Ergebnisse veröffentlichen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Es wird mehr Hitzewellen geben.', answer: 'Es wird mehr Hitzewellen geben.', tr: 'Daha çok sıcak hava dalgası olacak.' },
            { kind: 'fill', promptMd: '"Bir güneş enerjisi sistemi kuracağız." → Wir ___ eine Solaranlage bauen.', blanks: [{ answer: 'werden' }] },
            { kind: 'fill', promptMd: '"Farkı göreceksin." → Du ___ den Unterschied merken.', blanks: [{ answer: 'wirst' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wir werden Regenwasser sammeln ___ .', blanks: [{ answer: 'müssen' }], audioText: 'Wir werden Regenwasser sammeln müssen.', hint: 'Yağmur suyu toplamak zorunda kalacağız.' },
            { kind: 'mc', promptMd: '"Ich glaube, dass es im Sommer heißer werden ___ ."', options: ['wird', 'werden', 'geworden'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Hangisi Futur I?', options: ['Die Solaranlage wird gebaut.', 'Wir werden eine Solaranlage bauen.', 'Es wird kalt.'], correctIndex: 1 },
            { kind: 'mc', promptMd: '(Okuma) Okul gelecek yıl ne yapacak?', options: ['Spor salonunun çatısına güneş sistemi kuracak', 'Yeni bir bahçe yapacak', 'Elektriği kapatacak'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bundan sonra daha az uçacağım."', answer: 'Ich werde ab jetzt weniger fliegen', alts: ['Ab jetzt werde ich weniger fliegen', 'Von jetzt an werde ich weniger fliegen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Klimawandel', right: 'iklim değişikliği' }, { left: 'erneuerbar', right: 'yenilenebilir' }, { left: 'die Hitzewelle', right: 'sıcak hava dalgası' }, { left: 'die Dürre', right: 'kuraklık' }, { left: 'der Verbrauch', right: 'tüketim' }] },
            { kind: 'order', promptMd: '„Daha fazla enerji tasarruf etmek zorunda kalacağız.“', words: ['Wir', 'werden', 'mehr', 'Energie', 'sparen', 'müssen.'], answer: 'Wir werden mehr Energie sparen müssen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Leonhard neden güneş sistemi istiyor?', audioText: 'Deshalb will ich eine Solaranlage aufs Dach bauen. Die wird sich in ein paar Jahren rechnen.', options: ['Birkaç yılda kendini amorti edeceği için', 'Komşusu kurduğu için', 'Zorunlu olduğu için'], correctIndex: 0 },
            { kind: 'tf', textDe: '„Der Klimawandel wird nicht morgen enden“, sagt sie, „aber wir können die Erderwärmung bremsen.“', statement: 'Die Forscherin glaubt, dass man nichts gegen die Erderwärmung tun kann.', answer: false, explanation: 'ısınmayı yavaşlatabiliriz diyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Yaşadığın yerin 20 yıl sonraki halini 1–2 dakika anlat: hava, ulaşım, enerji. Sonra kendin için iki söz ver (Ich werde …). En az beş Futur I cümlesi kur.',
          modelPhrases: [
            'In zwanzig Jahren wird es in meiner Stadt mehr Radwege geben. = Yirmi yıl sonra şehrimde daha çok bisiklet yolu olacak.',
            'Die Sommer werden wahrscheinlich heißer werden. = Yazlar muhtemelen daha sıcak olacak.',
            'Viele Häuser werden Solaranlagen haben. = Birçok evde güneş enerjisi sistemi olacak.',
            'Ich werde öfter mit dem Zug fahren. = Daha sık trenle seyahat edeceğim.',
          ],
        },
        {
          type: 'task',
          instruction: 'Okul gazetesi için "Mahallemiz 2050’de" başlıklı kısa bir yazı yaz (8–10 cümle): en az beş Futur I cümlesiyle tahminlerde bulun ve sonunda bir söz ver (Ich werde …).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'werden: gelecek mi, edilgen mi?',
              buckets: ['Futur (werden + mastar)', 'Passiv (werden + Partizip II)'],
              items: [{ text: 'Die Preise werden steigen.', bucket: 0 }, { text: 'Es wird mehr Hitzewellen geben.', bucket: 0 }, { text: 'Ich werde mit dem Rad fahren.', bucket: 0 }, { text: 'Der Müll wird getrennt.', bucket: 1 }, { text: 'Die Straße wird gebaut.', bucket: 1 }, { text: 'Die Solaranlage wird installiert.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Die Preise werden in Zukunft steigt.',
              wrongIndex: 5,
              fix: 'steigen',
              explanation: 'werden + mastar: steigen.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Yarından itibaren bisikletle gideceğim.“',
              sentence: 'Ich werde ab morgen mit dem Rad gefahren.',
              wrongIndex: 7,
              fix: 'fahren',
              explanation: 'Futur: werden + mastar (fahren).',
            },
            {
              kind: 'spot',
              sentence: 'Es wirst im Sommer mehr Hitzewellen geben.',
              wrongIndex: 1,
              fix: 'wird',
              explanation: 'es → wird.',
            },
            {
              kind: 'speak',
              text: 'Es wird im Sommer mehr Hitzewellen geben.',
              tr: 'Yazın daha fazla sıcak hava dalgası olacak.',
            },
            {
              kind: 'speak',
              text: 'Ich werde ab morgen mit dem Rad fahren.',
              tr: 'Yarından itibaren bisikletle gideceğim.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m09-l2',
      order: 2,
      title: 'Mahalle ve Dayanışma: Tahmin Etmek',
      canDo: 'Bir durum hakkında emin olmadan tahmin yürütebilir (wird wohl …, wahrscheinlich, vielleicht) ve gönüllü çalışma ile komşuluk hakkında konuşabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Gesellschaft & Ehrenamt',
          items: [
            { de: 'die Gesellschaft', tr: 'toplum; şirket', pron: 'gı-zel-şaft', article: 'die', plural: 'die Gesellschaften' },
            { de: 'die Nachbarschaft', tr: 'komşuluk, mahalle', pron: 'nah-baar-şaft', article: 'die' },
            { de: 'das Ehrenamt', tr: 'gönüllü görev, gönüllülük', pron: 'eerın-amt', article: 'das', plural: 'die Ehrenämter' },
            { de: 'ehrenamtlich', tr: 'gönüllü olarak (ücretsiz)', pron: 'eerın-amt-lih' },
            { de: 'sich engagieren', tr: 'bir şey için çaba göstermek, gönüllü çalışmak (für + Akk)', pron: 'zih an-ga-jiirın' },
            { de: 'die Spende', tr: 'bağış', pron: 'şpende', article: 'die', plural: 'die Spenden' },
            { de: 'die Einsamkeit', tr: 'yalnızlık', pron: 'ayn-zaam-kayt', article: 'die' },
            { de: 'der Zusammenhalt', tr: 'dayanışma, birlik', pron: 'tsu-zamın-halt', article: 'der' },
            { de: 'die Vielfalt', tr: 'çeşitlilik', pron: 'fiil-falt', article: 'die' },
            { de: 'die Bevölkerung', tr: 'nüfus, halk', pron: 'bı-föl-kırung', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tahmin: werden + wohl · wahrscheinlich · vielleicht',
          explanationMd:
            '**Şimdiki zamanla ilgili tahmin** için **werden + mastar**, çoğu zaman **wohl**, **wahrscheinlich** ya da **vermutlich** ile: *Frau Huber **wird wohl** krank **sein**.* (= Herhalde hasta.) Burada anlam gelecek değil, **tahmindir**. Aynı tahmin werden olmadan da söylenir: *Sie **ist wahrscheinlich** bei ihrer Tochter.* **Ne kadar emin?** — çok emin: **sicher, bestimmt** · muhtemelen: **wahrscheinlich, vermutlich, wohl** · belki: **vielleicht**. Cümle başında: *Ich **nehme an**, dass … / Ich **vermute**, dass … / **Es kann sein**, dass …* (yan cümle → fiil sonda).',
          tables: [
            {
              headers: ['Emin olma', 'Kalıp', 'Örnek'],
              rows: [
                ['çok emin', 'sicher / bestimmt', 'Er ist bestimmt noch in der Arbeit.'],
                ['muhtemelen', 'wird wohl … + mastar', 'Sie wird wohl im Urlaub sein.'],
                ['muhtemelen', 'wahrscheinlich / vermutlich', 'Das Paket ist vermutlich beim Nachbarn.'],
                ['belki', 'vielleicht / Es kann sein, dass …', 'Es kann sein, dass sie umgezogen ist.'],
              ],
            },
          ],
          examples: [
            { de: 'Die Fenster sind seit Tagen dunkel. Frau Huber wird wohl im Krankenhaus sein.', tr: 'Pencereler günlerdir karanlık. Bayan Huber herhalde hastanededir.' },
            { de: 'Ich nehme an, dass viele ältere Menschen unter Einsamkeit leiden.', tr: 'Birçok yaşlı insanın yalnızlıktan muzdarip olduğunu tahmin ediyorum.' },
            { de: 'Das Fest im Hof wird bestimmt ein Erfolg – die ganze Nachbarschaft kommt.', tr: 'Avludaki şenlik kesin başarılı olacak — bütün mahalle geliyor.' },
          ],
          pitfalls: [
            'Buradaki "wohl" = herhalde (iyi değil): Er wird wohl müde sein = Herhalde yorgun.',
            'Tahmin anlamında werden de mastarı sona atar: Sie wird wohl zu Hause sein.',
            'Ich nehme an, dass … yan cümle: fiil sonda (…, dass sie krank ist).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Apartman merdiveninde iki komşu',
          register: 'informell',
          lines: [
            { speaker: 'Rosl', de: 'Hast du Frau Huber in letzter Zeit gesehen? Ihre Zeitungen liegen seit drei Tagen vor der Tür.', tr: 'Son zamanlarda Bayan Huber’i gördün mü? Gazeteleri üç gündür kapının önünde duruyor.' },
            { speaker: 'Seppi', de: 'Nein. Sie wird wohl bei ihrer Tochter in Linz sein. Die besucht sie doch öfter.', tr: 'Hayır. Herhalde Linz’de kızının yanındadır. Onu sık sık ziyaret ediyor ya.' },
            { speaker: 'Rosl', de: 'Vielleicht. Aber vielleicht ist sie auch krank. Sie ist ja über achtzig.', tr: 'Belki. Ama belki de hastadır. Seksenin üstünde sonuçta.' },
            { speaker: 'Seppi', de: 'Du hast recht. Ich rufe ihre Tochter an – die Nummer hängt bestimmt noch am Schwarzen Brett.', tr: 'Haklısın. Kızını arayayım — numara kesin hâlâ ilan panosunda asılıdır.' },
            { speaker: 'Rosl', de: 'Gute Idee. Weißt du, wir sollten uns in der Nachbarschaft mehr umeinander kümmern.', tr: 'İyi fikir. Biliyor musun, mahallede birbirimizle daha çok ilgilenmeliyiz.' },
            { speaker: 'Seppi', de: 'Stimmt. Im Bezirk gibt es eine Gruppe, die sich ehrenamtlich für ältere Menschen engagiert. Da könnten wir mitmachen.', tr: 'Doğru. İlçede yaşlılar için gönüllü çalışan bir grup var. Ona katılabiliriz.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Nachbarschaftshilfe im Grätzl',
          textDe:
            'Seit zwei Jahren gibt es in unserem Grätzl die Gruppe „Hand in Hand“. Etwa zwanzig Freiwillige engagieren sich ehrenamtlich: Sie gehen für ältere Nachbarn einkaufen, helfen bei Formularen oder kommen einfach auf einen Kaffee vorbei. „Viele Menschen leiden unter Einsamkeit, besonders im Winter“, erzählt die Gründerin. „Ein kurzer Besuch kann den ganzen Tag verändern.“ Die Gruppe bekommt keine Förderung von der Stadt, sondern lebt von kleinen Spenden. Jeden Monat gibt es ein Fest im Hof, bei dem die Vielfalt der Nachbarschaft sichtbar wird: Es gibt Strudel, Börek und Baklava. „Der Zusammenhalt ist das Wichtigste“, sagt sie. „Wer neu hier ist, wird bestimmt schnell Freunde finden.“',
          textTr:
            'İki yıldır mahallemizde "El Ele" adlı bir grup var. Yaklaşık yirmi kişi gönüllü olarak çalışıyor: Yaşlı komşular için alışverişe gidiyorlar, formlarda yardım ediyorlar ya da sadece bir kahve için uğruyorlar. "Birçok insan, özellikle kışın, yalnızlıktan muzdarip," diye anlatıyor kurucusu. "Kısa bir ziyaret bütün günü değiştirebilir." Grup belediyeden destek almıyor, küçük bağışlarla ayakta kalıyor. Her ay avluda bir şenlik oluyor ve mahallenin çeşitliliği görünür hâle geliyor: strudel, börek ve baklava var. "En önemlisi dayanışma," diyor. "Buraya yeni gelen kesin çabucak arkadaş bulacaktır."',
          questions: [
            { q: 'Wie hilft die Gruppe älteren Nachbarn?', a: 'Sie gehen einkaufen, helfen bei Formularen oder kommen auf einen Kaffee vorbei.' },
            { q: 'Wovon lebt die Gruppe?', a: 'Von kleinen Spenden.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Sie wird wohl im Urlaub sein.', answer: 'Sie wird wohl im Urlaub sein.', tr: 'Herhalde tatildedir.' },
            { kind: 'fill', promptMd: '"Herhalde hastadır." → Er wird ___ krank sein.', blanks: [{ answer: 'wohl', alts: ['wahrscheinlich', 'vermutlich'] }] },
            { kind: 'fill', promptMd: '"Kızının yanında olduğunu tahmin ediyorum." → Ich nehme an, dass sie bei ihrer Tochter ___ .', blanks: [{ answer: 'ist' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die Nummer hängt ___ noch am Schwarzen Brett.', blanks: [{ answer: 'bestimmt' }], audioText: 'Die Nummer hängt bestimmt noch am Schwarzen Brett.', hint: 'Numara kesin hâlâ ilan panosunda asılıdır.' },
            { kind: 'mc', promptMd: 'En EMİN olan cümle hangisi?', options: ['Er ist bestimmt zu Hause.', 'Er ist vielleicht zu Hause.', 'Er wird wohl zu Hause sein.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Sie wird wohl müde sein." ne demek?', options: ['Herhalde yorgun.', 'Yorgun olacak (yarın).', 'İyi ve yorgun.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Grup nasıl ayakta kalıyor?', options: ['Küçük bağışlarla', 'Belediye desteğiyle', 'Üyelik ücretiyle'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Birçok yaşlı insan yalnızlıktan muzdarip."', answer: 'Viele ältere Menschen leiden unter Einsamkeit', alts: ['Viele alte Menschen leiden unter Einsamkeit', 'Viele ältere Leute leiden unter Einsamkeit'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Ehrenamt', right: 'gönüllülük' }, { left: 'die Spende', right: 'bağış' }, { left: 'die Einsamkeit', right: 'yalnızlık' }, { left: 'der Zusammenhalt', right: 'dayanışma' }, { left: 'die Vielfalt', right: 'çeşitlilik' }] },
            { kind: 'order', promptMd: '„Herhalde Linz’de kızının yanındadır.“', words: ['Sie', 'wird', 'wohl', 'bei', 'ihrer', 'Tochter', 'in', 'Linz', 'sein.'], answer: 'Sie wird wohl bei ihrer Tochter in Linz sein.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Rosl neden endişeli?', audioText: 'Hast du Frau Huber in letzter Zeit gesehen? Ihre Zeitungen liegen seit drei Tagen vor der Tür.', options: ['Gazeteler üç gündür kapının önünde', 'Komşu gürültü yapıyor', 'Asansör bozuk'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Die Gruppe bekommt keine Förderung von der Stadt, sondern lebt von kleinen Spenden.', statement: 'Die Stadt bezahlt die Gruppe.', answer: false, explanation: 'belediyeden destek almıyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir fotoğrafa ya da gördüğün bir duruma bak (ör. kapalı bir dükkân, boş bir park) ve 1 dakika tahmin yürüt: ne oldu, neden? Sonra mahallende gönüllü olarak ne yapabileceğini anlat. wohl, wahrscheinlich, vielleicht ve bestimmt kullan.',
          modelPhrases: [
            'Das Geschäft ist zu. Der Besitzer wird wohl im Urlaub sein. = Dükkân kapalı. Sahibi herhalde tatildedir.',
            'Vielleicht ist er auch krank. = Belki de hastadır.',
            'Ich könnte mich ehrenamtlich für Kinder engagieren. = Çocuklar için gönüllü çalışabilirim.',
            'Das wird bestimmt Spaß machen. = Bu kesin eğlenceli olacak.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da gönüllülük ve "Grätzl"',
          bodyMd:
            'Viyana’da mahalleye sevecen bir dille **Grätzl** denir. Avusturya’da gönüllülük (**Ehrenamt**, **Freiwilligenarbeit**) toplumsal hayatın önemli bir parçasıdır: birçok yerde **Freiwillige Feuerwehr** (gönüllü itfaiye) gönüllülerle çalışır; spor ve kültür **Verein**’leri, mahalle yardımlaşma grupları ve yaşlılara ziyaret projeleri de yaygındır. Gönüllü olmak yeni gelenler için dili pratik etmenin ve insanlarla tanışmanın iyi bir yoludur. Nerede ve hangi koşullarla gönüllü olunabileceği yere göre değişir — belediyenin ya da kurumların resmî sayfalarına bakın.',
        },
        {
          type: 'task',
          instruction: 'Mahalle panosuna kısa bir duyuru yaz (6–8 cümle): bir yardımlaşma ya da şenlik fikri öner, neden gerekli olduğunu tahmin cümleleriyle açıkla (Viele werden wohl …, Wahrscheinlich …) ve katılmak isteyenleri davet et.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Emin mi, tahmin mi?',
              buckets: ['emin', 'tahmin'],
              items: [{ text: 'Sie ist krank, sie hat angerufen.', bucket: 0 }, { text: 'Der Bus kommt um acht.', bucket: 0 }, { text: 'Das weiß ich genau.', bucket: 0 }, { text: 'Sie wird wohl krank sein.', bucket: 1 }, { text: 'Der Bus kommt wahrscheinlich später.', bucket: 1 }, { text: 'Vielleicht hat er keine Zeit.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Frau Huber wird wohl krank ist.',
              wrongIndex: 5,
              fix: 'sein',
              explanation: 'werden + wohl + mastar: krank sein.',
            },
            {
              kind: 'spot',
              sentence: 'Ich nehme an, dass Mert heute nicht kommen.',
              wrongIndex: 7,
              fix: 'kommt',
              explanation: 'Mert kommt; dass-cümlesinde fiil sonda.',
            },
            {
              kind: 'spot',
              sentence: 'Der Bus werdet wahrscheinlich im Stau stehen.',
              wrongIndex: 2,
              fix: 'wird',
              explanation: 'der Bus → wird.',
            },
            {
              kind: 'speak',
              text: 'Sie wird wohl krank sein.',
              tr: 'Herhalde hasta.',
            },
            {
              kind: 'speak',
              text: 'Ich nehme an, dass er heute nicht kommt.',
              tr: 'Sanırım bugün gelmiyor.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m09-l3',
      order: 3,
      title: 'Fikir Savunmak: Artılar ve Eksiler',
      canDo: 'Bir tartışmada artıları ve eksileri tartabilir, fikrimi gerekçelendirebilir ve "einerseits … andererseits", "Dafür spricht, dass …" gibi kalıplarla düzenli bir görüş yazısı yazabilirim.',
      estMinutes: 15,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Diskutieren & Entscheiden',
          items: [
            { de: 'die Maßnahme', tr: 'önlem, tedbir', pron: 'maas-naame', article: 'die', plural: 'die Maßnahmen' },
            { de: 'die Bürgerinitiative', tr: 'vatandaş girişimi', pron: 'bürgır-ini-tsia-tiive', article: 'die', plural: 'die Bürgerinitiativen' },
            { de: 'die Abstimmung', tr: 'oylama', pron: 'ap-ştimung', article: 'die', plural: 'die Abstimmungen' },
            { de: 'die Mehrheit', tr: 'çoğunluk', pron: 'meer-hayt', article: 'die' },
            { de: 'die Fußgängerzone', tr: 'yaya bölgesi', pron: 'fuus-gengır-tsoone', article: 'die', plural: 'die Fußgängerzonen' },
            { de: 'verbieten', tr: 'yasaklamak', pron: 'fer-biitın' },
            { de: 'einführen', tr: 'getirmek, uygulamaya koymak (kural vb.)', pron: 'ayn-füürın' },
            { de: 'der Vorteil', tr: 'avantaj, artı', pron: 'foor-tayl', article: 'der', plural: 'die Vorteile' },
            { de: 'der Nachteil', tr: 'dezavantaj, eksi', pron: 'naah-tayl', article: 'der', plural: 'die Nachteile' },
            { de: 'die Gemeinde', tr: 'belediye, belde (yerel yönetim)', pron: 'gı-maynde', article: 'die', plural: 'die Gemeinden' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Argümantasyon: einerseits … andererseits · Dafür / Dagegen spricht, dass …',
          explanationMd:
            'İyi bir görüş yazısının üç adımı vardır: **görüş** → **gerekçeler (artılar / eksiler)** → **sonuç**. Kalıplar: **Ich bin der Meinung / Ansicht, dass …** (fiil sonda). **Einerseits** …, **andererseits** … (= bir yandan … öte yandan …) — ikisi de cümlenin ilk yerini alır, **fiil hemen arkadan gelir**: ***Einerseits ist** die Luft besser, **andererseits verlieren** manche Geschäfte Kunden.* **Dafür spricht, dass …** / **Dagegen spricht, dass …** · **Ein großer Vorteil / Nachteil ist, dass …** · Ekleme: **außerdem, darüber hinaus** (fiil ikinci sırada). Sonuç: **Zusammenfassend** finde ich, dass … / **Alles in allem** …',
          tables: [
            {
              headers: ['İşlev', 'Kalıp', 'Örnek'],
              rows: [
                ['görüş', 'Ich bin der Meinung, dass …', 'Ich bin der Meinung, dass die Fußgängerzone gut ist.'],
                ['iki taraf', 'Einerseits …, andererseits …', 'Einerseits ist es ruhiger, andererseits fehlen Parkplätze.'],
                ['artı / eksi', 'Dafür / Dagegen spricht, dass …', 'Dagegen spricht, dass Lieferungen schwieriger werden.'],
                ['ekleme', 'Außerdem / Darüber hinaus + fiil', 'Außerdem wird die Luft sauberer.'],
                ['sonuç', 'Zusammenfassend / Alles in allem …', 'Alles in allem überwiegen die Vorteile.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich bin der Ansicht, dass die Gemeinde mehr Bäume pflanzen sollte.', tr: 'Belediyenin daha çok ağaç dikmesi gerektiği görüşündeyim.' },
            { de: 'Ein großer Vorteil ist, dass Kinder dort sicher spielen können.', tr: 'Büyük bir avantaj, çocukların orada güvenle oynayabilmesi.' },
            { de: 'Andererseits müssen ältere Menschen ihr Auto weiter weg parken.', tr: 'Öte yandan yaşlılar arabalarını daha uzağa park etmek zorunda.' },
          ],
          pitfalls: [
            'Einerseits / andererseits cümle başında → fiil ikinci: Einerseits ist es … (Einerseits es ist ✗).',
            'Dafür spricht, dass … → yan cümle, fiil sonda: …, dass die Luft sauberer wird.',
            'Sabit kalıp: Ich bin der Meinung / der Ansicht (Genitiv) — "Ich bin die Meinung" ✗; kısaca "Ich finde, dass …" de olur.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Belediye bilgilendirme toplantısı',
          register: 'formell',
          lines: [
            { speaker: 'Frau Gruber', de: 'Die Gemeinde plant, den Hauptplatz ab nächstem Jahr zur Fußgängerzone zu machen. Was halten Sie davon?', tr: 'Belediye ana meydanı gelecek yıldan itibaren yaya bölgesi yapmayı planlıyor. Bu konuda ne düşünüyorsunuz?' },
            { speaker: 'Herr Pichler', de: 'Einerseits finde ich die Idee gut, weil es ruhiger wird. Andererseits befürchte ich, dass mein Geschäft Kunden verliert.', tr: 'Bir yandan fikri iyi buluyorum, çünkü daha sakin olacak. Öte yandan dükkânımın müşteri kaybetmesinden korkuyorum.' },
            { speaker: 'Frau Gruber', de: 'Das verstehe ich. Dafür spricht aber, dass in anderen Städten mehr Menschen zu Fuß einkaufen gehen.', tr: 'Bunu anlıyorum. Ama başka şehirlerde daha çok insanın yürüyerek alışverişe gitmesi bunun lehine.' },
            { speaker: 'Herr Pichler', de: 'Und wie sollen die Lieferungen kommen? Wenn man Autos ganz verbietet, ist das ein großer Nachteil.', tr: 'Peki teslimatlar nasıl gelecek? Arabaları tamamen yasaklarsanız bu büyük bir dezavantaj.' },
            { speaker: 'Frau Gruber', de: 'Lieferungen wären morgens bis zehn Uhr erlaubt. Außerdem will die Gemeinde neue Parkplätze am Rand einführen.', tr: 'Teslimatlara sabahları saat ona kadar izin verilecek. Ayrıca belediye kenarda yeni otoparklar getirmek istiyor.' },
            { speaker: 'Herr Pichler', de: 'Das klingt schon besser. Ich hoffe nur, dass es vorher eine Abstimmung gibt und die Mehrheit entscheidet.', tr: 'Bu daha iyi görünüyor. Sadece öncesinde bir oylama olmasını ve çoğunluğun karar vermesini umuyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Leserbrief – Ja zur autofreien Innenstadt!',
          textDe:
            'Sehr geehrte Redaktion, in Ihrem Artikel vom Montag ging es um die geplante Fußgängerzone. Ich bin der Meinung, dass diese Maßnahme richtig ist. Dafür spricht vor allem, dass die Luft besser und die Straßen sicherer werden. Außerdem werden Familien und ältere Menschen wieder gern in die Stadt kommen. Natürlich gibt es auch Nachteile: Einerseits ist es für Geschäfte schwieriger, Waren zu bekommen, andererseits zeigen Beispiele aus anderen Städten, dass man dafür gute Lösungen finden kann. Eine Bürgerinitiative sammelt gerade Unterschriften für eine Abstimmung. Ich finde, alle Bürgerinnen und Bürger sollten mitentscheiden. Zusammenfassend überwiegen für mich klar die Vorteile. Mit freundlichen Grüßen, Ottilie Brandner',
          textTr:
            'Sayın yazı işleri, pazartesi günkü makalenizde planlanan yaya bölgesi konu ediliyordu. Bu önlemin doğru olduğu görüşündeyim. Bunun lehine olan en önemli şey, havanın daha iyi ve sokakların daha güvenli olacak olması. Ayrıca aileler ve yaşlılar yeniden seve seve şehir merkezine gelecek. Elbette eksileri de var: Bir yandan dükkânların mal teslim alması zorlaşıyor, öte yandan başka şehirlerden örnekler bunun için iyi çözümler bulunabileceğini gösteriyor. Bir vatandaş girişimi şu anda bir oylama için imza topluyor. Bence bütün vatandaşlar karara katılmalı. Özetle benim için artılar açıkça ağır basıyor. Saygılarımla, Ottilie Brandner',
          questions: [
            { q: 'Welche Vorteile nennt Frau Brandner?', a: 'Bessere Luft, sicherere Straßen und Familien und ältere Menschen kommen wieder gern in die Stadt.' },
            { q: 'Was macht die Bürgerinitiative gerade?', a: 'Sie sammelt Unterschriften für eine Abstimmung.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich bin der Meinung, dass diese Maßnahme richtig ist.', answer: 'Ich bin der Meinung, dass diese Maßnahme richtig ist.', tr: 'Bu önlemin doğru olduğu görüşündeyim.' },
            { kind: 'fill', promptMd: '"Bir yandan daha sakin, öte yandan daha az otopark var." → Einerseits ist es ruhiger, ___ gibt es weniger Parkplätze.', blanks: [{ answer: 'andererseits' }] },
            { kind: 'fill', promptMd: '"Bunun aleyhine olan, …" → ___ spricht, dass Lieferungen schwieriger werden.', blanks: [{ answer: 'Dagegen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: ___ will die Gemeinde neue Parkplätze am Rand einführen.', blanks: [{ answer: 'Außerdem' }], audioText: 'Außerdem will die Gemeinde neue Parkplätze am Rand einführen.', hint: 'Ayrıca belediye kenarda yeni otoparklar getirmek istiyor.' },
            { kind: 'mc', promptMd: '"Einerseits ___ die Luft besser, andererseits …"', options: ['ist', 'die Luft ist', 'sei ist'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Hangisi bir SONUÇ cümlesine uygun?', options: ['Alles in allem überwiegen die Vorteile.', 'Einerseits ist es teuer.', 'Dagegen spricht, dass es laut ist.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Ottilie Brandner yaya bölgesi hakkında ne düşünüyor?', options: ['Destekliyor', 'Karşı', 'Kararsız'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Büyük bir avantaj, çocukların güvenle oynayabilmesi."', answer: 'Ein großer Vorteil ist, dass Kinder sicher spielen können', alts: ['Ein großer Vorteil ist, dass die Kinder sicher spielen können', 'Ein großer Vorteil ist, dass Kinder dort sicher spielen können'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Maßnahme', right: 'önlem' }, { left: 'die Abstimmung', right: 'oylama' }, { left: 'die Mehrheit', right: 'çoğunluk' }, { left: 'verbieten', right: 'yasaklamak' }, { left: 'der Nachteil', right: 'dezavantaj' }] },
            { kind: 'order', promptMd: '„Bunun lehine olan, havanın daha temiz olması.“', words: ['Dafür', 'spricht,', 'dass', 'die', 'Luft', 'sauberer', 'wird.'], answer: 'Dafür spricht, dass die Luft sauberer wird.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Herr Pichler neden korkuyor?', audioText: 'Andererseits befürchte ich, dass mein Geschäft Kunden verliert.', options: ['Dükkânının müşteri kaybetmesinden', 'Gürültüden', 'Kiraların artmasından'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Lieferungen wären morgens bis zehn Uhr erlaubt.', statement: 'Lieferungen sind in der Fußgängerzone den ganzen Tag verboten.', answer: false, explanation: 'sabah saat ona kadar izinli → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Şu soruyu 1–2 dakika tartış: "Şehir merkezinde arabalar yasaklanmalı mı?" Görüşünü söyle, en az iki artı ve bir eksi say ve bir sonuçla bitir. einerseits … andererseits, Dafür / Dagegen spricht, außerdem ve Alles in allem kullan.',
          modelPhrases: [
            'Ich bin der Meinung, dass die Innenstadt autofrei sein sollte. = Şehir merkezinin arabasız olması gerektiği görüşündeyim.',
            'Dafür spricht, dass es ruhiger und sicherer wird. = Bunun lehine olan, daha sakin ve güvenli olması.',
            'Andererseits haben ältere Menschen dann längere Wege. = Öte yandan yaşlıların yolu o zaman uzar.',
            'Alles in allem überwiegen für mich die Vorteile. = Sonuçta benim için artılar ağır basıyor.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir gazeteye okur mektubu yaz (10–12 cümle): "Şehrimizde arabasız bir merkez" ya da kendi seçtiğin yerel bir konu. Görüşünü söyle, en az iki artı ve iki eksi tart (einerseits … andererseits, Dafür / Dagegen spricht, dass …), bir Futur I tahmini ekle ve "Zusammenfassend …" ile bitir.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Görüş yazısının hangi adımı?',
              buckets: ['görüş', 'gerekçe', 'sonuç'],
              items: [{ text: 'Ich bin der Meinung, dass …', bucket: 0 }, { text: 'Meiner Ansicht nach …', bucket: 0 }, { text: 'Dafür spricht, dass …', bucket: 1 }, { text: 'Einerseits …, andererseits …', bucket: 1 }, { text: 'Außerdem …', bucket: 1 }, { text: 'Alles in allem …', bucket: 2 }, { text: 'Zusammenfassend …', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich bin der Meinung, dass die Fußgängerzone gut für die Stadt sein.',
              wrongIndex: 11,
              fix: 'ist',
              explanation: 'dass-cümlesinde çekimli fiil sonda: ist.',
            },
            {
              kind: 'spot',
              sentence: 'Dagegen spricht, dass es weniger Parkplätze geben werden.',
              wrongIndex: 7,
              fix: 'wird',
              explanation: 'es → wird (… geben wird).',
            },
            {
              kind: 'spot',
              promptMd: 'Özne (wir) doğru; fiili düzelt.',
              sentence: 'Ich bin der Meinung, dass wir mehr Radwege bauen sollte.',
              wrongIndex: 9,
              fix: 'sollten',
              explanation: 'wir → sollten.',
            },
            {
              kind: 'speak',
              text: 'Dafür spricht, dass die Luft sauberer wird.',
              tr: 'Lehinde olan şu: hava daha temiz oluyor.',
            },
            {
              kind: 'speak',
              text: 'Alles in allem bin ich für die Fußgängerzone.',
              tr: 'Sonuç olarak yaya bölgesinden yanayım.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m09-test',
    title: 'Modül 9 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Es ___ mehr Hitzewellen geben."', options: ['wird', 'werden', 'wirst'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bir güneş enerjisi sistemi kuracağız." → Wir werden eine Solaranlage ___ .', blanks: [{ answer: 'bauen' }] },
      { kind: 'mc', promptMd: '"Ich glaube, dass es heißer ___ ."', options: ['werden wird', 'wird werden', 'werden'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Die Straße wird gebaut." Bu hangi yapı?', options: ['Passiv', 'Futur I', 'Tahmin'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Herhalde evdedir." → Sie wird ___ zu Hause sein.', blanks: [{ answer: 'wohl', alts: ['wahrscheinlich', 'vermutlich'] }] },
      { kind: 'mc', promptMd: 'En AZ emin olan cümle hangisi?', options: ['Vielleicht ist er krank.', 'Er ist bestimmt krank.', 'Er ist sicher krank.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Einerseits ___ es ruhiger, andererseits fehlen Parkplätze."', options: ['wird', 'es wird', 'werde'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bunun lehine olan …" → ___ spricht, dass die Luft besser wird.', blanks: [{ answer: 'Dafür' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Belediyenin daha çok ağaç dikmesi gerektiği görüşündeyim."', answer: 'Ich bin der Meinung, dass die Gemeinde mehr Bäume pflanzen sollte', alts: ['Ich bin der Ansicht, dass die Gemeinde mehr Bäume pflanzen sollte', 'Ich bin der Meinung, die Gemeinde sollte mehr Bäume pflanzen'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Erderwärmung', right: 'küresel ısınma' }, { left: 'das Ehrenamt', right: 'gönüllülük' }, { left: 'die Fußgängerzone', right: 'yaya bölgesi' }, { left: 'der Vorteil', right: 'avantaj' }] },
      { kind: 'order', promptMd: '„Sonuçta artılar ağır basıyor.“', words: ['Alles', 'in', 'allem', 'überwiegen', 'die', 'Vorteile.'], answer: 'Alles in allem überwiegen die Vorteile.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Liesl ne söz veriyor?', audioText: 'Ich werde ab jetzt die Waschmaschine nur noch voll laufen lassen. Versprochen!', options: ['Çamaşır makinesini sadece dolu çalıştıracak', 'Daha az uçacak', 'Güneş paneli alacak'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Seppi Bayan Huber hakkında ne tahmin ediyor?', audioText: 'Sie wird wohl bei ihrer Tochter in Linz sein.', options: ['Herhalde Linz’de kızının yanında', 'Kesin hastanede', 'Taşınmış'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Eine Bürgerinitiative sammelt gerade Unterschriften für eine Abstimmung.', statement: 'Die Abstimmung hat schon stattgefunden.', answer: false, explanation: 'şu anda imza toplanıyor, oylama henüz olmadı → falsch.' },
    ],
  },
};
