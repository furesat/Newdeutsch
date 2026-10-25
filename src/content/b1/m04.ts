import type { Module } from '@/types/content';

// B1 · Modül 4 — sağlık ve iyi yaşam: Passiv Präsens / Präteritum (+ Perfekt), von + Dativ, Modalverb + Passiv.
// Metinler ve diyaloglar özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
// Not: dil öğretimi içindir, tıbbi tavsiye değildir.
export const b1m04: Module = {
  id: 'b1-m04',
  order: 4,
  title: 'Sağlık ve İyi Yaşam',
  titleDe: 'Gesundheit & Wohlbefinden',
  goal: 'Bir muayeneyi, hastanede olanları ve sağlıklı yaşam önerilerini anlayıp anlatabilir; işlemleri edilgen yapıyla (wird untersucht, wurde operiert, muss eingenommen werden) ifade edebilirim.',
  icon: 'Stethoscope',
  lessons: [
    {
      id: 'b1-m04-l1',
      order: 1,
      title: 'Muayenede: Passiv Präsens',
      canDo: 'Muayenede neyin yapıldığını anlayabilir ve anlatabilir; edilgen yapıyı (werden + Partizip II) şimdiki zamanda kullanabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Untersuchung',
          items: [
            { de: 'der Hausarzt', tr: 'aile hekimi (erkek)', pron: 'haus-aartst', article: 'der', plural: 'die Hausärzte' },
            { de: 'der Facharzt', tr: 'uzman doktor (erkek)', pron: 'fah-aartst', article: 'der', plural: 'die Fachärzte' },
            { de: 'die Ordination', tr: 'muayenehane (AT; DE: die Praxis)', pron: 'ordina-tsyoon', article: 'die', plural: 'die Ordinationen' },
            { de: 'die Untersuchung', tr: 'muayene, tetkik', pron: 'untır-zuuhung', article: 'die', plural: 'die Untersuchungen' },
            { de: 'die Behandlung', tr: 'tedavi', pron: 'bı-handlung', article: 'die', plural: 'die Behandlungen' },
            { de: 'behandeln', tr: 'tedavi etmek', pron: 'bı-handıln' },
            { de: 'die Diagnose', tr: 'teşhis', pron: 'diag-nooze', article: 'die', plural: 'die Diagnosen' },
            { de: 'die Blutabnahme', tr: 'kan alma', pron: 'bluut-ap-naame', article: 'die' },
            { de: 'nüchtern', tr: 'aç karnına (bir şey yemeden)', pron: 'nühtırn' },
            { de: 'der Blutdruck', tr: 'tansiyon, kan basıncı', pron: 'bluut-druk', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Passiv Präsens: werden + Partizip II',
          explanationMd:
            'Edilgen yapıda **işi yapan değil, yapılan iş** önemlidir: *Der Blutdruck **wird gemessen**.* (Tansiyon ölçülüyor.) Kuruluş: **werden** (çekimli, 2. sırada) + **Partizip II** (sonda). İşi yapanı söylemek istersen **von + Dativ**: *Die Patientin wird **von der Ärztin** untersucht.* Etken cümlenin **Akkusativ** nesnesi edilgen cümlede **özne (Nominativ)** olur: *Die Ärztin untersucht **den Patienten**. → **Der Patient** wird untersucht.*',
          tables: [
            {
              headers: ['Özne', 'werden', '… Partizip II'],
              rows: [
                ['ich', 'werde', 'untersucht'],
                ['du', 'wirst', 'behandelt'],
                ['er / sie / es', 'wird', 'gemessen'],
                ['wir / sie / Sie', 'werden', 'geimpft'],
              ],
            },
          ],
          examples: [
            { de: 'Morgen früh wird Ihnen Blut abgenommen.', tr: 'Yarın sabah kanınız alınacak (alınıyor).' },
            { de: 'In dieser Ordination wird man schnell behandelt.', tr: 'Bu muayenehanede insan çabuk tedavi ediliyor.' },
            { de: 'Die Ergebnisse werden Ihnen per E-Mail geschickt.', tr: 'Sonuçlar size e-postayla gönderiliyor.' },
          ],
          pitfalls: [
            'Edilgen = werden + Partizip II; "werden + mastar" gelecek zamandır: Ich werde untersuchen (inceleyeceğim) ≠ Ich werde untersucht (muayene ediliyorum).',
            'Etken cümlede Akkusativ nesne yoksa da edilgen olur: Hier wird nicht geraucht. (Burada sigara içilmez.)',
            'Ayrılabilen fiil Partizip’te birleşir: abnehmen → abgenommen.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Aile hekiminde kontrol',
          register: 'formell',
          lines: [
            { speaker: 'Ärztin', de: 'Grüß Gott, Herr Yılmaz. Heute wird zuerst Ihr Blutdruck gemessen, dann wird Blut abgenommen.', tr: 'İyi günler Herr Yılmaz. Bugün önce tansiyonunuz ölçülecek, sonra kan alınacak.' },
            { speaker: 'Mert', de: 'Ich bin nüchtern, wie Sie gesagt haben. Wann werden die Ergebnisse geschickt?', tr: 'Söylediğiniz gibi aç karnınayım. Sonuçlar ne zaman gönderilir?' },
            { speaker: 'Ärztin', de: 'In zwei, drei Tagen. Wenn etwas auffällig ist, werden Sie angerufen.', tr: 'İki üç gün içinde. Bir şey dikkat çekerse aranırsınız.' },
            { speaker: 'Mert', de: 'Und mein Knie? Das tut beim Laufen immer noch weh.', tr: 'Peki dizim? Koşarken hâlâ ağrıyor.' },
            { speaker: 'Ärztin', de: 'Das sollte von einem Facharzt angeschaut werden. Ich gebe Ihnen eine Überweisung mit.', tr: 'Ona bir uzmanın bakması gerekir. Size bir sevk kâğıdı veriyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Information für Patientinnen und Patienten',
          textDe:
            'Willkommen in unserer Ordination! Termine werden telefonisch oder online vergeben. Bitte bringen Sie zu jedem Besuch Ihre e-card mit. Blutabnahmen werden von Montag bis Freitag zwischen 7:30 und 9:30 Uhr durchgeführt – bitte kommen Sie nüchtern. Rezepte werden nach einem Anruf elektronisch auf Ihre e-card gespeichert und können in jeder Apotheke abgeholt werden. In dringenden Fällen außerhalb der Öffnungszeiten wählen Sie die Gesundheitsnummer 1450, in Notfällen 144.',
          textTr:
            'Muayenehanemize hoş geldiniz! Randevular telefonla ya da internetten verilir. Lütfen her ziyarete e-card’ınızı getirin. Kan alma işlemleri pazartesiden cumaya 7:30 ile 9:30 arasında yapılır — lütfen aç karnına gelin. Reçeteler bir telefon görüşmesinden sonra elektronik olarak e-card’ınıza kaydedilir ve her eczaneden alınabilir. Çalışma saatleri dışında acil durumlarda 1450 sağlık hattını, hayati acil durumlarda 144’ü arayın.',
          questions: [
            { q: 'Wann wird Blut abgenommen?', a: 'Von Montag bis Freitag zwischen 7:30 und 9:30 Uhr.' },
            { q: 'Wie bekommt man ein Rezept?', a: 'Nach einem Anruf wird es auf der e-card gespeichert und man holt es in der Apotheke ab.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Heute wird zuerst Ihr Blutdruck gemessen.', answer: 'Heute wird zuerst Ihr Blutdruck gemessen.', tr: 'Bugün önce tansiyonunuz ölçülüyor.' },
            { kind: 'fill', promptMd: '"Hasta doktor tarafından muayene ediliyor." → Der Patient ___ von der Ärztin untersucht.', blanks: [{ answer: 'wird' }] },
            { kind: 'fill', promptMd: '"Sonuçlar size gönderiliyor." → Die Ergebnisse werden Ihnen ___ . (schicken)', blanks: [{ answer: 'geschickt' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wenn etwas auffällig ist, werden Sie ___ .', blanks: [{ answer: 'angerufen' }], audioText: 'Wenn etwas auffällig ist, werden Sie angerufen.', hint: 'Bir şey dikkat çekerse aranırsınız.' },
            { kind: 'mc', promptMd: '"Ich werde untersucht." ne demek?', options: ['Muayene ediliyorum.', 'Muayene edeceğim.', 'Muayene ettim.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Bilgi metni) Kan almaya nasıl gelinmeli?', options: ['Aç karnına', 'Yemekten hemen sonra', 'Randevusuz, akşam'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Randevular telefonla verilir."', answer: 'Termine werden telefonisch vergeben', alts: ['Die Termine werden telefonisch vergeben', 'Termine werden am Telefon vergeben'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Untersuchung', right: 'muayene' }, { left: 'die Behandlung', right: 'tedavi' }, { left: 'der Facharzt', right: 'uzman doktor' }, { left: 'nüchtern', right: 'aç karnına' }, { left: 'der Blutdruck', right: 'tansiyon' }] },
            { kind: 'order', promptMd: '„Bu muayenehanede insan çabuk tedavi ediliyor.“', words: ['In', 'dieser', 'Ordination', 'wird', 'man', 'schnell', 'behandelt.'], answer: 'In dieser Ordination wird man schnell behandelt.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Doktor diz için ne öneriyor?', audioText: 'Das sollte von einem Facharzt angeschaut werden. Ich gebe Ihnen eine Überweisung mit.', options: ['Bir uzmana sevk', 'Hemen ameliyat', 'Bir hafta spor yapmak'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Rezepte werden nach einem Anruf elektronisch auf Ihre e-card gespeichert und können in jeder Apotheke abgeholt werden.', statement: 'Man muss das Rezept persönlich in der Ordination abholen.', answer: false, explanation: 'reçete e-card’a kaydediliyor, eczaneden alınıyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Son doktor ziyaretini 1 dakika anlat: önce ne yapıldı, sonra ne? Edilgen yapıyı en az üç kez kullan (… wird gemessen, … wird abgenommen, … werde untersucht).',
          modelPhrases: [
            'Zuerst wird man an der Anmeldung nach der e-card gefragt. = Önce kayıtta e-card soruluyor.',
            'Dann wird der Blutdruck gemessen. = Sonra tansiyon ölçülüyor.',
            'Ich werde gründlich untersucht. = Ayrıntılı muayene ediliyorum.',
            'Die Ergebnisse werden mir später geschickt. = Sonuçlar bana sonra gönderiliyor.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir muayenehane için kısa bir "hasta bilgilendirme" metni yaz (5–6 cümle): randevular nasıl verilir, neler getirilmeli, kan alma ne zaman yapılır. Her cümlede edilgen yapı kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Etken mi, edilgen mi?',
              buckets: ['etken (Aktiv)', 'edilgen (Passiv)'],
              items: [{ text: 'Die Ärztin misst den Blutdruck.', bucket: 0 }, { text: 'Der Arzt untersucht den Patienten.', bucket: 0 }, { text: 'Die Pflegerin bringt das Essen.', bucket: 0 }, { text: 'Der Blutdruck wird gemessen.', bucket: 1 }, { text: 'Der Patient wird untersucht.', bucket: 1 }, { text: 'Das Essen wird gebracht.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Der Blutdruck wird misst.',
              wrongIndex: 3,
              fix: 'gemessen',
              explanation: 'werden + Partizip II: wird gemessen.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Hasta kadın, doktor tarafından muayene ediliyor.“',
              sentence: 'Die Patientin werden von der Ärztin untersucht.',
              wrongIndex: 2,
              fix: 'wird',
              explanation: 'die Patientin (tekil) → wird.',
            },
            {
              kind: 'spot',
              promptMd: 'Edat (von) doğru; artikeli düzelt.',
              sentence: 'Die Patientin wird von die Ärztin untersucht.',
              wrongIndex: 4,
              fix: 'der',
              explanation: 'von + Dativ: von der Ärztin.',
            },
            {
              kind: 'speak',
              text: 'Der Blutdruck wird gemessen.',
              tr: 'Tansiyon ölçülüyor.',
            },
            {
              kind: 'speak',
              text: 'Wann wird das Blut abgenommen?',
              tr: 'Kan ne zaman alınıyor?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m04-l2',
      order: 2,
      title: 'Hastanede: Passiv Präteritum ve Perfekt',
      canDo: 'Bir kazayı ya da hastane sürecini geçmiş zamanda edilgen yapıyla anlatabilirim (wurde gebracht, ist operiert worden).',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Im Krankenhaus',
          items: [
            { de: 'die Notaufnahme', tr: 'acil servis', pron: 'noot-auf-naame', article: 'die' },
            { de: 'die Rettung', tr: 'ambulans (AT; DE: der Rettungswagen), kurtarma', pron: 'retung', article: 'die' },
            { de: 'die Verletzung', tr: 'yaralanma', pron: 'fer-letsung', article: 'die', plural: 'die Verletzungen' },
            { de: 'die Wunde', tr: 'yara', pron: 'vunde', article: 'die', plural: 'die Wunden' },
            { de: 'der Verband', tr: 'sargı, bandaj', pron: 'fer-bant', article: 'der', plural: 'die Verbände' },
            { de: 'die Operation', tr: 'ameliyat', pron: 'opera-tsyoon', article: 'die', plural: 'die Operationen' },
            { de: 'operieren', tr: 'ameliyat etmek', pron: 'ope-riirın' },
            { de: 'entlassen', tr: 'taburcu etmek', pron: 'ent-lasın' },
            { de: 'sich erholen', tr: 'iyileşmek, dinlenip toparlanmak', pron: 'zih er-hoolın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Passiv Präteritum ve Perfekt',
          explanationMd:
            '**Präteritum:** **wurde** + Partizip II — anlatı ve haberlerde yaygın: *Er **wurde** ins Krankenhaus **gebracht**.* **Perfekt:** **sein** + Partizip II + **worden** (geworden değil!): *Sie **ist** gestern **operiert worden**.* Günlük konuşmada ikisi de duyulur; yazılı anlatıda Präteritum daha sık. Yan cümlede çekimli fiil en sondadır: *…, weil sie gestern operiert worden **ist**.*',
          tables: [
            {
              headers: ['Zaman', 'Kuruluş', 'Örnek'],
              rows: [
                ['Präsens', 'wird + P II', 'Die Wunde wird verbunden.'],
                ['Präteritum', 'wurde + P II', 'Die Wunde wurde verbunden.'],
                ['Perfekt', 'ist + P II + worden', 'Die Wunde ist verbunden worden.'],
              ],
            },
          ],
          examples: [
            { de: 'Nach dem Unfall wurde die Rettung gerufen.', tr: 'Kazadan sonra ambulans çağrıldı.' },
            { de: 'Der Patient ist am Montag entlassen worden.', tr: 'Hasta pazartesi günü taburcu edildi.' },
            { de: 'In der Notaufnahme wurde ich sofort behandelt.', tr: 'Acil serviste hemen tedavi edildim.' },
          ],
          pitfalls: [
            'Edilgen Perfekt’te "worden": ist operiert worden (ist operiert geworden ✗).',
            'Präteritum çekimi: ich/er wurde, du wurdest, wir/sie wurden.',
            'Durum anlatan "sein + P II" de var: Die Wunde ist verbunden. (Yara sarılı.) — işlem değil sonuç.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hastanede ziyaret',
          register: 'informell',
          lines: [
            { speaker: 'Kathi', de: 'Rupert! Was ist denn passiert? Ich habe gehört, du wurdest mit der Rettung gebracht.', tr: 'Rupert! Ne oldu? Ambulansla getirildiğini duydum.' },
            { speaker: 'Rupert', de: 'Ja, ich bin beim Radfahren gestürzt. Mein Arm wurde in der Notaufnahme geröntgt – er war gebrochen.', tr: 'Evet, bisiklet sürerken düştüm. Kolum acil serviste röntgenle çekildi — kırıktı.' },
            { speaker: 'Kathi', de: 'Oje! Und bist du operiert worden?', tr: 'Eyvah! Ameliyat edildin mi?' },
            { speaker: 'Rupert', de: 'Ja, gestern. Die Operation ist gut gegangen, und die Wunde wird jeden Tag neu verbunden.', tr: 'Evet, dün. Ameliyat iyi geçti ve yara her gün yeniden sarılıyor.' },
            { speaker: 'Kathi', de: 'Wann wirst du entlassen?', tr: 'Ne zaman taburcu ediliyorsun?' },
            { speaker: 'Rupert', de: 'Vielleicht am Freitag. Dann muss ich mich noch zwei Wochen zu Hause erholen.', tr: 'Belki cuma. Sonra iki hafta daha evde toparlanmam gerekiyor.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Unfall auf der Skipiste',
          textDe:
            'Am Samstagvormittag kam es auf einer Skipiste in Tirol zu einem Unfall. Eine 34-jährige Urlauberin stürzte und verletzte sich am Knie. Sie wurde von der Pistenrettung erstversorgt und mit einem Hubschrauber ins Krankenhaus geflogen. Dort wurde sie noch am selben Tag operiert. Laut Krankenhaus geht es der Frau gut; sie soll in einigen Tagen entlassen werden. Die Pistenrettung erinnert daran, dass Helme Kopfverletzungen verhindern können, und bittet alle Skifahrer, auf markierten Pisten zu bleiben.',
          textTr:
            'Cumartesi öğleden önce Tirol’de bir kayak pistinde kaza oldu. 34 yaşında bir tatilci kadın düştü ve dizinden yaralandı. Pist kurtarma ekibi tarafından ilk müdahalesi yapıldı ve helikopterle hastaneye götürüldü. Orada aynı gün ameliyat edildi. Hastaneye göre kadının durumu iyi; birkaç gün içinde taburcu edilmesi bekleniyor. Pist kurtarma ekibi, kaskların baş yaralanmalarını önleyebileceğini hatırlatıyor ve tüm kayakçılardan işaretli pistlerde kalmalarını rica ediyor.',
          questions: [
            { q: 'Wie wurde die Frau ins Krankenhaus gebracht?', a: 'Sie wurde mit einem Hubschrauber geflogen.' },
            { q: 'Wann wurde sie operiert?', a: 'Noch am selben Tag.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Nach dem Unfall wurde die Rettung gerufen.', answer: 'Nach dem Unfall wurde die Rettung gerufen.', tr: 'Kazadan sonra ambulans çağrıldı.' },
            { kind: 'fill', promptMd: '"Hasta pazartesi taburcu edildi." → Der Patient ist am Montag entlassen ___ .', blanks: [{ answer: 'worden' }] },
            { kind: 'fill', promptMd: '"Acil serviste hemen tedavi edildim." → In der Notaufnahme ___ ich sofort behandelt.', blanks: [{ answer: 'wurde' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die Wunde wird jeden Tag neu ___ .', blanks: [{ answer: 'verbunden' }], audioText: 'Die Wunde wird jeden Tag neu verbunden.', hint: 'Yara her gün yeniden sarılıyor.' },
            { kind: 'mc', promptMd: '"Sie ___ gestern operiert worden."', options: ['ist', 'hat', 'wird'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Haber) Kadın neresinden yaralandı?', options: ['Dizinden', 'Başından', 'Kolundan'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kolum acil serviste röntgenle çekildi."', answer: 'Mein Arm wurde in der Notaufnahme geröntgt', alts: ['Mein Arm ist in der Notaufnahme geröntgt worden'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Notaufnahme', right: 'acil servis' }, { left: 'die Wunde', right: 'yara' }, { left: 'der Verband', right: 'sargı' }, { left: 'entlassen', right: 'taburcu etmek' }, { left: 'sich erholen', right: 'toparlanmak' }] },
            { kind: 'order', promptMd: '„Aynı gün ameliyat edildi.“', words: ['Sie', 'wurde', 'noch', 'am', 'selben', 'Tag', 'operiert.'], answer: 'Sie wurde noch am selben Tag operiert.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Rupert ne zaman taburcu olabilir?', audioText: 'Vielleicht am Freitag. Dann muss ich mich noch zwei Wochen zu Hause erholen.', options: ['Belki cuma', 'Bugün', 'İki hafta sonra'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Sie wurde von der Pistenrettung erstversorgt und mit einem Hubschrauber ins Krankenhaus geflogen.', statement: 'Die Frau ist mit dem Auto ins Krankenhaus gefahren.', answer: false, explanation: 'helikopterle götürüldü → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sen ya da tanıdığın biri bir kaza geçirdi ya da hastanede kaldı (gerçek ya da hayalî). 1–2 dakika anlat: ne oldu, kim çağrıldı, ne yapıldı, nasıl toparlandı? Edilgen Präteritum ve Perfekt kullan.',
          modelPhrases: [
            'Mein Bruder wurde nach einem Unfall ins Krankenhaus gebracht. = Erkek kardeşim bir kazadan sonra hastaneye götürüldü.',
            'Er ist sofort untersucht worden. = Hemen muayene edildi.',
            'Die Wunde wurde genäht und verbunden. = Yara dikildi ve sarıldı.',
            'Nach drei Tagen wurde er entlassen und hat sich zu Hause erholt. = Üç gün sonra taburcu edildi ve evde toparlandı.',
          ],
        },
        {
          type: 'task',
          instruction: 'Kısa bir "haber" yaz (6–8 cümle): bir şehirde ya da dağda küçük bir kaza oldu. Ne oldu, kim yardım etti, kişi nereye götürüldü, şu an nasıl? En az dört edilgen cümle kullan (wurde …, ist … worden).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Edilgen hangi zamanda?',
              buckets: ['Präteritum (wurde)', 'Perfekt (ist … worden)'],
              items: [{ text: 'Er wurde ins Krankenhaus gebracht.', bucket: 0 }, { text: 'Das Bein wurde geröntgt.', bucket: 0 }, { text: 'Sie wurde sofort operiert.', bucket: 0 }, { text: 'Er ist ins Krankenhaus gebracht worden.', bucket: 1 }, { text: 'Das Bein ist geröntgt worden.', bucket: 1 }, { text: 'Sie ist sofort operiert worden.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Sie ist gestern operiert geworden.',
              wrongIndex: 4,
              fix: 'worden',
              explanation: 'Edilgen Perfekt: ist … operiert worden (geworden değil).',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Kayakçı helikopterle alındı.“',
              sentence: 'Der Skifahrer wurden mit dem Hubschrauber geholt.',
              wrongIndex: 2,
              fix: 'wurde',
              explanation: 'der Skifahrer (tekil) → wurde.',
            },
            {
              kind: 'spot',
              sentence: 'Er hat ins Krankenhaus gebracht worden.',
              wrongIndex: 1,
              fix: 'ist',
              explanation: 'Edilgen Perfekt sein alır: ist … gebracht worden.',
            },
            {
              kind: 'speak',
              text: 'Er wurde mit dem Hubschrauber ins Krankenhaus gebracht.',
              tr: 'Helikopterle hastaneye götürüldü.',
            },
            {
              kind: 'speak',
              text: 'Sie ist gestern operiert worden.',
              tr: 'Dün ameliyat edildi.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m04-l3',
      order: 3,
      title: 'İyi Yaşam ve Önleme: Modalverb + Passiv',
      canDo: 'İlaç talimatlarını ve sağlıklı yaşam önerilerini anlayabilir; kuralları modal fiil + edilgen yapıyla (muss eingenommen werden, sollte vermieden werden) ifade edebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Vorsorge & Wohlbefinden',
          items: [
            { de: 'die Vorsorgeuntersuchung', tr: 'koruyucu sağlık kontrolü, check-up', pron: 'foor-zorge-untır-zuuhung', article: 'die', plural: 'die Vorsorgeuntersuchungen' },
            { de: 'die Impfung', tr: 'aşı (aşılama)', pron: 'impfung', article: 'die', plural: 'die Impfungen' },
            { de: 'einnehmen', tr: '(ilaç) almak, kullanmak', pron: 'ayn-neemın' },
            { de: 'die Nebenwirkung', tr: 'yan etki', pron: 'neebın-virkung', article: 'die', plural: 'die Nebenwirkungen' },
            { de: 'vorbeugen', tr: 'önlemek, önceden korunmak (+ Dativ)', pron: 'foor-boygın' },
            { de: 'die Ernährung', tr: 'beslenme', pron: 'er-neerung', article: 'die' },
            { de: 'die Entspannung', tr: 'gevşeme, rahatlama', pron: 'ent-şpanung', article: 'die' },
            { de: 'gestresst', tr: 'stresli', pron: 'ge-ştrest' },
            { de: 'das Wohlbefinden', tr: 'iyi hissetme, esenlik', pron: 'vool-bı-findın', article: 'das' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Modalverb + Passiv: muss … werden',
          explanationMd:
            'Kural, talimat ve önerilerde sık: **Modalverb** (çekimli, 2. sırada) + **Partizip II + werden** (sonda): *Die Tablette **muss** nach dem Essen **eingenommen werden**.* · *Zucker **sollte** am Abend **vermieden werden**.* · *Das Medikament **darf** nicht mit Alkohol **kombiniert werden**.* Yan cümlede modal fiil en sona gider: *…, dass die Impfung jedes Jahr **aufgefrischt werden muss**.* Aynı anlamı **man** ile de söyleyebilirsin: *Man muss die Tablette nach dem Essen einnehmen.*',
          tables: [
            {
              headers: ['Modal', 'Örnek', 'Anlam'],
              rows: [
                ['müssen', 'Die Tropfen müssen kühl gelagert werden.', 'serin yerde saklanmalı'],
                ['sollen', 'Die Salbe soll zweimal täglich aufgetragen werden.', 'günde iki kez sürülmeli'],
                ['dürfen (nicht)', 'Das Medikament darf nicht geteilt werden.', 'bölünmemeli'],
                ['können', 'Viele Krankheiten können durch Impfungen verhindert werden.', 'önlenebilir'],
              ],
            },
          ],
          examples: [
            { de: 'Die Tablette muss mit viel Wasser eingenommen werden.', tr: 'Tablet bol suyla alınmalı.' },
            { de: 'Stress kann durch Bewegung und Entspannung reduziert werden.', tr: 'Stres hareket ve gevşemeyle azaltılabilir.' },
            { de: 'Die Vorsorgeuntersuchung sollte regelmäßig gemacht werden.', tr: 'Check-up düzenli olarak yaptırılmalı.' },
          ],
          pitfalls: [
            'Sıra sonda: eingenommen werden (werden eingenommen ✗).',
            'Yan cümlede: …, weil sie gekühlt werden muss (…, weil sie muss gekühlt werden ✗).',
            'Mantık: Die Tablette muss eingenommen werden = tableti (birinin) alması gerekir — tabletin kendisi bir şey yapmaz.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Eczanede ilaç kullanımı',
          register: 'formell',
          lines: [
            { speaker: 'Gülben', de: 'Guten Tag, ich habe hier ein Rezept. Wie muss das Medikament eingenommen werden?', tr: 'İyi günler, burada bir reçetem var. İlaç nasıl kullanılmalı?' },
            { speaker: 'Apothekerin', de: 'Zweimal täglich eine Tablette, morgens und abends. Sie sollte immer nach dem Essen eingenommen werden.', tr: 'Günde iki kez bir tablet, sabah ve akşam. Her zaman yemekten sonra alınmalı.' },
            { speaker: 'Gülben', de: 'Gibt es Nebenwirkungen?', tr: 'Yan etkileri var mı?' },
            { speaker: 'Apothekerin', de: 'Manchmal wird man etwas müde. Und das Medikament darf nicht mit Alkohol kombiniert werden.', tr: 'Bazen insan biraz yorgun oluyor. Ve ilaç alkolle birlikte kullanılmamalı.' },
            { speaker: 'Gülben', de: 'Verstanden. Kann die Packung im Badezimmer aufbewahrt werden?', tr: 'Anladım. Kutu banyoda saklanabilir mi?' },
            { speaker: 'Apothekerin', de: 'Besser nicht – sie sollte trocken und bei Zimmertemperatur gelagert werden. Gute Besserung!', tr: 'Daha iyisi hayır — kuru ve oda sıcaklığında saklanmalı. Geçmiş olsun!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Fünf Tipps für mehr Wohlbefinden im Arbeitsalltag',
          textDe:
            'Wer viel arbeitet und oft gestresst ist, sollte auf kleine Pausen achten. Erstens: Lange Sitzzeiten sollten jede Stunde durch kurze Bewegung unterbrochen werden. Zweitens: Bei der Ernährung kann viel erreicht werden – Obst, Gemüse und genug Wasser helfen mehr als der dritte Kaffee. Drittens: Abends sollte das Handy eine Stunde vor dem Schlafen weggelegt werden. Viertens: Für Entspannung genügen oft schon zehn Minuten Spazierengehen. Fünftens: Vorsorgeuntersuchungen und empfohlene Impfungen sollten nicht vergessen werden, denn vielen Krankheiten kann man so vorbeugen.',
          textTr:
            'Çok çalışan ve sık sık stresli olan kişi küçük molalara dikkat etmeli. Birincisi: Uzun oturma süreleri her saat kısa bir hareketle bölünmeli. İkincisi: Beslenmeyle çok şey başarılabilir — meyve, sebze ve yeterince su, üçüncü kahveden daha çok yardımcı olur. Üçüncüsü: Akşamları telefon uyumadan bir saat önce bir kenara bırakılmalı. Dördüncüsü: Rahatlamak için çoğu zaman on dakikalık bir yürüyüş bile yeter. Beşincisi: Check-up’lar ve önerilen aşılar unutulmamalı, çünkü birçok hastalığı böyle önleyebilirsin.',
          questions: [
            { q: 'Wie oft sollte langes Sitzen unterbrochen werden?', a: 'Jede Stunde.' },
            { q: 'Wann sollte das Handy weggelegt werden?', a: 'Eine Stunde vor dem Schlafen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Die Tablette muss nach dem Essen eingenommen werden.', answer: 'Die Tablette muss nach dem Essen eingenommen werden.', tr: 'Tablet yemekten sonra alınmalı.' },
            { kind: 'fill', promptMd: '"İlaç alkolle birlikte kullanılmamalı." → Das Medikament darf nicht mit Alkohol kombiniert ___ .', blanks: [{ answer: 'werden' }] },
            { kind: 'fill', promptMd: '"Stres hareketle azaltılabilir." → Stress ___ durch Bewegung reduziert werden.', blanks: [{ answer: 'kann' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Sie sollte trocken und bei Zimmertemperatur ___ werden.', blanks: [{ answer: 'gelagert' }], audioText: 'Sie sollte trocken und bei Zimmertemperatur gelagert werden.', hint: 'Kuru ve oda sıcaklığında saklanmalı.' },
            { kind: 'mc', promptMd: 'Doğru sıra hangisi? "…, weil die Salbe zweimal täglich ___."', options: ['aufgetragen werden muss', 'muss aufgetragen werden', 'werden aufgetragen muss'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Öneriler) Rahatlamak için ne yeter?', options: ['On dakikalık yürüyüş', 'Üçüncü kahve', 'Uzun televizyon akşamı'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Check-up düzenli olarak yaptırılmalı."', answer: 'Die Vorsorgeuntersuchung sollte regelmäßig gemacht werden', alts: ['Die Vorsorgeuntersuchung muss regelmäßig gemacht werden', 'Vorsorgeuntersuchungen sollten regelmäßig gemacht werden'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Impfung', right: 'aşı' }, { left: 'die Nebenwirkung', right: 'yan etki' }, { left: 'einnehmen', right: '(ilaç) almak' }, { left: 'die Ernährung', right: 'beslenme' }, { left: 'gestresst', right: 'stresli' }] },
            { kind: 'order', promptMd: '„Birçok hastalık aşılarla önlenebilir.“', words: ['Viele', 'Krankheiten', 'können', 'durch', 'Impfungen', 'verhindert', 'werden.'], answer: 'Viele Krankheiten können durch Impfungen verhindert werden.' },
            { kind: 'mc', promptMd: '🎧 Dinle: İlaç ne zaman alınmalı?', audioText: 'Zweimal täglich eine Tablette, morgens und abends, immer nach dem Essen.', options: ['Sabah ve akşam, yemekten sonra', 'Yalnızca sabah aç karnına', 'Günde bir kez yatmadan önce'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Bei der Ernährung kann viel erreicht werden – Obst, Gemüse und genug Wasser helfen mehr als der dritte Kaffee.', statement: 'Laut Text hilft der dritte Kaffee am meisten.', answer: false, explanation: 'meyve, sebze ve su daha çok yardımcı → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir arkadaşına sağlıklı bir iş günü için 1–2 dakika öneri ver: nelere dikkat edilmeli, neler yapılmalı, neler kaçınılmalı? En az üç modal fiil + edilgen yapı kullan.',
          modelPhrases: [
            'Lange Sitzzeiten sollten unterbrochen werden. = Uzun oturma süreleri bölünmeli.',
            'Genug Wasser muss getrunken werden. = Yeterince su içilmeli.',
            'Der Bildschirm sollte am Abend ausgeschaltet werden. = Ekran akşam kapatılmalı.',
            'Mit Bewegung kann viel Stress abgebaut werden. = Hareketle çok stres atılabilir.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da sağlık sistemi: Kassenarzt, Wahlarzt, Vorsorge',
          bodyMd:
            'Avusturya’da muayenehaneye **Ordination**, ambulansa günlük dilde **Rettung** denir (Almanya: *Praxis*, *Rettungswagen*). **Kassenarzt** sigortayla (e-card) doğrudan çalışır; **Wahlarzt** ise ücretini önce sen ödersin, sigorta yalnızca bir kısmını geri öder. Yetişkinler için yılda bir **Vorsorgeuntersuchung** sigorta kapsamında yapılabilir. Telefonla sağlık danışmanlığı için **1450**, hayati acil durumda **144** ya da **112** aranır. Kapsam ve koşullar sigortana göre değişebilir — **resmî sayfaları kontrol et**. Bu bilgiler dil öğrenimi içindir, tıbbi tavsiye değildir.',
        },
        {
          type: 'task',
          instruction: 'Bir ilacın ya da kremin kullanım talimatını kendi cümlelerinle yaz (6–8 cümle): nasıl ve ne zaman kullanılmalı, nerede saklanmalı, neye dikkat edilmeli. Her cümlede modal fiil + edilgen yapı kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Talimat ne diyor?',
              buckets: ['zorunlu', 'yasak', 'öneri'],
              items: [{ text: 'Die Tablette muss nach dem Essen eingenommen werden.', bucket: 0 }, { text: 'Das Rezept muss vorgezeigt werden.', bucket: 0 }, { text: 'Das Medikament darf nicht mit Alkohol kombiniert werden.', bucket: 1 }, { text: 'Die Salbe darf nicht auf offene Wunden aufgetragen werden.', bucket: 1 }, { text: 'Zucker sollte am Abend vermieden werden.', bucket: 2 }, { text: 'Viel Wasser sollte getrunken werden.', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Die Tablette muss nach dem Essen eingenommen wird.',
              wrongIndex: 7,
              fix: 'werden',
              explanation: 'Modal + Passiv: eingenommen werden (sonda).',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Tabletler serin yerde saklanmalı.“',
              sentence: 'Die Tabletten muss kühl gelagert werden.',
              wrongIndex: 2,
              fix: 'müssen',
              explanation: 'die Tabletten (çoğul) → müssen.',
            },
            {
              kind: 'spot',
              sentence: 'Zucker sollte am Abend vermeiden werden.',
              wrongIndex: 4,
              fix: 'vermieden',
              explanation: 'Partizip II: vermieden.',
            },
            {
              kind: 'speak',
              text: 'Die Tablette muss nach dem Essen eingenommen werden.',
              tr: 'Tablet yemekten sonra alınmalı.',
            },
            {
              kind: 'speak',
              text: 'Das Medikament darf nicht mit Alkohol kombiniert werden.',
              tr: 'İlaç alkolle birlikte alınmamalı.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m04-test',
    title: 'Modül 4 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Der Blutdruck ___ gemessen." (şimdi)', options: ['wird', 'wurde', 'ist'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Muayene ediliyorum." → Ich ___ untersucht.', blanks: [{ answer: 'werde' }] },
      { kind: 'mc', promptMd: '"Die Patientin wird ___ Ärztin behandelt."', options: ['von der', 'durch die', 'mit der'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Ambulans çağrıldı." → Die Rettung ___ gerufen.', blanks: [{ answer: 'wurde' }] },
      { kind: 'mc', promptMd: '"Er ist gestern operiert ___ ."', options: ['worden', 'geworden', 'werden'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Die Tablette muss nach dem Essen ___ ."', options: ['eingenommen werden', 'werden eingenommen', 'einnehmen werden'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Kutu banyoda saklanabilir mi?" → ___ die Packung im Bad aufbewahrt werden?', blanks: [{ answer: 'Kann' }] },
      { kind: 'mc', promptMd: '"Ich werde untersuchen." ne demek?', options: ['İnceleyeceğim.', 'Muayene ediliyorum.', 'Muayene edildim.'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Hasta pazartesi taburcu edildi."', answer: 'Der Patient wurde am Montag entlassen', alts: ['Der Patient ist am Montag entlassen worden', 'Die Patientin wurde am Montag entlassen', 'Die Patientin ist am Montag entlassen worden'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Notaufnahme', right: 'acil servis' }, { left: 'die Diagnose', right: 'teşhis' }, { left: 'die Nebenwirkung', right: 'yan etki' }, { left: 'nüchtern', right: 'aç karnına' }] },
      { kind: 'order', promptMd: '„Stres hareket ve gevşemeyle azaltılabilir.“', words: ['Stress', 'kann', 'durch', 'Bewegung', 'und', 'Entspannung', 'reduziert', 'werden.'], answer: 'Stress kann durch Bewegung und Entspannung reduziert werden.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Kan alma ne zaman yapılıyor?', audioText: 'Blutabnahmen werden von Montag bis Freitag zwischen halb acht und halb zehn durchgeführt.', options: ['Hafta içi 7:30–9:30', 'Her gün akşam', 'Yalnızca cumartesi'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Hastaya ne oldu?', audioText: 'Sie wurde mit dem Hubschrauber ins Krankenhaus geflogen und noch am selben Tag operiert.', options: ['Helikopterle götürüldü ve aynı gün ameliyat edildi', 'Evde tedavi edildi', 'Ertesi hafta muayene edildi'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Das Medikament darf nicht mit Alkohol kombiniert werden.', statement: 'Man kann das Medikament ohne Probleme mit Alkohol nehmen.', answer: false, explanation: 'alkolle birlikte kullanılmamalı → falsch.' },
    ],
  },
};
