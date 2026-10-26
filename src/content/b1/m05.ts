import type { Module } from '@/types/content';

// B1 · Modül 5 — para ve tüketim: Genitiv, wegen/trotz/während (+ Genitiv), n-Deklination.
// Metinler, diyaloglar ve tablolar özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m05: Module = {
  id: 'b1-m05',
  order: 5,
  title: 'Para ve Tüketim',
  titleDe: 'Konsum & Geld',
  goal: 'Ev bütçesini, internetten alışverişi ve bilinçli tüketimi konuşabilir; Genitiv’i, wegen / trotz / während’i ve n-Deklination’ı (den Kunden, des Kollegen) doğru kullanabilirim.',
  icon: 'ShoppingCart',
  lessons: [
    {
      id: 'b1-m05-l1',
      order: 1,
      title: 'Ev Bütçesi: Genitiv',
      canDo: 'Gelir ve giderlerimi anlatabilir, bir ev bütçesi tablosunu okuyabilir ve sahipliği / ilişkiyi Genitiv ile (des Monats, der Familie) ifade edebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Haushaltsbudget',
          items: [
            { de: 'das Einkommen', tr: 'gelir', pron: 'ayn-komın', article: 'das' },
            { de: 'die Einnahmen', tr: 'gelirler, girişler (çoğul)', pron: 'ayn-naamın', article: 'die' },
            { de: 'die Ausgaben', tr: 'harcamalar, giderler (çoğul)', pron: 'aus-gaabın', article: 'die' },
            { de: 'ausgeben', tr: '(para) harcamak', pron: 'aus-geebın' },
            { de: 'das Budget', tr: 'bütçe', pron: 'büt-şee', article: 'das', plural: 'die Budgets' },
            { de: 'das Haushaltsbuch', tr: 'ev bütçesi defteri', pron: 'haus-halts-buuh', article: 'das', plural: 'die Haushaltsbücher' },
            { de: 'die Ersparnisse', tr: 'birikim, tasarruf edilmiş para (çoğul)', pron: 'er-şpaar-nise', article: 'die' },
            { de: 'die Steuer', tr: 'vergi', pron: 'ştoyır', article: 'die', plural: 'die Steuern' },
            { de: 'der Betrag', tr: 'tutar, miktar (para)', pron: 'bı-traak', article: 'der', plural: 'die Beträge' },
            { de: 'die Rate', tr: 'taksit', pron: 'raate', article: 'die', plural: 'die Raten' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Genitiv: des / der + -(e)s',
          explanationMd:
            'Genitiv **"-in, -ın"** ilişkisini (sahiplik, aidiyet) gösterir ve isimden **sonra** gelir: *die Miete **der Wohnung*** (dairenin kirası), *das Ende **des Monats*** (ayın sonu). Eril ve nötr isimler **-s / -es** eki alır (*des Monats, des Geldes*); dişil ve çoğul isimler ek almaz (*der Familie, der Kinder*). Özel isimler kesme işareti olmadan yalnızca **-s** alır: ***Merts** Konto*. Konuşmada sık sık **von + Dativ** de duyulur (*das Auto von meinem Bruder*); yazıda Genitiv daha yaygındır.',
          tables: [
            {
              headers: ['', 'belirli', 'belirsiz / iyelik', 'örnek'],
              rows: [
                ['eril', 'des …(e)s', 'eines / meines …(e)s', 'am Ende des Monats'],
                ['nötr', 'des …(e)s', 'eines / meines …(e)s', 'die Kosten des Abos'],
                ['dişil', 'der', 'einer / meiner', 'die Miete der Wohnung'],
                ['çoğul', 'der', '— / meiner', 'die Wünsche der Kinder'],
              ],
            },
          ],
          examples: [
            { de: 'Am Ende des Monats ist oft kein Geld mehr übrig.', tr: 'Ayın sonunda çoğu zaman para kalmıyor.' },
            { de: 'Die Hälfte meines Einkommens geht für die Miete weg.', tr: 'Gelirimin yarısı kiraya gidiyor.' },
            { de: 'Die Ausgaben der Familie sind im Winter höher.', tr: 'Ailenin giderleri kışın daha yüksek.' },
          ],
          pitfalls: [
            'Eril/nötr isme -s/-es: des Monats, des Geldes (des Monat ✗).',
            'Dişil/çoğul isme ek yok: der Familie (der Families ✗).',
            'Özel isimde kesme işareti yok: Gülbens Fahrrad (Gülben’s ✗).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İki ev arkadaşı ay sonunda bütçeye bakıyor',
          register: 'informell',
          lines: [
            { speaker: 'Gülben', de: 'Schau mal ins Haushaltsbuch: Am Ende des Monats bleiben nur noch 80 Euro.', tr: 'Ev bütçesi defterine bir bak: ayın sonunda yalnızca 80 Euro kalıyor.' },
            { speaker: 'Emma', de: 'Wo geht denn das ganze Geld hin? Die Miete der Wohnung ist doch gleich geblieben.', tr: 'Bütün para nereye gidiyor? Dairenin kirası aynı kaldı ki.' },
            { speaker: 'Gülben', de: 'Ja, aber die Kosten des Autos sind gestiegen – Versicherung, Benzin und die Rate.', tr: 'Evet ama arabanın masrafları arttı — sigorta, benzin ve taksit.' },
            { speaker: 'Emma', de: 'Und wir geben zu viel für Essen aus, besonders am Wochenende.', tr: 'Bir de yemeğe çok para harcıyoruz, özellikle hafta sonları.' },
            { speaker: 'Gülben', de: 'Dann machen wir ein festes Budget: Ein Teil unseres Einkommens geht jeden Monat direkt auf das Sparkonto.', tr: 'O zaman sabit bir bütçe yapalım: gelirimizin bir kısmı her ay doğrudan birikim hesabına gitsin.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: So behalte ich den Überblick',
          textDe:
            'Seit einem Jahr führe ich ein Haushaltsbuch. Am Anfang jedes Monats schreibe ich alle Einnahmen auf: mein Gehalt und das Kindergeld. Dann notiere ich die festen Ausgaben: die Miete der Wohnung, den Strom, die Rate des Kredits und die Versicherungen. Was übrig bleibt, teile ich auf: ein Teil für Lebensmittel, ein Teil für Freizeit und ein fester Betrag für unsere Ersparnisse. Am Ende des Monats vergleiche ich meine Pläne mit den echten Ausgaben. Das Ergebnis der ersten Monate war überraschend: Kleine Dinge wie Kaffee unterwegs kosteten mich fast 60 Euro im Monat.',
          textTr:
            'Bir yıldır ev bütçesi defteri tutuyorum. Her ayın başında bütün gelirleri yazıyorum: maaşım ve çocuk parası. Sonra sabit giderleri not ediyorum: dairenin kirası, elektrik, kredinin taksiti ve sigortalar. Kalanı paylaştırıyorum: bir kısmı yiyecek için, bir kısmı boş zaman için ve sabit bir tutar birikimlerimiz için. Ayın sonunda planlarımı gerçek harcamalarla karşılaştırıyorum. İlk ayların sonucu şaşırtıcıydı: yolda kahve gibi küçük şeyler bana ayda neredeyse 60 Euro’ya mal oluyordu.',
          questions: [
            { q: 'Welche festen Ausgaben nennt die Person?', a: 'Die Miete der Wohnung, den Strom, die Rate des Kredits und die Versicherungen.' },
            { q: 'Was war das überraschende Ergebnis?', a: 'Kaffee unterwegs kostete fast 60 Euro im Monat.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Am Ende des Monats ist oft kein Geld mehr übrig.', answer: 'Am Ende des Monats ist oft kein Geld mehr übrig.', tr: 'Ayın sonunda çoğu zaman para kalmıyor.' },
            { kind: 'fill', promptMd: '"dairenin kirası" → die Miete ___ Wohnung', blanks: [{ answer: 'der' }] },
            { kind: 'fill', promptMd: '"arabanın masrafları" → die Kosten ___ Autos', blanks: [{ answer: 'des' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die Hälfte meines ___ geht für die Miete weg.', blanks: [{ answer: 'Einkommens' }], audioText: 'Die Hälfte meines Einkommens geht für die Miete weg.', hint: 'Gelirimin yarısı kiraya gidiyor.' },
            { kind: 'mc', promptMd: '"das Ende ___ Jahres"', options: ['des', 'der', 'dem'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Ayın sonunda kişi ne yapıyor?', options: ['Planları gerçek harcamalarla karşılaştırıyor', 'Bütün parayı harcıyor', 'Bankaya kredi başvurusu yapıyor'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ailenin giderleri kışın daha yüksek."', answer: 'Die Ausgaben der Familie sind im Winter höher', alts: ['Im Winter sind die Ausgaben der Familie höher'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Einkommen', right: 'gelir' }, { left: 'die Ausgaben', right: 'giderler' }, { left: 'die Steuer', right: 'vergi' }, { left: 'die Rate', right: 'taksit' }, { left: 'der Betrag', right: 'tutar' }] },
            { kind: 'order', promptMd: '„Gelirimizin bir kısmı birikim hesabına gidiyor.“', words: ['Ein', 'Teil', 'unseres', 'Einkommens', 'geht', 'auf', 'das', 'Sparkonto.'], answer: 'Ein Teil unseres Einkommens geht auf das Sparkonto.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Neyin masrafları arttı?', audioText: 'Die Kosten des Autos sind gestiegen – Versicherung, Benzin und die Rate.', options: ['Arabanın', 'Dairenin', 'Tatilin'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Am Anfang jedes Monats schreibe ich alle Einnahmen auf: mein Gehalt und das Kindergeld.', statement: 'Die Person notiert ihre Einnahmen erst am Ende des Monats.', answer: false, explanation: 'ayın başında yazıyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Aylık bütçeni (gerçek ya da hayalî) 1 dakika anlat: gelirin hangi kısmı nereye gidiyor? En az üç Genitiv kullan (die Miete der Wohnung, das Ende des Monats, ein Teil meines Einkommens …).',
          modelPhrases: [
            'Ein Drittel meines Einkommens geht für die Miete weg. = Gelirimin üçte biri kiraya gidiyor.',
            'Die Kosten des Handys sind zu hoch. = Telefonun masrafları çok yüksek.',
            'Am Ende des Monats spare ich einen festen Betrag. = Ayın sonunda sabit bir tutar biriktiriyorum.',
            'Die Wünsche der Kinder sind teuer! = Çocukların istekleri pahalı!',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir aylık basit bir bütçe tablosu yaz (Einnahmen / feste Ausgaben / variable Ausgaben / Ersparnisse) ve altına 5 cümlelik bir değerlendirme ekle; en az üç Genitiv kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Genitiv: des mi, der mi?',
              buckets: ['des …(e)s', 'der'],
              items: [{ text: 'das Ende ___ Monats', bucket: 0 }, { text: 'der Wert ___ Geldes', bucket: 0 }, { text: 'die Dauer ___ Vertrags', bucket: 0 }, { text: 'die Miete ___ Wohnung', bucket: 1 }, { text: 'das Einkommen ___ Familie', bucket: 1 }, { text: 'die Höhe ___ Kosten', bucket: 1 }],
              explanation: 'Eril / nötr → des + -(e)s; dişil ve çoğul → der.',
            },
            {
              kind: 'spot',
              sentence: 'Am Ende des Monat habe ich kein Geld mehr.',
              wrongIndex: 3,
              fix: 'Monats',
              explanation: 'Eril Genitiv -s alır: des Monats.',
            },
            {
              kind: 'spot',
              sentence: 'Die Miete des Wohnung ist zu hoch.',
              wrongIndex: 2,
              fix: 'der',
              explanation: 'die Wohnung → Genitiv der Wohnung.',
            },
            {
              kind: 'spot',
              sentence: 'Die Kosten des Vertrag sind zu hoch.',
              wrongIndex: 3,
              fix: 'Vertrags',
              explanation: 'Eril Genitiv -s alır: des Vertrags.',
            },
            {
              kind: 'speak',
              text: 'Am Ende des Monats bleibt wenig Geld übrig.',
              tr: 'Ay sonunda geriye az para kalıyor.',
            },
            {
              kind: 'speak',
              text: 'Wie hoch ist die Miete der Wohnung?',
              tr: 'Dairenin kirası ne kadar?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m05-l2',
      order: 2,
      title: 'İnternetten Alışveriş: wegen, trotz, während',
      canDo: 'Bir sipariş ve teslimat sorununu anlatabilir, sebep ve zıtlığı wegen / trotz, zamanı während ile (+ Genitiv) ifade edebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Online einkaufen',
          items: [
            { de: 'die Bestellung', tr: 'sipariş', pron: 'bı-ştelung', article: 'die', plural: 'die Bestellungen' },
            { de: 'die Lieferung', tr: 'teslimat', pron: 'liiferung', article: 'die', plural: 'die Lieferungen' },
            { de: 'die Versandkosten', tr: 'kargo ücreti (çoğul)', pron: 'fer-zant-kostın', article: 'die' },
            { de: 'der Händler', tr: 'satıcı, tüccar (erkek)', pron: 'hendlır', article: 'der', plural: 'die Händler' },
            { de: 'die Bewertung', tr: 'değerlendirme, yorum (puan)', pron: 'bı-veertung', article: 'die', plural: 'die Bewertungen' },
            { de: 'vergleichen', tr: 'karşılaştırmak', pron: 'fer-glayhın' },
            { de: 'die Rückgabe', tr: 'iade', pron: 'rük-gaabe', article: 'die' },
            { de: 'der Umtausch', tr: 'değişim (ürünü değiştirme)', pron: 'um-tauş', article: 'der' },
            { de: 'die Quittung', tr: 'makbuz, fiş', pron: 'kvitung', article: 'die', plural: 'die Quittungen' },
            { de: 'die Gewährleistung', tr: 'yasal ayıp sorumluluğu (yasal garanti)', pron: 'ge-veer-laystung', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 wegen, trotz, während + Genitiv',
          explanationMd:
            '**wegen** = sebep ("-den dolayı"): ***wegen des Streiks*** · **trotz** = zıtlık ("-e rağmen"): ***trotz der hohen Preise*** · **während** = zaman ("sırasında"): ***während der Arbeit***. Yazıda Genitiv’le kullanılır; günlük konuşmada **Dativ** de çok duyulur (*wegen dem Wetter*). Bağlaçla karşılaştır: **weil** / **obwohl** yan cümle kurar (fiil sonda), **wegen** / **trotz** yalnızca bir isim grubu alır: *Weil es geregnet hat, … = Wegen des Regens, …*',
          tables: [
            {
              headers: ['Edat + isim', 'Bağlaç + yan cümle'],
              rows: [
                ['Wegen des Feiertags kommt das Paket später.', 'Weil Feiertag ist, kommt das Paket später.'],
                ['Trotz der guten Bewertungen war die Qualität schlecht.', 'Obwohl die Bewertungen gut waren, war die Qualität schlecht.'],
                ['Während der Lieferung ist der Karton kaputtgegangen.', 'Während das Paket geliefert wurde, …'],
              ],
            },
          ],
          examples: [
            { de: 'Wegen eines Fehlers im System wurde die Bestellung storniert.', tr: 'Sistemdeki bir hata yüzünden sipariş iptal edildi.' },
            { de: 'Trotz der Versandkosten war das Angebot günstig.', tr: 'Kargo ücretine rağmen teklif ucuzdu.' },
            { de: 'Während des Ausverkaufs gibt es bis zu 50 Prozent Rabatt.', tr: 'İndirim döneminde yüzde 50’ye varan indirim var.' },
          ],
          pitfalls: [
            'wegen/trotz sonrasında fiil yok: wegen des Regens (wegen es regnet ✗ → weil es regnet).',
            'Eril/nötr isimde -s unutma: wegen des Streiks, trotz des Wetters.',
            'während hem edat (+ Genitiv) hem bağlaç (+ yan cümle) olabilir.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Müşteri hizmetlerini aramak',
          register: 'formell',
          lines: [
            { speaker: 'Mitarbeiter', de: 'Kundenservice, Sie sprechen mit Herrn Brandl. Wie kann ich helfen?', tr: 'Müşteri hizmetleri, Herr Brandl ile konuşuyorsunuz. Nasıl yardımcı olabilirim?' },
            { speaker: 'Vroni', de: 'Grüß Gott. Ich warte seit zehn Tagen auf meine Bestellung. Laut Website sollte die Lieferung nach drei Tagen da sein.', tr: 'İyi günler. On gündür siparişimi bekliyorum. Web sitesine göre teslimat üç günde gelmeliydi.' },
            { speaker: 'Mitarbeiter', de: 'Das tut mir leid. Wegen des Streiks bei der Post gibt es gerade Verspätungen.', tr: 'Üzgünüm. Postadaki grev yüzünden şu an gecikmeler var.' },
            { speaker: 'Vroni', de: 'Verstehe. Aber trotz der Verspätung musste ich die vollen Versandkosten zahlen.', tr: 'Anlıyorum. Ama gecikmeye rağmen kargo ücretinin tamamını ödemek zorunda kaldım.' },
            { speaker: 'Mitarbeiter', de: 'Da haben Sie recht. Ich schreibe Ihnen die Versandkosten gut, und Sie bekommen einen Gutschein über zehn Euro.', tr: 'Haklısınız. Kargo ücretini hesabınıza iade ediyorum ve on Euro’luk bir hediye çeki alıyorsunuz.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Bewertung im Onlineshop',
          textDe:
            'Zwei von fünf Sternen. Ich habe diesen Wasserkocher wegen der vielen guten Bewertungen gekauft. Die Lieferung war schnell, aber trotz der sicheren Verpackung hatte das Gerät einen Riss. Während des ersten Kochens lief Wasser auf den Tisch. Der Händler hat sofort reagiert: Die Rückgabe war kostenlos, und ich konnte zwischen Umtausch und Geld zurück wählen. Ich habe das Geld genommen. Fazit: Der Service ist gut, die Qualität leider nicht. Tipp: Vergleichen Sie vor dem Kauf die Bewertungen mehrerer Shops und heben Sie immer die Quittung auf.',
          textTr:
            'Beş yıldızdan iki. Bu su ısıtıcısını çok sayıda iyi yorum yüzünden aldım. Teslimat hızlıydı ama sağlam ambalaja rağmen cihazda bir çatlak vardı. İlk kaynatma sırasında masaya su aktı. Satıcı hemen tepki verdi: iade ücretsizdi ve değişim ile para iadesi arasında seçim yapabildim. Parayı aldım. Sonuç: hizmet iyi, kalite ne yazık ki değil. İpucu: Satın almadan önce birkaç mağazanın yorumlarını karşılaştırın ve fişi her zaman saklayın.',
          questions: [
            { q: 'Warum hat die Person den Wasserkocher gekauft?', a: 'Wegen der vielen guten Bewertungen.' },
            { q: 'Was ist während des ersten Kochens passiert?', a: 'Es lief Wasser auf den Tisch.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Trotz der Versandkosten war das Angebot günstig.', answer: 'Trotz der Versandkosten war das Angebot günstig.', tr: 'Kargo ücretine rağmen teklif ucuzdu.' },
            { kind: 'fill', promptMd: '"Grev yüzünden" → ___ des Streiks', blanks: [{ answer: 'wegen', alts: ['Wegen'] }] },
            { kind: 'fill', promptMd: '"İş sırasında" → während ___ Arbeit', blanks: [{ answer: 'der' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Während des ___ gibt es bis zu 50 Prozent Rabatt.', blanks: [{ answer: 'Ausverkaufs' }], audioText: 'Während des Ausverkaufs gibt es bis zu fünfzig Prozent Rabatt.', hint: 'İndirim döneminde yüzde 50’ye varan indirim var.' },
            { kind: 'mc', promptMd: '"___ es geregnet hat, kam das Paket zu spät." (yan cümle)', options: ['Weil', 'Wegen', 'Trotz'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Yorum) Kişi sonunda ne seçti?', options: ['Para iadesini', 'Değişimi', 'Hediye çekini'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"İyi yorumlara rağmen kalite kötüydü."', answer: 'Trotz der guten Bewertungen war die Qualität schlecht', alts: ['Trotz der guten Bewertungen war die Qualität nicht gut'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Bestellung', right: 'sipariş' }, { left: 'die Lieferung', right: 'teslimat' }, { left: 'die Rückgabe', right: 'iade' }, { left: 'die Quittung', right: 'fiş' }, { left: 'vergleichen', right: 'karşılaştırmak' }] },
            { kind: 'order', promptMd: '„Sistemdeki bir hata yüzünden sipariş iptal edildi.“', words: ['Wegen', 'eines', 'Fehlers', 'im', 'System', 'wurde', 'die', 'Bestellung', 'storniert.'], answer: 'Wegen eines Fehlers im System wurde die Bestellung storniert.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Neden gecikme var?', audioText: 'Wegen des Streiks bei der Post gibt es gerade Verspätungen.', options: ['Postadaki grev yüzünden', 'Kötü hava yüzünden', 'Satıcının hatası yüzünden'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Der Händler hat sofort reagiert: Die Rückgabe war kostenlos.', statement: 'Die Person musste für die Rückgabe bezahlen.', answer: false, explanation: 'iade ücretsizdi → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Kötü giden bir alışverişi (internetten ya da mağazadan) 1–2 dakika anlat: neden aldın, ne oldu, satıcı ne yaptı? wegen, trotz ve während’i en az birer kez kullan.',
          modelPhrases: [
            'Wegen des guten Preises habe ich sofort bestellt. = İyi fiyat yüzünden hemen sipariş verdim.',
            'Trotz der Expresslieferung kam das Paket eine Woche zu spät. = Ekspres teslimata rağmen paket bir hafta geç geldi.',
            'Während des Telefonats war die Mitarbeiterin sehr freundlich. = Telefon görüşmesi sırasında çalışan çok nazikti.',
            'Ich möchte das Gerät zurückgeben, nicht umtauschen. = Cihazı değiştirmek değil, iade etmek istiyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir internet mağazası için kısa bir ürün yorumu yaz (6–8 cümle): kaç yıldız, neden aldın, teslimat ve kalite nasıldı, satıcı nasıl davrandı, ipucun ne? wegen, trotz ve während kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Hangi anlam?',
              buckets: ['sebep (wegen)', 'zıtlık (trotz)', 'zaman (während)'],
              items: [{ text: 'wegen des Streiks', bucket: 0 }, { text: 'wegen des schlechten Wetters', bucket: 0 }, { text: 'trotz der hohen Preise', bucket: 1 }, { text: 'trotz des Regens', bucket: 1 }, { text: 'während der Arbeit', bucket: 2 }, { text: 'während des Urlaubs', bucket: 2 }],
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Grev yüzünden paket geç geldi.“',
              sentence: 'Trotz des Streiks kam das Paket zu spät.',
              wrongIndex: 0,
              fix: 'Wegen',
              explanation: 'Sebep: wegen.',
            },
            {
              kind: 'spot',
              sentence: 'Obwohl der hohen Preise kaufen viele Leute online.',
              wrongIndex: 0,
              fix: 'Trotz',
              explanation: 'İsimle (Genitiv) zıtlık: trotz; obwohl yan cümle başlatır.',
            },
            {
              kind: 'spot',
              sentence: 'Während des Urlaub habe ich viel Geld ausgegeben.',
              wrongIndex: 2,
              fix: 'Urlaubs',
              explanation: 'Eril Genitiv: des Urlaubs.',
            },
            {
              kind: 'speak',
              text: 'Wegen des Streiks kam das Paket zu spät.',
              tr: 'Grev yüzünden paket geç geldi.',
            },
            {
              kind: 'speak',
              text: 'Trotz der hohen Preise kaufe ich dort ein.',
              tr: 'Yüksek fiyatlara rağmen orada alışveriş yapıyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m05-l3',
      order: 3,
      title: 'Bilinçli Tüketim: n-Deklination',
      canDo: 'Sürdürülebilir alışveriş ve abonelikler hakkında konuşabilir; zayıf eril isimleri (der Kunde → den Kunden, der Kollege → dem Kollegen) doğru çekebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Bewusst konsumieren',
          items: [
            { de: 'der Konsum', tr: 'tüketim', pron: 'kon-zuum', article: 'der' },
            { de: 'nachhaltig', tr: 'sürdürülebilir', pron: 'naah-haltih' },
            { de: 'der Verbraucher', tr: 'tüketici (erkek)', pron: 'fer-brauhır', article: 'der', plural: 'die Verbraucher' },
            { de: 'die Verbraucherin', tr: 'tüketici (kadın)', pron: 'fer-brauhırin', article: 'die', plural: 'die Verbraucherinnen' },
            { de: 'der Flohmarkt', tr: 'bit pazarı', pron: 'floo-markt', article: 'der', plural: 'die Flohmärkte' },
            { de: 'gebraucht', tr: 'ikinci el, kullanılmış', pron: 'ge-brauht' },
            { de: 'der Gutschein', tr: 'hediye çeki, kupon', pron: 'guut-şayn', article: 'der', plural: 'die Gutscheine' },
            { de: 'das Abo', tr: 'abonelik (kısa: das Abonnement)', pron: 'abo', article: 'das', plural: 'die Abos' },
            { de: 'die Kündigungsfrist', tr: 'fesih süresi (ihbar süresi)', pron: 'kündigungs-frist', article: 'die' },
            { de: 'die Marke', tr: 'marka', pron: 'marke', article: 'die', plural: 'die Marken' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 n-Deklination: der Kunde → den Kunden',
          explanationMd:
            'Bazı **eril** isimler Nominativ dışındaki **tüm hâllerde -(e)n** alır. Çoğu **kişi ve hayvan** adıdır: **-e** ile bitenler (*der Kunde, der Kollege, der Junge, der Experte, der Löwe*), **-ist / -ent / -ant / -at** ile biten yabancı kökenliler (*der Tourist, der Student, der Praktikant, der Automat*) ve birkaç tek heceli isim (*der Mensch, der Herr, der Nachbar, der Bär*). Özel durum: *der Name → des Namens, der Gedanke → des Gedankens* (-ns).',
          tables: [
            {
              headers: ['Hâl', 'Tekil', 'Çoğul'],
              rows: [
                ['Nominativ', 'der Kunde', 'die Kunden'],
                ['Akkusativ', 'den Kunden', 'die Kunden'],
                ['Dativ', 'dem Kunden', 'den Kunden'],
                ['Genitiv', 'des Kunden', 'der Kunden'],
                ['(Herr)', 'der Herr / den, dem, des Herrn', 'die Herren'],
              ],
            },
          ],
          examples: [
            { de: 'Der Verkäufer hat dem Kunden einen Gutschein gegeben.', tr: 'Satıcı müşteriye bir hediye çeki verdi.' },
            { de: 'Ich habe meinen Kollegen auf dem Flohmarkt getroffen.', tr: 'İş arkadaşımla bit pazarında karşılaştım.' },
            { de: 'Die Meinung des Experten war eindeutig: lieber reparieren als neu kaufen.', tr: 'Uzmanın görüşü açıktı: yenisini almak yerine tamir ettirmek daha iyi.' },
          ],
          pitfalls: [
            'Akkusativ’de de -n: Ich frage den Kollegen (den Kollege ✗).',
            'Dişil biçim normal çekilir: die Kundin, der Kundin.',
            'Herr: tekilde -n, çoğulda -en: Sehr geehrter Herr Pichler / Sehr geehrte Herren.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İş arkadaşlarıyla tasarruf ve ikinci el',
          register: 'informell',
          lines: [
            { speaker: 'Theres', de: 'Seppi, wo hast du die tolle Jacke her? Die ist bestimmt von einer teuren Marke.', tr: 'Seppi, o harika ceketi nereden buldun? Kesin pahalı bir markadır.' },
            { speaker: 'Seppi', de: 'Vom Flohmarkt, gebraucht, nur 15 Euro! Ein Student hat sie verkauft, und ich habe den Studenten sogar noch runtergehandelt.', tr: 'Bit pazarından, ikinci el, sadece 15 Euro! Bir öğrenci satıyordu ve öğrenciyle pazarlık yapıp fiyatı daha da düşürdüm.' },
            { speaker: 'Theres', de: 'Nicht schlecht. Ich versuche gerade, nachhaltiger zu leben – weniger Konsum, mehr reparieren.', tr: 'Fena değil. Ben de şu sıralar daha sürdürülebilir yaşamaya çalışıyorum — daha az tüketim, daha çok tamir.' },
            { speaker: 'Seppi', de: 'Und ich habe drei Abos gekündigt, die ich kaum genutzt habe. Bei einem war die Kündigungsfrist aber drei Monate.', tr: 'Ben de neredeyse hiç kullanmadığım üç aboneliği iptal ettim. Ama birinde fesih süresi üç aydı.' },
            { speaker: 'Theres', de: 'Typisch! Frag doch mal unseren Kollegen Leonhard, der kennt sich mit Verträgen aus.', tr: 'Tipik! İş arkadaşımız Leonhard’a sor bir, o sözleşmelerden anlar.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Reparieren statt wegwerfen',
          textDe:
            'Jeden ersten Samstag im Monat öffnet in unserem Bezirk ein Reparaturcafé. Freiwillige helfen den Besucherinnen und Besuchern, kaputte Toaster, Lampen oder Kleidung selbst zu reparieren. „Viele Menschen werfen Geräte weg, nur weil ein kleines Teil fehlt“, erklärt ein Experte für Elektrogeräte, der seit Jahren mitmacht. Für den Verbraucher ist das nicht nur gut für die Umwelt, sondern spart auch Geld. Ein Besucher, ein junger Praktikant, hat heute seinen alten Laptop mitgebracht. Mit Hilfe des Experten läuft er nach einer Stunde wieder. Der Eintritt ist frei, eine kleine Spende ist willkommen.',
          textTr:
            'Bölgemizde her ayın ilk cumartesi günü bir tamir kafesi açılıyor. Gönüllüler, ziyaretçilerin bozuk ekmek kızartma makinelerini, lambaları ya da kıyafetleri kendilerinin tamir etmesine yardım ediyor. Yıllardır katılan bir elektrikli cihaz uzmanı, "Birçok insan sadece küçük bir parça eksik diye cihazları atıyor," diye açıklıyor. Tüketici için bu sadece çevre için iyi değil, para da kazandırıyor. Ziyaretçilerden genç bir stajyer bugün eski dizüstü bilgisayarını getirmiş. Uzmanın yardımıyla bilgisayar bir saat sonra yeniden çalışıyor. Giriş ücretsiz, küçük bir bağış memnuniyetle karşılanıyor.',
          questions: [
            { q: 'Wann öffnet das Reparaturcafé?', a: 'Jeden ersten Samstag im Monat.' },
            { q: 'Was hat der Praktikant mitgebracht?', a: 'Seinen alten Laptop.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Der Verkäufer hat dem Kunden einen Gutschein gegeben.', answer: 'Der Verkäufer hat dem Kunden einen Gutschein gegeben.', tr: 'Satıcı müşteriye bir hediye çeki verdi.' },
            { kind: 'fill', promptMd: '"İş arkadaşımı soruyorum." → Ich frage meinen ___ . (Kollege)', blanks: [{ answer: 'Kollegen' }] },
            { kind: 'fill', promptMd: '"uzmanın görüşü" → die Meinung des ___ (Experte)', blanks: [{ answer: 'Experten' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich habe drei Abos gekündigt, die ich kaum ___ habe.', blanks: [{ answer: 'genutzt' }], audioText: 'Ich habe drei Abos gekündigt, die ich kaum genutzt habe.', hint: 'Neredeyse hiç kullanmadığım üç aboneliği iptal ettim.' },
            { kind: 'mc', promptMd: '"Kennst du ___ Nachbarn?" (Akkusativ, tekil)', options: ['den', 'der', 'dem'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Tamir kafesine giriş nasıl?', options: ['Ücretsiz, bağış memnuniyetle', '10 Euro', 'Yalnızca üyelere açık'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"İş arkadaşımla bit pazarında karşılaştım."', answer: 'Ich habe meinen Kollegen auf dem Flohmarkt getroffen', alts: ['Ich traf meinen Kollegen auf dem Flohmarkt', 'Auf dem Flohmarkt habe ich meinen Kollegen getroffen', 'Ich habe meine Kollegin auf dem Flohmarkt getroffen', 'Ich traf meine Kollegin auf dem Flohmarkt', 'Auf dem Flohmarkt habe ich meine Kollegin getroffen', 'Auf dem Flohmarkt traf ich meinen Kollegen', 'Auf dem Flohmarkt traf ich meine Kollegin'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'nachhaltig', right: 'sürdürülebilir' }, { left: 'gebraucht', right: 'ikinci el' }, { left: 'der Flohmarkt', right: 'bit pazarı' }, { left: 'der Gutschein', right: 'hediye çeki' }, { left: 'die Kündigungsfrist', right: 'fesih süresi' }] },
            { kind: 'order', promptMd: '„Uzmanın yardımıyla bilgisayar yeniden çalışıyor.“', words: ['Mit', 'Hilfe', 'des', 'Experten', 'läuft', 'der', 'Laptop', 'wieder.'], answer: 'Mit Hilfe des Experten läuft der Laptop wieder.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Ceket ne kadardı?', audioText: 'Vom Flohmarkt, gebraucht, nur fünfzehn Euro!', options: ['15 Euro', '50 Euro', '150 Euro'], correctIndex: 0 },
            { kind: 'tf', textDe: '„Viele Menschen werfen Geräte weg, nur weil ein kleines Teil fehlt“, erklärt ein Experte.', statement: 'Laut dem Experten werfen viele Menschen Geräte wegen kleiner Probleme weg.', answer: true, explanation: 'küçük bir parça eksik diye atıyorlar → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Tüketim alışkanlıklarını 1–2 dakika anlat: neye para harcamaya değer, neye değmez? İkinci el, tamir ya da abonelikler hakkında ne düşünüyorsun? En az iki n-Deklination ismi kullan (den Kunden, dem Kollegen, des Experten …).',
          modelPhrases: [
            'Ich kaufe Kleidung oft gebraucht – das ist günstiger und nachhaltiger. = Kıyafeti çoğu zaman ikinci el alıyorum — daha ucuz ve daha sürdürülebilir.',
            'Bevor ich etwas wegwerfe, frage ich meinen Nachbarn, ob er es reparieren kann. = Bir şeyi atmadan önce komşuma tamir edip edemeyeceğini soruyorum.',
            'Ich habe ein Abo gekündigt, weil ich es kaum genutzt habe. = Neredeyse hiç kullanmadığım için bir aboneliği iptal ettim.',
            'Der Rat des Experten war: lieber Qualität als Menge. = Uzmanın tavsiyesi şuydu: miktardan çok kalite.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da para ve tüketici hakları',
          bodyMd:
            'Avusturya’da ATM’ye günlük dilde **Bankomat**, banka kartına **Bankomatkarte** denir; kasadaki görevliye de *Kassier / Kassierin* (DE: *Kassierer*). Yeni bir ürün kusurluysa satıcının yasal sorumluluğu (**Gewährleistung**) vardır; AB’de bu süre yeni ürünlerde en az iki yıldır. **Garantie** ise üreticinin gönüllü verdiği ek bir sözdür. Abonelik ve sözleşmelerde **Kündigungsfrist**’e dikkat et. Tüketici sorularında **Arbeiterkammer (AK)** ve **Verein für Konsumenteninformation (VKI)** bilgi verir. Ayrıntılar ve süreler duruma göre değişebilir — **resmî sayfaları kontrol et**.',
        },
        {
          type: 'task',
          instruction: 'Bir arkadaşına e-posta yaz (8–10 cümle): bir aboneliği iptal etmek ya da kusurlu bir ürünü iade etmek istiyorsun; ne oldu, ne yaptın, satıcı / şirket ne dedi? Genitiv, wegen / trotz ve en az bir n-Deklination ismi kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'n-Deklination mı?',
              buckets: ['-(e)n alır', 'normal'],
              items: [{ text: 'der Kunde', bucket: 0 }, { text: 'der Kollege', bucket: 0 }, { text: 'der Student', bucket: 0 }, { text: 'der Tourist', bucket: 0 }, { text: 'der Lehrer', bucket: 1 }, { text: 'der Verkäufer', bucket: 1 }, { text: 'der Freund', bucket: 1 }],
              explanation: '-e ile biten kişiler ve -ist / -ent / -ant ile bitenler -(e)n alır.',
            },
            {
              kind: 'spot',
              sentence: 'Ich habe dem Kunde eine E-Mail geschrieben.',
              wrongIndex: 3,
              fix: 'Kunden',
              explanation: 'n-Deklination: dem Kunden.',
            },
            {
              kind: 'spot',
              sentence: 'Kennst du den neuen Kollege?',
              wrongIndex: 4,
              fix: 'Kollegen',
              explanation: 'n-Deklination: den Kollegen.',
            },
            {
              kind: 'spot',
              sentence: 'Wir haben einem Tourist den Weg gezeigt.',
              wrongIndex: 3,
              fix: 'Touristen',
              explanation: 'n-Deklination: einem Touristen.',
            },
            {
              kind: 'speak',
              text: 'Ich habe dem Kunden eine Rechnung geschickt.',
              tr: 'Müşteriye bir fatura gönderdim.',
            },
            {
              kind: 'speak',
              text: 'Kennst du den neuen Kollegen?',
              tr: 'Yeni iş arkadaşını tanıyor musun?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m05-test',
    title: 'Modül 5 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"am Ende ___ Monats"', options: ['des', 'der', 'dem'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"ailenin giderleri" → die Ausgaben ___ Familie', blanks: [{ answer: 'der' }] },
      { kind: 'mc', promptMd: '"die Kosten des ___"', options: ['Autos', 'Auto', 'Auten'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"___ des Regens kam das Paket später." (sebep)', options: ['Wegen', 'Trotz', 'Weil'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Yüksek fiyatlara rağmen" → ___ der hohen Preise', blanks: [{ answer: 'trotz', alts: ['Trotz'] }] },
      { kind: 'mc', promptMd: '"___ die Bewertungen gut waren, war die Qualität schlecht." (yan cümle)', options: ['Obwohl', 'Trotz', 'Wegen'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Müşteriye yardım ettim." → Ich habe dem ___ geholfen. (Kunde)', blanks: [{ answer: 'Kunden' }] },
      { kind: 'mc', promptMd: '"Ich kenne ___ ." (der Student, Akkusativ)', options: ['den Studenten', 'den Student', 'der Studenten'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Gelirimin yarısı kiraya gidiyor."', answer: 'Die Hälfte meines Einkommens geht für die Miete weg', alts: ['Die Hälfte meines Einkommens geht für die Miete', 'Die Hälfte meines Einkommens ist für die Miete'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Bestellung', right: 'sipariş' }, { left: 'das Einkommen', right: 'gelir' }, { left: 'gebraucht', right: 'ikinci el' }, { left: 'die Rückgabe', right: 'iade' }] },
      { kind: 'order', promptMd: '„Grev yüzünden şu an gecikmeler var.“', words: ['Wegen', 'des', 'Streiks', 'gibt', 'es', 'gerade', 'Verspätungen.'], answer: 'Wegen des Streiks gibt es gerade Verspätungen.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Müşteri ne alıyor?', audioText: 'Ich schreibe Ihnen die Versandkosten gut, und Sie bekommen einen Gutschein über zehn Euro.', options: ['Kargo ücretinin iadesi ve 10 Euro’luk çek', 'Yeni bir ürün', 'Hiçbir şey'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Kişi ayda kahveye ne kadar harcıyordu?', audioText: 'Kleine Dinge wie Kaffee unterwegs kosteten mich fast sechzig Euro im Monat.', options: ['Neredeyse 60 Euro', 'Yaklaşık 16 Euro', '600 Euro'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Bei einem Abo war die Kündigungsfrist drei Monate.', statement: 'Alle Abos konnte man sofort kündigen.', answer: false, explanation: 'birinde fesih süresi üç aydı → falsch.' },
    ],
  },
};
