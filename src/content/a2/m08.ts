import type { Module } from '@/types/content';

// A2 · Modül 8 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında (+ Vignette/Klimaticket gibi Avusturya terimleri); cümleler özgün.
export const a2m08: Module = {
  id: 'a2-m08',
  order: 8,
  title: 'Seyahat, Tatil ve Ulaşım',
  titleDe: 'Reisen & Verkehr',
  goal: 'Nereye gittiğimi doğru edatla (nach / in / zu / an) söyleyebilir, yolculukta bilet ve gecikme durumlarını çözebilir, tatilimi Perfekt ile anlatabilirim.',
  icon: 'Plane',
  lessons: [
    {
      id: 'a2-m08-l1',
      order: 1,
      title: 'Nereye? nach, in, zu, an',
      canDo: 'Şehirlere, ülkelere, kişilere ve doğaya giderken doğru edatı seçebilir, oradayken nasıl söyleneceğini bilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Tatil yerleri',
          items: [
            { de: 'der Berg', tr: 'dağ', pron: 'berk', article: 'der', plural: 'die Berge' },
            { de: 'der Strand', tr: 'plaj, kumsal', pron: 'ştrant', article: 'der', plural: 'die Strände' },
            { de: 'die Insel', tr: 'ada', pron: 'inzıl', article: 'die', plural: 'die Inseln' },
            { de: 'die Landschaft', tr: 'manzara, doğa (bir bölgenin görünümü)', pron: 'lant-şaft', article: 'die', plural: 'die Landschaften' },
            { de: 'die Hütte', tr: 'dağ evi, kulübe', pron: 'hüte', article: 'die', plural: 'die Hütten' },
            { de: 'der Gipfel', tr: 'zirve', pron: 'gipfıl', article: 'der', plural: 'die Gipfel' },
            { de: 'der Campingplatz', tr: 'kamp alanı', pron: 'kemping-plats', article: 'der', plural: 'die Campingplätze' },
            { de: 'das Zelt', tr: 'çadır', pron: 'tselt', article: 'das', plural: 'die Zelte' },
            { de: 'verreisen', tr: 'seyahate çıkmak (bir yere gitmek)', pron: 'fer-rayzın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Wohin? ve Wo?: yön ve yer edatları',
          explanationMd:
            '**Wohin?** (nereye) ve **Wo?** (nerede) sorusu edatı değiştirir. **nach**: artikelsiz şehir/ülke ve *nach Hause*. **in**: artikelli ülke (*in die Türkei, in die Schweiz*) ve binalar (*ins Kino*) → yönde **Akkusativ**, yerde **Dativ** (*in der Türkei*). **zu**: kişi ve belirli yerler (*zum Arzt, zur Oma*). **an**: su kenarı (*ans Meer, an den See*). **auf**: dağ ve kır (*auf den Berg, aufs Land*).',
          tables: [
            {
              headers: ['Wohin? (yön)', 'Wo? (yer)'],
              rows: [
                ['nach Wien / nach Hause', 'in Wien / zu Hause'],
                ['in die Türkei', 'in der Türkei'],
                ['zum Arzt / zu Freunden', 'beim Arzt / bei Freunden'],
                ['ans Meer / an den See', 'am Meer / am See'],
                ['auf den Berg / aufs Land', 'auf dem Berg / auf dem Land'],
              ],
            },
          ],
          examples: [
            { de: 'Im Sommer fahren wir ans Meer, im Winter in die Berge.', tr: 'Yazın denize, kışın dağlara gidiyoruz.' },
            { de: 'Fährst du am Wochenende zu deinen Eltern?', tr: 'Hafta sonu ailene gidiyor musun?' },
            { de: 'Wir waren eine Woche auf einer Insel in Griechenland.', tr: 'Yunanistan’da bir adada bir hafta kaldık.' },
          ],
          pitfalls: [
            'nach Deutschland ama in die Schweiz / in die Türkei (artikelli ülke).',
            'zu Hause = evde, nach Hause = eve.',
            'zu + dem = zum, zu + der = zur, an + das = ans, in + das = ins.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Tatil planı',
          register: 'informell',
          lines: [
            { speaker: 'Vinzenz', de: 'Wohin fahrt ihr im Sommer?', tr: 'Yazın nereye gidiyorsunuz?' },
            { speaker: 'Gülben', de: 'Zuerst in die Türkei zu meiner Familie, dann noch eine Woche ans Meer.', tr: 'Önce Türkiye’ye ailemin yanına, sonra bir hafta da denize.' },
            { speaker: 'Vinzenz', de: 'Schön! Wir bleiben in Österreich. Wir wandern auf eine Hütte in Tirol.', tr: 'Güzel! Biz Avusturya’da kalıyoruz. Tirol’de bir dağ evine yürüyeceğiz.' },
            { speaker: 'Gülben', de: 'Schlaft ihr auf der Hütte?', tr: 'Dağ evinde mi yatıyorsunuz?' },
            { speaker: 'Vinzenz', de: 'Ja, zwei Nächte. Und am letzten Tag gehen wir früh auf den Gipfel.', tr: 'Evet, iki gece. Son gün de erkenden zirveye çıkıyoruz.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Rosl verreist gern, aber nicht weit. Im Frühling fährt sie mit dem Rad an den Wolfgangsee. Im Sommer schläft sie mit ihren Freundinnen im Zelt auf einem Campingplatz in Kärnten. Im Herbst wandert sie auf die Berge, weil die Landschaft dann so bunt ist. Und im Winter? Da bleibt sie am liebsten zu Hause.',
          textTr:
            'Rosl seyahat etmeyi seviyor ama uzağa değil. İlkbaharda bisikletle Wolfgang Gölü’ne gidiyor. Yazın kız arkadaşlarıyla Karintiya’da bir kamp alanında çadırda yatıyor. Sonbaharda dağlara yürüyor, çünkü manzara o zaman çok renkli. Ya kışın? O zaman en çok evde kalmayı seviyor.',
          questions: [
            { q: 'Wohin fährt Rosl im Frühling?', a: 'An den Wolfgangsee.' },
            { q: 'Wo ist Rosl im Winter am liebsten?', a: 'Zu Hause.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Im Sommer fahren wir ans Meer.', answer: 'Im Sommer fahren wir ans Meer.', tr: 'Yazın denize gidiyoruz.' },
            { kind: 'fill', promptMd: '"İsviçre’ye gidiyorum." → Ich fahre in ___ Schweiz.', blanks: [{ answer: 'die' }] },
            { kind: 'fill', promptMd: '"Doktora gidiyorum." → Ich gehe ___ Arzt.', blanks: [{ answer: 'zum' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Am Wochenende fahre ich ___ Salzburg.', blanks: [{ answer: 'nach' }], audioText: 'Am Wochenende fahre ich nach Salzburg.', hint: 'Hafta sonu Salzburg’a gidiyorum.' },
            { kind: 'mc', promptMd: '"Göldeyiz." (Wo?)', options: ['Wir sind am See.', 'Wir sind an den See.', 'Wir sind zum See.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Eve gidiyorum."', options: ['Ich gehe nach Hause.', 'Ich gehe zu Hause.', 'Ich gehe ins Hause.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kışın dağlara gidiyoruz."', answer: 'Im Winter fahren wir in die Berge', alts: ['Wir fahren im Winter in die Berge'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Strand', right: 'plaj' }, { left: 'die Insel', right: 'ada' }, { left: 'der Gipfel', right: 'zirve' }, { left: 'das Zelt', right: 'çadır' }, { left: 'die Hütte', right: 'dağ evi' }] },
            { kind: 'order', promptMd: '„Önce Türkiye’ye ailemin yanına gidiyoruz.“', words: ['Zuerst', 'fahren', 'wir', 'in', 'die', 'Türkei', 'zu', 'meiner', 'Familie.'], answer: 'Zuerst fahren wir in die Türkei zu meiner Familie.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi yazın nerede kalıyor?', audioText: 'Im Sommer schlafe ich mit Freunden im Zelt auf einem Campingplatz.', options: ['Kamp alanında çadırda', 'Otelde', 'Dağ evinde'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Im Herbst wandert sie auf die Berge, weil die Landschaft dann so bunt ist.', statement: 'Rosl wandert im Herbst nicht.', answer: false, explanation: 'sonbaharda dağlara yürüyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir yıl içinde nereye gitmek istediğini mevsim mevsim anlat (nach / in / an / zu / auf).',
          modelPhrases: [
            'Im Frühling fahre ich nach Wien. = İlkbaharda Viyana’ya gidiyorum.',
            'Im Sommer fliege ich in die Türkei. = Yazın Türkiye’ye uçuyorum.',
            'Im Herbst fahre ich an den See. = Sonbaharda göle gidiyorum.',
            'Im Winter fahre ich zu meinen Freunden in die Berge. = Kışın dağlara arkadaşlarımın yanına gidiyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Hayalindeki tatili 5 cümleyle yaz: en az 3 farklı edat kullan (nach, in, an, zu, auf).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Wohin? mı, Wo? mu?',
              buckets: ['Wohin?', 'Wo?'],
              items: [{ text: 'nach Wien', bucket: 0 }, { text: 'in die Türkei', bucket: 0 }, { text: 'ins Kino', bucket: 0 }, { text: 'in Wien', bucket: 1 }, { text: 'in der Türkei', bucket: 1 }, { text: 'im Kino', bucket: 1 }],
              explanation: 'Yön: nach / in + Akkusativ; yer: in + Dativ.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Yarın Viyana’ya gidiyorum.“',
              sentence: 'Morgen fahre ich in Wien.',
              wrongIndex: 3,
              fix: 'nach',
              explanation: 'Artikelsiz şehre gidiş: nach Wien.',
            },
            {
              kind: 'spot',
              sentence: 'Wir fliegen nach die Türkei.',
              wrongIndex: 2,
              fix: 'in',
              explanation: 'Artikelli ülke: in die Türkei.',
            },
            {
              kind: 'spot',
              sentence: 'Ich gehe jetzt zu Hause.',
              wrongIndex: 3,
              fix: 'nach',
              explanation: 'Eve gidiş: nach Hause; evde olmak: zu Hause.',
            },
            {
              kind: 'speak',
              text: 'Im Sommer fahren wir in die Schweiz.',
              tr: 'Yazın İsviçre’ye gidiyoruz.',
            },
            {
              kind: 'speak',
              text: 'Wohin fährst du im Urlaub?',
              tr: 'Tatilde nereye gidiyorsun?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m08-l2',
      order: 2,
      title: 'Yolda: Bilet, Aktarma, Gecikme',
      canDo: 'Bilet alabilir, aktarmayı kaçırdığımda ne yapacağımı sorabilir ve yolculuğu "zuerst, dann, danach" ile sıralayabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Yolculuk',
          items: [
            { de: 'die Fahrkarte', tr: 'bilet (tren/otobüs)', pron: 'faar-karte', article: 'die', plural: 'die Fahrkarten' },
            { de: 'hin und zurück', tr: 'gidiş-dönüş', pron: 'hin unt tsurük' },
            { de: 'die Ermäßigung', tr: 'indirim (öğrenci, yaşlı vb.)', pron: 'er-meesigung', article: 'die', plural: 'die Ermäßigungen' },
            { de: 'die Verbindung', tr: 'bağlantı, sefer', pron: 'fer-bindung', article: 'die', plural: 'die Verbindungen' },
            { de: 'aussteigen', tr: '(araçtan) inmek', pron: 'aus-ştaygın' },
            { de: 'verpassen', tr: 'kaçırmak (treni vb.)', pron: 'fer-pasın' },
            { de: 'die Ankunft', tr: 'varış', pron: 'an-kunft', article: 'die' },
            { de: 'die Richtung', tr: 'yön', pron: 'rihtung', article: 'die', plural: 'die Richtungen' },
            { de: 'der Stau', tr: 'trafik sıkışıklığı', pron: 'ştau', article: 'der', plural: 'die Staus' },
            { de: 'der Schaffner', tr: 'kondüktör; die Schaffnerin (kadın)', pron: 'şafnır', article: 'der', plural: 'die Schaffner' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Sıralama: zuerst, dann, danach, zum Schluss',
          explanationMd:
            'Bir yolculuğu ya da işlemi sıralarken **zuerst** (önce), **dann** (sonra), **danach** (ondan sonra), **zum Schluss** (en sonunda) kullanılır. Bunlar cümlenin **1. yerine** geçer, bu yüzden **fiil hemen ardından** gelir: *Zuerst **fahre** ich mit dem Bus, dann **steige** ich in den Zug **um**.* Ayrılabilen fiilin öneki yine sona gider.',
          tables: [
            {
              headers: ['Sıra', 'Örnek'],
              rows: [
                ['zuerst', 'Zuerst kaufe ich eine Fahrkarte.'],
                ['dann', 'Dann fahre ich nach Linz.'],
                ['danach', 'Danach steige ich in den Bus um.'],
                ['zum Schluss', 'Zum Schluss gehe ich zu Fuß ins Hotel.'],
              ],
            },
          ],
          examples: [
            { de: 'Einmal nach Graz, hin und zurück, bitte.', tr: 'Graz’a bir gidiş-dönüş, lütfen.' },
            { de: 'Ich habe den Anschluss verpasst. Wann fährt die nächste Verbindung?', tr: 'Aktarmayı kaçırdım. Bir sonraki sefer ne zaman?' },
            { de: 'Wir standen eine Stunde im Stau.', tr: 'Bir saat trafikte kaldık.' },
          ],
          pitfalls: [
            'Zuerst ich fahre ✗ → Zuerst fahre ich ✓',
            'aussteigen: Ich steige in Linz aus. / Perfekt: Ich bin ausgestiegen.',
            'verpassen Perfekt: Ich habe den Zug verpasst (ge- yok).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Gişede ve trende',
          register: 'formell',
          lines: [
            { speaker: 'Mert', de: 'Guten Tag, einmal nach Innsbruck, hin und zurück, bitte.', tr: 'İyi günler, Innsbruck’a bir gidiş-dönüş, lütfen.' },
            { speaker: 'Verkäuferin', de: 'Haben Sie eine Ermäßigung, zum Beispiel eine Vorteilscard?', tr: 'İndiriminiz var mı, örneğin bir Vorteilscard?' },
            { speaker: 'Mert', de: 'Nein, leider nicht. Muss ich umsteigen?', tr: 'Hayır, maalesef yok. Aktarma yapmam gerekiyor mu?' },
            { speaker: 'Verkäuferin', de: 'Nein, die Verbindung ist direkt. Ankunft in Innsbruck um 14:20 Uhr.', tr: 'Hayır, sefer direkt. Innsbruck’a varış 14:20’de.' },
            { speaker: 'Schaffner', de: 'Die Fahrkarten, bitte!', tr: 'Biletler, lütfen!' },
            { speaker: 'Mert', de: 'Bitte schön. Entschuldigung, der Zug hat Verspätung. Erreiche ich in Innsbruck noch den Bus Richtung Seefeld?', tr: 'Buyurun. Affedersiniz, tren gecikmeli. Innsbruck’ta Seefeld yönündeki otobüse yetişir miyim?' },
            { speaker: 'Schaffner', de: 'Ich glaube schon, wir holen die Zeit wieder auf.', tr: 'Sanırım evet, kaybettiğimiz zamanı geri kazanıyoruz.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine lange Reise',
          textDe:
            'Letzten Freitag wollte Resi von Wien nach Bregenz fahren. Zuerst hatte ihr Zug 40 Minuten Verspätung. Dann hat sie in Salzburg den Anschluss verpasst. Die nächste Verbindung ist erst eine Stunde später gefahren. Danach musste sie in Innsbruck noch einmal umsteigen. Zum Schluss ist sie um Mitternacht in Bregenz angekommen, müde, aber glücklich.',
          textTr:
            'Geçen cuma Resi Viyana’dan Bregenz’e gitmek istedi. Önce treni 40 dakika gecikti. Sonra Salzburg’da aktarmayı kaçırdı. Bir sonraki sefer ancak bir saat sonra kalktı. Ondan sonra Innsbruck’ta bir kez daha aktarma yapmak zorunda kaldı. En sonunda gece yarısı Bregenz’e vardı; yorgun ama mutlu.',
          questions: [
            { q: 'Wo hat Resi den Anschluss verpasst?', a: 'In Salzburg.' },
            { q: 'Wann ist sie angekommen?', a: 'Um Mitternacht.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Einmal nach Graz, hin und zurück, bitte.', answer: 'Einmal nach Graz, hin und zurück, bitte.', tr: 'Graz’a bir gidiş-dönüş, lütfen.' },
            { kind: 'fill', promptMd: '"Önce bilet alıyorum." → Zuerst ___ ich eine Fahrkarte.', blanks: [{ answer: 'kaufe' }] },
            { kind: 'fill', promptMd: '"Treni kaçırdım." → Ich habe den Zug ___ .', blanks: [{ answer: 'verpasst' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wir standen eine Stunde im ___ .', blanks: [{ answer: 'Stau' }], audioText: 'Wir standen eine Stunde im Stau.', hint: 'Bir saat trafikte kaldık.' },
            { kind: 'mc', promptMd: 'Doğru sıra hangisi?', options: ['Dann steige ich in Linz aus.', 'Dann ich steige in Linz aus.', 'Dann steige aus ich in Linz.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"die Ankunft" ne demek?', options: ['varış', 'kalkış', 'aktarma'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir sonraki sefer ne zaman?"', answer: 'Wann fährt die nächste Verbindung', alts: ['Wann fährt der nächste Zug'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Fahrkarte', right: 'bilet' }, { left: 'die Ermäßigung', right: 'indirim' }, { left: 'aussteigen', right: 'inmek' }, { left: 'der Stau', right: 'trafik sıkışıklığı' }, { left: 'die Richtung', right: 'yön' }] },
            { kind: 'order', promptMd: '„En sonunda gece yarısı vardı.“', words: ['Zum', 'Schluss', 'ist', 'sie', 'um', 'Mitternacht', 'angekommen.'], answer: 'Zum Schluss ist sie um Mitternacht angekommen.' },
            { kind: 'mc', promptMd: '🎧 Dinle (anons): Tren kaç dakika gecikmeli?', audioText: 'Achtung bitte: Der Zug nach Wien hat heute etwa zwanzig Minuten Verspätung.', options: ['Yaklaşık 20 dakika', 'Yaklaşık 2 dakika', 'Yaklaşık 12 dakika'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Dann hat sie in Salzburg den Anschluss verpasst. Die nächste Verbindung ist erst eine Stunde später gefahren.', statement: 'Resi hat den Anschluss in Salzburg erreicht.', answer: false, explanation: 'verpasst = kaçırdı → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Evden işe (ya da kursa) yolunu sıralayarak anlat: zuerst, dann, danach, zum Schluss.',
          modelPhrases: [
            'Zuerst gehe ich zur Haltestelle. = Önce durağa gidiyorum.',
            'Dann fahre ich zehn Minuten mit dem Bus. = Sonra otobüsle on dakika gidiyorum.',
            'Danach steige ich in die S-Bahn um. = Ondan sonra banliyö trenine aktarma yapıyorum.',
            'Zum Schluss gehe ich fünf Minuten zu Fuß. = En sonunda beş dakika yürüyorum.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da yolculuk',
          bodyMd:
            'Avusturya’da otoyol ve hızlı yollarda araba ile gitmek için **Vignette** (otoyol pulu, bugün dijital olarak da alınabiliyor) gerekir. Trenlerde ÖBB’nin indirim kartı **Vorteilscard**, tüm ülkede toplu taşıma için yıllık **KlimaTicket Ö** vardır. Fiyatlar ve koşullar değişebildiği için güncel bilgiyi ÖBB / resmi sayfalardan kontrol et. Almanya’da araba için otoyol pulu yoktur; bölgesel trenler ve toplu taşıma için aylık **Deutschlandticket** vardır.',
        },
        {
          type: 'task',
          instruction: 'Kötü giden bir yolculuğu 5 cümleyle yaz (gecikme, aktarma, trafik); zuerst, dann, danach, zum Schluss kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Sıra kelimesinden sonra fiil gelir. Doğru mu?',
              buckets: ['doğru', 'yanlış'],
              items: [{ text: 'Zuerst kaufe ich ein Ticket.', bucket: 0 }, { text: 'Dann steige ich in Linz um.', bucket: 0 }, { text: 'Danach fahre ich nach Wien.', bucket: 0 }, { text: 'Zuerst ich kaufe ein Ticket.', bucket: 1 }, { text: 'Dann ich steige in Linz um.', bucket: 1 }, { text: 'Danach ich fahre nach Wien.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Zuerst kauft ich eine Fahrkarte.',
              wrongIndex: 1,
              fix: 'kaufe',
              explanation: 'ich kaufe.',
            },
            {
              kind: 'spot',
              sentence: 'Zum Schluss kommen ich in Graz an.',
              wrongIndex: 2,
              fix: 'komme',
              explanation: 'ich komme … an.',
            },
            {
              kind: 'spot',
              sentence: 'Wann fahrt der nächste Zug?',
              wrongIndex: 1,
              fix: 'fährt',
              explanation: 'der Zug → fährt.',
            },
            {
              kind: 'speak',
              text: 'Zuerst fahre ich nach Linz, dann steige ich um.',
              tr: 'Önce Linz’e gidiyorum, sonra aktarma yapıyorum.',
            },
            {
              kind: 'speak',
              text: 'Wann fährt der nächste Zug nach Wien?',
              tr: 'Viyana’ya bir sonraki tren ne zaman kalkıyor?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m08-l3',
      order: 3,
      title: 'Tatil Anlatısı: Perfekt ve Konaklama',
      canDo: 'Konaklama ayırtabilir, tatilimi Perfekt ile (gefahren, geflogen, gebucht, besichtigt) anlatabilir ve bir kartpostal yazabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Konaklama ve seyahat belgeleri',
          items: [
            { de: 'die Unterkunft', tr: 'konaklama yeri', pron: 'untır-kunft', article: 'die', plural: 'die Unterkünfte' },
            { de: 'die Übernachtung', tr: 'geceleme, konaklama (bir gece)', pron: 'über-nahtung', article: 'die', plural: 'die Übernachtungen' },
            { de: 'die Pension', tr: 'pansiyon', pron: 'panzioon', article: 'die', plural: 'die Pensionen' },
            { de: 'die Jugendherberge', tr: 'gençlik hosteli', pron: 'yuugınt-herberge', article: 'die', plural: 'die Jugendherbergen' },
            { de: 'die Ferienwohnung', tr: 'tatil dairesi', pron: 'feeriın-voonung', article: 'die', plural: 'die Ferienwohnungen' },
            { de: 'reservieren', tr: 'rezervasyon yapmak', pron: 'rezerviirın' },
            { de: 'der Reisepass', tr: 'pasaport', pron: 'rayze-pas', article: 'der', plural: 'die Reisepässe' },
            { de: 'die Grenze', tr: 'sınır', pron: 'grentse', article: 'die', plural: 'die Grenzen' },
            { de: 'landen', tr: 'iniş yapmak (uçak)', pron: 'landın' },
            { de: 'die Postkarte', tr: 'kartpostal', pron: 'post-karte', article: 'die', plural: 'die Postkarten' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Seyahatte Perfekt: sein mi haben mı?',
          explanationMd:
            'Yer değiştirme bildiren fiiller **sein** ile: *Wir **sind** nach Kreta **geflogen**.* (fahren, fliegen, gehen, ankommen, abfahren, landen, umsteigen, bleiben). Diğerleri **haben** ile: *Ich **habe** ein Zimmer **gebucht**.* **-ieren** ile biten fiiller ve **be-/ver-** önekli fiiller **ge- almaz**: *reserviert, besichtigt, verpasst*.',
          tables: [
            {
              headers: ['sein + Partizip', 'haben + Partizip'],
              rows: [
                ['ist gefahren / geflogen', 'hat gebucht / gepackt'],
                ['ist angekommen / abgefahren', 'hat reserviert / fotografiert'],
                ['ist gelandet / umgestiegen', 'hat besichtigt / verpasst'],
                ['ist geblieben', 'hat übernachtet'],
              ],
            },
          ],
          examples: [
            { de: 'Wir sind am Montag in Antalya gelandet.', tr: 'Pazartesi Antalya’ya indik.' },
            { de: 'Ich habe online eine Ferienwohnung reserviert.', tr: 'İnternetten bir tatil dairesi ayırttım.' },
            { de: 'An der Grenze mussten wir den Reisepass zeigen.', tr: 'Sınırda pasaportu göstermek zorunda kaldık.' },
          ],
          pitfalls: [
            'Ich habe nach Wien gefahren ✗ → Ich bin nach Wien gefahren ✓',
            'gereserviert ✗ → reserviert ✓ (-ieren: ge- yok)',
            'übernachten → hat übernachtet (ge- yok, über- burada ayrılmaz).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Pansiyona telefonla rezervasyon',
          register: 'formell',
          lines: [
            { speaker: 'Gülben', de: 'Grüß Gott, ich möchte ein Doppelzimmer vom 3. bis 6. August reservieren.', tr: 'Merhaba, 3–6 Ağustos arası bir çift kişilik oda ayırtmak istiyorum.' },
            { speaker: 'Frau Yılmaz', de: 'Moment … Ja, das geht. Drei Übernachtungen mit Frühstück?', tr: 'Bir dakika … Evet, olur. Kahvaltı dahil üç gece mi?' },
            { speaker: 'Gülben', de: 'Ja, genau. Kann man bei Ihnen parken?', tr: 'Evet, aynen. Sizde park edilebiliyor mu?' },
            { speaker: 'Frau Yılmaz', de: 'Ja, direkt vor der Pension. Wann kommen Sie ungefähr an?', tr: 'Evet, pansiyonun hemen önünde. Yaklaşık ne zaman varırsınız?' },
            { speaker: 'Gülben', de: 'Am Nachmittag, so gegen vier Uhr.', tr: 'Öğleden sonra, saat dört civarı.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Postkarte',
          textDe:
            'Liebe Liesl, viele Grüße aus Kroatien! Wir sind am Samstag mit dem Auto gefahren und haben eine Nacht in einer Pension in Slowenien übernachtet. An der Grenze haben wir eine Stunde gewartet. Jetzt wohnen wir in einer Ferienwohnung direkt am Strand. Gestern haben wir eine Bootstour zu einer kleinen Insel gemacht. Das Wetter ist super! Bis bald, deine Fini',
          textTr:
            'Sevgili Liesl, Hırvatistan’dan çok selamlar! Cumartesi arabayla yola çıktık ve Slovenya’da bir pansiyonda bir gece kaldık. Sınırda bir saat bekledik. Şimdi plajın hemen yanında bir tatil dairesinde kalıyoruz. Dün küçük bir adaya tekne turu yaptık. Hava harika! Görüşmek üzere, Fini',
          questions: [
            { q: 'Wo haben sie unterwegs übernachtet?', a: 'In einer Pension in Slowenien.' },
            { q: 'Was haben sie gestern gemacht?', a: 'Eine Bootstour zu einer kleinen Insel.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wir sind am Montag in Antalya gelandet.', answer: 'Wir sind am Montag in Antalya gelandet.', tr: 'Pazartesi Antalya’ya indik.' },
            { kind: 'fill', promptMd: '"Viyana’ya gittim." → Ich ___ nach Wien gefahren.', blanks: [{ answer: 'bin' }] },
            { kind: 'fill', promptMd: '"Bir oda ayırttım." → Ich habe ein Zimmer ___ .', blanks: [{ answer: 'reserviert', alts: ['gebucht'] }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: An der ___ haben wir eine Stunde gewartet.', blanks: [{ answer: 'Grenze' }], audioText: 'An der Grenze haben wir eine Stunde gewartet.', hint: 'Sınırda bir saat bekledik.' },
            { kind: 'mc', promptMd: '"Wir ___ drei Nächte in einer Pension geblieben."', options: ['sind', 'haben', 'werden'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Doğru Partizip hangisi? (besichtigen)', options: ['besichtigt', 'gebesichtigt', 'besichtiget'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Sınırda pasaportu göstermek zorunda kaldık."', answer: 'An der Grenze mussten wir den Reisepass zeigen', alts: ['An der Grenze mussten wir den Pass zeigen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Unterkunft', right: 'konaklama yeri' }, { left: 'die Jugendherberge', right: 'gençlik hosteli' }, { left: 'der Reisepass', right: 'pasaport' }, { left: 'landen', right: 'iniş yapmak' }, { left: 'die Postkarte', right: 'kartpostal' }] },
            { kind: 'order', promptMd: '„Plajın hemen yanında bir tatil dairesinde kalıyoruz.“', words: ['Wir', 'wohnen', 'in', 'einer', 'Ferienwohnung', 'direkt', 'am', 'Strand.'], answer: 'Wir wohnen in einer Ferienwohnung direkt am Strand.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kaç gece kalacaklar?', audioText: 'Ich möchte ein Doppelzimmer für drei Nächte reservieren, mit Frühstück bitte.', options: ['Üç gece', 'İki gece', 'Bir hafta'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Gestern haben wir eine Bootstour zu einer kleinen Insel gemacht. Das Wetter ist super!', statement: 'Das Wetter ist schlecht.', answer: false, explanation: 'super = harika → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Son tatilini anlat: nereye, nasıl gittin, nerede kaldın, ne yaptın (Perfekt).',
          modelPhrases: [
            'Letzten Sommer bin ich nach Izmir geflogen. = Geçen yaz İzmir’e uçtum.',
            'Wir haben in einer kleinen Pension gewohnt. = Küçük bir pansiyonda kaldık.',
            'Wir haben die Altstadt besichtigt. = Eski şehri gezdik.',
            'Am letzten Tag sind wir lange am Strand geblieben. = Son gün plajda uzun süre kaldık.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir arkadaşına tatilden 5–6 cümlelik bir kartpostal yaz (Liebe … / Lieber …, viele Grüße aus …); en az 4 Perfekt cümlesi kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Perfekt: sein mi, haben mı?',
              buckets: ['sein', 'haben'],
              items: [{ text: 'geflogen', bucket: 0 }, { text: 'gefahren', bucket: 0 }, { text: 'angekommen', bucket: 0 }, { text: 'geblieben', bucket: 0 }, { text: 'gebucht', bucket: 1 }, { text: 'besichtigt', bucket: 1 }, { text: 'gegessen', bucket: 1 }, { text: 'fotografiert', bucket: 1 }],
              explanation: 'Yer değiştirme (ve bleiben) → sein; diğerleri → haben.',
            },
            {
              kind: 'spot',
              sentence: 'Wir haben nach Kreta geflogen.',
              wrongIndex: 1,
              fix: 'sind',
              explanation: 'fliegen yer değiştirme → sind geflogen.',
            },
            {
              kind: 'spot',
              sentence: 'Ich bin ein Zimmer gebucht.',
              wrongIndex: 1,
              fix: 'habe',
              explanation: 'buchen → habe gebucht.',
            },
            {
              kind: 'spot',
              sentence: 'Wir haben das Museum gebesichtigt.',
              wrongIndex: 4,
              fix: 'besichtigt',
              explanation: 'be- ile başlayan fiilde ge- yok: besichtigt.',
            },
            {
              kind: 'speak',
              text: 'Wir sind mit dem Zug nach Salzburg gefahren.',
              tr: 'Trenle Salzburg’a gittik.',
            },
            {
              kind: 'speak',
              text: 'Ich habe ein Zimmer gebucht.',
              tr: 'Bir oda ayırttım.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m08-test',
    title: 'A2 Modül 8 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Türkiye’ye uçuyorum."', options: ['Ich fliege in die Türkei.', 'Ich fliege nach die Türkei.', 'Ich fliege zur Türkei.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Denize gidiyoruz." → Wir fahren ___ Meer.', blanks: [{ answer: 'ans' }] },
      { kind: 'mc', promptMd: '"Arkadaşlarımdayım." (Wo?)', options: ['Ich bin bei Freunden.', 'Ich bin zu Freunden.', 'Ich bin nach Freunden.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Sonra Linz’de iniyorum." → Dann ___ ich in Linz aus.', blanks: [{ answer: 'steige' }] },
      { kind: 'mc', promptMd: '"hin und zurück" ne demek?', options: ['gidiş-dönüş', 'sadece gidiş', 'aktarmasız'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Aktarmayı kaçırdım." → Ich habe den Anschluss ___ .', blanks: [{ answer: 'verpasst' }] },
      { kind: 'mc', promptMd: '"Wir ___ nach Kreta geflogen."', options: ['sind', 'haben', 'hatten'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"İnternetten bir oda ayırttım."', answer: 'Ich habe online ein Zimmer reserviert', alts: ['Ich habe im Internet ein Zimmer reserviert', 'Ich habe online ein Zimmer gebucht', 'Ich habe im Internet ein Zimmer gebucht', 'Ich habe ein Zimmer online reserviert', 'Ich habe ein Zimmer online gebucht', 'Ich habe ein Zimmer im Internet reserviert', 'Ich habe ein Zimmer im Internet gebucht'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Fahrkarte', right: 'bilet' }, { left: 'die Grenze', right: 'sınır' }, { left: 'der Strand', right: 'plaj' }, { left: 'die Ankunft', right: 'varış' }] },
      { kind: 'order', promptMd: '„Önce otobüsle gidiyorum, sonra aktarma yapıyorum.“', words: ['Zuerst', 'fahre', 'ich', 'mit', 'dem', 'Bus,', 'dann', 'steige', 'ich', 'um.'], answer: 'Zuerst fahre ich mit dem Bus, dann steige ich um.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Tren nereye gidiyor ve ne kadar gecikmeli?', audioText: 'Der Zug nach Graz hat heute zehn Minuten Verspätung.', options: ['Graz, 10 dakika', 'Linz, 10 dakika', 'Graz, 20 dakika'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Wir sind am Samstag mit dem Auto gefahren und haben eine Nacht in einer Pension übernachtet.', statement: 'Sie sind mit dem Zug gefahren.', answer: false, explanation: 'mit dem Auto → falsch.' },
    ],
  },
};
