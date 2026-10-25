import type { Module } from '@/types/content';

// B1 · Modül 8 — eğitim ve gelişim: iki parçalı bağlaçlar (sowohl … als auch, weder … noch, entweder … oder,
// nicht nur … sondern auch, zwar … aber, je … desto / umso). Metinler ve diyaloglar özgündür; konu seçimi
// Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m08: Module = {
  id: 'b1-m08',
  order: 8,
  title: 'Eğitim ve Gelişim',
  titleDe: 'Bildung & Weiterbildung',
  goal: 'Kurs ve eğitim seçeneklerini karşılaştırabilir, çıraklık ile üniversiteyi tartışabilir ve nasıl daha iyi öğrendiğimi anlatabilirim; iki parçalı bağlaçları (sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch, zwar … aber, je … desto) kullanabilirim.',
  icon: 'GraduationCap',
  lessons: [
    {
      id: 'b1-m08-l1',
      order: 1,
      title: 'Kurs Seçmek: sowohl … als auch · weder … noch · entweder … oder',
      canDo: 'Bir kurs danışmanıyla seçenekleri konuşabilir ve iki şeyi birlikte (hem … hem de), ikisini de değil (ne … ne de) ya da birini (ya … ya da) seçerek anlatabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Kurse & Fortbildung',
          items: [
            { de: 'die Fortbildung', tr: 'mesleki gelişim eğitimi, hizmet içi eğitim', pron: 'fort-bildung', article: 'die', plural: 'die Fortbildungen' },
            { de: 'der Lehrgang', tr: 'kurs programı, eğitim dizisi', pron: 'leer-gang', article: 'der', plural: 'die Lehrgänge' },
            { de: 'berufsbegleitend', tr: 'işle birlikte yürütülen (çalışırken)', pron: 'bı-ruufs-bı-glaytınt' },
            { de: 'der Abendkurs', tr: 'akşam kursu', pron: 'aabınt-kurs', article: 'der', plural: 'die Abendkurse' },
            { de: 'der Präsenzkurs', tr: 'yüz yüze kurs', pron: 'pre-zents-kurs', article: 'der', plural: 'die Präsenzkurse' },
            { de: 'die Teilnahme', tr: 'katılım', pron: 'tayl-naame', article: 'die' },
            { de: 'die Anmeldefrist', tr: 'kayıt için son tarih', pron: 'an-melde-frist', article: 'die', plural: 'die Anmeldefristen' },
            { de: 'der Inhalt', tr: 'içerik', pron: 'in-halt', article: 'der', plural: 'die Inhalte' },
            { de: 'der Nachweis', tr: 'belge, kanıt (katılım vb.)', pron: 'naah-vays', article: 'der', plural: 'die Nachweise' },
            { de: 'die Förderung', tr: 'destek, teşvik (maddi)', pron: 'för-dırung', article: 'die', plural: 'die Förderungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 sowohl … als auch · weder … noch · entweder … oder',
          explanationMd:
            'Bu bağlaçlar **iki parçalıdır** ve iki şeyi birbirine bağlar. **sowohl A als auch B** = *hem A hem de B* (ikisi de var). **weder A noch B** = *ne A ne de B* (ikisi de yok — cümlede ayrıca **nicht / kein kullanılmaz**). **entweder A oder B** = *ya A ya da B* (yalnız biri). En sık kullanım, iki kelimeyi ya da iki öbeği bağlamaktır: *Der Kurs ist **sowohl** online **als auch** in Präsenz möglich.* İki tam cümleyi bağlarken *entweder* ve *weder* cümle başında da durabilir; o zaman fiil hemen arkasından gelir: ***Entweder** mache ich den Abendkurs, **oder** ich lerne online.* · ***Weder** habe ich Zeit, **noch** habe ich Geld.* Özne *sowohl … als auch* ile bağlanırsa fiil **çoğul** olur: *Sowohl mein Chef als auch meine Kollegin **machen** den Kurs.*',
          tables: [
            {
              headers: ['Bağlaç', 'Anlam', 'Örnek'],
              rows: [
                ['sowohl … als auch', 'hem … hem de', 'Sowohl Anfänger als auch Fortgeschrittene können teilnehmen.'],
                ['weder … noch', 'ne … ne de', 'Ich habe weder Zeit noch Geld für einen Vollzeitkurs.'],
                ['entweder … oder', 'ya … ya da', 'Du kannst entweder am Montag oder am Mittwoch kommen.'],
              ],
            },
          ],
          examples: [
            { de: 'Der Lehrgang findet sowohl online als auch an zwei Samstagen in Präsenz statt.', tr: 'Kurs programı hem online hem de iki cumartesi yüz yüze yapılıyor.' },
            { de: 'Für diesen Kurs brauchst du weder ein Zeugnis noch einen Nachweis.', tr: 'Bu kurs için ne bir karneye ne de bir belgeye ihtiyacın var.' },
            { de: 'Entweder bezahlt die Firma die Fortbildung, oder ich bekomme eine Förderung.', tr: 'Ya şirket eğitimi ödüyor ya da bir destek alıyorum.' },
          ],
          pitfalls: [
            'weder … noch zaten olumsuzdur: Ich habe weder Zeit noch Geld (Ich habe nicht weder … ✗).',
            'sowohl … als auch ile iki özne → fiil çoğul: Sowohl Mert als auch Lena lernen (lernt ✗).',
            'entweder cümle başındaysa fiil ikinci sırada: Entweder komme ich morgen … (Entweder ich komme … konuşmada da duyulur).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Bir eğitim kurumunda kurs danışmanlığı',
          register: 'formell',
          lines: [
            { speaker: 'Mert', de: 'Guten Tag, ich suche eine Fortbildung in Buchhaltung. Ich arbeite Vollzeit, deshalb muss sie berufsbegleitend sein.', tr: 'İyi günler, muhasebe alanında bir eğitim arıyorum. Tam zamanlı çalışıyorum, bu yüzden işle birlikte yürütülebilmeli.' },
            { speaker: 'Frau Hofer', de: 'Da gibt es zwei Möglichkeiten: Entweder Sie besuchen den Abendkurs zweimal pro Woche, oder Sie machen den Lehrgang online.', tr: 'Bunun için iki seçenek var: Ya haftada iki kez akşam kursuna gelirsiniz ya da kurs programını online yaparsınız.' },
            { speaker: 'Mert', de: 'Gibt es den Lehrgang sowohl online als auch als Präsenzkurs?', tr: 'Kurs programı hem online hem de yüz yüze var mı?' },
            { speaker: 'Frau Hofer', de: 'Ja, der Inhalt ist gleich. Am Ende bekommen Sie sowohl ein Zertifikat als auch einen Nachweis über die Stunden.', tr: 'Evet, içerik aynı. Sonunda hem bir sertifika hem de saatleri gösteren bir belge alıyorsunuz.' },
            { speaker: 'Mert', de: 'Und die Kosten? Ich habe leider weder viel Zeit noch viel Geld.', tr: 'Peki ücret? Maalesef ne çok zamanım ne de çok param var.' },
            { speaker: 'Frau Hofer', de: 'Fragen Sie bei Ihrer Firma nach einer Förderung. Die Anmeldefrist endet zwei Wochen vor Kursbeginn.', tr: 'Şirketinize bir destek olup olmadığını sorun. Kayıt süresi kurs başlamadan iki hafta önce bitiyor.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Lehrgang „Digitales Büro“',
          textDe:
            'Lehrgang „Digitales Büro“ – berufsbegleitend. Der Lehrgang dauert vier Monate und findet sowohl online als auch an zwei Samstagen in Präsenz statt. Sie lernen weder trockene Theorie noch veraltete Programme, sondern arbeiten mit echten Aufgaben aus dem Büroalltag: Tabellen, Rechnungen und Videokonferenzen. Voraussetzungen: Deutsch auf B1-Niveau und Grundkenntnisse am Computer. Am Ende erhalten Sie ein Zertifikat. Die Teilnahme können Sie entweder in Raten oder auf einmal bezahlen. Die Anmeldefrist endet zwei Wochen vor Kursbeginn. Tipp: Fragen Sie Ihren Arbeitgeber nach einer Förderung.',
          textTr:
            '"Dijital Ofis" kurs programı — işle birlikte. Program dört ay sürüyor ve hem online hem de iki cumartesi yüz yüze yapılıyor. Ne kuru teori ne de eski programlar öğreniyorsunuz; ofis hayatından gerçek görevlerle çalışıyorsunuz: tablolar, faturalar ve görüntülü toplantılar. Ön koşullar: B1 seviyesinde Almanca ve temel bilgisayar bilgisi. Sonunda bir sertifika alıyorsunuz. Katılım ücretini ya taksitle ya da tek seferde ödeyebilirsiniz. Kayıt süresi kurs başlamadan iki hafta önce bitiyor. İpucu: İşvereninize bir destek olup olmadığını sorun.',
          questions: [
            { q: 'Wie lange dauert der Lehrgang?', a: 'Vier Monate.' },
            { q: 'Wie kann man die Teilnahme bezahlen?', a: 'Entweder in Raten oder auf einmal.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich habe weder Zeit noch Geld.', answer: 'Ich habe weder Zeit noch Geld.', tr: 'Ne zamanım ne de param var.' },
            { kind: 'fill', promptMd: '"hem online hem de yüz yüze" → sowohl online ___ auch in Präsenz', blanks: [{ answer: 'als' }] },
            { kind: 'fill', promptMd: '"Ne zamanım ne de param var." → Ich habe weder Zeit ___ Geld.', blanks: [{ answer: 'noch' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Du kannst ___ am Montag oder am Mittwoch kommen.', blanks: [{ answer: 'entweder' }], audioText: 'Du kannst entweder am Montag oder am Mittwoch kommen.', hint: 'Ya pazartesi ya da çarşamba gelebilirsin.' },
            { kind: 'mc', promptMd: '"Sowohl mein Chef als auch meine Kollegin ___ den Kurs."', options: ['machen', 'macht', 'machst'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Kurs programı ne kadar sürüyor?', options: ['Dört ay', 'İki hafta', 'Bir yıl'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kurs hem online hem de yüz yüze var."', answer: 'Den Kurs gibt es sowohl online als auch in Präsenz', alts: ['Es gibt den Kurs sowohl online als auch in Präsenz', 'Der Kurs ist sowohl online als auch in Präsenz'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Fortbildung', right: 'mesleki gelişim eğitimi' }, { left: 'der Abendkurs', right: 'akşam kursu' }, { left: 'die Anmeldefrist', right: 'kayıt için son tarih' }, { left: 'der Nachweis', right: 'belge' }, { left: 'die Förderung', right: 'destek' }] },
            { kind: 'order', promptMd: '„Ya akşam kursunu ya da online kursu yapıyorum.“', words: ['Ich', 'mache', 'entweder', 'den', 'Abendkurs', 'oder', 'den', 'Onlinekurs.'], answer: 'Ich mache entweder den Abendkurs oder den Onlinekurs.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kayıt süresi ne zaman bitiyor?', audioText: 'Die Anmeldefrist endet zwei Wochen vor Kursbeginn.', options: ['Kurs başlamadan iki hafta önce', 'Kursun ilk gününde', 'Kurs bittikten sonra'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Sie lernen weder trockene Theorie noch veraltete Programme.', statement: 'Im Lehrgang gibt es viel trockene Theorie.', answer: false, explanation: 'weder … noch = ne kuru teori ne eski programlar → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Yapmak istediğin bir kursu ya da eğitimi 1–2 dakika anlat: neden, ne zaman, nasıl (online / yüz yüze)? sowohl … als auch, weder … noch ve entweder … oder ile en az birer cümle kur.',
          modelPhrases: [
            'Ich möchte eine Fortbildung im Bereich Marketing machen. = Pazarlama alanında bir eğitim almak istiyorum.',
            'Der Kurs ist sowohl online als auch am Wochenende möglich. = Kurs hem online hem de hafta sonu mümkün.',
            'Ich habe weder am Montag noch am Dienstag Zeit. = Ne pazartesi ne de salı vaktim var.',
            'Entweder mache ich den Abendkurs, oder ich lerne online. = Ya akşam kursuna giderim ya da online öğrenirim.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir eğitim kurumuna e-posta yaz (8–10 cümle): bir kurs programıyla ilgilendiğini söyle, kendi durumunu anlat (çalışma saatleri, bütçe), ve süre, içerik, ödeme ile destek hakkında soru sor. sowohl … als auch, weder … noch ve entweder … oder kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Hangi bağlaç çifti?',
              buckets: ['hem … hem de', 'ne … ne de', 'ya … ya da'],
              items: [{ text: 'Der Kurs ist sowohl abends als auch online.', bucket: 0 }, { text: 'Sowohl Anna als auch Mert lernen.', bucket: 0 }, { text: 'Ich habe weder Zeit noch Geld.', bucket: 1 }, { text: 'Weder der Abendkurs noch der Onlinekurs passt.', bucket: 1 }, { text: 'Entweder heute oder morgen.', bucket: 2 }, { text: 'Du kannst entweder Kurs A oder Kurs B buchen.', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich habe weder Zeit oder Geld für den Kurs.',
              wrongIndex: 4,
              fix: 'noch',
              explanation: 'weder … noch.',
            },
            {
              kind: 'spot',
              sentence: 'Sowohl Anna als auch Mert lernt Deutsch.',
              wrongIndex: 5,
              fix: 'lernen',
              explanation: 'sowohl … als auch ile iki özne → çoğul fiil: lernen.',
            },
            {
              kind: 'spot',
              sentence: 'Entweder machst du den Kurs am Abend noch am Wochenende.',
              wrongIndex: 7,
              fix: 'oder',
              explanation: 'entweder … oder.',
            },
            {
              kind: 'speak',
              text: 'Der Kurs ist sowohl am Abend als auch online möglich.',
              tr: 'Kurs hem akşam hem de çevrimiçi mümkün.',
            },
            {
              kind: 'speak',
              text: 'Ich habe weder Zeit noch Geld.',
              tr: 'Ne zamanım ne de param var.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m08-l2',
      order: 2,
      title: 'Çıraklık mı Üniversite mi: nicht nur … sondern auch · zwar … aber',
      canDo: 'Çıraklık eğitimi ile üniversiteyi karşılaştırabilir, bir şeyin artısını ve eksisini birlikte söyleyebilir (zwar … aber) ve "sadece … değil, … da" diyebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Ausbildung & Studium',
          items: [
            { de: 'die Lehre', tr: 'çıraklık eğitimi (işletme + meslek okulu)', pron: 'leere', article: 'die', plural: 'die Lehren' },
            { de: 'der Lehrling', tr: 'çırak, meslek eğitimi öğrencisi', pron: 'leer-ling', article: 'der', plural: 'die Lehrlinge' },
            { de: 'die Berufsschule', tr: 'meslek okulu', pron: 'bı-ruufs-şuule', article: 'die', plural: 'die Berufsschulen' },
            { de: 'der Betrieb', tr: 'işletme, firma', pron: 'bı-triip', article: 'der', plural: 'die Betriebe' },
            { de: 'die Hochschule', tr: 'yükseköğretim kurumu, üniversite', pron: 'hooh-şuule', article: 'die', plural: 'die Hochschulen' },
            { de: 'der Studiengang', tr: 'bölüm, öğrenim programı', pron: 'ştuu-diın-gang', article: 'der', plural: 'die Studiengänge' },
            { de: 'das Semester', tr: 'dönem, yarıyıl', pron: 'ze-mes-tır', article: 'das', plural: 'die Semester' },
            { de: 'der Abschluss', tr: 'diploma, mezuniyet', pron: 'ap-şlus', article: 'der', plural: 'die Abschlüsse' },
            { de: 'das Stipendium', tr: 'burs', pron: 'şti-pen-dium', article: 'das', plural: 'die Stipendien' },
            { de: 'die Fachkraft', tr: 'kalifiye eleman, uzman çalışan', pron: 'fah-kraft', article: 'die', plural: 'die Fachkräfte' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 nicht nur … sondern auch · zwar … aber',
          explanationMd:
            '**nicht nur A, sondern auch B** = *sadece A değil, B de* — ikinci şeyi öne çıkarır: *In der Lehre lernst du **nicht nur** in der Berufsschule, **sondern auch** im Betrieb.* **zwar A, aber B** = *gerçi / evet A, ama B* — bir şeyi kabul edip karşı bir noktayı söyler: *Das Studium dauert **zwar** länger, **aber** man hat später oft mehr Möglichkeiten.* **zwar** cümle başında durursa fiil hemen arkasından gelir: ***Zwar ist** die Lehre anstrengend, **aber** man verdient schon Geld.* *aber* her zaman yeni cümlenin başında ve sıra değiştirmez (aber + özne + fiil).',
          tables: [
            {
              headers: ['Bağlaç', 'Anlam', 'Örnek'],
              rows: [
                ['nicht nur … sondern auch', 'sadece … değil, … da', 'Sie hat nicht nur die Matura, sondern auch einen Lehrabschluss.'],
                ['zwar … aber', 'gerçi … ama', 'Die Arbeit ist zwar hart, aber sie macht Spaß.'],
                ['Zwar + fiil … aber', '(cümle başında)', 'Zwar verdiene ich wenig, aber ich lerne viel.'],
              ],
            },
          ],
          examples: [
            { de: 'Als Lehrling verdienst du nicht nur Geld, sondern sammelst auch Erfahrung im Betrieb.', tr: 'Çırak olarak sadece para kazanmıyor, işletmede tecrübe de ediniyorsun.' },
            { de: 'Ein Studium ist zwar anstrengend, aber ein Stipendium kann viel helfen.', tr: 'Üniversite gerçi yorucu ama bir burs çok yardımcı olabilir.' },
            { de: 'Fachkräfte werden nicht nur in Österreich, sondern auch in Deutschland gesucht.', tr: 'Kalifiye elemanlar sadece Avusturya’da değil, Almanya’da da aranıyor.' },
          ],
          pitfalls: [
            'sondern (aber değil) "nicht nur"dan sonra gelir: nicht nur …, sondern auch … (nicht nur …, aber auch ✗).',
            'Zwar cümle başında → fiil ikinci: Zwar ist es teuer (Zwar es ist teuer ✗).',
            'aber sıra değiştirmez: …, aber man verdient schon Geld (aber verdient man ✗).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Matura sonrası ne yapmalı?',
          register: 'informell',
          lines: [
            { speaker: 'Kathi', de: 'Ich weiß nicht, ob ich nach der Matura studieren oder eine Lehre machen soll.', tr: 'Liseden sonra üniversite mi okusam çıraklık eğitimi mi yapsam bilmiyorum.' },
            { speaker: 'Benedikt', de: 'Was spricht denn für die Lehre?', tr: 'Çıraklık eğitiminden yana olan ne peki?' },
            { speaker: 'Kathi', de: 'In der Lehre verdiene ich nicht nur sofort Geld, sondern sammle auch Praxis im Betrieb.', tr: 'Çıraklıkta sadece hemen para kazanmıyorum, işletmede pratik de ediniyorum.' },
            { speaker: 'Benedikt', de: 'Das Studium dauert zwar länger, aber mit einem Abschluss von der Hochschule hast du später mehr Möglichkeiten.', tr: 'Üniversite gerçi daha uzun sürüyor ama bir üniversite diplomasıyla sonra daha çok seçeneğin olur.' },
            { speaker: 'Kathi', de: 'Stimmt. Aber Fachkräfte werden überall gesucht. Und in der Berufsschule lerne ich ja auch die Theorie.', tr: 'Doğru. Ama kalifiye eleman her yerde aranıyor. Hem meslek okulunda teoriyi de öğreniyorum.' },
            { speaker: 'Benedikt', de: 'Und wenn du später doch studieren willst, geht das auch noch. Schau dir beide Wege genau an.', tr: 'Sonra yine de okumak istersen o da hâlâ mümkün. İki yolu da iyice incele.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Vom Lehrling zur Teamleiterin',
          textDe:
            'Nach der Pflichtschule habe ich eine Lehre als Bürokauffrau gemacht. Zwar war es am Anfang anstrengend, aber ich habe nicht nur viel über Buchhaltung gelernt, sondern auch Selbstvertrauen bekommen. Nach dem Abschluss habe ich drei Jahre im Betrieb gearbeitet. Mit 24 habe ich dann ein berufsbegleitendes Studium an einer Fachhochschule begonnen. Das war zwar nicht leicht – am Tag Arbeit, am Abend Vorlesungen –, aber meine Praxis hat mir sehr geholfen. Heute arbeite ich als Teamleiterin. Mein Tipp: Eine Lehre ist keine Sackgasse, sondern oft ein guter Anfang.',
          textTr:
            'Zorunlu eğitimden sonra büro elemanı olarak çıraklık eğitimi yaptım. Başta gerçi yorucuydu ama sadece muhasebe hakkında çok şey öğrenmedim, özgüven de kazandım. Diplomadan sonra üç yıl işletmede çalıştım. 24 yaşında da bir uygulamalı bilimler üniversitesinde işle birlikte yürütülen bir öğrenime başladım. Bu gerçi kolay değildi — gündüz iş, akşam dersler — ama pratiğim bana çok yardım etti. Bugün ekip lideri olarak çalışıyorum. Tavsiyem: Çıraklık bir çıkmaz sokak değil, çoğu zaman iyi bir başlangıçtır.',
          questions: [
            { q: 'Was hat sie nach der Pflichtschule gemacht?', a: 'Eine Lehre als Bürokauffrau.' },
            { q: 'Was ist ihr Tipp?', a: 'Eine Lehre ist keine Sackgasse, sondern oft ein guter Anfang.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Das Studium dauert zwar länger, aber es lohnt sich.', answer: 'Das Studium dauert zwar länger, aber es lohnt sich.', tr: 'Üniversite gerçi daha uzun sürüyor ama buna değer.' },
            { kind: 'fill', promptMd: '"Sadece para kazanmıyorsun, tecrübe de ediniyorsun." → Du verdienst nicht nur Geld, ___ sammelst auch Erfahrung.', blanks: [{ answer: 'sondern' }] },
            { kind: 'fill', promptMd: '"Gerçi yorucu ama güzel." → Es ist ___ anstrengend, aber schön.', blanks: [{ answer: 'zwar' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: In der Lehre lernt man nicht nur im Betrieb, sondern ___ in der Berufsschule.', blanks: [{ answer: 'auch' }], audioText: 'In der Lehre lernt man nicht nur im Betrieb, sondern auch in der Berufsschule.', hint: 'Çıraklıkta sadece işletmede değil, meslek okulunda da öğrenilir.' },
            { kind: 'mc', promptMd: '"Zwar ___ die Lehre anstrengend, aber man verdient schon Geld."', options: ['ist', 'sei', 'sind'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Kadın bugün ne iş yapıyor?', options: ['Ekip lideri', 'Öğretmen', 'Çırak'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Gerçi bursu var ama yine de çalışıyor."', answer: 'Sie hat zwar ein Stipendium, aber sie arbeitet trotzdem', alts: ['Zwar hat sie ein Stipendium, aber sie arbeitet trotzdem', 'Sie hat zwar ein Stipendium, aber arbeitet trotzdem', 'Er hat zwar ein Stipendium, aber er arbeitet trotzdem', 'Zwar hat er ein Stipendium, aber er arbeitet trotzdem', 'Er hat zwar ein Stipendium, aber arbeitet trotzdem'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Lehre', right: 'çıraklık eğitimi' }, { left: 'der Betrieb', right: 'işletme' }, { left: 'die Hochschule', right: 'üniversite' }, { left: 'das Stipendium', right: 'burs' }, { left: 'die Fachkraft', right: 'kalifiye eleman' }] },
            { kind: 'order', promptMd: '„Sadece liseyi değil, bir meslek diplomasını da bitirdi.“', words: ['Sie', 'hat', 'nicht', 'nur', 'die', 'Matura,', 'sondern', 'auch', 'einen', 'Lehrabschluss.'], answer: 'Sie hat nicht nur die Matura, sondern auch einen Lehrabschluss.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kathi neden çıraklığı düşünüyor?', audioText: 'In der Lehre verdiene ich nicht nur sofort Geld, sondern sammle auch Praxis im Betrieb.', options: ['Hemen para kazanır ve pratik edinir', 'Tatili daha uzun olduğu için', 'Hiç okula gitmediği için'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Mit 24 habe ich dann ein berufsbegleitendes Studium an einer Fachhochschule begonnen.', statement: 'Sie hat direkt nach der Pflichtschule studiert.', answer: false, explanation: 'önce çıraklık, 24 yaşında üniversite → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Çıraklık eğitimi ile üniversiteyi 1–2 dakika karşılaştır: her birinin bir artısı ve bir eksisi ne? Sen hangisini seçerdin? En az iki "zwar … aber" ve iki "nicht nur … sondern auch" kullan.',
          modelPhrases: [
            'Eine Lehre ist zwar anstrengend, aber man verdient schon Geld. = Çıraklık gerçi yorucu ama insan şimdiden para kazanır.',
            'Im Studium lernt man nicht nur Theorie, sondern auch wissenschaftlich zu arbeiten. = Üniversitede sadece teori değil, bilimsel çalışmayı da öğrenirsin.',
            'Für mich wäre eine Lehre besser, weil ich praktisch arbeiten will. = Benim için çıraklık daha iyi olurdu, çünkü uygulamalı çalışmak istiyorum.',
            'Beide Wege haben Vor- und Nachteile. = İki yolun da artıları ve eksileri var.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da çıraklık, "Lehre mit Matura" ve yetişkin eğitimi',
          bodyMd:
            'Avusturya’da birçok meslek **Lehre** ile öğrenilir: eğitim hem **Betrieb**’de (işletmede) hem de **Berufsschule**’de yapılır ve çırak bu sürede ücret alır. **Lehre mit Matura** ile çıraklık eğitiminin yanında olgunluk sınavına (**Matura**) da hazırlanılabilir; böylece sonradan üniversite yolu açık kalır. Yetişkinler için **Volkshochschule (VHS)**, **WIFI** ve **BFI** gibi kurumlar akşam ve hafta sonu kursları verir; **AMS** bazı kursları belirli koşullarla destekleyebilir. Süreler, ücretler ve destek koşulları değişir — güncel bilgi için resmî sayfalara bakın (ör. oesterreich.gv.at, ams.at).',
        },
        {
          type: 'task',
          instruction: 'Matura sonrası kararsız bir arkadaşına kısa bir mesaj yaz (8–10 cümle): çıraklık ve üniversiteyi karşılaştır, en az iki "zwar … aber" ve bir "nicht nur … sondern auch" kullan, sonunda kendi önerini söyle.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Ne yapıyor?',
              buckets: ['ekleme (nicht nur … sondern auch)', 'kabul + itiraz (zwar … aber)'],
              items: [{ text: 'In der Lehre lernst du nicht nur in der Schule, sondern auch im Betrieb.', bucket: 0 }, { text: 'Sie spricht nicht nur Deutsch, sondern auch Englisch.', bucket: 0 }, { text: 'Das ist nicht nur billig, sondern auch praktisch.', bucket: 0 }, { text: 'Das Studium dauert zwar lange, aber es lohnt sich.', bucket: 1 }, { text: 'Zwar verdient man in der Lehre wenig, aber man sammelt Erfahrung.', bucket: 1 }, { text: 'Der Kurs ist zwar teuer, aber gut.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Sie spricht nicht nur Deutsch, aber auch Englisch.',
              wrongIndex: 5,
              fix: 'sondern',
              explanation: 'nicht nur … sondern auch.',
            },
            {
              kind: 'spot',
              sentence: 'Das Studium dauert zwar lange, sondern es lohnt sich.',
              wrongIndex: 5,
              fix: 'aber',
              explanation: 'zwar … aber.',
            },
            {
              kind: 'spot',
              sentence: 'Zwar ist die Lehre anstrengend, denn sie macht viel Spaß.',
              wrongIndex: 5,
              fix: 'aber',
              explanation: 'zwar … aber (kabul + karşı nokta).',
            },
            {
              kind: 'speak',
              text: 'In der Lehre lernst du nicht nur in der Schule, sondern auch im Betrieb.',
              tr: 'Çıraklıkta sadece okulda değil, işletmede de öğrenirsin.',
            },
            {
              kind: 'speak',
              text: 'Das Studium dauert zwar lange, aber es lohnt sich.',
              tr: 'Üniversite gerçi uzun sürüyor ama buna değer.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m08-l3',
      order: 3,
      title: 'Etkili Öğrenme: je … desto / umso',
      canDo: 'Öğrenme alışkanlıklarımı anlatabilir, ipucu verebilir ve iki şeyin birlikte nasıl değiştiğini "je … desto / umso" ile söyleyebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Lernen lernen',
          items: [
            { de: 'die Lernmethode', tr: 'öğrenme yöntemi', pron: 'lern-me-toode', article: 'die', plural: 'die Lernmethoden' },
            { de: 'der Fortschritt', tr: 'ilerleme (Fortschritte machen = ilerlemek)', pron: 'fort-şrit', article: 'der', plural: 'die Fortschritte' },
            { de: 'auswendig lernen', tr: 'ezberlemek', pron: 'aus-vendih lernın' },
            { de: 'die Neugier', tr: 'merak', pron: 'noy-giir', article: 'die' },
            { de: 'die Prüfungsangst', tr: 'sınav kaygısı', pron: 'prüü-fungs-angst', article: 'die' },
            { de: 'die Gewohnheit', tr: 'alışkanlık', pron: 'gı-voon-hayt', article: 'die', plural: 'die Gewohnheiten' },
            { de: 'die Konzentration', tr: 'dikkat, odaklanma', pron: 'kon-tsen-tra-tsiyoon', article: 'die' },
            { de: 'die Wiederholung', tr: 'tekrar (ders tekrarı)', pron: 'vii-dır-hoolung', article: 'die', plural: 'die Wiederholungen' },
            { de: 'aufschieben', tr: 'ertelemek', pron: 'auf-şiibın' },
            { de: 'der Stoff', tr: 'ders konusu, çalışılacak konu', pron: 'ştof', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 je … desto / umso + Komparativ',
          explanationMd:
            '**je … desto** (ya da **je … umso**) iki şeyin birlikte değiştiğini söyler: *ne kadar …, o kadar …*. Her iki parçada da **Komparativ** vardır. **je**-kısmı bir yan cümledir → **fiil en sonda**: *Je öfter du wiederholst, …* **desto / umso**-kısmında Komparativ’in hemen arkasından **fiil** gelir, sonra özne: *…, **desto** besser **merkst** du dir die Wörter.* Kısa ve sabit kalıplarda fiil hiç olmayabilir: *Je früher, desto besser!* Düzensiz Komparativ’lere dikkat: viel → **mehr**, gut → **besser**, gern → **lieber**, oft → **öfter**.',
          tables: [
            {
              headers: ['je + Komparativ … fiil (sonda)', 'desto / umso + Komparativ + fiil + özne'],
              rows: [
                ['Je öfter du übst,', 'desto sicherer wirst du.'],
                ['Je mehr ich lese,', 'desto größer wird mein Wortschatz.'],
                ['Je früher du anfängst,', 'umso weniger Stress hast du.'],
              ],
            },
          ],
          examples: [
            { de: 'Je regelmäßiger du lernst, desto weniger musst du auswendig lernen.', tr: 'Ne kadar düzenli çalışırsan o kadar az ezberlemen gerekir.' },
            { de: 'Je näher die Prüfung kommt, umso größer wird meine Prüfungsangst.', tr: 'Sınav yaklaştıkça sınav kaygım o kadar büyüyor.' },
            { de: 'Je mehr dich ein Thema interessiert, desto leichter lernst du.', tr: 'Bir konu seni ne kadar çok ilgilendirirse o kadar kolay öğrenirsin.' },
          ],
          pitfalls: [
            'je-kısmında fiil sonda: Je mehr ich lese, … (Je mehr lese ich ✗).',
            'desto-kısmında Komparativ + fiil + özne: …, desto besser verstehe ich (desto ich verstehe besser ✗).',
            '"wenn" değil: "ne kadar … o kadar" = je … desto (Wenn ich mehr lese, … aynı anlamı vermez).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'B1 sınavından önce çalışma grubu',
          register: 'informell',
          lines: [
            { speaker: 'Theres', de: 'Ich schiebe das Lernen immer auf. Und je näher die Prüfung kommt, desto größer wird meine Prüfungsangst.', tr: 'Ders çalışmayı hep erteliyorum. Sınav yaklaştıkça sınav kaygım da büyüyor.' },
            { speaker: 'Rupert', de: 'Kenn ich. Mir hilft eine feste Gewohnheit: jeden Tag zwanzig Minuten, immer zur gleichen Zeit.', tr: 'Bilirim. Bana sabit bir alışkanlık yardımcı oluyor: her gün yirmi dakika, hep aynı saatte.' },
            { speaker: 'Theres', de: 'Nur zwanzig Minuten? Reicht das denn?', tr: 'Sadece yirmi dakika mı? Yetiyor mu ki?' },
            { speaker: 'Rupert', de: 'Je regelmäßiger du lernst, desto weniger musst du am Ende auswendig lernen. Kurze Wiederholungen sind besser als eine lange Nacht.', tr: 'Ne kadar düzenli çalışırsan sonunda o kadar az ezberlemen gerekir. Kısa tekrarlar uzun bir geceden daha iyidir.' },
            { speaker: 'Theres', de: 'Und das Handy? Meine Konzentration ist nach fünf Minuten weg.', tr: 'Peki telefon? Dikkatim beş dakika sonra dağılıyor.' },
            { speaker: 'Rupert', de: 'Leg es in ein anderes Zimmer. Je weniger Ablenkung, umso schneller kommst du mit dem Stoff voran.', tr: 'Başka bir odaya koy. Dikkat dağıtan şey ne kadar azsa konuda o kadar hızlı ilerlersin.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Fünf Tipps für erfolgreiches Lernen',
          textDe:
            'Viele Erwachsene glauben, dass sie zu alt zum Lernen sind. Das stimmt nicht – aber die Lernmethode ist wichtig. Erstens: Wiederhole den Stoff in Abständen, zum Beispiel nach einem Tag, nach drei Tagen und nach einer Woche. Je öfter du dich aktiv erinnerst, desto länger bleibt das Wissen. Zweitens: Lies nicht nur, sondern erkläre den Inhalt laut – einer Freundin oder dir selbst. Drittens: Schlaf genug, denn im Schlaf ordnet das Gehirn das Gelernte. Viertens: Schreib deine Fortschritte auf, das motiviert. Und fünftens: Bleib neugierig. Je mehr dich ein Thema interessiert, umso leichter lernst du.',
          textTr:
            'Birçok yetişkin öğrenmek için fazla yaşlı olduğuna inanıyor. Bu doğru değil — ama öğrenme yöntemi önemli. Birincisi: Konuyu aralıklarla tekrar et, örneğin bir gün, üç gün ve bir hafta sonra. Ne kadar sık aktif olarak hatırlarsan bilgi o kadar uzun kalır. İkincisi: Sadece okuma, içeriği sesli olarak anlat — bir arkadaşına ya da kendine. Üçüncüsü: Yeterince uyu, çünkü uykuda beyin öğrenilenleri düzenler. Dördüncüsü: İlerlemelerini yaz, bu motive eder. Ve beşincisi: Meraklı kal. Bir konu seni ne kadar çok ilgilendirirse o kadar kolay öğrenirsin.',
          questions: [
            { q: 'Wann soll man den Stoff wiederholen?', a: 'Nach einem Tag, nach drei Tagen und nach einer Woche.' },
            { q: 'Warum soll man seine Fortschritte aufschreiben?', a: 'Weil das motiviert.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Je öfter du übst, desto besser wird dein Deutsch.', answer: 'Je öfter du übst, desto besser wird dein Deutsch.', tr: 'Ne kadar sık pratik yaparsan Almancan o kadar iyi olur.' },
            { kind: 'fill', promptMd: '"Ne kadar erken başlarsan o kadar az stres yaşarsın." → Je früher du anfängst, ___ weniger Stress hast du.', blanks: [{ answer: 'desto', alts: ['umso'] }] },
            { kind: 'fill', promptMd: '"Ne kadar çok okursam …" → Je ___ ich lese, desto größer wird mein Wortschatz.', blanks: [{ answer: 'mehr' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Je regelmäßiger du lernst, desto weniger musst du auswendig ___ .', blanks: [{ answer: 'lernen' }], audioText: 'Je regelmäßiger du lernst, desto weniger musst du auswendig lernen.', hint: 'Ne kadar düzenli çalışırsan o kadar az ezberlemen gerekir.' },
            { kind: 'mc', promptMd: '"Je müder ich bin, desto ___ kann ich mich konzentrieren."', options: ['schlechter', 'schlecht', 'am schlechtesten'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Hangi cümlenin kelime sırası doğru?', options: ['Je mehr ich übe, desto sicherer werde ich.', 'Je mehr übe ich, desto ich werde sicherer.', 'Je ich mehr übe, desto sicherer ich werde.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Metne göre uykunun faydası ne?', options: ['Beyin öğrenilenleri düzenler', 'Daha çok kelime ezberlenir', 'Sınav kaygısı tamamen biter'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ne kadar sık tekrar edersen o kadar iyi aklında kalır."', answer: 'Je öfter du wiederholst, desto besser merkst du es dir', alts: ['Je öfter du wiederholst, umso besser merkst du es dir', 'Je öfter du wiederholst, desto besser merkst du dir das'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Gewohnheit', right: 'alışkanlık' }, { left: 'aufschieben', right: 'ertelemek' }, { left: 'die Wiederholung', right: 'tekrar' }, { left: 'der Fortschritt', right: 'ilerleme' }, { left: 'die Neugier', right: 'merak' }] },
            { kind: 'order', promptMd: '„Ne kadar erken, o kadar iyi.“', words: ['Je', 'früher,', 'desto', 'besser.'], answer: 'Je früher, desto besser.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Rupert ne öneriyor?', audioText: 'Mir hilft eine feste Gewohnheit: jeden Tag zwanzig Minuten, immer zur gleichen Zeit.', options: ['Her gün aynı saatte yirmi dakika', 'Haftada bir uzun gece', 'Sadece sınavdan önce çalışmak'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Schlaf genug, denn im Schlaf ordnet das Gehirn das Gelernte.', statement: 'Laut Text ist Schlaf beim Lernen unwichtig.', answer: false, explanation: 'uykuda beyin öğrenilenleri düzenler → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Nasıl öğrendiğini 1–2 dakika anlat: hangi yöntemler sana yardım ediyor, neyi erteliyorsun, sınavdan önce ne yapıyorsun? En az üç "je … desto / umso" cümlesi kur.',
          modelPhrases: [
            'Ich lerne am besten mit kurzen Wiederholungen. = En iyi kısa tekrarlarla öğreniyorum.',
            'Je mehr ich spreche, desto sicherer werde ich. = Ne kadar çok konuşursam o kadar kendimden emin oluyorum.',
            'Je später es wird, umso schlechter kann ich mich konzentrieren. = Saat ne kadar ilerlerse o kadar kötü odaklanıyorum.',
            'Mein Tipp: Leg das Handy weg! = Tavsiyem: Telefonu kenara koy!',
          ],
        },
        {
          type: 'task',
          instruction: 'Yeni başlayan bir Almanca öğrencisi için "Benim 5 öğrenme ipucum" başlıklı kısa bir metin yaz (8–10 cümle). En az üç "je … desto / umso" cümlesi ve bu modülden bir iki parçalı bağlaç daha (ör. nicht nur … sondern auch) kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'je … desto: kelime sırası doğru mu?',
              buckets: ['doğru', 'yanlış'],
              items: [{ text: 'Je öfter du wiederholst, desto besser merkst du dir die Wörter.', bucket: 0 }, { text: 'Je mehr ich lese, desto mehr verstehe ich.', bucket: 0 }, { text: 'Je früher du anfängst, umso entspannter bist du.', bucket: 0 }, { text: 'Je öfter du wiederholst, desto du merkst dir die Wörter besser.', bucket: 1 }, { text: 'Je mehr ich lese, desto ich verstehe mehr.', bucket: 1 }, { text: 'Je früher du fängst an, desto entspannter bist du.', bucket: 1 }],
              explanation: 'je-kısmında fiil sonda; desto + Komparativ’ten sonra hemen fiil.',
            },
            {
              kind: 'spot',
              sentence: 'Je öfter du wiederholst, desto gut merkst du dir die Wörter.',
              wrongIndex: 5,
              fix: 'besser',
              explanation: 'desto + Komparativ: besser.',
            },
            {
              kind: 'spot',
              sentence: 'Je viel ich lese, desto mehr verstehe ich.',
              wrongIndex: 1,
              fix: 'mehr',
              explanation: 'je + Komparativ: je mehr.',
            },
            {
              kind: 'spot',
              sentence: 'Je früher du anfängst, wie entspannter bist du.',
              wrongIndex: 4,
              fix: 'desto',
              alts: ['umso'],
              explanation: 'je … desto / umso.',
            },
            {
              kind: 'speak',
              text: 'Je öfter du wiederholst, desto besser merkst du dir die Wörter.',
              tr: 'Ne kadar sık tekrar edersen kelimeleri o kadar iyi aklında tutarsın.',
            },
            {
              kind: 'speak',
              text: 'Je mehr ich lese, desto mehr verstehe ich.',
              tr: 'Ne kadar çok okursam o kadar çok anlıyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m08-test',
    title: 'Modül 8 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Der Kurs ist sowohl online ___ auch in Präsenz möglich."', options: ['als', 'wie', 'oder'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Ne zamanım ne de param var." → Ich habe ___ Zeit noch Geld.', blanks: [{ answer: 'weder' }] },
      { kind: 'mc', promptMd: '"Du kannst entweder heute ___ morgen kommen."', options: ['oder', 'noch', 'als'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Sowohl Lena als auch Mert ___ den Abendkurs."', options: ['besuchen', 'besucht', 'besuchst'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Sadece para değil, tecrübe de" → nicht nur Geld, ___ auch Erfahrung', blanks: [{ answer: 'sondern' }] },
      { kind: 'mc', promptMd: '"___ ist das Studium lang, aber es lohnt sich."', options: ['Zwar', 'Weder', 'Je'], correctIndex: 0 },
      { kind: 'mc', promptMd: 'Hangisi doğru?', options: ['Je mehr ich lerne, desto mehr weiß ich.', 'Je mehr lerne ich, desto mehr weiß ich.', 'Je mehr ich lerne, desto ich weiß mehr.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Ne kadar sık, o kadar iyi" → Je öfter, ___ besser.', blanks: [{ answer: 'desto', alts: ['umso'] }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Çıraklık gerçi yorucu ama insan şimdiden para kazanıyor."', answer: 'Die Lehre ist zwar anstrengend, aber man verdient schon Geld', alts: ['Zwar ist die Lehre anstrengend, aber man verdient schon Geld', 'Eine Lehre ist zwar anstrengend, aber man verdient schon Geld'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Lehrgang', right: 'kurs programı' }, { left: 'der Lehrling', right: 'çırak' }, { left: 'die Prüfungsangst', right: 'sınav kaygısı' }, { left: 'aufschieben', right: 'ertelemek' }] },
      { kind: 'order', promptMd: '„Ya akşam kursuna gidiyorum ya da online öğreniyorum.“', words: ['Entweder', 'gehe', 'ich', 'in', 'den', 'Abendkurs,', 'oder', 'ich', 'lerne', 'online.'], answer: 'Entweder gehe ich in den Abendkurs, oder ich lerne online.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Mert neden işle birlikte yürütülen bir kurs arıyor?', audioText: 'Ich arbeite Vollzeit, deshalb muss die Fortbildung berufsbegleitend sein.', options: ['Tam zamanlı çalıştığı için', 'Okula gitmediği için', 'Kurs ücretsiz olduğu için'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Bilgi ne zaman daha uzun kalır?', audioText: 'Je öfter du dich aktiv erinnerst, desto länger bleibt das Wissen.', options: ['Aktif olarak sık hatırladıkça', 'Sadece okudukça', 'Gece uzun çalıştıkça'], correctIndex: 0 },
      { kind: 'tf', textDe: 'In der Lehre verdiene ich nicht nur sofort Geld, sondern sammle auch Praxis im Betrieb.', statement: 'In der Lehre gibt es nur Theorie in der Schule.', answer: false, explanation: 'işletmede pratik de var → falsch.' },
    ],
  },
};
