import type { Module } from '@/types/content';

// B1 · Modül 6 — medya ve iletişim: edatlı fiiller (sich interessieren für …), da-Wörter (darauf, darüber), wo-Wörter (worauf? auf wen?).
// Metinler ve diyaloglar özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m06: Module = {
  id: 'b1-m06',
  order: 6,
  title: 'Medya ve İletişim',
  titleDe: 'Medien & Kommunikation',
  goal: 'Haberleri ve kaynakları değerlendirebilir, sosyal medya alışkanlıklarımı anlatabilir ve bir tartışmada fikrimi savunabilirim; edatlı fiilleri, da- ve wo- sözcüklerini doğru kullanabilirim.',
  icon: 'Radio',
  lessons: [
    {
      id: 'b1-m06-l1',
      order: 1,
      title: 'Haberler ve Kaynaklar: Edatlı Fiiller',
      canDo: 'Hangi haberlerle ilgilendiğimi ve nereden bilgi aldığımı anlatabilir; sabit edatlı fiilleri (sich interessieren für, achten auf, sich verlassen auf) doğru hâlle kullanabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Nachrichten',
          items: [
            { de: 'der Bericht', tr: 'haber yazısı, rapor', pron: 'bı-riht', article: 'der', plural: 'die Berichte' },
            { de: 'berichten', tr: 'haber vermek, aktarmak', pron: 'bı-rihtın' },
            { de: 'die Schlagzeile', tr: 'manşet', pron: 'şlaak-tsayle', article: 'die', plural: 'die Schlagzeilen' },
            { de: 'der Beitrag', tr: 'yazı, gönderi, katkı', pron: 'bay-traak', article: 'der', plural: 'die Beiträge' },
            { de: 'die Quelle', tr: 'kaynak', pron: 'kvele', article: 'die', plural: 'die Quellen' },
            { de: 'sich informieren', tr: 'bilgi edinmek (über + Akk)', pron: 'zih infor-miirın' },
            { de: 'glaubwürdig', tr: 'güvenilir, inandırıcı', pron: 'glaup-vürdih' },
            { de: 'seriös', tr: 'ciddi, güvenilir (kaynak)', pron: 'zeri-öös' },
            { de: 'überprüfen', tr: 'kontrol etmek, doğrulamak', pron: 'üübır-prüüfın' },
            { de: 'die Falschmeldung', tr: 'yalan haber', pron: 'falş-meldung', article: 'die', plural: 'die Falschmeldungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Verben mit Präpositionen',
          explanationMd:
            'Birçok fiil **sabit bir edatla** kullanılır; edat ve hâl birlikte ezberlenir. Türkçedeki ekle her zaman aynı değildir: *sich interessieren **für** + Akk* (-e ilgi duymak), *warten **auf** + Akk* (-i beklemek), *Angst haben **vor** + Dat* (-den korkmak). Edat ismin hâlini belirler: *Ich achte **auf die** Quelle.* (Akk) · *Er träumt **von einem** eigenen Podcast.* (Dat). Sık kullanılanlar: **sich informieren über, berichten über, achten auf, sich verlassen auf, zweifeln an, teilnehmen an, sich beschäftigen mit, abhängen von**.',
          tables: [
            {
              headers: ['Fiil + edat', 'Hâl', 'Örnek'],
              rows: [
                ['sich interessieren für', 'Akk', 'Ich interessiere mich für Politik.'],
                ['sich informieren über', 'Akk', 'Sie informiert sich über das Wetter.'],
                ['achten auf', 'Akk', 'Achte auf die Quelle!'],
                ['sich verlassen auf', 'Akk', 'Ich verlasse mich auf seriöse Zeitungen.'],
                ['zweifeln an', 'Dat', 'Er zweifelt an dem Bericht.'],
                ['sich beschäftigen mit', 'Dat', 'Wir beschäftigen uns mit Medien.'],
                ['abhängen von', 'Dat', 'Das hängt von der Quelle ab.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich informiere mich jeden Morgen über die Nachrichten aus Österreich.', tr: 'Her sabah Avusturya’dan haberler hakkında bilgi ediniyorum.' },
            { de: 'Man sollte sich nicht nur auf eine Quelle verlassen.', tr: 'İnsan yalnızca tek bir kaynağa güvenmemeli.' },
            { de: 'Viele Leute zweifeln an Schlagzeilen, die zu spektakulär klingen.', tr: 'Birçok kişi kulağa fazla çarpıcı gelen manşetlerden şüphe ediyor.' },
          ],
          pitfalls: [
            'warten auf + Akk: Ich warte auf den Bus (Ich warte den Bus ✗).',
            'Edat değişince anlam değişir: sich freuen auf (gelecek) / sich freuen über (olmuş bir şey).',
            'Hâli edat belirler: an + Dat (zweifeln an dem …), auf + Akk (achten auf den …).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kahvaltıda haberler',
          register: 'informell',
          lines: [
            { speaker: 'Kathi', de: 'Hast du die Schlagzeile gesehen? „Ab Montag kein Bargeld mehr in Supermärkten!“', tr: 'Manşeti gördün mü? "Pazartesiden itibaren süpermarketlerde nakit yok!"' },
            { speaker: 'Lorenz', de: 'Echt? Von wem ist der Beitrag? Ich zweifle ein bisschen an der Geschichte.', tr: 'Gerçekten mi? Gönderi kimden? Hikâyeden biraz şüpheleniyorum.' },
            { speaker: 'Kathi', de: 'Den hat jemand in der Familiengruppe geteilt. Eine Quelle steht nicht dabei.', tr: 'Aile grubunda biri paylaştı. Yanında kaynak yazmıyor.' },
            { speaker: 'Lorenz', de: 'Dann ist es wahrscheinlich eine Falschmeldung. Ich informiere mich lieber auf einer seriösen Nachrichtenseite.', tr: 'O zaman muhtemelen yalan haber. Ben ciddi bir haber sitesinden bilgi almayı tercih ederim.' },
            { speaker: 'Kathi', de: 'Stimmt, dort steht nichts darüber. Gut, dass du so auf die Quellen achtest!', tr: 'Doğru, orada bu konuda hiçbir şey yazmıyor. İyi ki kaynaklara bu kadar dikkat ediyorsun!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Fünf Fragen an eine Nachricht',
          textDe:
            'Jeden Tag sehen wir hunderte Beiträge, Schlagzeilen und Videos. Nicht alle sind wahr. Bevor Sie eine Nachricht teilen, sollten Sie auf fünf Dinge achten. Erstens: Wer hat den Bericht geschrieben? Seriöse Medien nennen ihre Autorinnen und Autoren. Zweitens: Gibt es eine Quelle, und kann man sie überprüfen? Drittens: Wie alt ist die Nachricht? Alte Meldungen werden oft neu geteilt. Viertens: Berichten auch andere glaubwürdige Medien darüber? Fünftens: Will die Nachricht vor allem Angst oder Wut machen? Dann sollten Sie besonders vorsichtig sein. Wer sich an diese Fragen hält, fällt seltener auf Falschmeldungen herein.',
          textTr:
            'Her gün yüzlerce gönderi, manşet ve video görüyoruz. Hepsi doğru değil. Bir haberi paylaşmadan önce beş şeye dikkat etmelisiniz. Birincisi: Haberi kim yazdı? Ciddi medya yazarlarının adını verir. İkincisi: Bir kaynak var mı ve kontrol edilebiliyor mu? Üçüncüsü: Haber ne kadar eski? Eski haberler sık sık yeniden paylaşılır. Dördüncüsü: Başka güvenilir medya da bunu haber yapıyor mu? Beşincisi: Haber her şeyden önce korku ya da öfke mi yaratmak istiyor? O zaman özellikle dikkatli olmalısınız. Bu sorulara bağlı kalan kişi yalan haberlere daha seyrek kanar.',
          questions: [
            { q: 'Woran erkennt man oft seriöse Medien?', a: 'Sie nennen ihre Autorinnen und Autoren.' },
            { q: 'Wann sollte man besonders vorsichtig sein?', a: 'Wenn eine Nachricht vor allem Angst oder Wut machen will.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Man sollte sich nicht nur auf eine Quelle verlassen.', answer: 'Man sollte sich nicht nur auf eine Quelle verlassen.', tr: 'İnsan yalnızca tek bir kaynağa güvenmemeli.' },
            { kind: 'fill', promptMd: '"Politikaya ilgi duyuyorum." → Ich interessiere mich ___ Politik.', blanks: [{ answer: 'für' }] },
            { kind: 'fill', promptMd: '"Kaynağa dikkat et!" → Achte ___ die Quelle!', blanks: [{ answer: 'auf' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Das hängt von der ___ ab.', blanks: [{ answer: 'Quelle' }], audioText: 'Das hängt von der Quelle ab.', hint: 'Bu kaynağa bağlı.' },
            { kind: 'mc', promptMd: '"Er zweifelt ___ dem Bericht."', options: ['an', 'auf', 'für'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Eski haberlerle ilgili ne söyleniyor?', options: ['Sık sık yeniden paylaşılıyor', 'Her zaman doğru', 'Hiç paylaşılmıyor'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Her sabah haberler hakkında bilgi ediniyorum."', answer: 'Ich informiere mich jeden Morgen über die Nachrichten', alts: ['Jeden Morgen informiere ich mich über die Nachrichten'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Schlagzeile', right: 'manşet' }, { left: 'die Quelle', right: 'kaynak' }, { left: 'glaubwürdig', right: 'güvenilir' }, { left: 'überprüfen', right: 'doğrulamak' }, { left: 'die Falschmeldung', right: 'yalan haber' }] },
            { kind: 'order', promptMd: '„Ciddi gazetelere güveniyorum.“', words: ['Ich', 'verlasse', 'mich', 'auf', 'seriöse', 'Zeitungen.'], answer: 'Ich verlasse mich auf seriöse Zeitungen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Lorenz ne yapmayı tercih ediyor?', audioText: 'Ich informiere mich lieber auf einer seriösen Nachrichtenseite.', options: ['Ciddi bir haber sitesinden bilgi almayı', 'Gönderiyi hemen paylaşmayı', 'Aile grubuna sormayı'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Den hat jemand in der Familiengruppe geteilt. Eine Quelle steht nicht dabei.', statement: 'Der Beitrag hat eine klare Quelle.', answer: false, explanation: 'kaynak yazmıyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Haberleri nasıl takip ettiğini 1 dakika anlat: neyle ilgileniyorsun, nereden bilgi alıyorsun, nelere dikkat ediyorsun? En az dört edatlı fiil kullan.',
          modelPhrases: [
            'Ich interessiere mich vor allem für Sport und Kultur. = En çok spor ve kültürle ilgileniyorum.',
            'Ich informiere mich meistens über eine App. = Çoğu zaman bir uygulama üzerinden bilgi ediniyorum.',
            'Ich achte darauf, wer den Bericht geschrieben hat. = Haberi kimin yazdığına dikkat ediyorum.',
            'Ich verlasse mich nicht auf Beiträge ohne Quelle. = Kaynağı olmayan gönderilere güvenmiyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Yakın zamanda gördüğün bir haber ya da gönderi hakkında 6–8 cümle yaz: ne yazıyordu, kaynağı neydi, nasıl kontrol ettin, sonuç ne oldu? En az dört edatlı fiil kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Hangi edat?',
              buckets: ['für', 'auf', 'vor'],
              items: [{ text: 'sich interessieren ___ Politik', bucket: 0 }, { text: 'sich entscheiden ___ eine Zeitung', bucket: 0 }, { text: 'warten ___ die Nachrichten', bucket: 1 }, { text: 'achten ___ die Quelle', bucket: 1 }, { text: 'Angst haben ___ Fake News', bucket: 2 }, { text: 'warnen ___ Betrug', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich interessiere mich auf Politik.',
              wrongIndex: 3,
              fix: 'für',
              explanation: 'sich interessieren für.',
            },
            {
              kind: 'spot',
              sentence: 'Ich warte für die neue Folge.',
              wrongIndex: 2,
              fix: 'auf',
              explanation: 'warten auf.',
            },
            {
              kind: 'spot',
              sentence: 'Ich achte immer an die Quelle.',
              wrongIndex: 3,
              fix: 'auf',
              explanation: 'achten auf.',
            },
            {
              kind: 'speak',
              text: 'Ich interessiere mich für Politik und Sport.',
              tr: 'Siyasete ve spora ilgi duyuyorum.',
            },
            {
              kind: 'speak',
              text: 'Worauf achtest du bei Nachrichten?',
              tr: 'Haberlerde neye dikkat ediyorsun?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m06-l2',
      order: 2,
      title: 'Sosyal Medya: da-Wörter',
      canDo: 'Sosyal medya alışkanlıklarımı anlatabilir; bir şeye atıf yaparken darauf / darüber / damit kullanabilir, kişilerde ise auf ihn / mit ihr diyebilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Soziale Medien',
          items: [
            { de: 'die Plattform', tr: 'dijital platform, site / uygulama', pron: 'plat-form', article: 'die', plural: 'die Plattformen' },
            { de: 'posten', tr: 'paylaşmak, gönderi atmak', pron: 'poostın' },
            { de: 'kommentieren', tr: 'yorum yapmak', pron: 'komen-tiirın' },
            { de: 'die Benachrichtigung', tr: 'bildirim', pron: 'bı-naah-rihtigung', article: 'die', plural: 'die Benachrichtigungen' },
            { de: 'die Bildschirmzeit', tr: 'ekran süresi', pron: 'bilt-şirm-tsayt', article: 'die' },
            { de: 'abhängig', tr: 'bağımlı, bağlı (von + Dat)', pron: 'ap-hengih' },
            { de: 'erreichbar', tr: 'ulaşılabilir', pron: 'er-rayh-baar' },
            { de: 'die Privatsphäre', tr: 'özel hayat, mahremiyet', pron: 'pri-vaat-sfeere', article: 'die' },
            { de: 'der Datenschutz', tr: 'veri koruma', pron: 'daatın-şuts', article: 'der' },
            { de: 'löschen', tr: 'silmek', pron: 'löşın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 da-Wörter: darauf, darüber, damit …',
          explanationMd:
            'Edatlı bir fiilde **bir şeye / bir konuya** tekrar atıf yaparken **da(r) + edat** kullanılır: *Ich freue mich auf den Urlaub. → Ich freue mich **darauf**.* Edat ünlüyle başlıyorsa araya **r** girer: *dar**auf**, dar**über**, dar**an***; ünsüzle başlıyorsa girmez: ***damit**, **dafür**, **davon***. **Kişiler** için da-Wort kullanılmaz, edat + zamir gelir: *Ich warte auf **ihn**.* da-Wort bir yan cümleyi ya da zu-mastarı da önceden haber verebilir: *Ich achte **darauf, dass** meine Daten sicher sind.* · *Ich habe keine Lust **darauf**, ständig erreichbar **zu** sein.*',
          tables: [
            {
              headers: ['Fiil', 'Şey / konu', 'Kişi'],
              rows: [
                ['sich freuen auf', 'Ich freue mich darauf.', 'Ich freue mich auf sie.'],
                ['sprechen über', 'Wir sprechen darüber.', 'Wir sprechen über ihn.'],
                ['sich beschäftigen mit', 'Sie beschäftigt sich damit.', 'Sie beschäftigt sich mit ihm.'],
                ['abhängig sein von', 'Er ist davon abhängig.', 'Er ist von ihr abhängig.'],
                ['denken an', 'Denk daran!', 'Ich denke an dich.'],
              ],
            },
          ],
          examples: [
            { de: 'Meine Bildschirmzeit ist zu hoch – ich ärgere mich jeden Abend darüber.', tr: 'Ekran sürem çok yüksek — her akşam buna kızıyorum.' },
            { de: 'Achte darauf, dass dein Profil nicht öffentlich ist.', tr: 'Profilinin herkese açık olmamasına dikkat et.' },
            { de: 'Hast du schon mit deiner Schwester darüber gesprochen? – Ja, ich habe mit ihr darüber gesprochen.', tr: 'Kız kardeşinle bu konuyu konuştun mu? — Evet, onunla bunu konuştum.' },
          ],
          pitfalls: [
            'Kişi için da-Wort yok: Ich warte auf ihn (Ich warte darauf ✗, kişi kastediliyorsa).',
            'r yalnız ünlüden önce: darüber, daran — ama damit, dafür (darmit ✗).',
            'dass-cümlesinden önce da-Wort çoğu zaman gerekir: Ich achte darauf, dass …',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Ekran süresi üzerine iki arkadaş',
          register: 'informell',
          lines: [
            { speaker: 'Veit', de: 'Mein Handy sagt, ich hatte gestern fünf Stunden Bildschirmzeit. Ich bin ehrlich gesagt erschrocken darüber.', tr: 'Telefonum dün beş saat ekran sürem olduğunu söylüyor. Açıkçası buna şaşırıp korktum.' },
            { speaker: 'Frieda', de: 'Das kenne ich. Bei mir liegt es vor allem an den Benachrichtigungen. Ständig piept etwas.', tr: 'Bunu bilirim. Bende her şeyden önce bildirimlerden kaynaklanıyor. Sürekli bir şey ötüyor.' },
            { speaker: 'Veit', de: 'Und ich poste viel zu oft und warte dann darauf, dass jemand kommentiert.', tr: 'Ben de çok sık paylaşım yapıyorum ve sonra birinin yorum yapmasını bekliyorum.' },
            { speaker: 'Frieda', de: 'Ich habe zwei Apps gelöscht. Seitdem bin ich abends nicht mehr erreichbar – und ich freue mich jeden Tag darauf.', tr: 'İki uygulamayı sildim. O zamandan beri akşamları ulaşılabilir değilim — ve her gün bunu dört gözle bekliyorum.' },
            { speaker: 'Veit', de: 'Gute Idee. Ich denke auch mal darüber nach.', tr: 'İyi fikir. Ben de bunu bir düşüneyim.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Umfrage — Wie lebst du mit deinem Handy?',
          textDe:
            'Für eine Schülerzeitung haben wir 120 Jugendliche und Erwachsene befragt. Die meisten verbringen täglich mehr als drei Stunden am Smartphone. Viele ärgern sich darüber, aber nur wenige tun etwas dagegen. „Ich habe Angst davor, etwas zu verpassen“, sagt eine Schülerin. Ein Vater erzählt: „Wir haben eine Regel vereinbart: Beim Essen liegen alle Handys in einer Schublade. Am Anfang haben die Kinder sich darüber beschwert, inzwischen haben sie sich daran gewöhnt.“ Beim Datenschutz waren die Antworten gemischt: Nur ein Drittel achtet darauf, wer die eigenen Fotos sehen kann. Unser Tipp: Prüfen Sie einmal im Monat die Einstellungen zur Privatsphäre.',
          textTr:
            'Bir okul gazetesi için 120 genç ve yetişkinle anket yaptık. Çoğu her gün akıllı telefonda üç saatten fazla zaman geçiriyor. Birçoğu buna kızıyor ama çok azı buna karşı bir şey yapıyor. "Bir şeyi kaçırmaktan korkuyorum," diyor bir öğrenci. Bir baba anlatıyor: "Bir kural koyduk: yemekte bütün telefonlar bir çekmecede duruyor. Başta çocuklar buna şikâyet etti, artık alıştılar." Veri koruma konusunda cevaplar karışıktı: yalnızca üçte biri kendi fotoğraflarını kimin görebileceğine dikkat ediyor. İpucumuz: Ayda bir gizlilik ayarlarını kontrol edin.',
          questions: [
            { q: 'Welche Regel hat die Familie vereinbart?', a: 'Beim Essen liegen alle Handys in einer Schublade.' },
            { q: 'Worauf achtet nur ein Drittel der Befragten?', a: 'Darauf, wer die eigenen Fotos sehen kann.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Achte darauf, dass dein Profil nicht öffentlich ist.', answer: 'Achte darauf, dass dein Profil nicht öffentlich ist.', tr: 'Profilinin herkese açık olmamasına dikkat et.' },
            { kind: 'fill', promptMd: '"Tatili dört gözle bekliyorum. → Onu dört gözle bekliyorum." → Ich freue mich ___ .', blanks: [{ answer: 'darauf' }] },
            { kind: 'fill', promptMd: '"Bununla meşgul." → Sie beschäftigt sich ___ .', blanks: [{ answer: 'damit' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Am Anfang haben die Kinder sich ___ beschwert.', blanks: [{ answer: 'darüber' }], audioText: 'Am Anfang haben die Kinder sich darüber beschwert.', hint: 'Başta çocuklar buna şikâyet etti.' },
            { kind: 'mc', promptMd: '"Wartest du auf deinen Bruder?" – "Ja, ich warte ___ ."', options: ['auf ihn', 'darauf', 'worauf'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Anket) Çocuklar yemekteki telefon kuralına artık ne yaptı?', options: ['Alıştılar', 'Kuralı kaldırdılar', 'Hâlâ şikâyet ediyorlar'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ekran sürem çok yüksek; buna kızıyorum."', answer: 'Meine Bildschirmzeit ist zu hoch, ich ärgere mich darüber', alts: ['Meine Bildschirmzeit ist zu hoch und ich ärgere mich darüber', 'Meine Bildschirmzeit ist sehr hoch, ich ärgere mich darüber'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Benachrichtigung', right: 'bildirim' }, { left: 'die Bildschirmzeit', right: 'ekran süresi' }, { left: 'erreichbar', right: 'ulaşılabilir' }, { left: 'der Datenschutz', right: 'veri koruma' }, { left: 'löschen', right: 'silmek' }] },
            { kind: 'order', promptMd: '„Bir şeyi kaçırmaktan korkuyorum.“', words: ['Ich', 'habe', 'Angst', 'davor,', 'etwas', 'zu', 'verpassen.'], answer: 'Ich habe Angst davor, etwas zu verpassen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Frieda ne yaptı?', audioText: 'Ich habe zwei Apps gelöscht. Seitdem bin ich abends nicht mehr erreichbar.', options: ['İki uygulamayı sildi', 'Yeni bir telefon aldı', 'Daha çok paylaşım yaptı'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Die meisten verbringen täglich mehr als drei Stunden am Smartphone.', statement: 'Die meisten Befragten nutzen ihr Smartphone weniger als eine Stunde pro Tag.', answer: false, explanation: 'çoğu üç saatten fazla → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Telefon ve sosyal medya alışkanlıklarını 1–2 dakika anlat: neye kızıyorsun, neye dikkat ediyorsun, neyi değiştirmek istiyorsun? En az üç da-Wort kullan (darüber, darauf, damit …).',
          modelPhrases: [
            'Ich ärgere mich oft darüber, dass ich so lange scrolle. = Bu kadar uzun kaydırdığım için sık sık kızıyorum.',
            'Ich achte darauf, wer meine Fotos sehen kann. = Fotoğraflarımı kimin görebileceğine dikkat ediyorum.',
            'Ich habe mich daran gewöhnt, abends offline zu sein. = Akşamları çevrimdışı olmaya alıştım.',
            'Mit meiner Familie habe ich darüber gesprochen. = Ailemle bunu konuştum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Kendin için 5 maddelik bir "dijital denge" planı yaz; her maddede bir da-Wort ya da edat + zamir kullan (Ich achte darauf, dass …; Ich verzichte darauf, … zu …; Ich spreche mit ihr darüber …).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Şeye mi, kişiye mi atıf?',
              buckets: ['şey (da-Wort)', 'kişi (edat + zamir)'],
              items: [{ text: 'Ich freue mich darauf.', bucket: 0 }, { text: 'Ich denke oft daran.', bucket: 0 }, { text: 'Wir sprechen darüber.', bucket: 0 }, { text: 'Ich warte auf ihn.', bucket: 1 }, { text: 'Ich spreche mit ihr.', bucket: 1 }, { text: 'Ich denke an sie.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich warte auf das Paket. Ich warte schon lange darüber.',
              wrongIndex: 9,
              fix: 'darauf',
              explanation: 'warten auf → darauf.',
            },
            {
              kind: 'spot',
              sentence: 'Wir haben über die Serie diskutiert. Wir haben lange damit diskutiert.',
              wrongIndex: 9,
              fix: 'darüber',
              explanation: 'diskutieren über → darüber.',
            },
            {
              kind: 'spot',
              promptMd: 'Fiil: denken an.',
              sentence: 'Ich habe Angst vor dem Test. Ich denke jeden Tag darüber.',
              wrongIndex: 10,
              fix: 'daran',
              explanation: 'denken an → daran.',
            },
            {
              kind: 'speak',
              text: 'Ich freue mich schon darauf.',
              tr: 'Şimdiden dört gözle bekliyorum.',
            },
            {
              kind: 'speak',
              text: 'Wir haben lange darüber diskutiert.',
              tr: 'Bunu uzun uzun tartıştık.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m06-l3',
      order: 3,
      title: 'Tartışmak ve Fikir Bildirmek: wo-Wörter',
      canDo: 'Bir tartışmada soru sorup fikrime gerekçe gösterebilir, katılabilir ya da itiraz edebilirim; worauf? / worüber? ile şeyler, auf wen? / mit wem? ile kişiler hakkında soru sorabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Diskutieren',
          items: [
            { de: 'die Diskussion', tr: 'tartışma', pron: 'disku-syoon', article: 'die', plural: 'die Diskussionen' },
            { de: 'diskutieren', tr: 'tartışmak (über + Akk)', pron: 'disku-tiirın' },
            { de: 'das Argument', tr: 'argüman, gerekçe', pron: 'argu-ment', article: 'das', plural: 'die Argumente' },
            { de: 'überzeugen', tr: 'ikna etmek', pron: 'üübır-tsoygın' },
            { de: 'zustimmen', tr: 'katılmak, onaylamak (+ Dat)', pron: 'tsuu-ştimın' },
            { de: 'widersprechen', tr: 'itiraz etmek, karşı çıkmak (+ Dat)', pron: 'viidır-şprehın' },
            { de: 'die Umfrage', tr: 'anket', pron: 'um-fraage', article: 'die', plural: 'die Umfragen' },
            { de: 'der Leserbrief', tr: 'okur mektubu', pron: 'leezır-briif', article: 'der', plural: 'die Leserbriefe' },
            { de: 'die Redaktion', tr: 'yazı işleri, editörlük', pron: 'redak-tsyoon', article: 'die', plural: 'die Redaktionen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 wo-Wörter: Worauf? Worüber? — Auf wen? Mit wem?',
          explanationMd:
            'Edatlı bir fiille **bir şey** hakkında soru sorarken **wo(r) + edat**: *Worüber diskutiert ihr?* (Ne hakkında?) · *Worauf wartest du?* (Neyi bekliyorsun?). Ünlüyle başlayan edatlarda yine **r**: *wor**an**, wor**über***; ünsüzde yok: ***womit**, **wofür**, **wovon***. **Kişiler** için soru: **edat + wen / wem**: *Auf **wen** wartest du?* · *Mit **wem** hast du gesprochen?* Dolaylı soruda da aynı: *Ich weiß nicht, **worüber** sie sich ärgert.* Tartışma kalıpları: *Ich stimme dir zu, weil …* · *Da muss ich dir widersprechen: …* · *Das Argument überzeugt mich (nicht).*',
          tables: [
            {
              headers: ['Fiil', 'Şey', 'Kişi'],
              rows: [
                ['warten auf', 'Worauf wartest du?', 'Auf wen wartest du?'],
                ['sprechen über', 'Worüber sprecht ihr?', 'Über wen sprecht ihr?'],
                ['sich ärgern über', 'Worüber ärgerst du dich?', 'Über wen ärgerst du dich?'],
                ['zufrieden sein mit', 'Womit bist du zufrieden?', 'Mit wem bist du zufrieden?'],
                ['Angst haben vor', 'Wovor hast du Angst?', 'Vor wem hast du Angst?'],
              ],
            },
          ],
          examples: [
            { de: 'Worüber habt ihr gestern in der Redaktion diskutiert?', tr: 'Dün yazı işlerinde ne hakkında tartıştınız?' },
            { de: 'Mit wem hast du über den Artikel gesprochen?', tr: 'Makale hakkında kiminle konuştun?' },
            { de: 'Ich verstehe nicht, wovor du Angst hast.', tr: 'Neden korktuğunu anlamıyorum.' },
          ],
          pitfalls: [
            'Kişi için wo-Wort yok: Mit wem? (Womit? ✗, kişi soruluyorsa).',
            'zustimmen / widersprechen + Dativ: Ich stimme dir zu. Ich widerspreche ihm.',
            'Konuşmada "Auf was wartest du?" duyulur ama yazıda "Worauf …?" daha doğrudur.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kursta tartışma: Okulda telefon yasağı',
          register: 'informell',
          lines: [
            { speaker: 'Hartmut', de: 'Unser Thema heute: Sollen Handys in Schulen verboten werden? Worüber sollen wir zuerst sprechen?', tr: 'Bugünkü konumuz: Okullarda telefonlar yasaklanmalı mı? Önce ne hakkında konuşalım?' },
            { speaker: 'Gülben', de: 'Über die Konzentration. Ich bin für ein Verbot, weil Kinder sich ohne Handy besser auf den Unterricht konzentrieren können.', tr: 'Konsantrasyon hakkında. Yasaktan yanayım, çünkü çocuklar telefonsuz derse daha iyi konsantre olabiliyor.' },
            { speaker: 'Mert', de: 'Da muss ich dir widersprechen. Viele Eltern wollen erreichbar sein – darauf sollte man Rücksicht nehmen.', tr: 'Burada sana itiraz etmeliyim. Birçok veli ulaşılabilir olmak istiyor — buna saygı gösterilmeli.' },
            { speaker: 'Gülben', de: 'Das Argument verstehe ich. Aber im Notfall kann man ja das Sekretariat anrufen.', tr: 'Bu argümanı anlıyorum. Ama acil durumda zaten sekreterliği arayabilirsin.' },
            { speaker: 'Hartmut', de: 'Gut. Und mit wem habt ihr vorher darüber gesprochen? Hat euch jemand überzeugt?', tr: 'Güzel. Peki daha önce bunu kiminle konuştunuz? Biri sizi ikna etti mi?' },
            { speaker: 'Mert', de: 'Mit meiner Nichte. Sie sagt, ohne Handy reden in der Pause alle wieder miteinander. Da stimme ich ihr zu.', tr: 'Yeğenimle. Telefonsuz teneffüste herkesin yeniden birbiriyle konuştuğunu söylüyor. Burada ona katılıyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Leserbrief',
          textDe:
            'Sehr geehrte Redaktion, in Ihrem Artikel vom 3. Mai berichten Sie über die Idee, Handys an Schulen zu verbieten. Worüber ich mich wundere: Im ganzen Artikel kommen keine Schülerinnen und Schüler zu Wort. Dabei geht es doch vor allem um sie! Als Mutter von zwei Kindern stimme ich Ihnen in einem Punkt zu: In der Pause sollten die Kinder miteinander reden statt zu scrollen. Ich widerspreche aber dem Argument, dass Handys im Unterricht nur stören. Mit einer guten Lehrerin kann man damit auch lernen, zum Beispiel Quellen überprüfen. Mein Vorschlag: Fragen Sie in einer Umfrage die Jugendlichen selbst, wovon sie überzeugt sind. Mit freundlichen Grüßen, Gundula Rainer',
          textTr:
            'Sayın yazı işleri, 3 Mayıs tarihli makalenizde okullarda telefonları yasaklama fikrini haber yapıyorsunuz. Şaşırdığım şey şu: bütün makalede hiçbir öğrenciye söz verilmiyor. Oysa konu her şeyden önce onlar! İki çocuk annesi olarak bir noktada size katılıyorum: teneffüste çocuklar kaydırmak yerine birbiriyle konuşmalı. Ama telefonların derste yalnızca rahatsız ettiği argümanına itiraz ediyorum. İyi bir öğretmenle onlarla öğrenmek de mümkün, örneğin kaynakları doğrulamak. Önerim: Bir ankette gençlerin kendilerine neye ikna olduklarını sorun. Saygılarımla, Gundula Rainer',
          questions: [
            { q: 'Worüber wundert sich die Leserin?', a: 'Darüber, dass im Artikel keine Schülerinnen und Schüler zu Wort kommen.' },
            { q: 'Welchem Argument widerspricht sie?', a: 'Dem Argument, dass Handys im Unterricht nur stören.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Worüber habt ihr gestern diskutiert?', answer: 'Worüber habt ihr gestern diskutiert?', tr: 'Dün ne hakkında tartıştınız?' },
            { kind: 'fill', promptMd: '"Neyi bekliyorsun?" → ___ wartest du?', blanks: [{ answer: 'Worauf' }] },
            { kind: 'fill', promptMd: '"Kiminle konuştun?" → Mit ___ hast du gesprochen?', blanks: [{ answer: 'wem' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Da muss ich dir ___ .', blanks: [{ answer: 'widersprechen' }], audioText: 'Da muss ich dir widersprechen.', hint: 'Burada sana itiraz etmeliyim.' },
            { kind: 'mc', promptMd: '"___ hast du Angst?" (bir şey)', options: ['Wovor', 'Vor wem', 'Worauf'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okur mektubu) Gundula Rainer ne öneriyor?', options: ['Gençlere bir anketle sormayı', 'Telefonları tamamen yasaklamayı', 'Makaleyi silmeyi'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu argüman beni ikna etmiyor."', answer: 'Das Argument überzeugt mich nicht', alts: ['Dieses Argument überzeugt mich nicht'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Diskussion', right: 'tartışma' }, { left: 'überzeugen', right: 'ikna etmek' }, { left: 'zustimmen', right: 'katılmak' }, { left: 'widersprechen', right: 'itiraz etmek' }, { left: 'die Umfrage', right: 'anket' }] },
            { kind: 'order', promptMd: '„Neye kızdığını anlamıyorum.“', words: ['Ich', 'verstehe', 'nicht,', 'worüber', 'du', 'dich', 'ärgerst.'], answer: 'Ich verstehe nicht, worüber du dich ärgerst.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Gülben neden yasaktan yana?', audioText: 'Ich bin für ein Verbot, weil Kinder sich ohne Handy besser auf den Unterricht konzentrieren können.', options: ['Çocuklar derse daha iyi konsantre olur', 'Telefonlar pahalı', 'Veliler istiyor'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Ich stimme Ihnen in einem Punkt zu: In der Pause sollten die Kinder miteinander reden statt zu scrollen.', statement: 'Die Leserin ist in allen Punkten gegen den Artikel.', answer: false, explanation: 'bir noktada katılıyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '"Çocuklar kaç yaşında akıllı telefon almalı?" konusunda 1–2 dakika fikrini söyle: bir argüman ver, karşı argümana itiraz et ve bir soru sor. wo-Wort ya da edat + wen/wem kullan.',
          modelPhrases: [
            'Meiner Meinung nach sollten Kinder erst mit zwölf ein Smartphone bekommen. = Bence çocuklar akıllı telefonu ancak on iki yaşında almalı.',
            'Ich stimme dir zu, dass Erreichbarkeit wichtig ist. = Ulaşılabilirliğin önemli olduğu konusunda sana katılıyorum.',
            'Da muss ich widersprechen: Ein einfaches Handy reicht dafür. = Burada itiraz etmeliyim: bunun için basit bir telefon yeter.',
            'Worauf sollten Eltern am meisten achten? = Veliler en çok neye dikkat etmeli?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da medya okuryazarlığı',
          bodyMd:
            'Avusturya’da internet ve sosyal medyada güvenli kullanım için **Saferinternet.at** gençlere, velilere ve öğretmenlere ücretsiz bilgi ve materyal sunar. İnternet dolandırıcılığına ve sahte mağazalara karşı **Watchlist Internet** uyarılar yayımlar. Haberleri doğrularken birkaç farklı kaynağa bakmak ve tarihine dikkat etmek iyi bir alışkanlıktır. İçerikler ve hizmetler değişebilir — **güncel bilgiyi resmî sayfalardan kontrol et**.',
        },
        {
          type: 'task',
          instruction: 'Bir gazeteye kısa bir okur mektubu yaz (8–10 cümle): hangi makaleye yazıyorsun, nerede katılıyorsun, neye itiraz ediyorsun, önerin ne? zustimmen / widersprechen ve en az bir wo-Wort ya da da-Wort kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Şey için mi, kişi için mi soru?',
              buckets: ['şey (wo-Wort)', 'kişi (edat + wen / wem)'],
              items: [{ text: 'Worauf wartest du?', bucket: 0 }, { text: 'Worüber diskutiert ihr?', bucket: 0 }, { text: 'Wofür interessierst du dich?', bucket: 0 }, { text: 'Auf wen wartest du?', bucket: 1 }, { text: 'Mit wem sprichst du?', bucket: 1 }, { text: 'Über wen redet ihr?', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Woüber diskutiert ihr?',
              wrongIndex: 0,
              fix: 'Worüber',
              explanation: 'Ünlüyle başlayan edatta r girer: worüber.',
            },
            {
              kind: 'spot',
              sentence: 'Mit wer sprichst du gerade?',
              wrongIndex: 1,
              fix: 'wem',
              explanation: 'mit + Dativ: mit wem.',
            },
            {
              kind: 'spot',
              promptMd: 'Fiil: warten auf.',
              sentence: 'Worüber wartest du?',
              wrongIndex: 0,
              fix: 'Worauf',
              explanation: 'warten auf → worauf.',
            },
            {
              kind: 'speak',
              text: 'Worüber diskutiert ihr?',
              tr: 'Ne hakkında tartışıyorsunuz?',
            },
            {
              kind: 'speak',
              text: 'Mit wem hast du gesprochen?',
              tr: 'Kiminle konuştun?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m06-test',
    title: 'Modül 6 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Ich interessiere mich ___ Sport."', options: ['für', 'auf', 'an'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Otobüsü bekliyorum." → Ich warte ___ den Bus.', blanks: [{ answer: 'auf' }] },
      { kind: 'mc', promptMd: '"Das hängt ___ der Quelle ab."', options: ['von', 'an', 'mit'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bunu konuşuyoruz." → Wir sprechen ___ .', blanks: [{ answer: 'darüber' }] },
      { kind: 'mc', promptMd: '"Er ist ___ abhängig." (sein Handy → bir şey)', options: ['davon', 'von ihm', 'wovon'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Ich warte auf meine Freundin." → "Ich warte ___ ."', options: ['auf sie', 'darauf', 'worauf'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Ne hakkında tartışıyorsunuz?" → ___ diskutiert ihr?', blanks: [{ answer: 'Worüber' }] },
      { kind: 'mc', promptMd: '"___ hast du telefoniert?" (bir kişi)', options: ['Mit wem', 'Womit', 'Wovon'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Profilinin herkese açık olmamasına dikkat et."', answer: 'Achte darauf, dass dein Profil nicht öffentlich ist', alts: ['Pass auf, dass dein Profil nicht öffentlich ist'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Quelle', right: 'kaynak' }, { left: 'die Bildschirmzeit', right: 'ekran süresi' }, { left: 'widersprechen', right: 'itiraz etmek' }, { left: 'die Falschmeldung', right: 'yalan haber' }] },
      { kind: 'order', promptMd: '„Akşamları çevrimdışı olmaya alıştım.“', words: ['Ich', 'habe', 'mich', 'daran', 'gewöhnt,', 'abends', 'offline', 'zu', 'sein.'], answer: 'Ich habe mich daran gewöhnt, abends offline zu sein.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Kişi neye dikkat ediyor?', audioText: 'Ich achte darauf, wer meine Fotos sehen kann.', options: ['Fotoğraflarını kimin görebileceğine', 'Ekran süresine', 'Bildirimlere'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Haber neden şüpheli?', audioText: 'Den Beitrag hat jemand in der Familiengruppe geteilt, und eine Quelle steht nicht dabei.', options: ['Kaynağı yok', 'Çok eski', 'Yabancı dilde'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Nur ein Drittel achtet darauf, wer die eigenen Fotos sehen kann.', statement: 'Fast alle Befragten achten auf ihre Privatsphäre.', answer: false, explanation: 'yalnızca üçte biri → falsch.' },
    ],
  },
};
