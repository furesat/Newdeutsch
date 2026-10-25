import type { Module } from '@/types/content';

// A2 · Modül 2 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında; cümleler ve açıklamalar özgün.
export const a2m02: Module = {
  id: 'a2-m02',
  order: 2,
  title: 'Aile, İlişkiler ve Kutlamalar',
  titleDe: 'Familie & Feste',
  goal: 'Akrabalarımı ve ilişkilerimi anlatabilir, birine hediye/dilek söyleyebilir (Dativ) ve bayramlarda doğru tebrik cümlesini kurabilirim.',
  icon: 'Users',
  lessons: [
    {
      id: 'a2-m02-l1',
      order: 1,
      title: 'Akrabalar ve İlişkiler (Dativ)',
      canDo: '"mit meiner Schwester", "bei meinen Eltern" gibi Dativ ifadeleriyle kiminle/kimin yanında olduğumu söyleyebilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Aile ve ilişkiler',
          items: [
            { de: 'der Enkel', tr: 'erkek torun; die Enkelin (kız torun)', pron: 'enkıl', article: 'der', plural: 'die Enkel' },
            { de: 'der Bekannte', tr: 'tanıdık (erkek); die Bekannte (kadın)', pron: 'bekante', article: 'der', plural: 'die Bekannten' },
            { de: 'der Nachbar', tr: 'komşu; die Nachbarin (kadın)', pron: 'nahbaar', article: 'der', plural: 'die Nachbarn' },
            { de: 'das Paar', tr: 'çift (sevgili/evli)', pron: 'paar', article: 'das', plural: 'die Paare' },
            { de: 'die Ehe', tr: 'evlilik', pron: 'eee', article: 'die', plural: 'die Ehen' },
            { de: 'geschieden', tr: 'boşanmış', pron: 'geşiidın' },
            { de: 'getrennt leben', tr: 'ayrı yaşamak', pron: 'getrent leebın' },
            { de: 'die Liebe', tr: 'aşk, sevgi', pron: 'liibe', article: 'die' },
            { de: 'sich verlieben (in)', tr: '(birine) âşık olmak', pron: 'zih fer-liibın' },
            { de: 'froh', tr: 'sevinçli, memnun', pron: 'froo' },
            { de: 'traurig', tr: 'üzgün', pron: 'traurih' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Dativ: kimle? kime? kimin yanında?',
          explanationMd:
            '**mit, bei, zu, von, aus, nach, seit** her zaman **Dativ** ister. Dativ’de artikeller değişir: **der → dem**, **das → dem**, **die → der**, çoğul **die → den** (+ isme **-n**). İyelikler de aynı ekleri alır: mein**em** Bruder, mein**er** Schwester, mein**en** Eltern**.** Bazı fiiller de hep Dativ alır: **helfen, gehören, gefallen, danken, antworten**.',
          tables: [
            {
              headers: ['', 'eril', 'nötr', 'dişil', 'çoğul'],
              rows: [
                ['Nominativ', 'der / mein', 'das / mein', 'die / meine', 'die / meine'],
                ['Dativ', 'dem / meinem', 'dem / meinem', 'der / meiner', 'den / meinen (+n)'],
              ],
            },
          ],
          examples: [
            { de: 'Am Wochenende fahre ich zu meinen Eltern.', tr: 'Hafta sonu aileme gidiyorum.' },
            { de: 'Ich wohne noch bei meiner Tante.', tr: 'Hâlâ teyzemin yanında oturuyorum.' },
            { de: 'Ich helfe meinem Nachbarn im Garten.', tr: 'Komşuma bahçede yardım ediyorum.' },
            { de: 'Das Auto gehört meinem Bruder.', tr: 'Araba kardeşime ait.' },
          ],
          pitfalls: [
            'Çoğul Dativ isme -n ekler: mit den Kindern, bei meinen Freunden.',
            'helfen + Dativ: Ich helfe dir (dich değil).',
            '"Nachbar" Dativ’de de -n alır: meinem Nachbarn.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Fotoğraf albümüne bakarken',
          register: 'informell',
          lines: [
            { speaker: 'Resi', de: 'Wer ist die Frau neben deiner Mutter?', tr: 'Annenin yanındaki kadın kim?' },
            { speaker: 'Mert', de: 'Das ist meine Tante. Ich habe als Student zwei Jahre bei ihr gewohnt.', tr: 'O benim teyzem. Öğrenciyken iki yıl onun yanında oturdum.' },
            { speaker: 'Resi', de: 'Und das Paar hier?', tr: 'Ya buradaki çift?' },
            { speaker: 'Mert', de: 'Meine Großeltern. Sie sind seit fünfzig Jahren verheiratet!', tr: 'Büyükannem ve büyükbabam. Elli yıldır evliler!' },
            { speaker: 'Resi', de: 'Wie schön! Meine Eltern sind geschieden, aber sie verstehen sich gut.', tr: 'Ne güzel! Benim annemle babam boşandı ama iyi anlaşıyorlar.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Liesl ist 34 und lebt mit ihrem Mann und ihren zwei Kindern in Linz. Ihre Eltern wohnen in einem Dorf bei Salzburg. Jeden Sonntag telefoniert Liesl mit ihrer Mutter. Im Sommer fahren alle zu den Großeltern. Die Kinder helfen dem Opa im Garten und spielen mit dem Hund der Nachbarn.',
          textTr:
            'Liesl 34 yaşında ve kocası ve iki çocuğuyla Linz’de yaşıyor. Annesiyle babası Salzburg yakınlarında bir köyde oturuyor. Liesl her pazar annesiyle telefonda konuşuyor. Yazın herkes büyükanne ve büyükbabaya gidiyor. Çocuklar dedeye bahçede yardım ediyor ve komşuların köpeğiyle oynuyor.',
          questions: [
            { q: 'Mit wem telefoniert Liesl jeden Sonntag?', a: 'Mit ihrer Mutter.' },
            { q: 'Wem helfen die Kinder im Garten?', a: 'Dem Opa.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich fahre zu meinen Eltern.', answer: 'Ich fahre zu meinen Eltern.', tr: 'Aileme gidiyorum.' },
            { kind: 'fill', promptMd: '"Kız kardeşimle" → mit ___ Schwester', blanks: [{ answer: 'meiner' }] },
            { kind: 'fill', promptMd: '"Erkek kardeşime yardım ediyorum." → Ich helfe ___ Bruder.', blanks: [{ answer: 'meinem' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wir spielen mit den ___ .', blanks: [{ answer: 'Kindern' }], audioText: 'Wir spielen mit den Kindern.', hint: 'Çocuklarla oynuyoruz.' },
            { kind: 'mc', promptMd: '"Das Haus gehört ___ Großeltern."', options: ['meinen', 'meine', 'meiner'], correctIndex: 0, explanation: 'gehören + Dativ, çoğul → meinen.' },
            { kind: 'mc', promptMd: 'Hangi edat her zaman Dativ ister?', options: ['bei', 'für', 'ohne'], correctIndex: 0, explanation: 'für ve ohne Akkusativ ister.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Teyzemin yanında oturuyorum."', answer: 'Ich wohne bei meiner Tante' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich helfe dich.', answer: 'Ich helfe dir' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Enkel', right: 'torun' }, { left: 'der Nachbar', right: 'komşu' }, { left: 'geschieden', right: 'boşanmış' }, { left: 'traurig', right: 'üzgün' }, { left: 'das Paar', right: 'çift' }] },
            { kind: 'order', promptMd: '„Her pazar annemle telefonda konuşuyorum.“', words: ['Jeden', 'Sonntag', 'telefoniere', 'ich', 'mit', 'meiner', 'Mutter.'], answer: 'Jeden Sonntag telefoniere ich mit meiner Mutter.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi kimin yanında oturuyor?', audioText: 'Ich wohne noch bei meinem Onkel.', options: ['Amcasının/dayısının', 'Teyzesinin', 'Annesinin'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Meine Großeltern sind seit fünfzig Jahren verheiratet.', statement: 'Die Großeltern sind geschieden.', answer: false, explanation: 'verheiratet = evli → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Ailenden iki kişiyi anlat: kim, nerede yaşıyor, onunla ne yapıyorsun (mit + Dativ).',
          modelPhrases: [
            'Meine Schwester wohnt in Wien. = Kız kardeşim Viyana’da oturuyor.',
            'Ich telefoniere oft mit ihr. = Onunla sık telefonlaşıyorum.',
            'Am Wochenende fahre ich zu meinen Eltern. = Hafta sonu aileme gidiyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Aile ağacını çiz ve 5 cümle yaz: "Das ist … Ich wohne bei / fahre zu / spiele mit …".',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'mit + Dativ: hangi artikel?',
              buckets: ['mit dem', 'mit der', 'mit den (çoğul)'],
              items: [{ text: 'Bruder', bucket: 0 }, { text: 'Kind', bucket: 0 }, { text: 'Vater', bucket: 0 }, { text: 'Schwester', bucket: 1 }, { text: 'Mutter', bucket: 1 }, { text: 'Freundin', bucket: 1 }, { text: 'Eltern', bucket: 2 }, { text: 'Freunden', bucket: 2 }],
              explanation: 'der/das → dem, die → der, çoğul → den (+ -n).',
            },
            {
              kind: 'spot',
              sentence: 'Ich wohne bei meine Eltern.',
              wrongIndex: 3,
              fix: 'meinen',
              explanation: 'bei + Dativ çoğul: bei meinen Eltern.',
            },
            {
              kind: 'spot',
              sentence: 'Am Wochenende fahre ich mit mein Bruder nach Graz.',
              wrongIndex: 5,
              fix: 'meinem',
              explanation: 'mit + Dativ: der Bruder → mit meinem Bruder.',
            },
            {
              kind: 'spot',
              sentence: 'Kannst du mich helfen?',
              wrongIndex: 2,
              fix: 'mir',
              explanation: 'helfen Dativ ister: mir.',
            },
            {
              kind: 'speak',
              text: 'Ich telefoniere jeden Sonntag mit meiner Mutter.',
              tr: 'Her pazar annemle telefonda konuşurum.',
            },
            {
              kind: 'speak',
              text: 'Das Buch gehört meinem Bruder.',
              tr: 'Kitap erkek kardeşime ait.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m02-l2',
      order: 2,
      title: 'Hediyeler ve Dilekler (Dativ + Akkusativ)',
      canDo: 'Kime ne hediye ettiğimi ve kime ne dilediğimi söyleyebilirim: "Ich schenke meiner Mutter Blumen."',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Vermek, göstermek, dilemek',
          items: [
            { de: 'schenken', tr: 'hediye etmek', pron: 'şenkın' },
            { de: 'wünschen', tr: 'dilemek', pron: 'vünşın' },
            { de: 'der Wunsch', tr: 'dilek, istek', pron: 'vunş', article: 'der', plural: 'die Wünsche' },
            { de: 'leihen', tr: 'ödünç vermek/almak', pron: 'layın' },
            { de: 'zeigen', tr: 'göstermek', pron: 'tsaygın' },
            { de: 'die Torte', tr: 'yaş pasta', pron: 'torte', article: 'die', plural: 'die Torten' },
            { de: 'die Karte', tr: 'kart (Glückwunschkarte = tebrik kartı)', pron: 'karte', article: 'die', plural: 'die Karten' },
            { de: 'der Spaß', tr: 'eğlence (Viel Spaß!)', pron: 'şpaas', article: 'der' },
            { de: 'die Überraschung', tr: 'sürpriz', pron: 'über-raşung', article: 'die', plural: 'die Überraschungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 jemandem etwas: Dativ (kişi) + Akkusativ (şey)',
          explanationMd:
            '**schenken, geben, zeigen, leihen, schicken, bringen, wünschen** iki nesne alır: **kime → Dativ**, **neyi → Akkusativ**. İki nesne de isimse sıra: **Dativ → Akkusativ** (*Ich schenke meiner Mutter eine Torte.*). Kişiyi zamirle söylemek için Dativ zamirleri: **mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen**.',
          tables: [
            {
              headers: ['Nominativ', 'Dativ', 'Türkçe'],
              rows: [
                ['ich', 'mir', 'bana'],
                ['du', 'dir', 'sana'],
                ['er / es', 'ihm', 'ona (erkek/nötr)'],
                ['sie', 'ihr', 'ona (kadın)'],
                ['wir', 'uns', 'bize'],
                ['ihr', 'euch', 'size (siz hepiniz)'],
                ['sie / Sie', 'ihnen / Ihnen', 'onlara / size (resmi)'],
              ],
            },
          ],
          examples: [
            { de: 'Ich schenke meiner Mutter Blumen.', tr: 'Anneme çiçek hediye ediyorum.' },
            { de: 'Kannst du mir dein Fahrrad leihen?', tr: 'Bisikletini bana ödünç verebilir misin?' },
            { de: 'Wir wünschen euch viel Spaß!', tr: 'Size çok eğlence dileriz!' },
            { de: 'Ich zeige dir meine Fotos.', tr: 'Sana fotoğraflarımı göstereyim.' },
          ],
          pitfalls: [
            'Kişi Dativ, şey Akkusativ: meinem Vater (Dativ) einen Schal (Akkusativ).',
            '"ihr" iki anlam: ona (kadın, Dativ) ve siz (Nominativ) — bağlamdan anla.',
            'Gefällt dir das? = Bu senin hoşuna gidiyor mu? (dir = Dativ)',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Doğum günü hediyesi seçerken',
          register: 'informell',
          lines: [
            { speaker: 'Gülben', de: 'Nächste Woche hat meine Mutter Geburtstag. Was soll ich ihr schenken?', tr: 'Gelecek hafta annemin doğum günü. Ona ne hediye etsem?' },
            { speaker: 'Vinzenz', de: 'Vielleicht ein Buch? Liest sie gern?', tr: 'Belki bir kitap? Okumayı sever mi?' },
            { speaker: 'Gülben', de: 'Ja, aber ich habe ihr letztes Jahr schon ein Buch geschenkt.', tr: 'Evet, ama ona geçen yıl zaten kitap hediye ettim.' },
            { speaker: 'Vinzenz', de: 'Dann schenk ihr doch einen Ausflug! Das ist eine schöne Überraschung.', tr: 'O zaman ona bir gezi hediye et! Güzel bir sürpriz olur.' },
            { speaker: 'Gülben', de: 'Super Idee! Ich zeige dir später die Fotos.', tr: 'Harika fikir! Sana sonra fotoğrafları gösteririm.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Glückwunschkarte',
          textDe:
            'Liebe Oma, alles Gute zum 80. Geburtstag! Wir wünschen dir viel Gesundheit und Freude. Leider können wir am Samstag nicht kommen, aber wir schicken dir ein kleines Geschenk und rufen dich am Abend an. Die Kinder haben dir ein Bild gemalt. Viele liebe Grüße, deine Fini und Seppi',
          textTr:
            'Sevgili babaanne, 80. yaş günün kutlu olsun! Sana bol sağlık ve mutluluk dileriz. Maalesef cumartesi gelemiyoruz ama sana küçük bir hediye gönderiyoruz ve akşam seni arıyoruz. Çocuklar sana bir resim çizdi. Sevgiyle, Fini ve Seppi',
          questions: [
            { q: 'Was wünschen Fini und Seppi der Oma?', a: 'Viel Gesundheit und Freude.' },
            { q: 'Was haben die Kinder gemacht?', a: 'Sie haben ein Bild gemalt.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich schenke ihr eine Torte.', answer: 'Ich schenke ihr eine Torte.', tr: 'Ona bir pasta hediye ediyorum.' },
            { kind: 'fill', promptMd: '"Bana yardım eder misin?" → Hilfst du ___ ?', blanks: [{ answer: 'mir' }] },
            { kind: 'fill', promptMd: '"Ona (erkek) bir atkı hediye ediyorum." → Ich schenke ___ einen Schal.', blanks: [{ answer: 'ihm' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wir wünschen ___ viel Spaß!', blanks: [{ answer: 'euch' }], audioText: 'Wir wünschen euch viel Spaß!', hint: 'Size çok eğlence dileriz!' },
            { kind: 'mc', promptMd: '"Kannst du ___ dein Auto leihen?" (bana)', options: ['mir', 'mich', 'ich'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Doğru sıra hangisi?', options: ['Ich schenke meinem Vater ein Buch.', 'Ich schenke ein Buch meinem Vater.', 'Ich schenke meinen Vater ein Buch.'], correctIndex: 0, explanation: 'İki isim: önce Dativ (meinem Vater), sonra Akkusativ (ein Buch).' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Sana fotoğraflarımı göstereyim."', answer: 'Ich zeige dir meine Fotos', alts: ['Ich zeige dir meine Bilder', 'Lass mich dir meine Fotos zeigen', 'Lass mich dir meine Bilder zeigen'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Anneme çiçek hediye ediyorum."', answer: 'Ich schenke meiner Mutter Blumen', alts: ['Ich schenke meiner Mama Blumen'] },
            { kind: 'match', promptMd: 'Zamiri Dativ biçimiyle eşleştir.', pairs: [{ left: 'ich', right: 'mir' }, { left: 'du', right: 'dir' }, { left: 'er', right: 'ihm' }, { left: 'sie (kadın)', right: 'ihr' }, { left: 'wir', right: 'uns' }] },
            { kind: 'order', promptMd: '„Ona geçen yıl bir kitap hediye ettim.“', words: ['Ich', 'habe', 'ihr', 'letztes', 'Jahr', 'ein', 'Buch', 'geschenkt.'], answer: 'Ich habe ihr letztes Jahr ein Buch geschenkt.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi ne ödünç istiyor?', audioText: 'Kannst du mir bitte dein Fahrrad leihen?', options: ['Bisiklet', 'Araba', 'Kitap'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Leider können wir am Samstag nicht kommen, aber wir schicken dir ein Geschenk.', statement: 'Sie kommen am Samstag zur Feier.', answer: false, explanation: 'nicht kommen = gelemiyorlar → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Üç kişiye ne hediye edeceğini söyle: Ich schenke meinem/meiner … ein/eine …',
          modelPhrases: [
            'Ich schenke meinem Vater einen Schal. = Babama bir atkı hediye ediyorum.',
            'Ich schenke meiner Freundin eine Kette. = Kız arkadaşıma bir kolye hediye ediyorum.',
            'Meinen Kindern schenke ich ein Spiel. = Çocuklarıma bir oyun hediye ediyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir arkadaşına kısa tebrik kartı yaz (4–5 cümle): hitap, tebrik, dilek (Ich wünsche dir …), hediye, selam.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Kime (Dativ) mi, neyi (Akkusativ) mi?',
              buckets: ['Dativ (kime?)', 'Akkusativ (neyi?)'],
              items: [{ text: 'meiner Mutter', bucket: 0 }, { text: 'dem Kind', bucket: 0 }, { text: 'ihm', bucket: 0 }, { text: 'mir', bucket: 0 }, { text: 'eine Torte', bucket: 1 }, { text: 'den Schlüssel', bucket: 1 }, { text: 'ein Buch', bucket: 1 }, { text: 'Blumen', bucket: 1 }],
              explanation: 'Kişi çoğunlukla Dativ, şey Akkusativ: Ich schenke meiner Mutter eine Torte.',
            },
            {
              kind: 'spot',
              sentence: 'Ich schenke meine Mutter Blumen.',
              wrongIndex: 2,
              fix: 'meiner',
              explanation: 'kime? → Dativ: meiner Mutter.',
            },
            {
              kind: 'spot',
              sentence: 'Kannst du mich das Foto zeigen?',
              wrongIndex: 2,
              fix: 'mir',
              explanation: 'zeigen: kime → Dativ (mir), neyi → Akkusativ (das Foto).',
            },
            {
              kind: 'spot',
              sentence: 'Wir wünschen dich alles Gute.',
              wrongIndex: 2,
              fix: 'dir',
              explanation: 'wünschen: kime → dir.',
            },
            {
              kind: 'speak',
              text: 'Ich schenke meinem Vater ein Buch.',
              tr: 'Babama bir kitap hediye ediyorum.',
            },
            {
              kind: 'speak',
              text: 'Kannst du mir bitte helfen?',
              tr: 'Bana yardım edebilir misin lütfen?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m02-l3',
      order: 3,
      title: 'Bayramlar ve Kutlamalar',
      canDo: 'Bayramlarda doğru tebriği söyleyebilir, tarih verebilir (am 24. Dezember) ve bir kutlamaya davet edebilir/daveti cevaplayabilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Bayramlar ve kutlamalar',
          items: [
            { de: 'das Fest', tr: 'bayram, şenlik', pron: 'fest', article: 'das', plural: 'die Feste' },
            { de: 'die Feier', tr: 'kutlama, parti', pron: 'fayır', article: 'die', plural: 'die Feiern' },
            { de: 'der Feiertag', tr: 'resmî tatil, bayram günü', pron: 'fayır-taak', article: 'der', plural: 'die Feiertage' },
            { de: 'Weihnachten', tr: 'Noel', pron: 'vay-nahtın' },
            { de: 'Ostern', tr: 'Paskalya', pron: 'oostırn' },
            { de: 'Silvester', tr: 'yılbaşı gecesi (31 Aralık)', pron: 'zilvestır' },
            { de: 'Neujahr', tr: 'yılbaşı günü (1 Ocak)', pron: 'noy-yaar' },
            { de: 'der Karneval', tr: 'karnaval (AT: der Fasching)', pron: 'karnıval', article: 'der' },
            { de: 'Alles Gute!', tr: 'Her şey gönlünce olsun! / İyi ki doğdun!', pron: 'ales guute' },
            { de: 'Frohe Weihnachten!', tr: 'Mutlu Noeller!', pron: 'froo-e vay-nahtın' },
            { de: 'Frohes neues Jahr!', tr: 'Mutlu yıllar! (yeni yıl)', pron: 'froo-es noyes yaar' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tarih ve "zu" ile tebrik',
          explanationMd:
            'Tarih: **am** + sıra sayısı **-ten** + ay: *am ersten Mai*, *am vierundzwanzigsten Dezember* (yazıda: *am 24. Dezember*). 1–19 arası **-ten** (ersten, zweiten, dritten, siebten), 20’den sonra **-sten** (zwanzigsten). Tebrikte **zu + Dativ**: **zum** (= zu dem) Geburtstag, **zur** (= zu der) Hochzeit. Bir şeyi bir kutlama için: *Was schenkst du ihm **zum** Geburtstag?*',
          tables: [
            {
              headers: ['Almanca', 'Türkçe'],
              rows: [
                ['Herzlichen Glückwunsch zum Geburtstag!', 'Doğum günün kutlu olsun!'],
                ['Herzlichen Glückwunsch zur Hochzeit!', 'Düğününüz kutlu olsun!'],
                ['Frohe Ostern!', 'İyi Paskalyalar!'],
                ['Einen guten Rutsch!', 'İyi yıllar! (yılbaşından önce)'],
              ],
            },
          ],
          examples: [
            { de: 'Mein Geburtstag ist am dritten März.', tr: 'Doğum günüm 3 Mart’ta.' },
            { de: 'Am ersten Januar ist Neujahr.', tr: '1 Ocak’ta yılbaşı.' },
            { de: 'Was schenkst du deinem Bruder zum Geburtstag?', tr: 'Kardeşine doğum günü için ne hediye ediyorsun?' },
          ],
          pitfalls: [
            'Düzensiz sıra sayıları: ersten, dritten, siebten (siebenten değil).',
            'zum Geburtstag ama zur Hochzeit (die Hochzeit → zur).',
            '"Guten Rutsch" yılbaşından ÖNCE söylenir; sonra "Frohes neues Jahr".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Bir partiye davet',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Am Samstag feiere ich meinen dreißigsten Geburtstag. Kommst du?', tr: 'Cumartesi otuzuncu yaş günümü kutluyorum. Geliyor musun?' },
            { speaker: 'Gülben', de: 'Ja, gern! Am wievielten ist das genau?', tr: 'Evet, seve seve! Tam olarak ayın kaçı?' },
            { speaker: 'Jonas', de: 'Am zwölften Oktober, ab acht Uhr. Die Feier ist bei mir zu Hause.', tr: '12 Ekim’de, saat sekizden itibaren. Kutlama bende, evde.' },
            { speaker: 'Gülben', de: 'Super. Soll ich etwas mitbringen?', tr: 'Süper. Bir şey getireyim mi?' },
            { speaker: 'Jonas', de: 'Vielleicht einen Salat. Für die Torte sorgt meine Schwester.', tr: 'Belki bir salata. Pastayı kız kardeşim hallediyor.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Feste in Österreich',
          textDe:
            'In Österreich ist Weihnachten das wichtigste Fest. Am 24. Dezember am Abend bringt das Christkind die Geschenke. Am 31. Dezember feiern viele Leute Silvester mit Freunden, und um Mitternacht gibt es ein Feuerwerk. Meistens im Februar ist Fasching: Kinder und Erwachsene tragen lustige Kostüme. Der Nationalfeiertag ist am 26. Oktober.',
          textTr:
            'Avusturya’da Noel en önemli bayramdır. 24 Aralık akşamı hediyeleri "Christkind" getirir. 31 Aralık’ta birçok insan yılbaşını arkadaşlarıyla kutlar ve gece yarısı havai fişek atılır. Karnaval genellikle şubattadır: çocuklar ve yetişkinler komik kostümler giyer. Ulusal bayram 26 Ekim’dedir.',
          questions: [
            { q: 'Wer bringt in Österreich die Geschenke?', a: 'Das Christkind.' },
            { q: 'Wann ist der Nationalfeiertag?', a: 'Am 26. Oktober.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Herzlichen Glückwunsch zum Geburtstag!', answer: 'Herzlichen Glückwunsch zum Geburtstag!', tr: 'Doğum günün kutlu olsun!' },
            { kind: 'fill', promptMd: '"Düğününüz kutlu olsun!" → Herzlichen Glückwunsch ___ Hochzeit!', blanks: [{ answer: 'zur' }] },
            { kind: 'fill', promptMd: '"3 Mart’ta" → am ___ März', blanks: [{ answer: 'dritten' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Mein Geburtstag ist am ___ Juli.', blanks: [{ answer: 'zwanzigsten' }], audioText: 'Mein Geburtstag ist am zwanzigsten Juli.', hint: 'Doğum günüm 20 Temmuz’da.' },
            { kind: 'mc', promptMd: '31 Aralık’ta bir arkadaşına ne dersin?', options: ['Einen guten Rutsch!', 'Frohe Ostern!', 'Gute Besserung!'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Was schenkst du ihr ___ Geburtstag?"', options: ['zum', 'zur', 'am'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Cumartesi doğum günümü kutluyorum."', answer: 'Am Samstag feiere ich meinen Geburtstag', alts: ['Ich feiere am Samstag meinen Geburtstag'] },
            { kind: 'match', promptMd: 'Bayramı tarihiyle eşleştir (Avusturya).', pairs: [{ left: 'Neujahr', right: '1 Ocak' }, { left: 'Silvester', right: '31 Aralık' }, { left: 'Nationalfeiertag', right: '26 Ekim' }, { left: 'Heiliger Abend', right: '24 Aralık' }] },
            { kind: 'order', promptMd: '„Bir şey getireyim mi?“', words: ['Soll', 'ich', 'etwas', 'mitbringen?'], answer: 'Soll ich etwas mitbringen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Parti ne zaman?', audioText: 'Die Party ist am zwölften Oktober ab acht Uhr.', options: ['12 Ekim, saat 8’den itibaren', '2 Ekim, saat 8’de', '12 Kasım, saat 18’de'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Am 24. Dezember am Abend bringt das Christkind die Geschenke.', statement: 'In Österreich gibt es die Geschenke am 25. Dezember am Morgen.', answer: false, explanation: '24 Aralık akşamı → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Arkadaşını doğum günü partine davet et: gün, saat, yer ve ne getirebileceği.',
          modelPhrases: [
            'Am Freitag feiere ich meinen Geburtstag. = Cuma günü doğum günümü kutluyorum.',
            'Die Feier ist am zehnten Mai ab sieben Uhr. = Kutlama 10 Mayıs’ta saat yediden itibaren.',
            'Du kannst gern einen Kuchen mitbringen. = İstersen bir kek getirebilirsin.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Nikolaus ve Krampus',
          bodyMd:
            'Avusturya’da **6 Aralık**’ta **Nikolaus** çocuklara mandalina, ceviz ve çikolata getirir. Bir gün önce (5 Aralık) bazı yerlerde korkutucu kostümlü **Krampus** yürüyüşleri olur. Noel hediyelerini ise 24 Aralık akşamı **Christkind** getirir (Almanya’nın bazı bölgelerinde *Weihnachtsmann*).',
        },
        {
          type: 'task',
          instruction: 'Bir partiye yazılı davet yaz (gün ve tarih "am …ten", saat, yer, "Kommst du?") ve bir de kibarca reddeden cevap yaz.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'zum mu, zur mu?',
              buckets: ['zum (der/das)', 'zur (die)'],
              items: [{ text: 'Geburtstag', bucket: 0 }, { text: 'Muttertag', bucket: 0 }, { text: 'Jubiläum', bucket: 0 }, { text: 'Hochzeit', bucket: 1 }, { text: 'Geburt', bucket: 1 }, { text: 'Matura', bucket: 1 }],
              explanation: 'zu + dem = zum (der/das), zu + der = zur (die).',
            },
            {
              kind: 'spot',
              sentence: 'Alles Gute zu Geburtstag!',
              wrongIndex: 2,
              fix: 'zum',
              explanation: 'der Geburtstag → zum Geburtstag.',
            },
            {
              kind: 'spot',
              sentence: 'Mein Geburtstag ist am zwanzigten März.',
              wrongIndex: 4,
              fix: 'zwanzigsten',
              explanation: '20’den sonra -sten: am zwanzigsten.',
            },
            {
              kind: 'spot',
              sentence: 'Herzlichen Glückwunsch zum Hochzeit!',
              wrongIndex: 2,
              fix: 'zur',
              explanation: 'die Hochzeit → zur Hochzeit.',
            },
            {
              kind: 'speak',
              text: 'Frohe Weihnachten und ein gutes neues Jahr!',
              tr: 'Mutlu Noeller ve iyi yıllar!',
            },
            {
              kind: 'speak',
              text: 'Am ersten Mai habe ich frei.',
              tr: '1 Mayıs’ta izinliyim.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m02-test',
    title: 'A2 Modül 2 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"Ailemle" → mit ___ Eltern', blanks: [{ answer: 'meinen' }] },
      { kind: 'mc', promptMd: '"Ich helfe ___ Nachbarin."', options: ['meiner', 'meine', 'meinem'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Das Fahrrad gehört ___ ." (ona – erkek)', options: ['ihm', 'ihn', 'er'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bana fotoğraflarını gösterir misin?" → Zeigst du ___ deine Fotos?', blanks: [{ answer: 'mir' }] },
      { kind: 'mc', promptMd: 'Doğru cümle?', options: ['Ich schenke meiner Schwester eine Tasche.', 'Ich schenke meine Schwester eine Tasche.', 'Ich schenke eine Tasche meiner Schwester zu.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Doğum günün kutlu olsun!" → Herzlichen Glückwunsch ___ Geburtstag!', blanks: [{ answer: 'zum' }] },
      { kind: 'fill', promptMd: '"1 Mayıs’ta" → am ___ Mai', blanks: [{ answer: 'ersten' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Size çok eğlence dileriz!"', answer: 'Wir wünschen euch viel Spaß', alts: ['Wir wünschen Ihnen viel Spaß'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'schenken', right: 'hediye etmek' }, { left: 'leihen', right: 'ödünç vermek' }, { left: 'die Feier', right: 'kutlama' }, { left: 'der Wunsch', right: 'dilek' }] },
      { kind: 'order', promptMd: '„Hafta sonu aileme gidiyorum.“', words: ['Am', 'Wochenende', 'fahre', 'ich', 'zu', 'meinen', 'Eltern.'], answer: 'Am Wochenende fahre ich zu meinen Eltern.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Ne kutlanıyor?', audioText: 'Herzlichen Glückwunsch zur Hochzeit! Wir wünschen euch alles Gute.', options: ['Düğün', 'Doğum günü', 'Yılbaşı'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Am Samstag feiere ich meinen Geburtstag. Die Feier ist bei mir zu Hause.', statement: 'Die Feier ist in einem Restaurant.', answer: false, explanation: 'bei mir zu Hause = evde → falsch.' },
    ],
  },
};
