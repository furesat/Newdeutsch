import type { Module } from '@/types/content';

// B1 · Modül 12 — ilişkiler ve duygular: dönüşlü fiil + edat (sich freuen auf/über, sich ärgern über, mich/mir),
// obwohl / trotzdem (karşıtlık), sodass / so … dass (sonuç). Metinler ve diyaloglar özgündür; konu seçimi Goethe B1
// kelime listesinin tema alanlarından (yalnız referans).
export const b1m12: Module = {
  id: 'b1-m12',
  order: 12,
  title: 'İlişkiler ve Duygular',
  titleDe: 'Beziehungen & Gefühle',
  goal: 'Duygularımı ve ilişkilerimi anlatabilir, bir tartışmayı ve barışmayı ifade edebilir, uzaktaki bir arkadaşa içten bir mesaj yazabilirim; dönüşlü fiilleri edatlarıyla, obwohl / trotzdem ve sodass / so … dass yapılarını kullanabilirim.',
  icon: 'Users',
  lessons: [
    {
      id: 'b1-m12-l1',
      order: 1,
      title: 'Duygularını Anlat: Dönüşlü Fiil + Edat',
      canDo: 'Neye sevindiğimi, neye kızdığımı ve ne için endişelendiğimi anlatabilir, dönüşlü fiilleri doğru edat ve zamirle kullanabilirim (Ich freue mich auf …, Ich mache mir Sorgen um …).',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Gefühle',
          items: [
            { de: 'das Gefühl', tr: 'duygu, his', pron: 'gı-füül', article: 'das', plural: 'die Gefühle' },
            { de: 'die Laune', tr: 'keyif, ruh hâli', pron: 'laune', article: 'die', plural: 'die Launen' },
            { de: 'die Stimmung', tr: 'hava, atmosfer; ruh hâli', pron: 'ştimung', article: 'die', plural: 'die Stimmungen' },
            { de: 'sich freuen (auf / über)', tr: '(bir şeyi) dört gözle beklemek / (bir şeye) sevinmek', pron: 'zih froyın' },
            { de: 'sich ärgern (über)', tr: '(bir şeye) kızmak, sinirlenmek', pron: 'zih ergırn' },
            { de: 'sich aufregen (über)', tr: '(bir şey yüzünden) heyecanlanmak, sinirlenip söylenmek', pron: 'zih auf-reegın' },
            { de: 'sich Sorgen machen (um)', tr: '(biri/bir şey için) endişelenmek', pron: 'zih zorgın mahın' },
            { de: 'dankbar', tr: 'minnettar', pron: 'dank-baar' },
            { de: 'enttäuscht', tr: 'hayal kırıklığına uğramış', pron: 'ent-toyşt' },
            { de: 'erleichtert', tr: 'rahatlamış, içi rahatlamış', pron: 'er-layhtırt' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Dönüşlü fiiller + edat',
          explanationMd:
            'Birçok duygu fiili **dönüşlüdür** ve sabit bir **edatla** gelir: *sich freuen **auf** + Akk* (gelecekteki bir şeyi dört gözle beklemek) ama *sich freuen **über** + Akk* (olmuş / şu anki bir şeye sevinmek); *sich ärgern **über** + Akk*, *sich aufregen **über** + Akk*, *sich verabreden **mit** + Dat*, *sich bedanken **bei** + Dat **für** + Akk*, *sich Sorgen machen **um** + Akk*. Dönüşlü zamir çoğunlukla **Akkusativ**tir: *mich, dich, sich, uns, euch, sich*. Cümlede başka bir Akkusativ nesne varsa zamir **Dativ** olur (yalnız *ich* ve *du* farklı görünür): *Ich mache **mir** Sorgen.* · *Du wünschst **dir** ein Fahrrad.* Soru: şey için **wo(r)- + edat** (*Worauf freust du dich?*), kişi için **edat + wen/wem** (*Um wen machst du dir Sorgen?*).',
          tables: [
            {
              headers: ['Kişi', 'Akkusativ', 'Dativ', 'Örnek'],
              rows: [
                ['ich', 'mich', 'mir', 'Ich freue mich. / Ich mache mir Sorgen.'],
                ['du', 'dich', 'dir', 'Du ärgerst dich. / Du wünschst dir Ruhe.'],
                ['er / sie / es', 'sich', 'sich', 'Sie regt sich auf.'],
                ['wir', 'uns', 'uns', 'Wir verabreden uns.'],
                ['ihr', 'euch', 'euch', 'Ihr bedankt euch.'],
                ['sie / Sie', 'sich', 'sich', 'Sie freuen sich auf den Urlaub.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich freue mich schon auf das Wochenende mit meiner Familie.', tr: 'Ailemle geçireceğim hafta sonunu şimdiden dört gözle bekliyorum.' },
            { de: 'Sie hat sich sehr über dein Geschenk gefreut.', tr: 'Hediyene çok sevindi.' },
            { de: 'Mach dir keine Sorgen um mich – mir geht es gut.', tr: 'Benim için endişelenme — iyiyim.' },
          ],
          pitfalls: [
            'auf = henüz olmamış: Ich freue mich auf die Ferien; über = olmuş: Ich freue mich über den Brief.',
            'Başka Akkusativ nesne varsa Dativ zamir: Ich mache mir Sorgen (Ich mache mich Sorgen ✗).',
            'Edatın hâli sabittir: sich ärgern über + Akk → über den Lärm (über dem Lärm ✗).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Telefonda: kötü bir günden sonra',
          register: 'informell',
          lines: [
            { speaker: 'Gretl', de: 'Du klingst so müde. Ist alles in Ordnung?', tr: 'Sesin çok yorgun geliyor. Her şey yolunda mı?' },
            { speaker: 'Anselm', de: 'Ach, ich habe mich heute so über meinen Chef geärgert. Er hat mein Projekt einfach einem Kollegen gegeben.', tr: 'Ah, bugün şefime çok kızdım. Projemi düpedüz bir meslektaşa verdi.' },
            { speaker: 'Gretl', de: 'Das verstehe ich. Da wäre ich auch enttäuscht. Hast du mit ihm darüber gesprochen?', tr: 'Anlıyorum. Ben de hayal kırıklığına uğrardım. Onunla bu konuda konuştun mu?' },
            { speaker: 'Anselm', de: 'Noch nicht. Ich wollte mich nicht vor allen aufregen. Morgen frage ich ihn in Ruhe.', tr: 'Henüz değil. Herkesin önünde sinirlenmek istemedim. Yarın sakin sakin soracağım.' },
            { speaker: 'Gretl', de: 'Gute Idee. Und mach dir nicht zu viele Sorgen. Worauf freust du dich am Wochenende?', tr: 'İyi fikir. Ve çok fazla endişelenme. Hafta sonu neyi dört gözle bekliyorsun?' },
            { speaker: 'Anselm', de: 'Auf unseren Ausflug in die Berge! Danke, dass du zuhörst – jetzt bin ich wirklich erleichtert.', tr: 'Dağa yapacağımız geziyi! Dinlediğin için teşekkürler — şimdi gerçekten rahatladım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Leserfrage – „Ich ärgere mich zu schnell“',
          textDe:
            'Liebe Redaktion, ich habe ein Problem: Ich ärgere mich zu schnell. Über den Lärm der Nachbarn, über volle Busse, über kleine Fehler im Büro. Danach habe ich schlechte Laune und bin unfreundlich zu meiner Familie. Was kann ich tun? – Antwort unserer Psychologin: Gefühle wie Ärger sind normal und oft ein wichtiges Signal. Wichtig ist, wie man damit umgeht. Atmen Sie zuerst tief durch, bevor Sie reagieren. Fragen Sie sich: Worüber genau rege ich mich auf – und ist es in einer Woche noch wichtig? Schreiben Sie abends drei Dinge auf, über die Sie sich gefreut haben oder für die Sie dankbar sind. Viele Menschen merken schon nach zwei Wochen, dass die Stimmung zu Hause besser wird.',
          textTr:
            'Sevgili yazı işleri, bir sorunum var: Çok çabuk kızıyorum. Komşuların gürültüsüne, dolu otobüslere, ofisteki küçük hatalara. Sonra keyfim kaçıyor ve aileme karşı kaba oluyorum. Ne yapabilirim? — Psikoloğumuzun cevabı: Kızgınlık gibi duygular normaldir ve çoğu zaman önemli bir işarettir. Önemli olan onunla nasıl başa çıktığınızdır. Tepki vermeden önce derin bir nefes alın. Kendinize sorun: Tam olarak neye sinirleniyorum — ve bu bir hafta sonra hâlâ önemli olacak mı? Akşamları sevindiğiniz ya da minnettar olduğunuz üç şeyi yazın. Birçok insan iki hafta sonra evdeki havanın düzeldiğini fark ediyor.',
          questions: [
            { q: 'Was soll man tun, bevor man reagiert?', a: 'Tief durchatmen.' },
            { q: 'Was soll man abends aufschreiben?', a: 'Drei Dinge, über die man sich gefreut hat oder für die man dankbar ist.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich freue mich schon auf das Wochenende.', answer: 'Ich freue mich schon auf das Wochenende.', tr: 'Hafta sonunu şimdiden dört gözle bekliyorum.' },
            { kind: 'fill', promptMd: '"Benim için endişelenme." → Mach ___ keine Sorgen um mich.', blanks: [{ answer: 'dir' }] },
            { kind: 'fill', promptMd: '"Gürültüye kızıyorum." → Ich ärgere mich ___ den Lärm.', blanks: [{ answer: 'über' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Jetzt bin ich wirklich ___ .', blanks: [{ answer: 'erleichtert' }], audioText: 'Danke, dass du zuhörst – jetzt bin ich wirklich erleichtert.', hint: 'Dinlediğin için teşekkürler — şimdi gerçekten rahatladım.' },
            { kind: 'mc', promptMd: '"Ich freue mich ___ die Ferien nächsten Monat."', options: ['auf', 'über', 'an'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Ich mache ___ Sorgen um meine Oma."', options: ['mir', 'mich', 'sich'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Psikolog akşamları ne yapmayı öneriyor?', options: ['Sevinilen ya da minnettar olunan üç şeyi yazmayı', 'Erken yatmayı', 'Komşularla konuşmayı'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Hediyene çok sevindim."', answer: 'Ich habe mich sehr über dein Geschenk gefreut', alts: ['Ich freue mich sehr über dein Geschenk', 'Ich habe mich über dein Geschenk sehr gefreut'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Gefühl', right: 'duygu' }, { left: 'die Laune', right: 'keyif' }, { left: 'dankbar', right: 'minnettar' }, { left: 'enttäuscht', right: 'hayal kırıklığına uğramış' }, { left: 'erleichtert', right: 'rahatlamış' }] },
            { kind: 'order', promptMd: '„Neyi dört gözle bekliyorsun?“', words: ['Worauf', 'freust', 'du', 'dich?'], answer: 'Worauf freust du dich?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Anselm neden kızgın?', audioText: 'Ach, ich habe mich heute so über meinen Chef geärgert. Er hat mein Projekt einfach einem Kollegen gegeben.', options: ['Şefi projesini başka birine verdi', 'Otobüs gecikti', 'Komşular gürültü yaptı'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Gefühle wie Ärger sind normal und oft ein wichtiges Signal.', statement: 'Ärger ist laut der Psychologin immer falsch.', answer: false, explanation: 'kızgınlık normaldir ve önemli bir işarettir → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Son zamanlarda seni sevindiren, kızdıran ve endişelendiren birer şeyi 1 dakika anlat. En az dört dönüşlü fiili edatıyla kullan (sich freuen auf / über, sich ärgern über, sich Sorgen machen um …).',
          modelPhrases: [
            'Ich freue mich sehr auf den Besuch meiner Eltern. = Ailemin ziyaretini dört gözle bekliyorum.',
            'Letzte Woche habe ich mich über eine nette Nachricht gefreut. = Geçen hafta hoş bir mesaja sevindim.',
            'Manchmal ärgere ich mich über die vollen Busse. = Bazen dolu otobüslere kızıyorum.',
            'Ich mache mir ein bisschen Sorgen um meine Prüfung. = Sınavım için biraz endişeleniyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir dergiye kısa bir okur mektubu yaz (6–8 cümle): seni sık sık kızdıran ya da endişelendiren bir şeyi anlat ve tavsiye iste. En az dört dönüşlü fiil + edat kullan ve bir kez Dativ zamir (mir / dir) kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'sich freuen auf mı, über mi?',
              buckets: ['auf (gelecek)', 'über (olmuş)'],
              items: [{ text: 'Ich freue mich ___ den Urlaub nächste Woche.', bucket: 0 }, { text: 'Wir freuen uns ___ das Wochenende.', bucket: 0 }, { text: 'Ich freue mich ___ deinen Besuch morgen.', bucket: 0 }, { text: 'Ich habe mich ___ das Geschenk gefreut.', bucket: 1 }, { text: 'Sie freut sich ___ die gute Note.', bucket: 1 }, { text: 'Er freut sich ___ deine Nachricht von gestern.', bucket: 1 }],
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Gelecek haftaki tatili dört gözle bekliyorum.“',
              sentence: 'Ich freue mich über den Urlaub nächste Woche.',
              wrongIndex: 3,
              fix: 'auf',
              explanation: 'Gelecekteki bir şey → sich freuen auf.',
            },
            {
              kind: 'spot',
              promptMd: 'Kendinden bahset (ich).',
              sentence: 'Ich ärgere dich über den Lärm.',
              wrongIndex: 2,
              fix: 'mich',
              explanation: 'ich → mich: Ich ärgere mich über …',
            },
            {
              kind: 'spot',
              sentence: 'Ich mache mich Sorgen um meinen Bruder.',
              wrongIndex: 2,
              fix: 'mir',
              explanation: 'sich Sorgen machen: Sorgen Akkusativ nesne, zamir Dativ → mir.',
            },
            {
              kind: 'speak',
              text: 'Ich freue mich auf das Wochenende.',
              tr: 'Hafta sonunu dört gözle bekliyorum.',
            },
            {
              kind: 'speak',
              text: 'Ich mache mir Sorgen um dich.',
              tr: 'Senin için endişeleniyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m12-l2',
      order: 2,
      title: 'Tartışma ve Barışma: obwohl / trotzdem',
      canDo: 'Bir tartışmayı ve barışmayı anlatabilir, özür dileyebilir, karşıtlığı obwohl (yan cümle) ve trotzdem (ana cümle) ile ifade edebilirim.',
      estMinutes: 15,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Streit & Versöhnung',
          items: [
            { de: 'sich streiten (mit / über)', tr: '(biriyle / bir konuda) tartışmak, kavga etmek', pron: 'zih ştraytın' },
            { de: 'sich entschuldigen (bei / für)', tr: '(birinden / bir şey için) özür dilemek', pron: 'zih ent-şuldigın' },
            { de: 'die Entschuldigung', tr: 'özür', pron: 'ent-şuldigung', article: 'die', plural: 'die Entschuldigungen' },
            { de: 'sich versöhnen', tr: 'barışmak', pron: 'zih fer-zöönın' },
            { de: 'das Missverständnis', tr: 'yanlış anlama, yanlış anlaşılma', pron: 'mis-fer-ştendnis', article: 'das', plural: 'die Missverständnisse' },
            { de: 'verzeihen', tr: 'affetmek', pron: 'fer-tsayın' },
            { de: 'nachgeben', tr: 'geri adım atmak, boyun eğmek', pron: 'naah-geebın' },
            { de: 'beleidigt', tr: 'kırgın, alınmış', pron: 'bı-laydigt' },
            { de: 'eifersüchtig', tr: 'kıskanç', pron: 'ayfır-zühtig' },
            { de: 'die Eifersucht', tr: 'kıskançlık', pron: 'ayfır-zuht', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 obwohl ve trotzdem',
          explanationMd:
            'İkisi de **beklenene ters** bir durumu anlatır (Türkçe *-e rağmen / yine de*), ama cümle yapısı farklıdır. **obwohl** bir **yan cümle** bağlacıdır → çekimli fiil **sonda**: *Wir haben uns gestritten, **obwohl** wir uns sehr mögen.* Yan cümle başa gelirse ana cümle **fiille** başlar: ***Obwohl** ich müde war, **bin** ich zur Party gegangen.* **trotzdem** ise bir **zarftır**; ana cümlede 1. konuma gelir ve fiil **hemen arkasından** gelir: *Ich war müde. **Trotzdem bin** ich zur Party gegangen.* Ortada da durabilir: *Ich bin **trotzdem** gegangen.* Hatırlatma: **trotz** + Genitiv bir edattır (*trotz des Streits*), cümle bağlamaz.',
          tables: [
            {
              headers: ['Yapı', 'Örnek', 'Fiil'],
              rows: [
                ['…, obwohl + yan cümle', 'Ich rufe sie an, obwohl ich beleidigt bin.', 'sonda'],
                ['Obwohl …, + fiil', 'Obwohl ich beleidigt bin, rufe ich sie an.', 'yan cümle sonda; ana cümle fiille başlar'],
                ['… . Trotzdem + fiil', 'Ich bin beleidigt. Trotzdem rufe ich sie an.', '2. konumda'],
                ['trotz + Genitiv', 'Trotz des Streits sind wir Freunde.', 'edat, fiil yok'],
              ],
            },
          ],
          examples: [
            { de: 'Obwohl es nur ein Missverständnis war, hat sie zwei Tage nicht mit mir gesprochen.', tr: 'Sadece bir yanlış anlama olmasına rağmen iki gün benimle konuşmadı.' },
            { de: 'Er hatte recht. Trotzdem hat er nachgegeben.', tr: 'Haklıydı. Yine de geri adım attı.' },
            { de: 'Ich habe mich entschuldigt, obwohl es nicht nur meine Schuld war.', tr: 'Sadece benim suçum olmamasına rağmen özür diledim.' },
          ],
          pitfalls: [
            'obwohl’dan sonra fiil sonda: obwohl ich müde bin (obwohl ich bin müde ✗).',
            'Trotzdem başta → hemen fiil: Trotzdem gehe ich (Trotzdem ich gehe ✗).',
            'obwohl ≠ trotz: trotz + isim (trotz des Regens), obwohl + cümle (obwohl es regnet).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kafede: bir tartışmadan sonra konuşmak',
          register: 'informell',
          lines: [
            { speaker: 'Traudl', de: 'Danke, dass du gekommen bist. Obwohl wir uns gestern so gestritten haben.', tr: 'Geldiğin için teşekkürler. Dün o kadar tartışmamıza rağmen.' },
            { speaker: 'Wendelin', de: 'Ehrlich gesagt war ich ziemlich beleidigt. Trotzdem wollte ich mit dir reden.', tr: 'Açıkçası oldukça kırgındım. Yine de seninle konuşmak istedim.' },
            { speaker: 'Traudl', de: 'Ich möchte mich bei dir entschuldigen. Ich glaube, das Ganze war ein Missverständnis.', tr: 'Senden özür dilemek istiyorum. Bence hepsi bir yanlış anlamaydı.' },
            { speaker: 'Wendelin', de: 'Ja, vielleicht. Ich war auch ein bisschen eifersüchtig, weil du nur noch Zeit für deine neuen Kollegen hattest.', tr: 'Evet, belki. Ben de biraz kıskandım, çünkü artık sadece yeni iş arkadaşlarına vakit ayırıyordun.' },
            { speaker: 'Traudl', de: 'Das verstehe ich. Sag es mir nächstes Mal einfach direkt, okay?', tr: 'Anlıyorum. Bir dahaki sefere bana doğrudan söyle, tamam mı?' },
            { speaker: 'Wendelin', de: 'Versprochen. Also – vertragen wir uns wieder? Ich verzeihe dir, wenn du den Kaffee zahlst!', tr: 'Söz. Eee — barışıyor muyuz? Kahveyi sen ödersen seni affediyorum!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Fünf Tipps für einen fairen Streit',
          textDe:
            'In jeder Beziehung gibt es Streit – zwischen Partnern, in der Familie oder unter Freunden. Das ist normal. Wichtig ist, dass man fair bleibt. Erstens: Sprechen Sie in Ich-Sätzen („Ich fühle mich übersehen“) statt „Du machst immer …“. Zweitens: Bleiben Sie beim Thema und holen Sie keine alten Geschichten hervor. Drittens: Hören Sie zu, auch wenn Sie anderer Meinung sind. Viertens: Machen Sie eine Pause, wenn es zu laut wird – obwohl das schwerfällt. Fünftens: Eine ehrliche Entschuldigung ist keine Schwäche. Wer nachgibt, verliert nicht, sondern zeigt Respekt. Und: Wer sich nach einem Streit versöhnt, hat oft danach ein stärkeres Vertrauen als vorher.',
          textTr:
            'Her ilişkide tartışma olur — partnerler arasında, ailede ya da arkadaşlar arasında. Bu normaldir. Önemli olan adil kalmaktır. Birincisi: "Sen hep …" yerine ben-cümleleriyle konuşun ("Kendimi görmezden gelinmiş hissediyorum"). İkincisi: Konuda kalın ve eski hikâyeleri açmayın. Üçüncüsü: Farklı düşünseniz de dinleyin. Dördüncüsü: Ses yükseldiğinde ara verin — zor olsa da. Beşincisi: İçten bir özür zayıflık değildir. Geri adım atan kaybetmez, saygı gösterir. Ve: Bir tartışmadan sonra barışanlar çoğu zaman öncekinden daha güçlü bir güvene sahip olur.',
          questions: [
            { q: 'Wie soll man sprechen statt „Du machst immer …“?', a: 'In Ich-Sätzen.' },
            { q: 'Was soll man tun, wenn es zu laut wird?', a: 'Eine Pause machen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich möchte mich bei dir entschuldigen.', answer: 'Ich möchte mich bei dir entschuldigen.', tr: 'Senden özür dilemek istiyorum.' },
            { kind: 'fill', promptMd: '"Haklıydı. Yine de geri adım attı." → Er hatte recht. ___ hat er nachgegeben.', blanks: [{ answer: 'Trotzdem' }] },
            { kind: 'fill', promptMd: '"Yorgun olmama rağmen partiye gittim." → ___ ich müde war, bin ich zur Party gegangen.', blanks: [{ answer: 'Obwohl' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Das Ganze war ein ___ .', blanks: [{ answer: 'Missverständnis' }], audioText: 'Ich glaube, das Ganze war ein Missverständnis.', hint: 'Bence hepsi bir yanlış anlamaydı.' },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Ich rufe sie an, obwohl ich beleidigt bin.', 'Ich rufe sie an, obwohl ich bin beleidigt.', 'Ich rufe sie an, trotzdem ich beleidigt bin.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Es regnete. ___ sind wir spazieren gegangen."', options: ['Trotzdem', 'Obwohl', 'Trotz'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Metne göre geri adım atan kişi ne gösterir?', options: ['Saygı', 'Zayıflık', 'Kıskançlık'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Tartışmamıza rağmen hâlâ arkadaşız." (obwohl)', answer: 'Obwohl wir uns gestritten haben, sind wir noch Freunde', alts: ['Wir sind noch Freunde, obwohl wir uns gestritten haben', 'Obwohl wir uns gestritten haben, sind wir immer noch Freunde', 'Wir sind immer noch Freunde, obwohl wir uns gestritten haben'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'sich versöhnen', right: 'barışmak' }, { left: 'verzeihen', right: 'affetmek' }, { left: 'nachgeben', right: 'geri adım atmak' }, { left: 'beleidigt', right: 'kırgın' }, { left: 'eifersüchtig', right: 'kıskanç' }] },
            { kind: 'order', promptMd: '„Yine de seninle konuşmak istedim.“', words: ['Trotzdem', 'wollte', 'ich', 'mit', 'dir', 'reden.'], answer: 'Trotzdem wollte ich mit dir reden.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Wendelin neden kıskandı?', audioText: 'Ich war auch ein bisschen eifersüchtig, weil du nur noch Zeit für deine neuen Kollegen hattest.', options: ['Traudl sadece yeni iş arkadaşlarına vakit ayırıyordu', 'Traudl yeni bir partner buldu', 'Traudl kahveyi ödemedi'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Eine ehrliche Entschuldigung ist keine Schwäche.', statement: 'Laut dem Text ist eine Entschuldigung eine Schwäche.', answer: false, explanation: 'içten bir özür zayıflık değildir → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir arkadaşınla, aile üyenle ya da iş arkadaşınla yaşadığın bir anlaşmazlığı 1–2 dakika anlat: konu neydi, kim ne hissetti, nasıl barıştınız? En az iki kez obwohl ve iki kez trotzdem kullan.',
          modelPhrases: [
            'Letztes Jahr habe ich mich mit meinem Bruder gestritten. = Geçen yıl kardeşimle tartıştım.',
            'Obwohl es nur um eine Kleinigkeit ging, waren wir beide beleidigt. = Küçük bir şey olmasına rağmen ikimiz de kırgındık.',
            'Ich war sauer. Trotzdem habe ich ihn angerufen. = Kızgındım. Yine de onu aradım.',
            'Am Ende haben wir uns versöhnt. = Sonunda barıştık.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir tartışmadan sonra arkadaşına bir özür mesajı yaz (6–8 cümle): ne oldu, ne hissettin, neden üzgünsün, bir dahaki sefere ne yapacaksın? En az bir obwohl, bir trotzdem ve sich entschuldigen bei / für kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'obwohl mu, trotzdem mi?',
              buckets: ['obwohl (fiil sonda)', 'trotzdem (fiil hemen sonra)'],
              items: [{ text: '…, obwohl ich müde bin.', bucket: 0 }, { text: '…, obwohl es regnet.', bucket: 0 }, { text: 'Obwohl wir gestritten haben, …', bucket: 0 }, { text: 'Ich bin müde, trotzdem gehe ich mit.', bucket: 1 }, { text: 'Es regnet. Trotzdem fahren wir.', bucket: 1 }, { text: 'Wir haben gestritten, trotzdem sind wir Freunde.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich bin müde, obwohl gehe ich mit.',
              wrongIndex: 3,
              fix: 'trotzdem',
              explanation: 'Fiil hemen sonra geliyor → trotzdem.',
            },
            {
              kind: 'spot',
              sentence: 'Er kommt mit, trotzdem er keine Zeit hat.',
              wrongIndex: 3,
              fix: 'obwohl',
              explanation: 'Fiil sonda → yan cümle: obwohl.',
            },
            {
              kind: 'spot',
              sentence: 'Es tut mich leid, dass ich so laut war.',
              wrongIndex: 2,
              fix: 'mir',
              explanation: 'Es tut mir leid (Dativ).',
            },
            {
              kind: 'speak',
              text: 'Obwohl wir gestritten haben, sind wir noch Freunde.',
              tr: 'Tartışmış olsak da hâlâ arkadaşız.',
            },
            {
              kind: 'speak',
              text: 'Es tut mir leid, ich war unfair.',
              tr: 'Özür dilerim, haksızlık ettim.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m12-l3',
      order: 3,
      title: 'Uzaktaki Dostluk: sodass / so … dass',
      canDo: 'Uzakta yaşayan biriyle ilişkimi anlatabilir, özlemimi ifade edebilir ve sonuçları sodass / so … dass ile bağlayabilirim.',
      estMinutes: 15,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Nähe & Distanz',
          items: [
            { de: 'vermissen', tr: 'özlemek', pron: 'fer-misın' },
            { de: 'sich melden (bei)', tr: '(birine) haber vermek, aramak/yazmak', pron: 'zih meldın' },
            { de: 'die Nähe', tr: 'yakınlık', pron: 'nee-e', article: 'die' },
            { de: 'einsam', tr: 'yalnız (kendini yalnız hisseden)', pron: 'ayn-zaam' },
            { de: 'das Vertrauen', tr: 'güven', pron: 'fer-trauın', article: 'das' },
            { de: 'ehrlich', tr: 'dürüst, içten', pron: 'eer-lih' },
            { de: 'sich trennen (von)', tr: '(birinden) ayrılmak', pron: 'zih trenın' },
            { de: 'die Trennung', tr: 'ayrılık', pron: 'trenung', article: 'die', plural: 'die Trennungen' },
            { de: 'die Umarmung', tr: 'sarılma, kucaklama', pron: 'um-armung', article: 'die', plural: 'die Umarmungen' },
            { de: 'der Liebeskummer', tr: 'aşk acısı', pron: 'liibıs-kumır', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 sodass ve so … dass (sonuç)',
          explanationMd:
            'Bir şeyin **sonucunu** anlatmak için iki yapı vardır; ikisi de **yan cümle** kurar → çekimli fiil **sonda**. **sodass** (ya da ayrı yazılışıyla *so dass*) virgülden sonra gelir: *Ich hatte viel Arbeit, **sodass** ich mich nicht melden **konnte**.* (… o yüzden haber veremedim). **so + sıfat/zarf … dass** ise ana cümlede bir **derecenin** sonucunu vurgular: *Ich war **so** müde, **dass** ich sofort eingeschlafen **bin**.* (o kadar yorgundum ki …). Karşılaştır: **deshalb** de sonuç bildirir ama ana cümlede fiil **2. konumdadır**: *Ich hatte viel Arbeit. **Deshalb konnte** ich mich nicht melden.* Ayrıca neden-sonuç ayrımı: **weil** = neden, **sodass** = sonuç.',
          tables: [
            {
              headers: ['Yapı', 'Örnek', 'Türkçe'],
              rows: [
                ['…, sodass + fiil sonda', 'Es regnete stark, sodass der Flug ausfiel.', '… yağdı, bu yüzden uçuş iptal oldu'],
                ['so + sıfat …, dass …', 'Sie war so glücklich, dass sie weinte.', 'o kadar mutluydu ki ağladı'],
                ['so viel / so oft …, dass …', 'Wir telefonieren so oft, dass die Entfernung kaum stört.', 'o kadar sık konuşuyoruz ki …'],
                ['deshalb + fiil 2.', 'Es regnete. Deshalb fiel der Flug aus.', 'bu yüzden (ana cümle)'],
              ],
            },
          ],
          examples: [
            { de: 'Meine beste Freundin ist nach Kanada gezogen, sodass wir uns nur noch online sehen.', tr: 'En yakın arkadaşım Kanada’ya taşındı, bu yüzden artık sadece internette görüşüyoruz.' },
            { de: 'Ich habe sie so vermisst, dass ich am Flughafen fast geweint habe.', tr: 'Onu o kadar özlemiştim ki havalimanında neredeyse ağlıyordum.' },
            { de: 'Die Zeitverschiebung ist so groß, dass wir meistens am Wochenende telefonieren.', tr: 'Saat farkı o kadar büyük ki genellikle hafta sonu telefonla konuşuyoruz.' },
          ],
          pitfalls: [
            'sodass yan cümle kurar → fiil sonda: sodass ich nicht kommen konnte (sodass konnte ich ✗).',
            'so … dass: so ana cümlede sıfatın önünde, dass virgülden sonra: so müde, dass … (so dass müde ✗).',
            'weil = neden, sodass = sonuç: Ich blieb zu Hause, weil ich krank war / Ich war krank, sodass ich zu Hause blieb.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Görüntülü görüşme: farklı şehirlerde yaşayan iki arkadaş',
          register: 'informell',
          lines: [
            { speaker: 'Irmgard', de: 'Endlich! Du hast dich drei Wochen nicht gemeldet. Ich habe mir schon Sorgen gemacht.', tr: 'Nihayet! Üç haftadır haber vermedin. Şimdiden endişelenmeye başlamıştım.' },
            { speaker: 'Poldi', de: 'Tut mir leid. Im neuen Job war so viel los, dass ich abends sofort eingeschlafen bin.', tr: 'Özür dilerim. Yeni işte o kadar çok şey vardı ki akşamları hemen uyuyakaldım.' },
            { speaker: 'Irmgard', de: 'Verstehe. Ich vermisse unsere Spaziergänge an der Salzach. Hier in Graz kenne ich noch kaum jemanden.', tr: 'Anlıyorum. Salzach kıyısındaki yürüyüşlerimizi özlüyorum. Burada Graz’da henüz neredeyse kimseyi tanımıyorum.' },
            { speaker: 'Poldi', de: 'Fühlst du dich einsam? Sei ehrlich.', tr: 'Kendini yalnız mı hissediyorsun? Dürüst ol.' },
            { speaker: 'Irmgard', de: 'Manchmal schon. Aber ich habe mich bei einem Chor angemeldet, sodass ich jetzt wenigstens dienstags unter Leuten bin.', tr: 'Bazen evet. Ama bir koroya yazıldım, böylece artık en azından salıları insanların arasındayım.' },
            { speaker: 'Poldi', de: 'Super Idee! Und im Mai komme ich dich besuchen – dann gibt es eine ganz lange Umarmung.', tr: 'Harika fikir! Mayısta da seni ziyarete geliyorum — o zaman upuzun bir sarılma var.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Freundschaft über 2.000 Kilometer',
          textDe:
            'Als Selin vor vier Jahren für ihr Studium nach Innsbruck zog, blieb ihre beste Freundin Derya in Izmir. „Am Anfang haben wir jeden Tag telefoniert“, erzählt Selin. „Dann hatte ich so viel zu tun, dass ich mich manchmal tagelang nicht gemeldet habe. Derya war enttäuscht, und wir hatten unseren ersten richtigen Streit.“ Heute haben die beiden feste Rituale: Jeden Sonntag gibt es einen Videoanruf, und einmal im Jahr besuchen sie sich. „Wir sind ehrlich zueinander, auch wenn es um schwierige Themen geht – zum Beispiel, als ich Liebeskummer hatte“, sagt Derya. „Die Entfernung ist groß, aber unser Vertrauen ist so stark, dass wir uns trotzdem nah fühlen.“',
          textTr:
            'Selin dört yıl önce üniversite için Innsbruck’a taşındığında en yakın arkadaşı Derya İzmir’de kaldı. "Başta her gün telefonda konuşuyorduk," diye anlatıyor Selin. "Sonra o kadar çok işim oldu ki bazen günlerce haber vermedim. Derya hayal kırıklığına uğradı ve ilk gerçek tartışmamızı yaşadık." Bugün ikisinin sabit ritüelleri var: Her pazar görüntülü görüşme yapıyorlar ve yılda bir kez birbirlerini ziyaret ediyorlar. "Zor konular söz konusu olduğunda bile birbirimize karşı dürüstüz — örneğin ben aşk acısı çektiğimde," diyor Derya. "Mesafe büyük ama güvenimiz o kadar güçlü ki yine de kendimizi yakın hissediyoruz."',
          questions: [
            { q: 'Warum hatten Selin und Derya ihren ersten Streit?', a: 'Weil Selin sich manchmal tagelang nicht gemeldet hat.' },
            { q: 'Welche Rituale haben die beiden heute?', a: 'Jeden Sonntag einen Videoanruf und einmal im Jahr einen Besuch.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich vermisse unsere Spaziergänge sehr.', answer: 'Ich vermisse unsere Spaziergänge sehr.', tr: 'Yürüyüşlerimizi çok özlüyorum.' },
            { kind: 'fill', promptMd: '"O kadar yorgundum ki hemen uyudum." → Ich war ___ müde, dass ich sofort eingeschlafen bin.', blanks: [{ answer: 'so' }] },
            { kind: 'fill', promptMd: '"Çok işim vardı, bu yüzden haber veremedim." → Ich hatte viel Arbeit, ___ ich mich nicht melden konnte.', blanks: [{ answer: 'sodass', alts: ['so dass'] }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Du hast dich drei Wochen nicht ___ .', blanks: [{ answer: 'gemeldet' }], audioText: 'Du hast dich drei Wochen nicht gemeldet.', hint: 'Üç haftadır haber vermedin.' },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Es regnete stark, sodass der Flug ausfiel.', 'Es regnete stark, sodass fiel der Flug aus.', 'Es regnete stark, sodass der Flug fiel aus.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Ich war krank, ___ ich zu Hause geblieben bin." (sonuç)', options: ['sodass', 'weil', 'obwohl'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Selin ve Derya ne sıklıkla görüntülü görüşüyor?', options: ['Her pazar', 'Her gün', 'Yılda bir'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Seni o kadar özledim ki hemen geldim." (so … dass)', answer: 'Ich habe dich so vermisst, dass ich sofort gekommen bin', alts: ['Ich habe dich so sehr vermisst, dass ich sofort gekommen bin', 'Ich habe dich so vermisst, dass ich gleich gekommen bin'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'vermissen', right: 'özlemek' }, { left: 'einsam', right: 'yalnız' }, { left: 'das Vertrauen', right: 'güven' }, { left: 'die Umarmung', right: 'sarılma' }, { left: 'der Liebeskummer', right: 'aşk acısı' }] },
            { kind: 'order', promptMd: '„Fazla vaktim yoktu, bu yüzden aramadım.“', words: ['Ich', 'hatte', 'wenig', 'Zeit,', 'sodass', 'ich', 'nicht', 'angerufen', 'habe.'], answer: 'Ich hatte wenig Zeit, sodass ich nicht angerufen habe.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Irmgard neden salıları insanların arasında?', audioText: 'Aber ich habe mich bei einem Chor angemeldet, sodass ich jetzt wenigstens dienstags unter Leuten bin.', options: ['Bir koroya yazıldı', 'Yeni bir işe başladı', 'Bir spor kursuna gidiyor'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Die Entfernung ist groß, aber unser Vertrauen ist so stark, dass wir uns trotzdem nah fühlen.', statement: 'Wegen der Entfernung fühlen sich die Freundinnen nicht mehr nah.', answer: false, explanation: 'güvenleri o kadar güçlü ki yine de yakın hissediyorlar → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Uzakta yaşayan bir arkadaşını ya da aile üyeni 1–2 dakika anlat: nerede yaşıyor, ne sıklıkla görüşüyorsunuz, neyi özlüyorsun, ilişkinizi nasıl canlı tutuyorsunuz? En az iki kez sodass ve bir kez so … dass kullan.',
          modelPhrases: [
            'Mein bester Freund wohnt in Istanbul, sodass wir uns nur selten sehen. = En yakın arkadaşım İstanbul’da yaşıyor, bu yüzden nadiren görüşüyoruz.',
            'Ich vermisse vor allem unsere langen Gespräche. = En çok uzun sohbetlerimizi özlüyorum.',
            'Wir schreiben uns so oft, dass ich alles von ihm weiß. = O kadar sık yazışıyoruz ki onunla ilgili her şeyi biliyorum.',
            'Ich melde mich jeden Sonntag bei meiner Mutter. = Her pazar anneme haber veririm.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da „Du“ teklifi ve zor anlarda destek',
          bodyMd:
            'Avusturya’da iş yerinde, derneklerde ve gençler arasında **du** çok yaygındır; resmî ortamlarda ise *Sie* ile başlanır. *Sie*’den *du*’ya geçişi genellikle yaşça büyük ya da daha kıdemli kişi önerir: *„Darf ich dir das Du anbieten?“* — kabul etmek için *„Gern, ich bin …“* demek yeter; bir kez geçildikten sonra genelde geri dönülmez. Yalnızlık, ayrılık ya da aşk acısı gibi zor anlarda Avusturya’da ücretsiz ve anonim telefon destek hatları vardır; örneğin **Telefonseelsorge (142)** ve çocuklar ile gençler için **Rat auf Draht (147)**. Acil bir durumda **112** / **144** aranır. Saatler ve hizmet kapsamı değişebilir — güncel bilgi için ilgili resmî sayfalara bakın.',
        },
        {
          type: 'task',
          instruction: 'Uzakta yaşayan bir arkadaşına uzun bir mesaj yaz (8–10 cümle): neden uzun süredir haber vermediğini açıkla, onu neden özlediğini anlat, hayatından haber ver ve bir buluşma öner. En az bir sodass, bir so … dass, bir dönüşlü fiil + edat ve bir obwohl ya da trotzdem kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Sonuç mu, sebep mi?',
              buckets: ['sonuç (sodass / so … dass)', 'sebep (weil)'],
              items: [{ text: '…, sodass wir oft telefonieren.', bucket: 0 }, { text: 'Sie wohnt so weit weg, dass …', bucket: 0 }, { text: '…, sodass ich sie selten sehe.', bucket: 0 }, { text: '…, weil sie in Izmir wohnt.', bucket: 1 }, { text: '…, weil ich sie vermisse.', bucket: 1 }, { text: '…, weil der Flug teuer ist.', bucket: 1 }],
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „O kadar uzakta oturuyor ki nadiren görüşüyoruz.“',
              sentence: 'Sie wohnt so weit weg, weil wir uns selten sehen.',
              wrongIndex: 5,
              fix: 'dass',
              explanation: 'so … dass = o kadar … ki (sonuç).',
            },
            {
              kind: 'spot',
              sentence: 'Ich war so müde, das ich sofort eingeschlafen bin.',
              wrongIndex: 4,
              fix: 'dass',
              explanation: 'Bağlaç dass çift s ile yazılır.',
            },
            {
              kind: 'spot',
              sentence: 'Der Flug war teuer, sodass ich mit dem Zug gefahren habe.',
              wrongIndex: 10,
              fix: 'bin',
              explanation: 'fahren (yer değiştirme) → ich bin … gefahren.',
            },
            {
              kind: 'speak',
              text: 'Sie wohnt so weit weg, dass wir uns selten sehen.',
              tr: 'O kadar uzakta oturuyor ki nadiren görüşüyoruz.',
            },
            {
              kind: 'speak',
              text: 'Ich vermisse dich sehr.',
              tr: 'Seni çok özlüyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m12-test',
    title: 'Modül 12 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Wir freuen uns ___ den Urlaub im Juli."', options: ['auf', 'über', 'um'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Er ärgert sich ___ den Lärm."', options: ['über', 'auf', 'mit'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Endişelenme!" → Mach ___ keine Sorgen!', blanks: [{ answer: 'dir' }] },
      { kind: 'mc', promptMd: '"___ freust du dich am meisten?"', options: ['Worauf', 'Auf was für', 'Wofür'], correctIndex: 0 },
      { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Obwohl ich keine Zeit hatte, habe ich ihr geholfen.', 'Obwohl ich hatte keine Zeit, ich habe ihr geholfen.', 'Trotzdem ich keine Zeit hatte, habe ich ihr geholfen.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Kızgındı. Yine de geldi." → Sie war sauer. ___ ist sie gekommen.', blanks: [{ answer: 'Trotzdem' }] },
      { kind: 'mc', promptMd: '"Ich war so nervös, ___ ich nichts sagen konnte."', options: ['dass', 'sodass', 'obwohl'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Tren gecikti, bu yüzden toplantıyı kaçırdım." → Der Zug hatte Verspätung, ___ ich das Meeting verpasst habe.', blanks: [{ answer: 'sodass', alts: ['so dass'] }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Senden özür dilemek istiyorum."', answer: 'Ich möchte mich bei dir entschuldigen', alts: ['Ich will mich bei dir entschuldigen'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Gefühl', right: 'duygu' }, { left: 'sich versöhnen', right: 'barışmak' }, { left: 'vermissen', right: 'özlemek' }, { left: 'das Vertrauen', right: 'güven' }] },
      { kind: 'order', promptMd: '„Sonunda barıştık.“', words: ['Am', 'Ende', 'haben', 'wir', 'uns', 'versöhnt.'], answer: 'Am Ende haben wir uns versöhnt.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Anselm hafta sonu neyi dört gözle bekliyor?', audioText: 'Auf unseren Ausflug in die Berge!', options: ['Dağa geziyi', 'Bir konseri', 'Ailesinin ziyaretini'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Poldi neden haber vermedi?', audioText: 'Im neuen Job war so viel los, dass ich abends sofort eingeschlafen bin.', options: ['Yeni işte çok yoğundu', 'Hastaydı', 'Telefonu bozuktu'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Wer nachgibt, verliert nicht, sondern zeigt Respekt.', statement: 'Wer nachgibt, verliert immer.', answer: false, explanation: 'geri adım atan kaybetmez, saygı gösterir → falsch.' },
    ],
  },
};
