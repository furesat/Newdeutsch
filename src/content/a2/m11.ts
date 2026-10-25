import type { Module } from '@/types/content';

// A2 · Modül 11 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında (+ Pfand / Alpinnotruf gibi Avusturya bilgileri); cümleler özgün.
export const a2m11: Module = {
  id: 'a2-m11',
  order: 11,
  title: 'Doğa, Hava ve Çevre',
  titleDe: 'Natur & Umwelt',
  goal: 'Havayı ve mevsimleri anlatabilir, geçmişi "als / wenn" ile ayırabilir, bağlaçları doğru sırayla kullanabilir ve çevre için ne yaptığımı söyleyebilirim.',
  icon: 'CloudSun',
  lessons: [
    {
      id: 'a2-m11-l1',
      order: 1,
      title: 'Hava ve Anılar: als mı, wenn mi?',
      canDo: 'Hava raporunu anlayabilir, geçmişteki tek bir olayı "als", tekrar eden durumları "wenn" ile anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Hava',
          items: [
            { de: 'der Wetterbericht', tr: 'hava raporu', pron: 'vetır-be-riht', article: 'der', plural: 'die Wetterberichte' },
            { de: 'die Temperatur', tr: 'sıcaklık (derece)', pron: 'temperatuur', article: 'die', plural: 'die Temperaturen' },
            { de: 'das Gewitter', tr: 'gök gürültülü fırtına', pron: 'ge-vitır', article: 'das', plural: 'die Gewitter' },
            { de: 'der Sturm', tr: 'fırtına', pron: 'ştu(r)m', article: 'der', plural: 'die Stürme' },
            { de: 'der Nebel', tr: 'sis', pron: 'neebıl', article: 'der' },
            { de: 'regnerisch', tr: 'yağmurlu', pron: 'reegnırış' },
            { de: 'nass', tr: 'ıslak', pron: 'nas' },
            { de: 'trocken', tr: 'kuru', pron: 'trokın' },
            { de: 'die Hitze', tr: 'sıcak (bunaltıcı)', pron: 'hitse', article: 'die' },
            { de: 'die Kälte', tr: 'soğuk (soğukluk)', pron: 'kelte', article: 'die' },
            { de: 'frieren', tr: 'üşümek', pron: 'friirın' },
            { de: 'schwitzen', tr: 'terlemek', pron: 'şvitsın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 als ve wenn: ikisi de "-dığında", ama…',
          explanationMd:
            'İkisi de yan cümle başlatır, çekimli fiil **sonda**. **als** → geçmişte **bir kez** olan olay ya da geçmişte bir dönem: *Als ich ein Kind **war**, …* / *Als das Gewitter **kam**, …* **wenn** → **tekrar eden** durum (geçmişte de olabilir: "her …-dığında") ya da şimdi/gelecek: *Wenn es regnet, …* / *Immer wenn wir am See **waren**, …* İpucu: geçmişte "her seferinde" diyebiliyorsan **wenn**, diyemiyorsan **als**.',
          tables: [
            {
              headers: ['Durum', 'Bağlaç', 'Örnek'],
              rows: [
                ['Geçmiş, bir kez', 'als', 'Als ich in Wien ankam, hat es geschneit.'],
                ['Geçmiş, bir dönem', 'als', 'Als ich klein war, hatten wir viel Schnee.'],
                ['Geçmiş, her seferinde', 'wenn', 'Immer wenn es geregnet hat, haben wir gespielt.'],
                ['Şimdi / gelecek', 'wenn', 'Wenn es morgen sonnig ist, gehen wir wandern.'],
              ],
            },
          ],
          examples: [
            { de: 'Als das Gewitter begann, waren wir noch im Wald.', tr: 'Fırtına başladığında hâlâ ormandaydık.' },
            { de: 'Wenn es neblig ist, fahre ich langsam.', tr: 'Sisli olduğunda yavaş sürerim.' },
            { de: 'Laut Wetterbericht wird es morgen trocken und warm.', tr: 'Hava raporuna göre yarın kuru ve ılık olacak.' },
          ],
          pitfalls: [
            'Gestern, wenn ich nach Hause kam ✗ → Gestern, als ich nach Hause kam ✓',
            'Yan cümle başta → ana cümle fiille başlar: Als ich ankam, regnete es.',
            'frieren: Ich friere = Üşüyorum (Mir ist kalt da olur).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hava hakkında sohbet',
          register: 'informell',
          lines: [
            { speaker: 'Rosl', de: 'Hast du den Wetterbericht gehört? Am Nachmittag kommt ein Gewitter.', tr: 'Hava raporunu duydun mu? Öğleden sonra fırtına geliyor.' },
            { speaker: 'Mert', de: 'Schon wieder? Letzte Woche, als ich vom Markt kam, bin ich total nass geworden.', tr: 'Yine mi? Geçen hafta pazardan dönerken sırılsıklam oldum.' },
            { speaker: 'Rosl', de: 'In Salzburg regnet es oft. Wenn es regnet, nehme ich immer den Bus.', tr: 'Salzburg’da sık yağmur yağar. Yağmur yağdığında hep otobüse binerim.' },
            { speaker: 'Mert', de: 'In meiner Heimat ist es im Sommer sehr heiß. Als ich klein war, hatten wir oft 40 Grad.', tr: 'Memleketimde yazın çok sıcak olur. Ben küçükken sık sık 40 derece olurdu.' },
            { speaker: 'Rosl', de: 'Bei der Hitze würde ich nur schwitzen! Ich mag lieber die Kälte.', tr: 'O sıcakta ben sadece terlerdim! Soğuğu daha çok severim.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Der Wetterbericht',
          textDe:
            'Und nun das Wetter für morgen: Im Westen beginnt der Tag mit Nebel, später wird es sonnig. Im Osten bleibt es regnerisch, am Nachmittag sind Gewitter möglich. Die Temperaturen liegen zwischen 14 und 22 Grad. In den Bergen wird es windig, auf den Gipfeln sogar stürmisch. Am Wochenende wird es dann überall trocken und wärmer.',
          textTr:
            'Ve şimdi yarının havası: Batıda gün sisle başlıyor, sonra güneşli oluyor. Doğuda hava yağmurlu kalıyor, öğleden sonra fırtına mümkün. Sıcaklıklar 14 ile 22 derece arasında. Dağlarda rüzgârlı, zirvelerde hatta fırtınalı olacak. Hafta sonu ise her yer kuru ve daha sıcak olacak.',
          questions: [
            { q: 'Wie ist das Wetter morgen im Osten?', a: 'Regnerisch, am Nachmittag sind Gewitter möglich.' },
            { q: 'Wie wird das Wetter am Wochenende?', a: 'Überall trocken und wärmer.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Als ich klein war, hatten wir viel Schnee.', answer: 'Als ich klein war, hatten wir viel Schnee.', tr: 'Ben küçükken çok kar olurdu.' },
            { kind: 'fill', promptMd: '"Viyana’ya vardığımda kar yağıyordu." → ___ ich in Wien ankam, hat es geschneit.', blanks: [{ answer: 'Als' }] },
            { kind: 'fill', promptMd: '"Yarın güneşli olursa yürüyüşe gideriz." → ___ es morgen sonnig ist, gehen wir wandern.', blanks: [{ answer: 'Wenn' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Am Nachmittag kommt ein ___ .', blanks: [{ answer: 'Gewitter' }], audioText: 'Am Nachmittag kommt ein Gewitter.', hint: 'Öğleden sonra fırtına geliyor.' },
            { kind: 'mc', promptMd: '"Gestern, ___ ich nach Hause kam, war es schon dunkel."', options: ['als', 'wenn', 'ob'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Immer ___ es geregnet hat, sind wir zu Hause geblieben."', options: ['wenn', 'als', 'dass'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Sisli olduğunda yavaş sürerim."', answer: 'Wenn es neblig ist, fahre ich langsam', alts: ['Ich fahre langsam, wenn es neblig ist', 'Bei Nebel fahre ich langsam'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Nebel', right: 'sis' }, { left: 'nass', right: 'ıslak' }, { left: 'trocken', right: 'kuru' }, { left: 'frieren', right: 'üşümek' }, { left: 'die Hitze', right: 'bunaltıcı sıcak' }] },
            { kind: 'order', promptMd: '„Fırtına başladığında hâlâ ormandaydık.“', words: ['Als', 'das', 'Gewitter', 'begann,', 'waren', 'wir', 'noch', 'im', 'Wald.'], answer: 'Als das Gewitter begann, waren wir noch im Wald.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Sıcaklıklar kaç derece?', audioText: 'Die Temperaturen liegen morgen zwischen vierzehn und zweiundzwanzig Grad.', options: ['14–22 derece', '4–12 derece', '24–32 derece'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Im Osten bleibt es regnerisch, am Nachmittag sind Gewitter möglich.', statement: 'Im Osten ist es den ganzen Tag sonnig.', answer: false, explanation: 'regnerisch = yağmurlu → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bugünün havasını ve çocukluğundaki bir hava anısını anlat (als), sonra kötü havada ne yaptığını söyle (wenn).',
          modelPhrases: [
            'Heute ist es regnerisch und kühl. = Bugün hava yağmurlu ve serin.',
            'Als ich zehn war, hatten wir einen großen Sturm. = On yaşındayken büyük bir fırtına olmuştu.',
            'Wenn es regnet, lese ich zu Hause. = Yağmur yağdığında evde okurum.',
          ],
        },
        {
          type: 'task',
          instruction: '4 cümle yaz: 2 cümle "als" ile (geçmişte bir kez), 2 cümle "wenn" ile (her zaman / gelecekte).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'als mı, wenn mi?',
              buckets: ['als (geçmişte bir kez / bir dönem)', 'wenn (tekrar / şimdi)'],
              items: [{ text: '___ ich ein Kind war, …', bucket: 0 }, { text: '___ das Gewitter kam, waren wir im Wald.', bucket: 0 }, { text: '___ ich 2019 in Wien war, …', bucket: 0 }, { text: '___ es regnet, bleibe ich zu Hause.', bucket: 1 }, { text: 'Immer ___ es schneit, fahren wir Ski.', bucket: 1 }, { text: '___ die Sonne scheint, gehe ich spazieren.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Wenn ich ein Kind war, habe ich oft im Garten gespielt.',
              wrongIndex: 0,
              fix: 'Als',
              explanation: 'Geçmişte bir dönem (çocukken): Als ich ein Kind war …',
            },
            {
              kind: 'spot',
              sentence: 'Als es regnet, nehme ich den Bus.',
              wrongIndex: 0,
              fix: 'Wenn',
              explanation: 'Şimdiki / tekrar eden durum: Wenn es regnet …',
            },
            {
              kind: 'spot',
              sentence: 'Als ich gestern nach Hause kam, regnet es.',
              wrongIndex: 6,
              fix: 'regnete',
              explanation: 'Geçmiş olay: es regnete.',
            },
            {
              kind: 'speak',
              text: 'Als ich ein Kind war, waren die Winter kälter.',
              tr: 'Ben çocukken kışlar daha soğuktu.',
            },
            {
              kind: 'speak',
              text: 'Wenn es regnet, bleibe ich zu Hause.',
              tr: 'Yağmur yağdığında evde kalırım.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m11-l2',
      order: 2,
      title: 'Doğada: Bağlaçların Üç Grubu',
      canDo: 'Bir doğa yürüyüşünü anlatabilir ve aber / deshalb / weil gibi bağlaçlardan sonra kelime sırasını doğru kurabilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Doğa',
          items: [
            { de: 'die Natur', tr: 'doğa', pron: 'natuur', article: 'die' },
            { de: 'der Wald', tr: 'orman', pron: 'valt', article: 'der', plural: 'die Wälder' },
            { de: 'die Wiese', tr: 'çayır', pron: 'viize', article: 'die', plural: 'die Wiesen' },
            { de: 'der Fluss', tr: 'nehir', pron: 'flus', article: 'der', plural: 'die Flüsse' },
            { de: 'das Tier', tr: 'hayvan', pron: 'tiir', article: 'das', plural: 'die Tiere' },
            { de: 'der Vogel', tr: 'kuş', pron: 'foogıl', article: 'der', plural: 'die Vögel' },
            { de: 'der Himmel', tr: 'gökyüzü', pron: 'himıl', article: 'der' },
            { de: 'die Aussicht', tr: 'manzara (bir yerden görünen)', pron: 'aus-ziht', article: 'die', plural: 'die Aussichten' },
            { de: 'die Wanderung', tr: 'doğa yürüyüşü', pron: 'vandırung', article: 'die', plural: 'die Wanderungen' },
            { de: 'der Weg', tr: 'yol, patika', pron: 'veek', article: 'der', plural: 'die Wege' },
            { de: 'gefährlich', tr: 'tehlikeli', pron: 'ge-feerlih' },
            { de: 'vorsichtig', tr: 'dikkatli', pron: 'foor-zihtih' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Bağlaçlar: 3 grup, 3 sıra',
          explanationMd:
            'Bağlaçtan sonra fiilin yeri gruba göre değişir. **Grup 1 — sıfır konum** (*und, aber, oder, denn, sondern*): sıradan cümle, özne + fiil. **Grup 2 — zarf bağlaçları** (*deshalb, trotzdem, dann, danach, sonst*): 1. yeri alırlar → **fiil hemen arkadan**. **Grup 3 — yan cümle** (*weil, dass, wenn, als, ob*): **fiil sonda**. Hepsi aynı anlamı farklı sırayla söyleyebilir.',
          tables: [
            {
              headers: ['Grup', 'Örnek'],
              rows: [
                ['1 (aber, denn …)', 'Der Weg ist schön, aber er ist steil.'],
                ['2 (deshalb, trotzdem …)', 'Der Weg ist steil, deshalb gehen wir langsam.'],
                ['3 (weil, wenn …)', 'Wir gehen langsam, weil der Weg steil ist.'],
                ['sondern', 'Wir gehen nicht in die Stadt, sondern in den Wald.'],
              ],
            },
          ],
          examples: [
            { de: 'Der Weg am Fluss ist nicht gefährlich, trotzdem sollte man vorsichtig sein.', tr: 'Nehir kenarındaki yol tehlikeli değil, yine de dikkatli olmak gerekir.' },
            { de: 'Nimm eine Jacke mit, sonst frierst du oben.', tr: 'Yanına bir ceket al, yoksa yukarıda üşürsün.' },
          ],
          pitfalls: [
            'aber ich gehe ✓ (aber gehe ich ✗) — Grup 1 sırayı değiştirmez.',
            'deshalb gehe ich ✓ (deshalb ich gehe ✗).',
            'sondern sadece olumsuzdan sonra: nicht …, sondern …',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yürüyüş yolunda',
          register: 'informell',
          lines: [
            { speaker: 'Vinzenz', de: 'Schau mal, die Aussicht! Man sieht den ganzen See.', tr: 'Baksana, şu manzaraya! Bütün göl görünüyor.' },
            { speaker: 'Gülben', de: 'Wunderschön. Aber der Himmel wird dunkel. Sollen wir zurückgehen?', tr: 'Muhteşem. Ama gökyüzü kararıyor. Geri dönelim mi?' },
            { speaker: 'Vinzenz', de: 'Ja, lieber. Der Weg nach oben ist bei Regen gefährlich, deshalb gehen wir nicht weiter, sondern zurück zur Hütte.', tr: 'Evet, daha iyi. Yukarı giden yol yağmurda tehlikeli, bu yüzden devam etmiyoruz, kulübeye geri dönüyoruz.' },
            { speaker: 'Gülben', de: 'Gut. Ich bin müde, trotzdem war die Wanderung toll.', tr: 'Tamam. Yorgunum ama yine de yürüyüş harikaydı.' },
            { speaker: 'Vinzenz', de: 'Hörst du die Vögel? Wenn es gleich regnet, sind sie still.', tr: 'Kuşları duyuyor musun? Birazdan yağmur yağınca susarlar.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Regeln für die Natur',
          textDe:
            'Im Nationalpark gelten einige Regeln. Bleiben Sie auf den Wegen, denn die Wiesen sind für Tiere und Pflanzen wichtig. Nehmen Sie Ihren Müll wieder mit, sonst bleibt er jahrelang in der Natur. Hunde dürfen mitkommen, aber nur an der Leine. Wenn ein Gewitter kommt, gehen Sie nicht auf den Gipfel, sondern suchen Sie einen sicheren Platz.',
          textTr:
            'Milli parkta bazı kurallar geçerlidir. Patikalarda kalın, çünkü çayırlar hayvanlar ve bitkiler için önemlidir. Çöpünüzü geri götürün, yoksa yıllarca doğada kalır. Köpekler gelebilir ama sadece tasmalı. Fırtına gelirse zirveye çıkmayın, güvenli bir yer arayın.',
          questions: [
            { q: 'Warum soll man auf den Wegen bleiben?', a: 'Weil die Wiesen für Tiere und Pflanzen wichtig sind.' },
            { q: 'Was soll man bei einem Gewitter machen?', a: 'Nicht auf den Gipfel gehen, sondern einen sicheren Platz suchen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Der Weg ist steil, deshalb gehen wir langsam.', answer: 'Der Weg ist steil, deshalb gehen wir langsam.', tr: 'Yol dik, bu yüzden yavaş gidiyoruz.' },
            { kind: 'fill', promptMd: '"Şehre değil, ormana gidiyoruz." → Wir gehen nicht in die Stadt, ___ in den Wald.', blanks: [{ answer: 'sondern' }] },
            { kind: 'fill', promptMd: '"Bir ceket al, yoksa üşürsün." → Nimm eine Jacke mit, ___ frierst du.', blanks: [{ answer: 'sonst' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Schau mal, die ___ ! Man sieht den ganzen See.', blanks: [{ answer: 'Aussicht' }], audioText: 'Schau mal, die Aussicht! Man sieht den ganzen See.', hint: 'Baksana şu manzaraya! Bütün göl görünüyor.' },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Es regnet, aber wir gehen spazieren.', 'Es regnet, aber gehen wir spazieren.', 'Es regnet, aber wir spazieren gehen.'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Hangisi fiili SONA atar?', options: ['weil', 'deshalb', 'aber'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yorgunum ama yine de yürüyüş harikaydı."', answer: 'Ich bin müde, trotzdem war die Wanderung toll', alts: ['Ich bin müde, aber die Wanderung war trotzdem toll'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Wald', right: 'orman' }, { left: 'die Wiese', right: 'çayır' }, { left: 'der Fluss', right: 'nehir' }, { left: 'gefährlich', right: 'tehlikeli' }, { left: 'vorsichtig', right: 'dikkatli' }] },
            { kind: 'order', promptMd: '„Patikalarda kalın, çünkü çayırlar hayvanlar için önemli.“', words: ['Bleiben', 'Sie', 'auf', 'den', 'Wegen,', 'denn', 'die', 'Wiesen', 'sind', 'für', 'Tiere', 'wichtig.'], answer: 'Bleiben Sie auf den Wegen, denn die Wiesen sind für Tiere wichtig.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Neden geri dönüyorlar?', audioText: 'Der Himmel wird dunkel, deshalb gehen wir lieber zurück zur Hütte.', options: ['Gökyüzü karardığı için', 'Yoruldukları için', 'Yolu kaybettikleri için'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Hunde dürfen mitkommen, aber nur an der Leine.', statement: 'Hunde dürfen frei laufen.', answer: false, explanation: 'sadece tasmalı → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir doğa yürüyüşünü anlat; her gruptan en az bir bağlaç kullan (aber, deshalb, weil, sondern).',
          modelPhrases: [
            'Wir sind früh losgegangen, weil es mittags heiß wird. = Öğlen sıcak olduğu için erken yola çıktık.',
            'Der Weg war lang, aber die Aussicht war wunderschön. = Yol uzundu ama manzara muhteşemdi.',
            'Es hat geregnet, deshalb sind wir in der Hütte geblieben. = Yağmur yağdı, bu yüzden kulübede kaldık.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Dağda güvenlik',
          bodyMd:
            'Avusturya’da dağ acil hattı (**Alpinnotruf**) **140**, Avrupa genel acil numarası **112**’dir. Yürüyüşe çıkmadan önce hava raporuna bak, yanına su, yağmurluk ve sıcak bir şey al; kimseye haber vermeden yalnız uzun tura çıkma. Kışın çığ (Lawine) uyarılarını resmi kaynaklardan kontrol et. Yollarda işaretli rotalardan ayrılmamak hem güvenlik hem doğa için önemlidir.',
        },
        {
          type: 'task',
          instruction: 'Bir milli park ya da göl için 4 kural yaz; denn, sonst, aber ve sondern kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Bağlaçtan sonra fiil nerede?',
              buckets: ['özne + fiil', 'fiil hemen', 'fiil sonda'],
              items: [{ text: 'und', bucket: 0 }, { text: 'aber', bucket: 0 }, { text: 'denn', bucket: 0 }, { text: 'deshalb', bucket: 1 }, { text: 'trotzdem', bucket: 1 }, { text: 'sonst', bucket: 1 }, { text: 'weil', bucket: 2 }, { text: 'dass', bucket: 2 }, { text: 'wenn', bucket: 2 }],
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Haritamız yoktu, yine de kaybolmadık.“',
              sentence: 'Wir hatten keine Karte, deshalb haben wir uns nicht verlaufen.',
              wrongIndex: 4,
              fix: 'trotzdem',
              explanation: 'Beklenmeyen sonuç: trotzdem.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Ceketini al, yoksa üşürsün.“',
              sentence: 'Nimm eine Jacke mit, deshalb wird dir kalt.',
              wrongIndex: 4,
              fix: 'sonst',
              explanation: 'Yoksa: sonst.',
            },
            {
              kind: 'spot',
              sentence: 'Wir sind nicht mit dem Auto gefahren, aber mit dem Zug.',
              wrongIndex: 7,
              fix: 'sondern',
              explanation: 'nicht … sondern (değil, … -dir).',
            },
            {
              kind: 'speak',
              text: 'Es hat geregnet, trotzdem sind wir gewandert.',
              tr: 'Yağmur yağdı, yine de yürüyüşe çıktık.',
            },
            {
              kind: 'speak',
              text: 'Ich bleibe zu Hause, weil ich müde bin.',
              tr: 'Evde kalıyorum, çünkü yorgunum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m11-l3',
      order: 3,
      title: 'Çevre: Çöp, Enerji ve Biz',
      canDo: 'Çöp ayırma ve enerji tasarrufu hakkında konuşabilir, çevre için ne yapılması gerektiğini söyleyebilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Çevre',
          items: [
            { de: 'die Umwelt', tr: 'çevre', pron: 'um-velt', article: 'die' },
            { de: 'das Klima', tr: 'iklim', pron: 'kliima', article: 'das' },
            { de: 'der Abfall', tr: 'atık, çöp', pron: 'ap-fal', article: 'der', plural: 'die Abfälle' },
            { de: 'das Altpapier', tr: 'atık kâğıt', pron: 'alt-papiir', article: 'das' },
            { de: 'der Biomüll', tr: 'organik çöp', pron: 'bio-mül', article: 'der' },
            { de: 'das Plastik', tr: 'plastik', pron: 'plastik', article: 'das' },
            { de: 'die Dose', tr: 'teneke kutu', pron: 'dooze', article: 'die', plural: 'die Dosen' },
            { de: 'das Pfand', tr: 'depozito (şişe/kutu)', pron: 'pfant', article: 'das' },
            { de: 'wegwerfen', tr: 'atmak (çöpe)', pron: 'vek-verfın' },
            { de: 'sparen', tr: 'tasarruf etmek, biriktirmek', pron: 'şpaarın' },
            { de: 'schützen', tr: 'korumak', pron: 'şütsın' },
            { de: 'sauber', tr: 'temiz', pron: 'zaubır' },
            { de: 'schmutzig', tr: 'kirli', pron: 'şmutsih' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Öneri ve görev: man sollte / wir müssen / es ist wichtig, …',
          explanationMd:
            'Çevre hakkında konuşurken genel öneriler için **man sollte** (yapılmalı), zorunluluk için **man muss**, kendi grubumuz için **wir sollten / wir müssen** kullanılır. Gerekçe ve amaç eklemek için Modül 6–7’den bildiğin yapılar: **weil**, **um … zu** ve **dass**: *Es ist wichtig, **dass** wir weniger Plastik **kaufen**.* Olumsuz: **man sollte nicht** / **man darf nicht**.',
          tables: [
            {
              headers: ['Kalıp', 'Örnek'],
              rows: [
                ['man sollte', 'Man sollte das Licht ausmachen, wenn man geht.'],
                ['wir müssen', 'Wir müssen den Abfall richtig sortieren.'],
                ['man darf nicht', 'Man darf Batterien nicht in den Restmüll werfen.'],
                ['Es ist wichtig, dass …', 'Es ist wichtig, dass wir Energie sparen.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich nehme eine Stofftasche mit, um Plastik zu sparen.', tr: 'Plastikten tasarruf etmek için yanıma bez çanta alıyorum.' },
            { de: 'Die Flaschen bringe ich zurück, weil es Pfand gibt.', tr: 'Şişeleri geri götürüyorum, çünkü depozito var.' },
          ],
          pitfalls: [
            'Man sollte … sparen → mastar sonda.',
            'dass → fiil sonda: …, dass wir weniger Auto fahren.',
            'sparen + Akkusativ: Strom sparen, Wasser sparen, Geld sparen.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yeni ev arkadaşıyla çöp ayırma',
          register: 'informell',
          lines: [
            { speaker: 'Liesl', de: 'Du, das Glas gehört nicht in den Restmüll. Dafür gibt es eigene Container.', tr: 'Bak, cam normal çöpe gitmiyor. Onun için ayrı konteynerler var.' },
            { speaker: 'Jonas', de: 'Oh, sorry. Und die Dosen?', tr: 'Ah, pardon. Ya teneke kutular?' },
            { speaker: 'Liesl', de: 'Auf vielen Dosen und Plastikflaschen ist Pfand. Die bringen wir in den Supermarkt zurück und bekommen Geld.', tr: 'Birçok kutu ve plastik şişede depozito var. Onları markete geri götürüp para alıyoruz.' },
            { speaker: 'Jonas', de: 'Super. Und was ist mit Essensresten?', tr: 'Harika. Ya yemek artıkları?' },
            { speaker: 'Liesl', de: 'Die kommen in den Biomüll. Ich finde, man sollte so wenig wie möglich wegwerfen.', tr: 'Onlar organik çöpe gidiyor. Bence mümkün olduğunca az şey atmak gerekir.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Unsere Klasse spart Energie',
          textDe:
            'In unserem Deutschkurs haben wir über die Umwelt gesprochen. Jeder hat eine Idee mitgebracht. Fini fährt jetzt mit dem Rad, um die Luft sauber zu halten. Seppi macht das Licht aus, wenn er aus dem Zimmer geht. Mert duscht kürzer, weil er Wasser sparen will. Und ich? Ich kaufe weniger Plastik und nehme immer eine Stofftasche mit. Kleine Schritte, aber sie helfen!',
          textTr:
            'Almanca kursumuzda çevre hakkında konuştuk. Herkes bir fikir getirdi. Fini havayı temiz tutmak için artık bisikletle gidiyor. Seppi odadan çıkarken ışığı kapatıyor. Mert su tasarrufu yapmak istediği için daha kısa duş alıyor. Ya ben? Daha az plastik alıyorum ve yanıma hep bez çanta alıyorum. Küçük adımlar, ama işe yarıyor!',
          questions: [
            { q: 'Warum fährt Fini mit dem Rad?', a: 'Um die Luft sauber zu halten.' },
            { q: 'Was macht Mert?', a: 'Er duscht kürzer, weil er Wasser sparen will.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Es ist wichtig, dass wir Energie sparen.', answer: 'Es ist wichtig, dass wir Energie sparen.', tr: 'Enerji tasarrufu yapmamız önemli.' },
            { kind: 'fill', promptMd: '"Giderken ışığı kapatmak gerekir." → Man ___ das Licht ausmachen, wenn man geht.', blanks: [{ answer: 'sollte', alts: ['muss', 'soll'] }] },
            { kind: 'fill', promptMd: '"Plastikten tasarruf etmek için bez çanta alıyorum." → …, um Plastik zu ___ .', blanks: [{ answer: 'sparen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Essensreste kommen in den ___ .', blanks: [{ answer: 'Biomüll' }], audioText: 'Essensreste kommen in den Biomüll.', hint: 'Yemek artıkları organik çöpe gider.' },
            { kind: 'mc', promptMd: '"Pfand" ne demek?', options: ['depozito', 'atık kâğıt', 'konteyner'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Es ist wichtig, dass wir weniger Plastik ___ ."', options: ['kaufen', 'kaufen wir', 'zu kaufen'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Çevreyi korumamız gerekiyor."', answer: 'Wir müssen die Umwelt schützen' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Umwelt', right: 'çevre' }, { left: 'das Altpapier', right: 'atık kâğıt' }, { left: 'die Dose', right: 'teneke kutu' }, { left: 'schützen', right: 'korumak' }, { left: 'schmutzig', right: 'kirli' }] },
            { kind: 'order', promptMd: '„Mümkün olduğunca az şey atmak gerekir.“', words: ['Man', 'sollte', 'so', 'wenig', 'wie', 'möglich', 'wegwerfen.'], answer: 'Man sollte so wenig wie möglich wegwerfen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Şişeleri nereye götürüyor?', audioText: 'Die leeren Flaschen bringe ich in den Supermarkt zurück, weil es Pfand gibt.', options: ['Markete', 'Konteynere', 'Okula'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Mert duscht kürzer, weil er Wasser sparen will.', statement: 'Mert duscht jetzt länger.', answer: false, explanation: 'kürzer = daha kısa → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Çevre için evde ve şehirde neler yapıyorsun / yapılmalı? man sollte, wir müssen, weil, um … zu kullan.',
          modelPhrases: [
            'Ich fahre mit dem Bus, um weniger Auto zu fahren. = Daha az araba kullanmak için otobüse biniyorum.',
            'Man sollte das Wasser nicht laufen lassen. = Suyu boşa akıtmamak gerekir.',
            'Wir müssen den Abfall richtig sortieren. = Atıkları doğru ayırmalıyız.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Depozito (Pfand) ve çöp ayırma',
          bodyMd:
            'Avusturya’da **2025’ten beri** tek kullanımlık plastik şişe ve metal kutularda da **depozito (Pfand)** var; boşları marketteki otomata götürünce para geri alınır. Almanya’da bu sistem uzun süredir uygulanıyor. Çöp ayırma kuralları (renkli konteynerler, organik çöp, atık kâğıt) **belediyeden belediyeye değişir**: kendi belediyenin sayfasına ya da binandaki bilgilendirmeye bak. Miktar ve ayrıntılar için resmi kaynakları kontrol et.',
        },
        {
          type: 'task',
          instruction: 'Kendi evin için 5 maddelik bir "Umwelt-Plan" yaz (man sollte / wir müssen / um … zu / weil).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Öneri mi, zorunluluk mu?',
              buckets: ['öneri', 'zorunluluk'],
              items: [{ text: 'Man sollte weniger Plastik kaufen.', bucket: 0 }, { text: 'Wir sollten das Licht ausmachen.', bucket: 0 }, { text: 'Es ist gut, wenn man mit dem Rad fährt.', bucket: 0 }, { text: 'Man muss den Müll trennen.', bucket: 1 }, { text: 'Wir müssen Energie sparen.', bucket: 1 }, { text: 'Ihr müsst die Flaschen zurückbringen.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Man sollten weniger Wasser verbrauchen.',
              wrongIndex: 1,
              fix: 'sollte',
              explanation: 'man → sollte (tekil).',
            },
            {
              kind: 'spot',
              sentence: 'Es ist wichtig, dass wir weniger Auto fahrt.',
              wrongIndex: 7,
              fix: 'fahren',
              explanation: 'wir fahren; dass-cümlesinde fiil sonda.',
            },
            {
              kind: 'spot',
              sentence: 'Wir müssen das Licht ausmachst.',
              wrongIndex: 4,
              fix: 'ausmachen',
              explanation: 'müssen + mastar: ausmachen.',
            },
            {
              kind: 'speak',
              text: 'Man sollte weniger Plastik kaufen.',
              tr: 'Daha az plastik alınmalı.',
            },
            {
              kind: 'speak',
              text: 'Es ist wichtig, dass wir Energie sparen.',
              tr: 'Enerji tasarrufu yapmamız önemli.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m11-test',
    title: 'A2 Modül 11 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"___ ich gestern nach Hause kam, hat es geregnet."', options: ['Als', 'Wenn', 'Ob'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Immer ___ es schneit, fahren wir Ski."', options: ['wenn', 'als', 'dass'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Yol dik, bu yüzden yavaş gidiyoruz." → Der Weg ist steil, deshalb ___ wir langsam.', blanks: [{ answer: 'gehen' }] },
      { kind: 'fill', promptMd: '"Şehre değil, göle gidiyoruz." → Wir fahren nicht in die Stadt, ___ an den See.', blanks: [{ answer: 'sondern' }] },
      { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Es ist kalt, aber ich gehe spazieren.', 'Es ist kalt, aber gehe ich spazieren.', 'Es ist kalt, deshalb ich gehe spazieren.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Enerji tasarrufu yapmak gerekir." → Man ___ Energie sparen.', blanks: [{ answer: 'sollte', alts: ['muss', 'soll'] }] },
      { kind: 'mc', promptMd: '"der Nebel" ne demek?', options: ['sis', 'fırtına', 'kar'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Ben küçükken çok kar olurdu."', answer: 'Als ich klein war, hatten wir viel Schnee', alts: ['Als ich klein war, gab es viel Schnee'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Umwelt', right: 'çevre' }, { left: 'der Wald', right: 'orman' }, { left: 'trocken', right: 'kuru' }, { left: 'das Pfand', right: 'depozito' }] },
      { kind: 'order', promptMd: '„Sisli olduğunda yavaş sürerim.“', words: ['Wenn', 'es', 'neblig', 'ist,', 'fahre', 'ich', 'langsam.'], answer: 'Wenn es neblig ist, fahre ich langsam.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Hafta sonu hava nasıl olacak?', audioText: 'Am Wochenende wird es überall trocken und wärmer.', options: ['Kuru ve daha sıcak', 'Yağmurlu ve soğuk', 'Fırtınalı'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Bleiben Sie auf den Wegen, denn die Wiesen sind für Tiere und Pflanzen wichtig.', statement: 'Man darf überall über die Wiesen gehen.', answer: false, explanation: 'patikalarda kalın → falsch.' },
    ],
  },
};
