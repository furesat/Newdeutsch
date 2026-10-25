import type { Module } from '@/types/content';

// B1 · Modül 10 — resmî işler ve haklar: lassen (yaptırmak / izin vermek / bırakmak), resmî mektup ve itiraz
// (aufgrund / bezüglich / innerhalb + Genitiv), resmî dil: sein / haben + zu + Infinitiv. Metinler ve diyaloglar
// özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans). Hukuki tavsiye değildir.
export const b1m10: Module = {
  id: 'b1-m10',
  order: 10,
  title: 'Resmî İşler ve Haklar',
  titleDe: 'Behörden & Rechte',
  goal: 'Belgelerimi tercüme ve onay ettirmeyi anlatabilir, yanlış bir karara resmî bir itiraz mektubu yazabilir ve kira sözleşmesindeki hak ve yükümlülükleri anlayabilirim; lassen’i ve resmî dildeki "ist / hat … zu + Infinitiv" yapısını kullanabilirim.',
  icon: 'NotebookPen',
  lessons: [
    {
      id: 'b1-m10-l1',
      order: 1,
      title: 'Belgeler: lassen ile yaptırmak',
      canDo: 'Bir işi başkasına yaptırdığımı (Ich lasse … übersetzen), izin vermeyi (Lass mich …) ve bir şeyi bırakmayı lassen ile söyleyebilir; belgeler için gerekli adımları sorabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Dokumente',
          items: [
            { de: 'beglaubigen', tr: 'onaylamak, tasdik etmek (resmî)', pron: 'bı-glau-bigın' },
            { de: 'die Beglaubigung', tr: 'onay, tasdik', pron: 'bı-glau-bigung', article: 'die', plural: 'die Beglaubigungen' },
            { de: 'die Übersetzung', tr: 'çeviri, tercüme', pron: 'üübır-zetsung', article: 'die', plural: 'die Übersetzungen' },
            { de: 'der Dolmetscher', tr: 'tercüman (sözlü / yeminli)', pron: 'dol-meçır', article: 'der', plural: 'die Dolmetscher' },
            { de: 'die Urkunde', tr: 'resmî belge, vesika', pron: 'uur-kunde', article: 'die', plural: 'die Urkunden' },
            { de: 'die Geburtsurkunde', tr: 'doğum belgesi', pron: 'gı-buurts-uur-kunde', article: 'die', plural: 'die Geburtsurkunden' },
            { de: 'das Original', tr: 'asıl belge, orijinal', pron: 'ori-gi-naal', article: 'das', plural: 'die Originale' },
            { de: 'der Stempel', tr: 'mühür, damga', pron: 'ştempıl', article: 'der', plural: 'die Stempel' },
            { de: 'ablaufen', tr: 'süresi dolmak (belge)', pron: 'ap-laufın' },
            { de: 'der Notar', tr: 'noter', pron: 'no-taar', article: 'der', plural: 'die Notare' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 lassen: yaptırmak · izin vermek · bırakmak',
          explanationMd:
            '**lassen + mastar (sonda)** üç anlam taşır. **1) Yaptırmak:** işi başkası yapar — *Ich **lasse** meine Geburtsurkunde **übersetzen**.* · *Sie **lässt sich** die Haare **schneiden**.* (kendine yaptırmak: **sich**). **2) İzin vermek:** *Die Behörde **lässt** uns nicht **warten**.* · *Lass mich das machen!* **3) Bırakmak** (mastarsız): *Ich **lasse** das Original zu Hause.* Çekim: ich lasse, du **lässt**, er **lässt**. **Perfekt’te çift mastar:** *Ich **habe** den Pass **verlängern lassen**.* (gelassen değil). Yan cümlede *hat* çift mastarın önüne gelir: *…, weil ich den Pass **habe verlängern lassen**.*',
          tables: [
            {
              headers: ['Anlam', 'Örnek', 'Türkçe'],
              rows: [
                ['yaptırmak', 'Ich lasse die Kopie beglaubigen.', 'Kopyayı onaylatıyorum.'],
                ['kendine yaptırmak', 'Er lässt sich beraten.', 'Danışmanlık alıyor.'],
                ['izin vermek', 'Lass mich bitte ausreden!', 'Lütfen sözümü bitirmeme izin ver!'],
                ['bırakmak', 'Ich lasse den Ordner im Auto.', 'Klasörü arabada bırakıyorum.'],
                ['Perfekt', 'Ich habe alles übersetzen lassen.', 'Her şeyi tercüme ettirdim.'],
              ],
            },
          ],
          examples: [
            { de: 'Für das Amt muss ich meine Zeugnisse übersetzen und beglaubigen lassen.', tr: 'Resmî daire için karnelerimi tercüme ve onay ettirmem gerekiyor.' },
            { de: 'Lassen Sie sich am besten gleich einen Termin geben.', tr: 'En iyisi hemen bir randevu alın.' },
            { de: 'Ich habe meinen Reisepass rechtzeitig verlängern lassen.', tr: 'Pasaportumu zamanında uzattırdım.' },
          ],
          pitfalls: [
            'Perfekt’te gelassen değil, çift mastar: Ich habe den Pass verlängern lassen (… verlängern gelassen ✗).',
            'du / er lässt (ä ile): Er lässt das Auto reparieren.',
            'Kendine yaptırmak sich ile: Ich lasse mir die Haare schneiden (Ich lasse die Haare schneiden — başkasının saçı olabilir).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Tercüme bürosunda',
          register: 'formell',
          lines: [
            { speaker: 'Mert', de: 'Grüß Gott, ich muss meine Geburtsurkunde übersetzen lassen. Wie lange dauert das?', tr: 'Merhaba, doğum belgemi tercüme ettirmem gerekiyor. Ne kadar sürüyor?' },
            { speaker: 'Frau Leitner', de: 'Etwa eine Woche. Sie brauchen eine beglaubigte Übersetzung von einem gerichtlich beeideten Dolmetscher, oder?', tr: 'Yaklaşık bir hafta. Yeminli bir tercümandan onaylı bir çeviriye ihtiyacınız var, değil mi?' },
            { speaker: 'Mert', de: 'Ja, für das Amt. Und ich soll auch eine Kopie meines Zeugnisses beglaubigen lassen.', tr: 'Evet, resmî daire için. Ayrıca diplomamın bir kopyasını da onaylatmam gerekiyor.' },
            { speaker: 'Frau Leitner', de: 'Das können Sie zum Beispiel beim Notar machen lassen. Bringen Sie bitte unbedingt das Original mit.', tr: 'Bunu örneğin notere yaptırabilirsiniz. Lütfen mutlaka aslını getirin.' },
            { speaker: 'Mert', de: 'Mein Reisepass läuft übrigens bald ab. Den muss ich auch noch verlängern lassen.', tr: 'Bu arada pasaportumun süresi yakında doluyor. Onu da uzattırmam gerekiyor.' },
            { speaker: 'Frau Leitner', de: 'Dann lassen Sie sich am besten gleich einen Termin geben – die Wartezeiten sind oft lang.', tr: 'O zaman en iyisi hemen bir randevu alın — bekleme süreleri genelde uzun.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Checkliste – Dokumente richtig vorbereiten',
          textDe:
            'Sie brauchen ausländische Dokumente für eine Behörde? Diese Tipps helfen. 1. Prüfen Sie zuerst auf der Seite der zuständigen Stelle, welche Unterlagen genau verlangt werden. 2. Lassen Sie fremdsprachige Urkunden von einem gerichtlich beeideten Dolmetscher übersetzen. 3. Manche Stellen wollen beglaubigte Kopien: Lassen Sie diese zum Beispiel beim Notar beglaubigen – nehmen Sie das Original mit. 4. Achten Sie auf Ausweise, die bald ablaufen, und lassen Sie sie rechtzeitig verlängern. 5. Lassen Sie sich nicht stressen: Machen Sie von jedem Dokument eine Kopie und legen Sie alles in einen Ordner. Ein fehlender Stempel kann sonst Wochen kosten.',
          textTr:
            'Bir resmî daire için yabancı belgelere mi ihtiyacınız var? Bu ipuçları yardımcı olur. 1. Önce yetkili kurumun sayfasında tam olarak hangi belgelerin istendiğini kontrol edin. 2. Yabancı dildeki belgeleri yeminli bir tercümana tercüme ettirin. 3. Bazı kurumlar onaylı kopya ister: Bunları örneğin notere onaylatın — aslını yanınıza alın. 4. Süresi yakında dolacak kimlik belgelerine dikkat edin ve zamanında uzattırın. 5. Strese girmeyin: Her belgenin bir kopyasını alın ve hepsini bir klasöre koyun. Yoksa eksik bir mühür haftalarınıza mal olabilir.',
          questions: [
            { q: 'Wo soll man zuerst nachsehen?', a: 'Auf der Seite der zuständigen Stelle.' },
            { q: 'Was soll man zur Beglaubigung mitnehmen?', a: 'Das Original.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich lasse meine Geburtsurkunde übersetzen.', answer: 'Ich lasse meine Geburtsurkunde übersetzen.', tr: 'Doğum belgemi tercüme ettiriyorum.' },
            { kind: 'fill', promptMd: '"Arabasını tamir ettiriyor." → Er ___ sein Auto reparieren.', blanks: [{ answer: 'lässt' }] },
            { kind: 'fill', promptMd: '"Pasaportumu uzattırdım." → Ich habe meinen Pass verlängern ___ .', blanks: [{ answer: 'lassen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Bringen Sie bitte unbedingt das ___ mit.', blanks: [{ answer: 'Original' }], audioText: 'Bringen Sie bitte unbedingt das Original mit.', hint: 'Lütfen mutlaka aslını getirin.' },
            { kind: 'mc', promptMd: '"Sie ___ sich die Haare schneiden."', options: ['lässt', 'lasst', 'lassen'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Lass mich bitte ausreden!" — burada lassen ne anlama geliyor?', options: ['izin vermek', 'yaptırmak', 'bırakmak'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Önce nereye bakmak gerekiyor?', options: ['Yetkili kurumun sayfasına', 'Bir foruma', 'Noterin sayfasına'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Diplomamın bir kopyasını onaylatmam gerekiyor."', answer: 'Ich muss eine Kopie meines Zeugnisses beglaubigen lassen', alts: ['Ich muss eine Kopie von meinem Zeugnis beglaubigen lassen', 'Ich soll eine Kopie meines Zeugnisses beglaubigen lassen', 'Ich muss eine Kopie meines Diploms beglaubigen lassen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'beglaubigen', right: 'onaylamak' }, { left: 'die Urkunde', right: 'resmî belge' }, { left: 'der Stempel', right: 'mühür' }, { left: 'ablaufen', right: 'süresi dolmak' }, { left: 'der Dolmetscher', right: 'tercüman' }] },
            { kind: 'order', promptMd: '„Her şeyi tercüme ettirdim.“', words: ['Ich', 'habe', 'alles', 'übersetzen', 'lassen.'], answer: 'Ich habe alles übersetzen lassen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Tercüme ne kadar sürüyor?', audioText: 'Etwa eine Woche. Sie brauchen eine beglaubigte Übersetzung, oder?', options: ['Yaklaşık bir hafta', 'Bir gün', 'Bir ay'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Ein fehlender Stempel kann sonst Wochen kosten.', statement: 'Ein fehlender Stempel ist laut Text kein Problem.', answer: false, explanation: 'eksik mühür haftalara mal olabilir → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Son zamanlarda başkasına yaptırdığın ya da yaptırman gereken üç işi anlat (belge, tamir, kuaför …). Perfekt’te en az bir çift mastar kullan (habe … lassen) ve bir "Lass mich …" cümlesi kur.',
          modelPhrases: [
            'Letzte Woche habe ich mein Fahrrad reparieren lassen. = Geçen hafta bisikletimi tamir ettirdim.',
            'Ich muss meine Zeugnisse übersetzen lassen. = Karnelerimi tercüme ettirmem gerekiyor.',
            'Morgen lasse ich mir die Haare schneiden. = Yarın saçımı kestiriyorum.',
            'Lass mich das Formular ausfüllen, ich kenne mich aus. = Formu ben doldurayım, bu işi biliyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir tercüme bürosuna kısa bir e-posta yaz (6–8 cümle): hangi belgeleri tercüme ettirmek istediğini, ne zamana kadar ihtiyacın olduğunu yaz; ücret ve onaylı kopyalar hakkında soru sor. En az üç lassen cümlesi kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'lassen: yaptırmak mı, izin vermek mi?',
              buckets: ['yaptırmak (başkası yapıyor)', 'izin vermek'],
              items: [{ text: 'Ich lasse meine Zeugnisse übersetzen.', bucket: 0 }, { text: 'Wir lassen das Auto reparieren.', bucket: 0 }, { text: 'Sie lässt sich die Haare schneiden.', bucket: 0 }, { text: 'Lass mich das Formular ausfüllen!', bucket: 1 }, { text: 'Lässt du mich bitte vorbei?', bucket: 1 }, { text: 'Die Eltern lassen die Kinder lange spielen.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich lasse meine Dokumente übersetzt.',
              wrongIndex: 4,
              fix: 'übersetzen',
              explanation: 'lassen + mastar: übersetzen.',
            },
            {
              kind: 'spot',
              promptMd: 'Er hakkında konuş (er).',
              sentence: 'Er lasst sein Fahrrad reparieren.',
              wrongIndex: 1,
              fix: 'lässt',
              explanation: 'er/sie/es lässt (a → ä).',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Geçen hafta saçımı kestirdim.“',
              sentence: 'Letzte Woche habe ich mir die Haare schneiden gelassen.',
              wrongIndex: 8,
              fix: 'lassen',
              explanation: 'Perfekt’te lassen + mastar: … schneiden lassen (çift mastar).',
            },
            {
              kind: 'speak',
              text: 'Ich muss meine Zeugnisse übersetzen lassen.',
              tr: 'Karnelerimi tercüme ettirmem gerekiyor.',
            },
            {
              kind: 'speak',
              text: 'Lass mich das bitte machen.',
              tr: 'Bırak bunu ben yapayım lütfen.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m10-l2',
      order: 2,
      title: 'Resmî Mektup: İtiraz Etmek',
      canDo: 'Yanlış bir resmî karara (ör. park cezası) düzenli bir itiraz mektubu yazabilir ve resmî dildeki aufgrund, bezüglich, innerhalb + Genitiv kalıplarını kullanabilirim.',
      estMinutes: 15,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Schreiben & Einspruch',
          items: [
            { de: 'der Bescheid', tr: 'resmî karar / bildirim yazısı', pron: 'bı-şayt', article: 'der', plural: 'die Bescheide' },
            { de: 'der Einspruch', tr: 'itiraz (Einspruch erheben = itiraz etmek)', pron: 'ayn-şpruh', article: 'der', plural: 'die Einsprüche' },
            { de: 'die Beschwerde', tr: 'şikâyet; resmî itiraz (karara karşı)', pron: 'bı-şveerde', article: 'die', plural: 'die Beschwerden' },
            { de: 'die Strafverfügung', tr: 'ceza kararı (idari para cezası)', pron: 'ştraaf-fer-füügung', article: 'die', plural: 'die Strafverfügungen' },
            { de: 'das Parkticket', tr: 'park bileti', pron: 'park-tikıt', article: 'das', plural: 'die Parktickets' },
            { de: 'der Betreff', tr: 'konu (mektupta)', pron: 'bı-tref', article: 'der' },
            { de: 'die Anlage', tr: 'ek (mektuba eklenen belge)', pron: 'an-laage', article: 'die', plural: 'die Anlagen' },
            { de: 'der Beleg', tr: 'kanıt belgesi, fiş', pron: 'bı-leek', article: 'der', plural: 'die Belege' },
            { de: 'nachweisen', tr: 'kanıtlamak, belgelemek', pron: 'naah-vayzın' },
            { de: 'einreichen', tr: 'sunmak, teslim etmek (başvuru, belge)', pron: 'ayn-rayhın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Resmî dil: aufgrund · bezüglich · innerhalb + Genitiv',
          explanationMd:
            'Resmî yazılarda bazı edatlar **Genitiv** ister: **aufgrund** (= … nedeniyle; *wegen*’in resmîsi): *aufgrund **eines** Fehlers* · **bezüglich** (= … ile ilgili olarak): *bezüglich **Ihres** Schreibens vom 3. Oktober* · **innerhalb** (= … içinde, süre): *innerhalb **von** zwei Wochen* ya da *innerhalb **der** Frist* · **außerhalb** (= dışında): *außerhalb **der** Öffnungszeiten*. Resmî mektubun yapısı: **Betreff** → **Anrede** (*Sehr geehrte Damen und Herren,*) → **amaç** (*hiermit erhebe ich Einspruch gegen …*) → **olaylar** → **rica** (*Ich bitte Sie, … / Ich ersuche Sie, …*) → **Anlagen** → **selamlama** (*Mit freundlichen Grüßen*).',
          tables: [
            {
              headers: ['Bölüm', 'Kalıp'],
              rows: [
                ['Betreff', 'Einspruch gegen die Strafverfügung vom 3. Oktober'],
                ['giriş', 'Hiermit erhebe ich Einspruch gegen … / Bezüglich Ihres Schreibens vom …'],
                ['gerekçe', 'Aufgrund eines Fehlers … / Wie der Beleg zeigt, …'],
                ['rica', 'Ich bitte Sie, die Strafe aufzuheben. / Ich ersuche Sie um …'],
                ['ek', 'Anlage: Kopie des Parktickets'],
              ],
            },
          ],
          examples: [
            { de: 'Aufgrund eines technischen Fehlers wurde das Parkticket nicht angezeigt.', tr: 'Teknik bir hata nedeniyle park bileti görünmedi.' },
            { de: 'Bezüglich Ihres Bescheids vom 10. Oktober habe ich eine Frage.', tr: '10 Ekim tarihli kararınızla ilgili bir sorum var.' },
            { de: 'Bitte reichen Sie die Unterlagen innerhalb der Frist ein.', tr: 'Lütfen belgeleri süre içinde teslim edin.' },
          ],
          pitfalls: [
            'aufgrund / bezüglich + Genitiv: aufgrund des Fehlers (aufgrund dem Fehler ✗ — konuşmada duyulsa da yazıda Genitiv).',
            'Mektupta "Sie / Ihr" büyük harf: Ihr Schreiben, Ihnen.',
            'Hiermit + fiil ikinci: Hiermit erhebe ich Einspruch (Hiermit ich erhebe ✗).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Haksız park cezası',
          register: 'informell',
          lines: [
            { speaker: 'Kathi', de: 'Schau dir das an: eine Strafverfügung wegen Falschparkens. Dabei hatte ich ein Parkticket!', tr: 'Şuna bak: yanlış park yüzünden ceza kararı. Oysa park biletim vardı!' },
            { speaker: 'Vinzenz', de: 'Hast du noch einen Beleg? Dann kannst du nachweisen, dass du bezahlt hast.', tr: 'Hâlâ bir fişin var mı? O zaman ödediğini kanıtlayabilirsin.' },
            { speaker: 'Kathi', de: 'Ja, ich habe das Ticket in der App gekauft. Vielleicht war der Automat kaputt und hat es nicht gespeichert.', tr: 'Evet, bileti uygulamadan aldım. Belki makine bozuktu ve kaydetmedi.' },
            { speaker: 'Vinzenz', de: 'Dann erhebst du Einspruch. Wie lange hast du Zeit? Die Frist steht immer im Schreiben.', tr: 'O zaman itiraz edersin. Ne kadar süren var? Süre her zaman yazıda yazar.' },
            { speaker: 'Kathi', de: 'Hier: innerhalb von zwei Wochen. Hilfst du mir beim Brief? Ich weiß nie, wie man so etwas formell schreibt.', tr: 'Burada: iki hafta içinde. Mektupta bana yardım eder misin? Böyle şeyleri resmî olarak nasıl yazacağımı hiç bilmiyorum.' },
            { speaker: 'Vinzenz', de: 'Klar. Betreff, kurze Erklärung, deine Bitte – und den Screenshot als Anlage. Dann reichst du ihn online ein.', tr: 'Tabii. Konu, kısa açıklama, rican — ve ekran görüntüsü ek olarak. Sonra internetten teslim edersin.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Einspruch',
          textDe:
            'Betreff: Einspruch gegen die Strafverfügung vom 3. Oktober (GZ 4711/25). Sehr geehrte Damen und Herren, hiermit erhebe ich Einspruch gegen die oben genannte Strafverfügung. Laut Ihrem Schreiben habe ich am 1. Oktober in der Bahnhofstraße ohne gültiges Parkticket geparkt. Das ist nicht richtig: Ich habe um 9:12 Uhr ein Ticket für zwei Stunden in der Park-App gekauft und bezahlt. Aufgrund eines technischen Fehlers wurde das Ticket bei der Kontrolle offenbar nicht angezeigt. Als Beleg lege ich einen Screenshot der Zahlung und meinen Kontoauszug bei. Ich bitte Sie daher, die Strafe aufzuheben. Für Rückfragen bin ich unter der angegebenen Telefonnummer erreichbar. Mit freundlichen Grüßen, Katharina Moser. Anlagen: Screenshot der Zahlung, Kopie des Kontoauszugs',
          textTr:
            'Konu: 3 Ekim tarihli ceza kararına itiraz (GZ 4711/25). Sayın yetkililer, yukarıda belirtilen ceza kararına itiraz ediyorum. Yazınıza göre 1 Ekim’de Bahnhofstraße’de geçerli park bileti olmadan park etmişim. Bu doğru değil: Saat 9:12’de park uygulamasından iki saatlik bir bilet aldım ve ödedim. Teknik bir hata nedeniyle bilet kontrolde anlaşılan görünmedi. Kanıt olarak ödemenin ekran görüntüsünü ve banka hesap dökümümü ekliyorum. Bu nedenle cezayı kaldırmanızı rica ediyorum. Sorularınız için belirtilen telefon numarasından ulaşılabilirim. Saygılarımla, Katharina Moser. Ekler: ödemenin ekran görüntüsü, hesap dökümünün kopyası',
          questions: [
            { q: 'Wann hat Frau Moser das Ticket gekauft?', a: 'Um 9:12 Uhr, in der Park-App.' },
            { q: 'Welche Anlagen schickt sie mit?', a: 'Einen Screenshot der Zahlung und eine Kopie des Kontoauszugs.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Hiermit erhebe ich Einspruch gegen die Strafverfügung.', answer: 'Hiermit erhebe ich Einspruch gegen die Strafverfügung.', tr: 'Ceza kararına itiraz ediyorum.' },
            { kind: 'fill', promptMd: '"teknik bir hata nedeniyle" → ___ eines technischen Fehlers', blanks: [{ answer: 'aufgrund', alts: ['Aufgrund'] }] },
            { kind: 'fill', promptMd: '"iki hafta içinde" → ___ von zwei Wochen', blanks: [{ answer: 'innerhalb' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Dann kannst du ___ , dass du bezahlt hast.', blanks: [{ answer: 'nachweisen' }], audioText: 'Dann kannst du nachweisen, dass du bezahlt hast.', hint: 'O zaman ödediğini kanıtlayabilirsin.' },
            { kind: 'mc', promptMd: '"Bezüglich ___ Schreibens vom 3. Oktober …"', options: ['Ihres', 'Ihrem', 'Ihr'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Resmî bir mektup hangi selamlamayla biter?', options: ['Mit freundlichen Grüßen', 'Liebe Grüße', 'Tschüss'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Bilet neden görünmedi?', options: ['Teknik bir hata nedeniyle', 'Hiç ödenmediği için', 'Yanlış sokakta olduğu için'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu nedenle cezayı kaldırmanızı rica ediyorum."', answer: 'Ich bitte Sie daher, die Strafe aufzuheben', alts: ['Daher bitte ich Sie, die Strafe aufzuheben', 'Ich bitte Sie deshalb, die Strafe aufzuheben'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Bescheid', right: 'resmî karar' }, { left: 'der Einspruch', right: 'itiraz' }, { left: 'der Betreff', right: 'konu' }, { left: 'die Anlage', right: 'ek' }, { left: 'einreichen', right: 'teslim etmek' }] },
            { kind: 'order', promptMd: '„Kanıt olarak bir ekran görüntüsü ekliyorum.“', words: ['Als', 'Beleg', 'lege', 'ich', 'einen', 'Screenshot', 'bei.'], answer: 'Als Beleg lege ich einen Screenshot bei.' },
            { kind: 'mc', promptMd: '🎧 Dinle: İtiraz süresi ne kadar?', audioText: 'Hier steht es: innerhalb von zwei Wochen.', options: ['İki hafta', 'İki gün', 'İki ay'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Ich habe um 9:12 Uhr ein Ticket für zwei Stunden in der Park-App gekauft und bezahlt.', statement: 'Frau Moser hat kein Ticket gekauft.', answer: false, explanation: 'uygulamadan bilet aldı → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir arkadaşına haksız bulduğun bir resmî yazıyı (fatura, ceza, karar) 1 dakika anlat ve ne yapacağını söyle. Sonra aynı durumu resmî dille 3–4 cümleyle özetle (Hiermit …, Aufgrund …, Ich bitte Sie …).',
          modelPhrases: [
            'Ich habe einen Bescheid bekommen, der nicht stimmt. = Doğru olmayan bir karar yazısı aldım.',
            'Ich werde Einspruch erheben, weil ich einen Beleg habe. = İtiraz edeceğim, çünkü elimde bir belge var.',
            'Hiermit erhebe ich Einspruch gegen Ihren Bescheid vom 5. Mai. = 5 Mayıs tarihli kararınıza itiraz ediyorum.',
            'Ich bitte Sie, die Entscheidung noch einmal zu prüfen. = Kararı bir kez daha incelemenizi rica ediyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Haksız bir park cezası ya da yanlış bir fatura için resmî bir itiraz mektubu yaz (10–12 cümle): Betreff, Anrede, "Hiermit …", olayların kısa anlatımı, en az bir aufgrund / bezüglich / innerhalb, rican, Anlagen ve "Mit freundlichen Grüßen".',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Resmî yazı mı, günlük konuşma mı?',
              buckets: ['resmî yazı', 'günlük konuşma'],
              items: [{ text: 'aufgrund des Wetters', bucket: 0 }, { text: 'bezüglich Ihres Schreibens', bucket: 0 }, { text: 'innerhalb einer Woche', bucket: 0 }, { text: 'weil das Wetter schlecht war', bucket: 1 }, { text: 'wegen deiner Nachricht', bucket: 1 }, { text: 'in einer Woche', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Innerhalb eine Woche müssen Sie antworten.',
              wrongIndex: 1,
              fix: 'einer',
              explanation: 'innerhalb + Genitiv: innerhalb einer Woche.',
            },
            {
              kind: 'spot',
              sentence: 'Bezüglich Ihre Anfrage vom 3. Mai möchte ich Folgendes mitteilen.',
              wrongIndex: 1,
              fix: 'Ihrer',
              explanation: 'bezüglich + Genitiv, dişil: Ihrer Anfrage.',
            },
            {
              kind: 'spot',
              sentence: 'Hiermit lege ich Einspruch gegen die Strafe an.',
              wrongIndex: 7,
              fix: 'ein',
              explanation: 'Kalıp: Einspruch einlegen → ich lege … ein.',
            },
            {
              kind: 'speak',
              text: 'Hiermit lege ich Einspruch gegen den Bescheid ein.',
              tr: 'İşbu yazıyla karara itiraz ediyorum.',
            },
            {
              kind: 'speak',
              text: 'Ich bitte Sie, den Fall noch einmal zu prüfen.',
              tr: 'Durumu bir kez daha incelemenizi rica ediyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m10-l3',
      order: 3,
      title: 'Hak ve Yükümlülükler: ist / hat … zu + Infinitiv',
      canDo: 'Kira sözleşmesi ve kurallar gibi resmî metinlerdeki "Die Miete ist … zu zahlen" ve "Der Mieter hat … zu" yapılarını anlayabilir, bir sorunu danışma yerinde anlatıp hakkımı sorabilirim.',
      estMinutes: 15,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Rechte & Pflichten',
          items: [
            { de: 'das Recht', tr: 'hak; hukuk', pron: 'reht', article: 'das', plural: 'die Rechte' },
            { de: 'die Pflicht', tr: 'yükümlülük, görev', pron: 'pfliht', article: 'die', plural: 'die Pflichten' },
            { de: 'der Mieter', tr: 'kiracı', pron: 'miitır', article: 'der', plural: 'die Mieter' },
            { de: 'die Kündigung', tr: 'fesih, işten / evden çıkarma bildirimi', pron: 'kündigung', article: 'die', plural: 'die Kündigungen' },
            { de: 'der Mangel', tr: 'kusur, eksiklik (Mängel = kusurlar)', pron: 'mangıl', article: 'der', plural: 'die Mängel' },
            { de: 'die Mietminderung', tr: 'kira indirimi (kusur nedeniyle)', pron: 'miit-mindırung', article: 'die', plural: 'die Mietminderungen' },
            { de: 'die Beratung', tr: 'danışmanlık', pron: 'bı-raatung', article: 'die', plural: 'die Beratungen' },
            { de: 'die Arbeiterkammer', tr: 'çalışanlar odası (Avusturya, AK)', pron: 'arbaytır-kamır', article: 'die' },
            { de: 'das Gesetz', tr: 'kanun, yasa', pron: 'gı-zets', article: 'das', plural: 'die Gesetze' },
            { de: 'erlaubt', tr: 'izinli, serbest', pron: 'er-laupt' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 sein + zu + Infinitiv · haben + zu + Infinitiv',
          explanationMd:
            'Resmî metinlerde (sözleşme, kurallar, form) sık görülür. **sein + zu + mastar** = *-malı / -abilir* (edilgen anlam): *Die Miete **ist** bis zum Fünften **zu zahlen**.* (= muss gezahlt werden) · *Mängel **sind** sofort **zu melden**.* · *Das Formular **ist** leicht **auszufüllen**.* (= kann ausgefüllt werden). **haben + zu + mastar** = *-mak zorunda* (etken): *Der Mieter **hat** die Wohnung sauber **zu halten**.* (= muss … halten). Ayrılabilen fiillerde **zu ortada**: *aus**zu**füllen, ein**zu**reichen, an**zu**melden*. Günlük konuşmada genelde **müssen** kullanılır; bu yapıları en çok **okurken** tanımak önemli.',
          tables: [
            {
              headers: ['Resmî metin', 'Günlük dil', 'Türkçe'],
              rows: [
                ['Die Miete ist pünktlich zu zahlen.', 'Man muss die Miete pünktlich zahlen.', 'Kira zamanında ödenmeli.'],
                ['Schäden sind sofort zu melden.', 'Schäden muss man sofort melden.', 'Hasarlar hemen bildirilmeli.'],
                ['Der Mieter hat die Hausordnung einzuhalten.', 'Der Mieter muss die Hausordnung einhalten.', 'Kiracı ev kurallarına uymak zorunda.'],
                ['Das ist leicht zu verstehen.', 'Das kann man leicht verstehen.', 'Bu kolay anlaşılır.'],
              ],
            },
          ],
          examples: [
            { de: 'Der Antrag ist bis Ende des Monats online einzureichen.', tr: 'Başvuru ay sonuna kadar internetten yapılmalı.' },
            { de: 'Sie haben uns jede Adressänderung sofort mitzuteilen.', tr: 'Her adres değişikliğini bize hemen bildirmek zorundasınız.' },
            { de: 'Der Mangel ist schriftlich und mit Fotos zu melden.', tr: 'Kusur yazılı olarak ve fotoğraflarla bildirilmeli.' },
          ],
          pitfalls: [
            'Ayrılabilen fiilde zu ortada: auszufüllen, einzureichen (zu ausfüllen ✗).',
            'sein + zu = edilgen (Die Miete ist zu zahlen) · haben + zu = etken (Der Mieter hat zu zahlen).',
            '"ist zu" hem "-malı" hem "-abilir" olabilir; bağlama bak: Das ist nicht zu ändern = Bu değiştirilemez.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kiracı danışma merkezinde',
          register: 'formell',
          lines: [
            { speaker: 'Lorenz', de: 'Guten Tag. Seit zwei Monaten funktioniert die Heizung nicht, und der Vermieter reagiert nicht. Was kann ich tun?', tr: 'İyi günler. İki aydır kalorifer çalışmıyor ve ev sahibi tepki vermiyor. Ne yapabilirim?' },
            { speaker: 'Frau Brunner', de: 'Zuerst ist der Mangel schriftlich zu melden – am besten mit Fotos und einer klaren Frist.', tr: 'Önce kusurun yazılı olarak bildirilmesi gerekiyor — en iyisi fotoğraflarla ve net bir süreyle.' },
            { speaker: 'Lorenz', de: 'Das habe ich schon per E-Mail gemacht. Darf ich die Miete einfach weniger bezahlen?', tr: 'Bunu e-postayla zaten yaptım. Kirayı sadece daha az ödeyebilir miyim?' },
            { speaker: 'Frau Brunner', de: 'Vorsicht. Eine Mietminderung ist in manchen Fällen erlaubt, aber sie ist gut zu begründen. Lassen Sie sich vorher genau beraten.', tr: 'Dikkat. Kira indirimi bazı durumlarda serbest, ama iyi gerekçelendirilmesi gerekir. Önce mutlaka ayrıntılı danışmanlık alın.' },
            { speaker: 'Lorenz', de: 'Und wenn er mir dann die Kündigung schickt?', tr: 'Peki ya sonra bana fesih bildirimi gönderirse?' },
            { speaker: 'Frau Brunner', de: 'Das hängt von Ihrem Vertrag und vom Gesetz ab. Bringen Sie mir bitte den Mietvertrag, dann schauen wir ihn gemeinsam an.', tr: 'Bu sözleşmenize ve kanuna bağlı. Lütfen kira sözleşmesini getirin, birlikte inceleyelim.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Mietvertrag – kurz erklärt',
          textDe:
            'Ein Mietvertrag regelt Rechte und Pflichten auf beiden Seiten. Für Mieterinnen und Mieter gilt zum Beispiel: Die Miete ist pünktlich zu zahlen, meistens bis zum Fünften des Monats. Die Wohnung ist pfleglich zu behandeln, und Schäden sind dem Vermieter sofort zu melden. Wer umbauen möchte, hat vorher um Erlaubnis zu fragen. Aber auch Vermieter haben Pflichten: Bestimmte Reparaturen haben sie selbst zu übernehmen. Wer genau was reparieren muss, steht im Vertrag und im Gesetz – und ist leider nicht immer leicht zu verstehen. Im Zweifel lassen Sie sich bei einer Beratungsstelle helfen, bevor Sie etwas unterschreiben oder die Miete kürzen.',
          textTr:
            'Kira sözleşmesi iki tarafın da hak ve yükümlülüklerini düzenler. Kiracılar için örneğin şu geçerlidir: Kira zamanında ödenmeli, çoğu zaman ayın beşine kadar. Daireye özenle davranılmalı ve hasarlar ev sahibine hemen bildirilmeli. Tadilat yapmak isteyen önce izin istemek zorundadır. Ama ev sahiplerinin de yükümlülükleri var: Belirli tamirleri kendileri üstlenmek zorundalar. Kimin tam olarak neyi tamir etmesi gerektiği sözleşmede ve kanunda yazar — ve maalesef her zaman kolay anlaşılmaz. Şüphe durumunda, bir şey imzalamadan ya da kirayı kısmadan önce bir danışma merkezinden yardım alın.',
          questions: [
            { q: 'Bis wann ist die Miete meistens zu zahlen?', a: 'Bis zum Fünften des Monats.' },
            { q: 'Was soll man im Zweifel tun?', a: 'Sich bei einer Beratungsstelle helfen lassen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Die Miete ist pünktlich zu zahlen.', answer: 'Die Miete ist pünktlich zu zahlen.', tr: 'Kira zamanında ödenmeli.' },
            { kind: 'fill', promptMd: '"Hasarlar hemen bildirilmeli." → Schäden sind sofort ___ melden.', blanks: [{ answer: 'zu' }] },
            { kind: 'fill', promptMd: '"Form internetten doldurulmalı." → Das Formular ist online ___ .', blanks: [{ answer: 'auszufüllen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Eine Mietminderung ist in manchen Fällen ___ .', blanks: [{ answer: 'erlaubt' }], audioText: 'Eine Mietminderung ist in manchen Fällen erlaubt.', hint: 'Kira indirimi bazı durumlarda serbest.' },
            { kind: 'mc', promptMd: '"Der Mieter ___ die Hausordnung einzuhalten."', options: ['hat', 'ist', 'wird'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Das ist leicht zu verstehen." ne demek?', options: ['Bu kolay anlaşılır.', 'Bunu anlamak zorundasın.', 'Bu anlaşılmamalı.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Tadilat yapmak isteyen ne yapmalı?', options: ['Önce izin istemeli', 'Kirayı artırmalı', 'Hemen başlamalı'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Başvuru ay sonuna kadar teslim edilmeli."', answer: 'Der Antrag ist bis Ende des Monats einzureichen', alts: ['Der Antrag ist bis zum Ende des Monats einzureichen', 'Der Antrag muss bis Ende des Monats eingereicht werden'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Recht', right: 'hak' }, { left: 'die Pflicht', right: 'yükümlülük' }, { left: 'der Mangel', right: 'kusur' }, { left: 'die Kündigung', right: 'fesih' }, { left: 'das Gesetz', right: 'kanun' }] },
            { kind: 'order', promptMd: '„Kusur yazılı olarak bildirilmeli.“', words: ['Der', 'Mangel', 'ist', 'schriftlich', 'zu', 'melden.'], answer: 'Der Mangel ist schriftlich zu melden.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Lorenz’in sorunu ne?', audioText: 'Seit zwei Monaten funktioniert die Heizung nicht, und der Vermieter reagiert nicht.', options: ['Kalorifer iki aydır çalışmıyor', 'Kira çok yükseldi', 'Komşu gürültü yapıyor'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Wer umbauen möchte, hat vorher um Erlaubnis zu fragen.', statement: 'Mieter dürfen ohne Erlaubnis umbauen.', answer: false, explanation: 'önce izin istemek zorunda → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Evinde ya da işinde yaşadığın (ya da hayal ettiğin) bir sorunu danışma merkezinde 1–2 dakika anlat: ne oldu, ne zamandır sürüyor, neler yaptın? Sonra haklarını sor. "ist / hat … zu" yapısını içeren en az iki kural cümlesi de söyle.',
          modelPhrases: [
            'Seit drei Wochen tropft das Wasser in der Küche. = Üç haftadır mutfakta su damlıyor.',
            'Ich habe den Mangel schon schriftlich gemeldet. = Kusuru yazılı olarak zaten bildirdim.',
            'Laut Vertrag ist die Miete bis zum Fünften zu zahlen. = Sözleşmeye göre kira ayın beşine kadar ödenmeli.',
            'Welche Rechte habe ich in diesem Fall? = Bu durumda hangi haklarım var?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da danışma yerleri ve resmî yazılar',
          bodyMd:
            'Avusturya’da çalışanlar iş ve tüketici haklarıyla ilgili sorular için **Arbeiterkammer (AK)**’ye danışabilir; kiracılar için kiracı derneği ve şehirlerin konut danışma birimleri gibi **Mieterberatung** yerleri vardır. Bir **Bescheid** ya da **Strafverfügung** aldığınızda yazının sonundaki **Rechtsmittelbelehrung** bölümüne bakın: orada nereye ve **hangi süre içinde** itiraz edebileceğiniz yazar. Süreyi kaçırmamak önemlidir. Bu bölüm dil öğrenimi içindir, hukuki tavsiye değildir — koşullar duruma göre değişir; güncel bilgi için resmî sayfalara (ör. oesterreich.gv.at, arbeiterkammer.at) bakın.',
        },
        {
          type: 'task',
          instruction: 'Ev sahibine bir kusuru bildiren resmî bir e-posta yaz (8–10 cümle): Betreff, sorun (ne zamandır?), daha önce yaptıkların, açık bir süre (Bitte beheben Sie den Mangel bis …), bir "ist … zu" cümlesi ve Anlagen (fotoğraflar).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'sein + zu mu, haben + zu mu?',
              buckets: ['sein + zu (edilgen anlam)', 'haben + zu (etken anlam)'],
              items: [{ text: 'Die Miete ist bis zum 5. zu zahlen.', bucket: 0 }, { text: 'Der Müll ist zu trennen.', bucket: 0 }, { text: 'Das Formular ist zu unterschreiben.', bucket: 0 }, { text: 'Der Mieter hat die Miete pünktlich zu zahlen.', bucket: 1 }, { text: 'Sie haben das Formular zu unterschreiben.', bucket: 1 }, { text: 'Ich habe noch viel zu tun.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Die Miete ist pünktlich zu zahlt.',
              wrongIndex: 5,
              fix: 'zahlen',
              explanation: 'zu + mastar: zu zahlen.',
            },
            {
              kind: 'spot',
              sentence: 'Das Formular ist bis Freitag einzureicht.',
              wrongIndex: 5,
              fix: 'einzureichen',
              explanation: 'Ayrılabilen fiilde zu ortaya girer: einzureichen.',
            },
            {
              kind: 'spot',
              sentence: 'Der Mieter ist die Wohnung sauber zu halten.',
              wrongIndex: 2,
              fix: 'hat',
              explanation: 'Özne işi yapan kişi ve bir nesne var → haben + zu.',
            },
            {
              kind: 'speak',
              text: 'Die Miete ist bis zum Monatsersten zu zahlen.',
              tr: 'Kira ayın birine kadar ödenmelidir.',
            },
            {
              kind: 'speak',
              text: 'Ich habe heute noch viel zu tun.',
              tr: 'Bugün daha yapacak çok işim var.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m10-test',
    title: 'Modül 10 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Ich ___ meine Zeugnisse übersetzen."', options: ['lasse', 'lässt', 'lasst'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Arabamı tamir ettirdim." → Ich habe mein Auto reparieren ___ .', blanks: [{ answer: 'lassen' }] },
      { kind: 'mc', promptMd: '"Sie lässt sich die Haare schneiden." ne demek?', options: ['Saçını kestiriyor.', 'Saçını kendisi kesiyor.', 'Saçını kesmeye izin vermiyor.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"___ eines Fehlers wurde das Ticket nicht angezeigt."', options: ['Aufgrund', 'Obwohl', 'Damit'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"süre içinde" → ___ der Frist', blanks: [{ answer: 'innerhalb' }] },
      { kind: 'mc', promptMd: 'Resmî bir mektuba en uygun giriş hangisi?', options: ['Sehr geehrte Damen und Herren,', 'Hallo Leute,', 'Liebe Grüße,'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Die Miete ___ bis zum Fünften zu zahlen."', options: ['ist', 'hat', 'wird'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Başvuru teslim edilmeli." → Der Antrag ist ___ .', blanks: [{ answer: 'einzureichen' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Ceza kararına itiraz ediyorum." (resmî: Hiermit …)', answer: 'Hiermit erhebe ich Einspruch gegen die Strafverfügung', alts: ['Hiermit lege ich Einspruch gegen die Strafverfügung ein', 'Hiermit erhebe ich gegen die Strafverfügung Einspruch'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'beglaubigen', right: 'onaylamak' }, { left: 'der Beleg', right: 'kanıt belgesi' }, { left: 'die Mietminderung', right: 'kira indirimi' }, { left: 'die Pflicht', right: 'yükümlülük' }] },
      { kind: 'order', promptMd: '„Hasarlar hemen bildirilmeli.“', words: ['Schäden', 'sind', 'sofort', 'zu', 'melden.'], answer: 'Schäden sind sofort zu melden.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Frau Leitner neyi getirmeyi söylüyor?', audioText: 'Bringen Sie bitte unbedingt das Original mit.', options: ['Asıl belgeyi', 'Bir fotoğraf', 'Pasaport kopyasını'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Danışman kira indirimi hakkında ne diyor?', audioText: 'Eine Mietminderung ist in manchen Fällen erlaubt, aber sie ist gut zu begründen.', options: ['Bazı durumlarda serbest ama iyi gerekçelendirilmeli', 'Her zaman yasak', 'Gerekçe gerekmez'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Wer genau was reparieren muss, steht im Vertrag und im Gesetz.', statement: 'Laut Text muss der Mieter immer alles selbst reparieren.', answer: false, explanation: 'sözleşmede ve kanunda yazar; ev sahibinin de yükümlülükleri var → falsch.' },
    ],
  },
};
