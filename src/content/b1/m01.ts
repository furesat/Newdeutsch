import type { Module } from '@/types/content';

// B1 · Modül 1 — anlatı geçmişi: Präteritum, Plusquamperfekt + nachdem/bevor, anlatıyı yapılandırmak.
// Metinler ve diyaloglar özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m01: Module = {
  id: 'b1-m01',
  order: 1,
  title: 'Hayat Yolları ve Anılar',
  titleDe: 'Lebenswege & Erinnerungen',
  goal: 'Kendi hayatımdan ve geçmişten bağlantılı bir hikâye anlatabilir; olayların sırasını Präteritum, Plusquamperfekt, nachdem ve bevor ile açıkça gösterebilirim.',
  icon: 'BookMarked',
  lessons: [
    {
      id: 'b1-m01-l1',
      order: 1,
      title: 'Çocukluk Anıları: Präteritum ile Anlatmak',
      canDo: 'Çocukluğumdan bir anıyı Präteritum ile anlatabilir, düzenli ve düzensiz fiillerin geçmiş biçimlerini tanıyabilirim.',
      estMinutes: 13,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Kindheit',
          items: [
            { de: 'die Kindheit', tr: 'çocukluk', pron: 'kint-hayt', article: 'die' },
            { de: 'aufwachsen', tr: 'büyümek, yetişmek (bir yerde)', pron: 'auf-vaksın' },
            { de: 'die Vergangenheit', tr: 'geçmiş', pron: 'fer-gangın-hayt', article: 'die' },
            { de: 'das Fotoalbum', tr: 'fotoğraf albümü', pron: 'foto-albüm', article: 'das', plural: 'die Fotoalben' },
            { de: 'das Tagebuch', tr: 'günlük (defter)', pron: 'taage-buuh', article: 'das', plural: 'die Tagebücher' },
            { de: 'das Erlebnis', tr: 'yaşantı, deneyim (bir olay)', pron: 'er-leep-nis', article: 'das', plural: 'die Erlebnisse' },
            { de: 'erleben', tr: 'yaşamak, deneyimlemek', pron: 'er-leebın' },
            { de: 'der Alltag', tr: 'gündelik hayat', pron: 'al-taak', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Präteritum: yazılı ve anlatı geçmişi',
          explanationMd:
            'Konuşurken çoğunlukla **Perfekt** kullanılır; **hikâye, biyografi, haber ve yazılı anlatıda** ise **Präteritum** yaygındır. **Düzenli fiiller:** kök + **-te** (*ich spielte, wir wohnten*). **Düzensiz fiiller** kök ünlüsünü değiştirir ve *ich / er-sie-es* biçiminde **ek almaz**: *kommen → ich kam, gehen → ging, finden → fand, sehen → sah, bleiben → blieb, geben → gab, nehmen → nahm, werden → wurde*. Ayrılabilen fiillerde ön ek sona gider: *Ich wuchs in Izmir auf.*',
          tables: [
            {
              headers: ['Mastar', 'ich / er', 'wir / sie'],
              rows: [
                ['wohnen (düzenli)', 'wohnte', 'wohnten'],
                ['spielen (düzenli)', 'spielte', 'spielten'],
                ['kommen', 'kam', 'kamen'],
                ['gehen', 'ging', 'gingen'],
                ['aufwachsen', 'wuchs … auf', 'wuchsen … auf'],
                ['werden', 'wurde', 'wurden'],
              ],
            },
          ],
          examples: [
            { de: 'Ich wuchs in einem kleinen Dorf am Meer auf.', tr: 'Deniz kenarında küçük bir köyde büyüdüm.' },
            { de: 'Jeden Sommer fuhren wir zu meinen Großeltern.', tr: 'Her yaz büyükanne ve büyükbabama giderdik.' },
            { de: 'Mein Vater arbeitete damals in einer Fabrik.', tr: 'Babam o zamanlar bir fabrikada çalışıyordu.' },
          ],
          pitfalls: [
            'Düzensiz fiilde ich/er biçimi eksizdir: ich kam (ich kamte ✗).',
            'sein / haben / Modalverben konuşmada da Präteritum’la kullanılır: war, hatte, konnte.',
            'Kök -t/-d ile bitiyorsa araya e girer: arbeiten → arbeitete.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Büyükanneyle eski fotoğraflara bakmak',
          register: 'informell',
          lines: [
            { speaker: 'Gülben', de: 'Oma, wer ist das Mädchen auf dem Foto?', tr: 'Babaanne, fotoğraftaki kız kim?' },
            { speaker: 'Hedwig', de: 'Das bin ich, mit acht Jahren. Damals wohnten wir noch auf dem Bauernhof.', tr: 'O benim, sekiz yaşındayken. O zamanlar hâlâ çiftlikte oturuyorduk.' },
            { speaker: 'Gülben', de: 'Und was hast du als Kind am liebsten gemacht?', tr: 'Peki çocukken en çok ne yapmayı severdin?' },
            { speaker: 'Hedwig', de: 'Im Winter fuhren wir mit dem Schlitten zur Schule. Das war für uns ein großes Erlebnis!', tr: 'Kışın okula kızakla giderdik. Bu bizim için büyük bir olaydı!' },
            { speaker: 'Gülben', de: 'Mit dem Schlitten? Das kann ich mir kaum vorstellen.', tr: 'Kızakla mı? Bunu neredeyse hayal edemiyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Aus einem alten Tagebuch',
          textDe:
            'Im Sommer 1975 fuhren wir zum ersten Mal ans Meer. Mein Vater lieh ein Auto von seinem Kollegen, und wir starteten schon um vier Uhr morgens. Die Fahrt dauerte zwölf Stunden. Als wir endlich ankamen, sah ich das Meer und konnte nichts sagen. Wir blieben zwei Wochen in einer kleinen Pension. Jeden Tag schwammen wir, und abends aßen wir Fisch am Hafen. Diese Reise vergaß ich nie.',
          textTr:
            '1975 yazında ilk kez denize gittik. Babam iş arkadaşından bir araba ödünç aldı ve sabah saat dörtte yola çıktık. Yolculuk on iki saat sürdü. Sonunda vardığımızda denizi gördüm ve hiçbir şey söyleyemedim. Küçük bir pansiyonda iki hafta kaldık. Her gün yüzdük, akşamları da limanda balık yedik. Bu yolculuğu hiç unutmadım.',
          questions: [
            { q: 'Woher hatte der Vater das Auto?', a: 'Er lieh es von seinem Kollegen.' },
            { q: 'Wie lange blieb die Familie am Meer?', a: 'Zwei Wochen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich wuchs in einem kleinen Dorf am Meer auf.', answer: 'Ich wuchs in einem kleinen Dorf am Meer auf.', tr: 'Deniz kenarında küçük bir köyde büyüdüm.' },
            { kind: 'fill', promptMd: '"O zamanlar bir çiftlikte oturuyorduk." → Damals ___ wir auf einem Bauernhof. (wohnen)', blanks: [{ answer: 'wohnten' }] },
            { kind: 'fill', promptMd: '"Sonunda vardığımızda denizi gördüm." → Als wir endlich ankamen, ___ ich das Meer. (sehen)', blanks: [{ answer: 'sah' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die Fahrt ___ zwölf Stunden.', blanks: [{ answer: 'dauerte' }], audioText: 'Die Fahrt dauerte zwölf Stunden.', hint: 'Yolculuk on iki saat sürdü.' },
            { kind: 'mc', promptMd: '"kommen" fiilinin Präteritum biçimi (er):', options: ['kam', 'kommte', 'gekommen'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Günlük) Aile denizde nerede kaldı?', options: ['Küçük bir pansiyonda', 'Akrabalarının evinde', 'Bir kamp alanında'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Babam o zamanlar bir fabrikada çalışıyordu."', answer: 'Mein Vater arbeitete damals in einer Fabrik', alts: ['Damals arbeitete mein Vater in einer Fabrik', 'Mein Vater hat damals in einer Fabrik gearbeitet', 'Damals hat mein Vater in einer Fabrik gearbeitet'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Kindheit', right: 'çocukluk' }, { left: 'das Tagebuch', right: 'günlük' }, { left: 'erleben', right: 'deneyimlemek' }, { left: 'der Alltag', right: 'gündelik hayat' }, { left: 'die Vergangenheit', right: 'geçmiş' }] },
            { kind: 'order', promptMd: '„Her yaz büyükanne ve büyükbabama giderdik.“', words: ['Jeden', 'Sommer', 'fuhren', 'wir', 'zu', 'meinen', 'Großeltern.'], answer: 'Jeden Sommer fuhren wir zu meinen Großeltern.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kışın okula nasıl gidiyorlardı?', audioText: 'Im Winter fuhren wir mit dem Schlitten zur Schule.', options: ['Kızakla', 'Otobüsle', 'Yürüyerek'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Wir blieben zwei Wochen in einer kleinen Pension. Jeden Tag schwammen wir, und abends aßen wir Fisch am Hafen.', statement: 'Die Familie aß abends im Hotel.', answer: false, explanation: 'limanda balık yediler → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Çocukluğundan bir anıyı 1 dakika Präteritum ile anlat: nerede büyüdün, ne yapardınız, unutamadığın bir olay.',
          modelPhrases: [
            'Ich wuchs in Bursa auf. = Bursa’da büyüdüm.',
            'Als Kind spielte ich jeden Tag auf der Straße. = Çocukken her gün sokakta oynardım.',
            'Einmal fuhren wir mit der ganzen Familie ans Meer. = Bir keresinde bütün aileyle denize gittik.',
            'Das war ein großes Erlebnis für mich. = Bu benim için büyük bir yaşantıydı.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir "günlük sayfası" yaz (6–8 cümle, Präteritum): çocukluğundan bir gün — kim vardı, ne oldu, nasıl hissettin.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Präteritum: düzenli mi, düzensiz mi?',
              buckets: ['düzenli (-te)', 'düzensiz (ünlü değişir)'],
              items: [{ text: 'spielen → spielte', bucket: 0 }, { text: 'wohnen → wohnte', bucket: 0 }, { text: 'arbeiten → arbeitete', bucket: 0 }, { text: 'lernen → lernte', bucket: 0 }, { text: 'gehen → ging', bucket: 1 }, { text: 'kommen → kam', bucket: 1 }, { text: 'fahren → fuhr', bucket: 1 }, { text: 'sehen → sah', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Als Kind spielte ich oft im Garten und gehte jeden Tag zur Schule.',
              wrongIndex: 8,
              fix: 'ging',
              explanation: 'gehen düzensiz: ich ging.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Büyükannem bana çok hikâye anlattı.“',
              sentence: 'Meine Oma erzählten mir viele Geschichten.',
              wrongIndex: 2,
              fix: 'erzählte',
              explanation: 'meine Oma (tekil) → erzählte.',
            },
            {
              kind: 'spot',
              sentence: 'Wir fahrten jeden Sommer ans Meer.',
              wrongIndex: 1,
              fix: 'fuhren',
              explanation: 'fahren düzensiz: wir fuhren.',
            },
            {
              kind: 'speak',
              text: 'Als Kind wohnte ich in einem kleinen Dorf.',
              tr: 'Çocukken küçük bir köyde yaşıyordum.',
            },
            {
              kind: 'speak',
              text: 'Damals hatten wir keinen Fernseher.',
              tr: 'O zamanlar televizyonumuz yoktu.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m01-l2',
      order: 2,
      title: 'Göç ve Yeni Başlangıç: Plusquamperfekt, nachdem, bevor',
      canDo: 'Geçmişteki iki olayın sırasını Plusquamperfekt ve nachdem / bevor ile anlatabilir, yeni bir yere alışma sürecini tarif edebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Auswandern',
          items: [
            { de: 'auswandern', tr: 'göç etmek (yurt dışına)', pron: 'aus-vandırn' },
            { de: 'verlassen', tr: 'terk etmek, ayrılmak (bir yerden)', pron: 'fer-lasın' },
            { de: 'der Abschied', tr: 'veda, ayrılış', pron: 'ap-şiit', article: 'der', plural: 'die Abschiede' },
            { de: 'das Heimweh', tr: 'sıla özlemi', pron: 'haym-vee', article: 'das' },
            { de: 'der Neuanfang', tr: 'yeni başlangıç', pron: 'noy-an-fang', article: 'der', plural: 'die Neuanfänge' },
            { de: 'sich gewöhnen an', tr: '-e alışmak (+ Akk)', pron: 'zih ge-vöönın an' },
            { de: 'die Herausforderung', tr: 'zorluk, meydan okuma', pron: 'he-raus-fordırung', article: 'die', plural: 'die Herausforderungen' },
            { de: 'zurückkehren', tr: 'geri dönmek', pron: 'tsu-rük-keerın' },
            { de: 'inzwischen', tr: 'bu arada, artık (zamanla)', pron: 'in-tsvişın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Plusquamperfekt + nachdem / bevor',
          explanationMd:
            '**Plusquamperfekt** = geçmişteki bir olaydan **daha önce** olan olay: **hatte / war** (Präteritum) + **Partizip II**. *Ich **hatte** schon Deutsch **gelernt**, als ich nach Wien kam.* **nachdem** (-dikten sonra): yan cümlede **Plusquamperfekt**, ana cümlede **Präteritum**: *Nachdem wir die Wohnung **gefunden hatten**, **meldeten** wir uns an.* **bevor** (-meden önce): iki taraf da aynı zamanda olabilir: *Bevor ich auswanderte, verkaufte ich mein Auto.* İkisi de yan cümle → **fiil sonda**.',
          tables: [
            {
              headers: ['Yapı', 'Örnek'],
              rows: [
                ['hatte + Partizip', 'Ich hatte meine Familie lange nicht gesehen.'],
                ['war + Partizip (hareket)', 'Er war schon abgereist, als ich ankam.'],
                ['nachdem + Plusquamperfekt', 'Nachdem sie den Kurs beendet hatte, fand sie eine Stelle.'],
                ['bevor + Präteritum', 'Bevor wir zurückkehrten, besuchten wir noch Salzburg.'],
              ],
            },
          ],
          examples: [
            { de: 'Nachdem ich ein Jahr in Linz gelebt hatte, gewöhnte ich mich an das Wetter.', tr: 'Linz’de bir yıl yaşadıktan sonra havaya alıştım.' },
            { de: 'Bevor ich meine Heimat verließ, verabschiedete ich mich von allen Freunden.', tr: 'Memleketimden ayrılmadan önce bütün arkadaşlarımla vedalaştım.' },
          ],
          pitfalls: [
            'nachdem ana cümleyle aynı zaman kipini almaz: Nachdem ich gegessen hatte, ging ich (… gegessen habe, ging ✗).',
            'sich gewöhnen an + Akkusativ: an das Wetter / an die Sprache.',
            'bevor ≠ vor: bevor + yan cümle (bevor ich fuhr), vor + isim (vor der Reise).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Bir kurs arkadaşıyla göç hikâyesi',
          register: 'informell',
          lines: [
            { speaker: 'Wastl', de: 'Wann bist du eigentlich nach Österreich gekommen?', tr: 'Sen aslında Avusturya’ya ne zaman geldin?' },
            { speaker: 'Mert', de: 'Vor drei Jahren. Bevor ich auswanderte, hatte ich schon zwei Jahre Deutsch gelernt.', tr: 'Üç yıl önce. Göç etmeden önce iki yıl Almanca öğrenmiştim.' },
            { speaker: 'Wastl', de: 'Und war der Neuanfang schwer?', tr: 'Peki yeni başlangıç zor muydu?' },
            { speaker: 'Mert', de: 'Am Anfang schon. Ich hatte oft Heimweh. Aber nachdem ich eine Arbeit gefunden hatte, wurde es besser.', tr: 'Başta evet. Sık sık sıla özlemi çekiyordum. Ama bir iş bulduktan sonra daha iyi oldu.' },
            { speaker: 'Wastl', de: 'Und heute?', tr: 'Ya bugün?' },
            { speaker: 'Mert', de: 'Inzwischen habe ich mich an fast alles gewöhnt – nur nicht an den langen Winter!', tr: 'Artık neredeyse her şeye alıştım — sadece uzun kışa değil!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein neuer Anfang in Graz',
          textDe:
            'Selin war 24, als sie ihre Heimatstadt Kayseri verließ. Sie hatte in der Türkei Pflege studiert und wollte in Österreich als Krankenpflegerin arbeiten. Bevor sie die Stelle bekam, musste sie ihre Deutschkenntnisse verbessern und ihr Diplom anerkennen lassen. Das war eine große Herausforderung. Nachdem sie die Prüfung bestanden hatte, begann sie in einem Krankenhaus in Graz. Heute sagt sie: „Der Abschied von meiner Familie war schwer. Aber inzwischen ist Graz auch ein bisschen meine Heimat.“',
          textTr:
            'Selin, memleketi Kayseri’den ayrıldığında 24 yaşındaydı. Türkiye’de hemşirelik okumuştu ve Avusturya’da hemşire olarak çalışmak istiyordu. İşi almadan önce Almanca bilgisini geliştirmesi ve diplomasını tanıtması gerekti. Bu büyük bir zorluktu. Sınavı geçtikten sonra Graz’da bir hastanede başladı. Bugün şöyle diyor: "Ailemle vedalaşmak zordu. Ama artık Graz da biraz benim memleketim."',
          questions: [
            { q: 'Was hatte Selin in der Türkei studiert?', a: 'Pflege.' },
            { q: 'Was passierte, nachdem sie die Prüfung bestanden hatte?', a: 'Sie begann in einem Krankenhaus in Graz.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Bevor ich auswanderte, hatte ich schon Deutsch gelernt.', answer: 'Bevor ich auswanderte, hatte ich schon Deutsch gelernt.', tr: 'Göç etmeden önce Almanca öğrenmiştim.' },
            { kind: 'fill', promptMd: '"Bir iş bulduktan sonra daha iyi oldu." → Nachdem ich eine Arbeit gefunden ___ , wurde es besser.', blanks: [{ answer: 'hatte' }] },
            { kind: 'fill', promptMd: '"O vardığında ben çoktan gitmiştim." → Ich ___ schon abgereist, als er ankam.', blanks: [{ answer: 'war' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Am Anfang hatte ich oft ___ .', blanks: [{ answer: 'Heimweh' }], audioText: 'Am Anfang hatte ich oft Heimweh.', hint: 'Başta sık sık sıla özlemi çekiyordum.' },
            { kind: 'mc', promptMd: '"___ wir die Wohnung gefunden hatten, meldeten wir uns an."', options: ['Nachdem', 'Bevor', 'Wenn'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Ich habe mich an ___ Wetter gewöhnt."', options: ['das', 'dem', 'des'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Memleketimden ayrılmadan önce bütün arkadaşlarımla vedalaştım."', answer: 'Bevor ich meine Heimat verließ, verabschiedete ich mich von allen Freunden', alts: ['Bevor ich meine Heimat verlassen habe, habe ich mich von allen Freunden verabschiedet', 'Ich verabschiedete mich von allen Freunden, bevor ich meine Heimat verließ', 'Ich habe mich von allen Freunden verabschiedet, bevor ich meine Heimat verlassen habe'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'auswandern', right: 'göç etmek' }, { left: 'der Abschied', right: 'veda' }, { left: 'das Heimweh', right: 'sıla özlemi' }, { left: 'der Neuanfang', right: 'yeni başlangıç' }, { left: 'zurückkehren', right: 'geri dönmek' }] },
            { kind: 'order', promptMd: '„Sınavı geçtikten sonra Graz’da başladı.“', words: ['Nachdem', 'sie', 'die', 'Prüfung', 'bestanden', 'hatte,', 'begann', 'sie', 'in', 'Graz.'], answer: 'Nachdem sie die Prüfung bestanden hatte, begann sie in Graz.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi neye hâlâ alışamadı?', audioText: 'Inzwischen habe ich mich an fast alles gewöhnt, nur nicht an den langen Winter.', options: ['Uzun kışa', 'Yemeklere', 'Dile'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Bevor sie die Stelle bekam, musste sie ihre Deutschkenntnisse verbessern und ihr Diplom anerkennen lassen.', statement: 'Selin bekam die Stelle sofort, ohne Prüfung.', answer: false, explanation: 'önce Almancasını geliştirip diplomasını tanıtması gerekti → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Hayatında bir "yeni başlangıcı" anlat (taşınma, yeni iş, yeni okul): önce ne olmuştu, sonra ne oldu, bugün nasıl? nachdem ve bevor kullan.',
          modelPhrases: [
            'Bevor ich nach Salzburg kam, hatte ich in Istanbul gearbeitet. = Salzburg’a gelmeden önce İstanbul’da çalışmıştım.',
            'Nachdem ich eine Wohnung gefunden hatte, meldete ich mich an. = Bir daire bulduktan sonra adres kaydımı yaptırdım.',
            'Am Anfang war alles eine Herausforderung. = Başta her şey bir zorluktu.',
            'Inzwischen habe ich mich gut eingelebt. = Artık iyi alıştım (yerleştim).',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya ve Türkiye: ortak bir göç tarihi',
          bodyMd:
            'Avusturya ile Türkiye **1964**’te işçi alımı anlaşması imzaladı; o yıllarda gelen birçok kişi "misafir işçi" (*Gastarbeiter*) olarak çalıştı ve sonra kalıcı oldu. Bugün Avusturya’da Türkiye kökenli birçok aile üç kuşaktır yaşıyor. Bu yüzden *auswandern, Heimweh, sich einleben* gibi kelimeler birçok ailenin kendi hikâyesinin parçası. Kendi ailenin hikâyesini Almanca anlatabilmek, B1’in güzel bir hedefi.',
        },
        {
          type: 'task',
          instruction: 'Bir arkadaşına e-posta yaz (8–10 cümle): yeni bir şehre taşınmadan önce ne yapmıştın, taşındıktan sonra neler oldu, şimdi nasıl hissediyorsun.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Hangisi önce oldu?',
              buckets: ['önce (Plusquamperfekt)', 'sonra (Präteritum)'],
              items: [{ text: 'nachdem ich den Kurs beendet hatte', bucket: 0 }, { text: 'nachdem sie angekommen war', bucket: 0 }, { text: 'Ich hatte schon gegessen.', bucket: 0 }, { text: 'fand ich eine Stelle', bucket: 1 }, { text: 'rief sie ihre Mutter an', bucket: 1 }, { text: 'kam endlich der Bus', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Nachdem ich den Kurs beendet habe, fand ich eine Stelle.',
              wrongIndex: 5,
              fix: 'hatte',
              explanation: 'nachdem + Plusquamperfekt: beendet hatte.',
            },
            {
              kind: 'spot',
              sentence: 'Nachdem sie in Wien angekommen hatte, rief sie ihre Mutter an.',
              wrongIndex: 5,
              fix: 'war',
              explanation: 'ankommen sein alır: angekommen war.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Avusturya’ya gelmeden önce Almanca öğrenmiştim.“',
              sentence: 'Nachdem ich nach Österreich kam, hatte ich schon Deutsch gelernt.',
              wrongIndex: 0,
              fix: 'Bevor',
              explanation: '-meden önce: bevor.',
            },
            {
              kind: 'speak',
              text: 'Nachdem ich den Kurs beendet hatte, fand ich eine Stelle.',
              tr: 'Kursu bitirdikten sonra bir iş buldum.',
            },
            {
              kind: 'speak',
              text: 'Bevor ich nach Wien kam, hatte ich schon Deutsch gelernt.',
              tr: 'Viyana’ya gelmeden önce Almanca öğrenmiştim.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m01-l3',
      order: 3,
      title: 'Hayat Hikâyesi Anlatmak: Anlatıyı Sıralamak',
      canDo: 'Bir hayat hikâyesini zunächst, dann, schließlich gibi sıralama kelimeleriyle düzenli anlatabilir, hayattaki değişiklikleri ve kararları açıklayabilirim.',
      estMinutes: 13,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Lebensgeschichte',
          items: [
            { de: 'der Lebensabschnitt', tr: 'hayat dönemi', pron: 'leebıns-ap-şnit', article: 'der', plural: 'die Lebensabschnitte' },
            { de: 'die Generation', tr: 'kuşak, nesil', pron: 'generatsyoon', article: 'die', plural: 'die Generationen' },
            { de: 'die Veränderung', tr: 'değişim, değişiklik', pron: 'fer-endırung', article: 'die', plural: 'die Veränderungen' },
            { de: 'sich verändern', tr: 'değişmek', pron: 'zih fer-endırn' },
            { de: 'sich entscheiden', tr: 'karar vermek (für + Akk)', pron: 'zih ent-şaydın' },
            { de: 'der Zufall', tr: 'tesadüf', pron: 'tsuu-fal', article: 'der', plural: 'die Zufälle' },
            { de: 'zufällig', tr: 'tesadüfen', pron: 'tsuu-felih' },
            { de: 'schließlich', tr: 'sonunda, nihayet', pron: 'şliis-lih' },
            { de: 'stolz sein auf', tr: '-den gurur duymak (+ Akk)', pron: 'ştolts zayn auf' },
            { de: 'der Ruhestand', tr: 'emeklilik', pron: 'ruue-ştant', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Anlatıyı sıralamak: zunächst, dann, danach, schließlich',
          explanationMd:
            'Uzun bir anlatıda olayları **sıralama kelimeleri** bağlar: **zunächst / zuerst** (önce) → **dann / danach** (sonra) → **später** (daha sonra) → **schließlich / am Ende** (sonunda). Bunlar cümle başına gelince **fiil hemen arkadan** gelir: *Zunächst **arbeitete** sie als Kellnerin.* Zaman bildiren yan cümleler: **als** (geçmişte tek olay), **während** (-iken, aynı anda), **seitdem** (o zamandan beri) → **fiil sonda**: *Seitdem sie in Wien wohnt, **spricht** sie jeden Tag Deutsch.*',
          tables: [
            {
              headers: ['Kelime', 'Örnek'],
              rows: [
                ['zunächst', 'Zunächst lernte er drei Monate Deutsch.'],
                ['danach', 'Danach machte er eine Ausbildung.'],
                ['während', 'Während er studierte, arbeitete er am Wochenende.'],
                ['seitdem', 'Seitdem er die Stelle hat, ist er zufrieden.'],
                ['schließlich', 'Schließlich eröffnete er ein eigenes Geschäft.'],
              ],
            },
          ],
          examples: [
            { de: 'Zufällig traf ich im Zug eine alte Schulfreundin.', tr: 'Trende tesadüfen eski bir okul arkadaşıma rastladım.' },
            { de: 'Mein Opa ist stolz auf seine Enkel.', tr: 'Dedem torunlarıyla gurur duyuyor.' },
          ],
          pitfalls: [
            'Zunächst ich arbeitete ✗ → Zunächst arbeitete ich ✓ (fiil 2. sırada).',
            'als = geçmişte bir kez, wenn = her seferinde / şimdi-gelecek.',
            'stolz sein auf + Akkusativ: stolz auf meinen Sohn.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Dedenin hayat hikâyesi',
          register: 'informell',
          lines: [
            { speaker: 'Liesl', de: 'Opa, wie hast du eigentlich Oma kennengelernt?', tr: 'Dede, aslında babaanneyle nasıl tanıştın?' },
            { speaker: 'Leopold', de: 'Das war ein Zufall! Ich wartete auf den Bus, und es regnete stark. Sie hatte einen Regenschirm.', tr: 'Bir tesadüftü! Otobüs bekliyordum ve çok yağmur yağıyordu. Onun bir şemsiyesi vardı.' },
            { speaker: 'Liesl', de: 'Und dann?', tr: 'Sonra?' },
            { speaker: 'Leopold', de: 'Zunächst sagten wir nur „Guten Tag“. Danach trafen wir uns jeden Morgen an der Haltestelle. Schließlich lud ich sie ins Kino ein.', tr: 'Önce sadece "İyi günler" dedik. Sonra her sabah durakta karşılaştık. Sonunda onu sinemaya davet ettim.' },
            { speaker: 'Liesl', de: 'Wie romantisch! Und seitdem seid ihr zusammen?', tr: 'Ne romantik! Ve o zamandan beri birlikte misiniz?' },
            { speaker: 'Leopold', de: 'Seit fünfzig Jahren. Und ich bin immer noch stolz auf sie.', tr: 'Elli yıldır. Ve hâlâ onunla gurur duyuyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Drei Generationen, eine Bäckerei',
          textDe:
            'Die Bäckerei Aydın gibt es seit 1985. Zunächst arbeitete Hasan Aydın viele Jahre in einer großen Brotfabrik. Während er dort arbeitete, lernte er alles über Teig und Öfen. Dann entschied er sich für ein eigenes kleines Geschäft. Später übernahm seine Tochter Ayşe die Bäckerei und brachte neue Ideen mit: Heute gibt es dort Simit neben Kaisersemmeln. Seitdem Hasan im Ruhestand ist, kommt er trotzdem jeden Morgen vorbei. Schließlich hilft jetzt auch sein Enkel am Wochenende mit. „Drei Generationen in einem Laden – darauf bin ich stolz“, sagt Hasan.',
          textTr:
            'Aydın Fırını 1985’ten beri var. Önce Hasan Aydın uzun yıllar büyük bir ekmek fabrikasında çalıştı. Orada çalışırken hamur ve fırınlar hakkında her şeyi öğrendi. Sonra kendine ait küçük bir dükkân açmaya karar verdi. Daha sonra kızı Ayşe fırını devraldı ve yeni fikirler getirdi: Bugün orada Kaisersemmel’in yanında simit de var. Hasan emekli olduğundan beri yine de her sabah uğruyor. Sonunda şimdi torunu da hafta sonları yardım ediyor. "Bir dükkânda üç kuşak — bununla gurur duyuyorum," diyor Hasan.',
          questions: [
            { q: 'Wo arbeitete Hasan, bevor er die Bäckerei eröffnete?', a: 'In einer großen Brotfabrik.' },
            { q: 'Was hat sich verändert, seitdem Ayşe die Bäckerei übernommen hat?', a: 'Es gibt dort neue Ideen, zum Beispiel Simit neben Kaisersemmeln.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Zufällig traf ich im Zug eine alte Schulfreundin.', answer: 'Zufällig traf ich im Zug eine alte Schulfreundin.', tr: 'Trende tesadüfen eski bir okul arkadaşıma rastladım.' },
            { kind: 'fill', promptMd: '"Önce üç ay Almanca öğrendi." → Zunächst ___ er drei Monate Deutsch. (lernen)', blanks: [{ answer: 'lernte' }] },
            { kind: 'fill', promptMd: '"Dedem torunlarıyla gurur duyuyor." → Mein Opa ist stolz ___ seine Enkel.', blanks: [{ answer: 'auf' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Schließlich ___ ich sie ins Kino ein.', blanks: [{ answer: 'lud' }], audioText: 'Schließlich lud ich sie ins Kino ein.', hint: 'Sonunda onu sinemaya davet ettim.' },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Danach machte er eine Ausbildung.', 'Danach er machte eine Ausbildung.', 'Danach eine Ausbildung er machte.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"___ er studierte, arbeitete er am Wochenende." (aynı anda)', options: ['Während', 'Nachdem', 'Seitdem'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kendi küçük dükkânını açmaya karar verdi."', answer: 'Er entschied sich für ein eigenes kleines Geschäft', alts: ['Er hat sich für ein eigenes kleines Geschäft entschieden', 'Sie entschied sich für ein eigenes kleines Geschäft', 'Sie hat sich für ein eigenes kleines Geschäft entschieden', 'Er entschied sich, ein eigenes kleines Geschäft zu eröffnen', 'Er hat sich entschieden, ein eigenes kleines Geschäft zu eröffnen', 'Sie entschied sich, ein eigenes kleines Geschäft zu eröffnen', 'Sie hat sich entschieden, ein eigenes kleines Geschäft zu eröffnen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Zufall', right: 'tesadüf' }, { left: 'die Generation', right: 'kuşak' }, { left: 'der Ruhestand', right: 'emeklilik' }, { left: 'schließlich', right: 'sonunda' }, { left: 'die Veränderung', right: 'değişim' }] },
            { kind: 'order', promptMd: '„Viyana’da oturduğundan beri her gün Almanca konuşuyor.“', words: ['Seitdem', 'sie', 'in', 'Wien', 'wohnt,', 'spricht', 'sie', 'jeden', 'Tag', 'Deutsch.'], answer: 'Seitdem sie in Wien wohnt, spricht sie jeden Tag Deutsch.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Dede ve babaanne nasıl tanıştı?', audioText: 'Ich wartete auf den Bus, und es regnete stark. Sie hatte einen Regenschirm.', options: ['Yağmurda otobüs durağında', 'Bir düğünde', 'İş yerinde'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Seitdem Hasan im Ruhestand ist, kommt er trotzdem jeden Morgen vorbei.', statement: 'Hasan arbeitet nicht mehr, aber er kommt jeden Morgen in die Bäckerei.', answer: true, explanation: 'emekli ama her sabah uğruyor → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Ailenden birinin (ya da kendinin) hayat hikâyesini 1–2 dakika anlat: zunächst → danach → später → schließlich; en az bir karar ve bir değişiklik söyle.',
          modelPhrases: [
            'Zunächst arbeitete meine Mutter als Schneiderin. = Önce annem terzi olarak çalıştı.',
            'Danach entschied sie sich für eine Ausbildung. = Sonra bir meslek eğitimine karar verdi.',
            'Seitdem hat sich viel verändert. = O zamandan beri çok şey değişti.',
            'Schließlich ging sie in den Ruhestand – und darauf ist sie stolz. = Sonunda emekli oldu — ve bununla gurur duyuyor.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir aile büyüğünle kısa bir "röportaj" yap ya da hayal et ve 10 cümlelik bir biyografi yaz: sıralama kelimeleri (zunächst, danach, später, schließlich) ve en az bir als / während / seitdem cümlesi kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Anlatının neresinde?',
              buckets: ['başlangıç', 'orta', 'son'],
              items: [{ text: 'zunächst', bucket: 0 }, { text: 'zuerst', bucket: 0 }, { text: 'dann', bucket: 1 }, { text: 'danach', bucket: 1 }, { text: 'später', bucket: 1 }, { text: 'schließlich', bucket: 2 }, { text: 'am Ende', bucket: 2 }],
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Sonra Linz’e taşındı ve sonunda orada iş buldu.“',
              sentence: 'Danach zog sie nach Linz und schließlich findet sie dort Arbeit.',
              wrongIndex: 7,
              fix: 'fand',
              explanation: 'Anlatı Präteritum’da: fand.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Üniversitedeyken bir otelde çalıştı.“',
              sentence: 'Während er studierte, arbeitet er in einem Hotel.',
              wrongIndex: 3,
              fix: 'arbeitete',
              explanation: 'İki eylem de geçmişte: arbeitete.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Aile önce İzmir’de yaşadı, sonra Viyana’ya taşındı.“',
              sentence: 'Zuerst wohnte die Familie in Izmir, später zieht sie nach Wien.',
              wrongIndex: 7,
              fix: 'zog',
              explanation: 'Geçmiş anlatı: zog.',
            },
            {
              kind: 'speak',
              text: 'Zunächst arbeitete sie in einer Fabrik, später eröffnete sie ein Café.',
              tr: 'Önce bir fabrikada çalıştı, daha sonra bir kafe açtı.',
            },
            {
              kind: 'speak',
              text: 'Schließlich fand ich eine Wohnung.',
              tr: 'Sonunda bir daire buldum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m01-test',
    title: 'Modül 1 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"gehen" → er ___ (Präteritum)', options: ['ging', 'gehte', 'gegangen'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"İzmir’de büyüdüm." → Ich ___ in Izmir auf.', blanks: [{ answer: 'wuchs' }] },
      { kind: 'mc', promptMd: '"Mein Vater ___ damals in einer Fabrik." (arbeiten)', options: ['arbeitete', 'arbeitet', 'arbeite'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Yemeği yedikten sonra dışarı çıktım." → Nachdem ich gegessen ___ , ging ich raus.', blanks: [{ answer: 'hatte' }] },
      { kind: 'mc', promptMd: '"Er ___ schon abgereist, als ich ankam."', options: ['war', 'hatte', 'ist'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"___ ich auswanderte, verkaufte ich mein Auto." (-meden önce)', options: ['Bevor', 'Nachdem', 'Seitdem'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Havaya alıştım." → Ich habe mich an ___ Wetter gewöhnt.', blanks: [{ answer: 'das' }] },
      { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Schließlich eröffnete er ein Geschäft.', 'Schließlich er eröffnete ein Geschäft.', 'Schließlich eröffnet hatte er ein Geschäft.'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Trende tesadüfen eski bir arkadaşıma rastladım."', answer: 'Zufällig traf ich im Zug einen alten Freund', alts: ['Zufällig traf ich im Zug eine alte Freundin', 'Im Zug traf ich zufällig einen alten Freund', 'Im Zug traf ich zufällig eine alte Freundin', 'Ich habe im Zug zufällig einen alten Freund getroffen', 'Ich habe im Zug zufällig eine alte Freundin getroffen', 'Zufällig habe ich im Zug einen alten Freund getroffen', 'Zufällig habe ich im Zug eine alte Freundin getroffen', 'Im Zug habe ich zufällig einen alten Freund getroffen', 'Im Zug habe ich zufällig eine alte Freundin getroffen'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Kindheit', right: 'çocukluk' }, { left: 'das Heimweh', right: 'sıla özlemi' }, { left: 'der Zufall', right: 'tesadüf' }, { left: 'der Ruhestand', right: 'emeklilik' }] },
      { kind: 'order', promptMd: '„Bir iş bulduktan sonra daha iyi oldu.“', words: ['Nachdem', 'ich', 'eine', 'Arbeit', 'gefunden', 'hatte,', 'wurde', 'es', 'besser.'], answer: 'Nachdem ich eine Arbeit gefunden hatte, wurde es besser.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Yolculuk ne kadar sürdü?', audioText: 'Wir starteten um vier Uhr morgens, und die Fahrt dauerte zwölf Stunden.', options: ['12 saat', '4 saat', '2 saat'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Kişi ne zamandan beri Viyana’da?', audioText: 'Seitdem ich vor fünf Jahren nach Wien gezogen bin, spreche ich jeden Tag Deutsch.', options: ['Beş yıldır', 'Bir yıldır', 'Elli yıldır'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Bevor sie die Stelle bekam, musste sie ihr Diplom anerkennen lassen.', statement: 'Sie bekam die Stelle, bevor ihr Diplom anerkannt war.', answer: false, explanation: 'önce diploma tanınmalıydı → falsch.' },
    ],
  },
};
