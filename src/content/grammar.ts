import type { GrammarBlock } from '@/types/content';

export interface GrammarTopic {
  id: string; // "3.1"
  title: string;
  block: GrammarBlock;
}

// Bölüm 3 — Eksiksiz A1 Dil Bilgisi Referansı (kaynaktan).
export const GRAMMAR: GrammarTopic[] = [
  {
    id: '3.1',
    title: 'Şahıs Zamirleri',
    block: {
      type: 'grammar',
      title: 'Şahıs Zamirleri (Personalpronomen)',
      explanationMd:
        'Cümlenin öznesini gösterir — Türkçedeki "ben, sen, o..." karşılığı. **du** samimi, **Sie** resmî "siz" demektir; Sie her zaman büyük harfle yazılır.',
      tables: [
        {
          headers: ['Almanca', 'Okunuş', 'Türkçe'],
          rows: [
            ['ich', 'ihş', 'ben'],
            ['du', 'du', 'sen (samimi)'],
            ['er', 'er', 'o (erkek)'],
            ['sie', 'zii', 'o (kadın)'],
            ['es', 'es', 'o (cinssiz/nesne)'],
            ['wir', 'viir', 'biz'],
            ['ihr', 'iir', 'siz (samimi çoğul)'],
            ['sie', 'zii', 'onlar'],
            ['Sie', 'zii', 'siz (resmî)'],
          ],
        },
      ],
      examples: [
        { de: 'Ich bin Studentin.', tr: 'Öğrenciyim.' },
        { de: 'Woher kommen Sie?', tr: 'Nerelisiniz? (resmî)' },
      ],
      pitfalls: [
        'Tanımadığın yetişkinlere, memurlara, hocalara → Sie. Avusturya resmiyete önem verir, şüphedeyken Sie de.',
      ],
    },
  },
  {
    id: '3.2',
    title: 'Düzenli Fiil Çekimi (Präsens)',
    block: {
      type: 'grammar',
      title: 'Düzenli Fiil Çekimi – Şimdiki Zaman',
      explanationMd:
        'Mastar `-en` ile biter (machen, wohnen, lernen). Çekim = **kök** + **kişi eki**. Almancada tek bir şimdiki zaman vardır: *Ich mache* hem "yaparım" hem "yapıyorum" demektir.',
      tables: [
        {
          headers: ['Zamir', 'machen', 'Türkçe'],
          rows: [
            ['ich', 'mache', 'yaparım'],
            ['du', 'machst', 'yaparsın'],
            ['er/sie/es', 'macht', 'yapar'],
            ['wir', 'machen', 'yaparız'],
            ['ihr', 'macht', 'yaparsınız'],
            ['sie/Sie', 'machen', 'yaparlar / yaparsınız'],
          ],
        },
      ],
      examples: [
        { de: 'Ich wohne in Wien.', tr: 'Viyana’da otururum.' },
        { de: 'Du arbeitest viel.', tr: 'Çok çalışırsın. (kök -t → arbeitest)' },
      ],
      pitfalls: [
        'Kök -t/-d ile bitiyorsa araya -e- girer: du arbeitest, er arbeitet.',
        'Kök -s, -ß, -z, -x ile bitiyorsa du ekinde sadece -t: du heißt, du tanzt.',
      ],
    },
  },
  {
    id: '3.3',
    title: 'sein ve haben',
    block: {
      type: 'grammar',
      title: 'En Önemli İki Düzensiz Fiil: sein & haben',
      explanationMd: 'Bunlar ezberlenir; her gün lazım. **sein** = olmak, **haben** = sahip olmak.',
      tables: [
        {
          headers: ['', 'sein (olmak)', 'haben (sahip olmak)'],
          rows: [
            ['ich', 'bin', 'habe'],
            ['du', 'bist', 'hast'],
            ['er/sie/es', 'ist', 'hat'],
            ['wir', 'sind', 'haben'],
            ['ihr', 'seid', 'habt'],
            ['sie/Sie', 'sind', 'haben'],
          ],
        },
      ],
      examples: [
        { de: 'Wien ist schön.', tr: 'Viyana güzel.' },
        { de: 'Hast du Zeit?', tr: 'Vaktin var mı?' },
      ],
    },
  },
  {
    id: '3.4',
    title: 'Sesli Değişen Fiiller',
    block: {
      type: 'grammar',
      title: 'Sesli Değişen Fiiller (Stem-Changing)',
      explanationMd:
        'Bazı fiillerde **du** ve **er/sie/es** çekiminde kökün sesli harfi değişir (a→ä, e→i, e→ie). Diğer kişiler düzenli kalır.',
      tables: [
        {
          headers: ['Mastar', 'du', 'er/sie/es', 'Türkçe'],
          rows: [
            ['fahren', 'fährst', 'fährt', '(araçla) gitmek'],
            ['schlafen', 'schläfst', 'schläft', 'uyumak'],
            ['sprechen', 'sprichst', 'spricht', 'konuşmak'],
            ['essen', 'isst', 'isst', 'yemek'],
            ['nehmen', 'nimmst', 'nimmt', 'almak'],
            ['lesen', 'liest', 'liest', 'okumak'],
            ['sehen', 'siehst', 'sieht', 'görmek'],
          ],
        },
      ],
      examples: [
        { de: 'Du sprichst sehr gut Deutsch!', tr: 'Çok iyi Almanca konuşuyorsun!' },
        { de: 'Sie liest ein Buch.', tr: 'O bir kitap okuyor.' },
      ],
    },
  },
  {
    id: '3.5',
    title: 'Cinsiyet ve Artikeller',
    block: {
      type: 'grammar',
      title: 'İsimler: Cinsiyet ve Artikeller',
      explanationMd:
        'Her ismin bir **cinsiyeti** vardır: eril (**der**), dişil (**die**), nötr (**das**). Mantıkla değil ezberle öğrenilir — bu yüzden her kelimeyi artikeliyle öğren. Belirsiz artikel: ein (eril/nötr), eine (dişil).',
      tables: [
        {
          headers: ['Cinsiyet', 'Belirli', 'Belirsiz', 'Örnek'],
          rows: [
            ['eril', 'der', 'ein', 'der Mann, der Tisch'],
            ['dişil', 'die', 'eine', 'die Frau, die Lampe'],
            ['nötr', 'das', 'ein', 'das Kind, das Haus'],
            ['çoğul', 'die', '–', 'die Männer, die Kinder'],
          ],
        },
      ],
      examples: [{ de: 'Das ist der Tisch.', tr: 'Bu masa.' }],
      pitfalls: [
        'Altın kural: Kelimeyi asla yalnız ezberleme. "Tisch" değil, "der Tisch" ezberle.',
        '-ung, -heit, -keit, -ion, -tät → die. Küçültmeler -chen/-lein → das.',
      ],
    },
  },
  {
    id: '3.6',
    title: 'Çoğul (Plural)',
    block: {
      type: 'grammar',
      title: 'Çoğul (Plural)',
      explanationMd: 'Çoğulun sözlük biçiminde (Nominativ) belirli artikel **die** olur; diğer hâllerde değişebilir (Dativ: den, Genitiv: der). Kelimenin çoğul biçimini birlikte öğren. 5 ana grup:',
      tables: [
        {
          headers: ['Grup', 'Ek', 'Örnek'],
          rows: [
            ['1', '-e (bazen umlaut)', 'der Tisch → die Tische; der Stuhl → die Stühle'],
            ['2', '-(e)n', 'die Frau → die Frauen'],
            ['3', '-er (umlaut)', 'das Kind → die Kinder; das Buch → die Bücher'],
            ['4', '-s (yabancı)', 'das Auto → die Autos; das Handy → die Handys'],
            ['5', 'değişmez / umlaut', 'der Lehrer → die Lehrer; die Mutter → die Mütter'],
          ],
        },
      ],
      examples: [{ de: 'Ich habe zwei Kinder.', tr: 'İki çocuğum var.' }],
      pitfalls: ['Çoğul biçimi de kelimeyle birlikte ezberlenir: der Tisch, -e.'],
    },
  },
  {
    id: '3.7',
    title: 'Nominativ ve Akkusativ',
    block: {
      type: 'grammar',
      title: 'İsmin Halleri: Nominativ ve Akkusativ',
      explanationMd:
        '**Nominativ** = özne ("kim yapıyor?"). **Akkusativ** = nesne ("neyi/kimi?"). 🔑 Sadece **eril** (der/ein) değişir! Dişil, nötr ve çoğul aynı kalır.',
      tables: [
        {
          headers: ['', 'Nominativ', 'Akkusativ'],
          rows: [
            ['eril', 'der / ein Mann', 'den / einen Mann'],
            ['dişil', 'die / eine Frau', 'die / eine Frau (aynı)'],
            ['nötr', 'das / ein Kind', 'das / ein Kind (aynı)'],
            ['çoğul', 'die Kinder', 'die Kinder (aynı)'],
          ],
        },
      ],
      examples: [
        { de: 'Ich kaufe einen Kaffee.', tr: 'Bir kahve alıyorum. (eril → einen)' },
        { de: 'Ich habe eine Frage.', tr: 'Bir sorum var. (dişil → değişmez)' },
      ],
    },
  },
  {
    id: '3.8',
    title: 'Olumsuzluk: nicht / kein',
    block: {
      type: 'grammar',
      title: 'Olumsuzluk: nicht ve kein',
      explanationMd:
        '**kein** → isimleri olumsuzlar (ein’li veya artikelsiz isim). **nicht** → fiilleri, sıfatları, belirli isimleri olumsuzlar. Kısa kural: Önünde ein/kein olabilecek bir isim mi? → kein. Diğer her şey → nicht.',
      tables: [
        {
          headers: ['kein çekimi', 'Örnek'],
          rows: [
            ['keinen (eril Akk.)', 'Ich trinke keinen Kaffee.'],
            ['keine (dişil/çoğul)', 'Ich habe keine Zeit.'],
            ['kein (nötr)', 'Ich habe kein Auto.'],
          ],
        },
      ],
      examples: [
        { de: 'Ich arbeite nicht.', tr: 'Çalışmıyorum.' },
        { de: 'Das ist nicht mein Handy.', tr: 'Bu benim telefonum değil.' },
      ],
    },
  },
  {
    id: '3.9',
    title: 'Cümle Yapısı (Kelime Sırası)',
    block: {
      type: 'grammar',
      title: 'Cümle Yapısı ve Kelime Sırası',
      explanationMd:
        'Normal bildirme ana cümlesinde **çekimli fiil 2. öge konumunda** yer alır. Bu, ikinci kelime demek değildir: Am Abend tek bir zaman ögesidir. Başa başka bir öge gelse bile fiil 2. kalır, özne çoğunlukla fiilden sonra gelir. Evet/Hayır sorusunda fiil en başta; W-sorusunda soru kelimesi + fiil + özne.',
      tables: [
        {
          headers: ['Tür', 'Örnek'],
          rows: [
            ['Düz', 'Ich lerne Deutsch.'],
            ['Zaman başta', 'Heute lerne ich Deutsch. (ich heute lerne YANLIŞ)'],
            ['Evet/Hayır', 'Lernst du Deutsch?'],
            ['W-soru', 'Was lernst du?'],
            ['İki fiilli', 'Ich kann gut Deutsch sprechen.'],
          ],
        },
      ],
      examples: [{ de: 'Am Abend mache ich Videos.', tr: 'Akşam video yaparım.' }],
      pitfalls: ['"Am Abend ich mache" YANLIŞ — fiil 2. sırada olmalı: "Am Abend mache ich".'],
    },
  },
  {
    id: '3.10',
    title: 'Soru Kelimeleri (W-Fragen)',
    block: {
      type: 'grammar',
      title: 'Soru Kelimeleri (W-Fragen)',
      explanationMd: 'En sık soru kelimeleri:',
      tables: [
        {
          headers: ['Almanca', 'Türkçe'],
          rows: [
            ['wer', 'kim'],
            ['was', 'ne'],
            ['wo', 'nerede'],
            ['woher', 'nereden'],
            ['wohin', 'nereye'],
            ['wann', 'ne zaman'],
            ['wie', 'nasıl'],
            ['warum', 'neden'],
            ['wie viel / wie viele', 'ne kadar / kaç tane'],
            ['welcher/welche/welches', 'hangi'],
            ['wie alt', 'kaç yaşında'],
          ],
        },
      ],
      examples: [
        { de: 'Woher kommst du? – Ich komme aus der Türkei.', tr: 'Nerelisin? – Türkiye’denim.' },
        { de: 'Wie heißt du?', tr: 'Adın ne?' },
      ],
    },
  },
  {
    id: '3.11',
    title: 'Modal Fiiller',
    block: {
      type: 'grammar',
      title: 'Modal Fiiller (Modalverben)',
      explanationMd:
        'İstek, zorunluluk, yetenek, izin bildirir. İkinci bir fiille kullanılır: modal çekimli (2. sırada), asıl fiil **mastar halde SONDA**. Dikkat: ich ve er/sie/es modal fiillerde aynı (eksiz)!',
      tables: [
        {
          headers: ['', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen'],
          rows: [
            ['ich', 'kann', 'muss', 'will', 'möchte', 'darf', 'soll'],
            ['du', 'kannst', 'musst', 'willst', 'möchtest', 'darfst', 'sollst'],
            ['er/sie/es', 'kann', 'muss', 'will', 'möchte', 'darf', 'soll'],
            ['wir', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen'],
            ['ihr', 'könnt', 'müsst', 'wollt', 'möchtet', 'dürft', 'sollt'],
            ['sie/Sie', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen'],
          ],
        },
      ],
      examples: [
        { de: 'Ich kann schwimmen.', tr: 'Yüzebilirim.' },
        { de: 'Ich möchte einen Kaffee.', tr: 'Bir kahve istiyorum (kibar).' },
        { de: 'Du musst das Formular ausfüllen.', tr: 'Formu doldurman gerek.' },
      ],
    },
  },
  {
    id: '3.12',
    title: 'Ayrılabilen Fiiller',
    block: {
      type: 'grammar',
      title: 'Ayrılabilen Fiiller (Trennbare Verben)',
      explanationMd:
        'Bazı fiillerin önünde ayrılabilen bir **ön ek** vardır (auf-, ein-, an-, mit-, fern-, zu-...). Basit ana cümlede ön ek ayrılır ve **sona** gider: Ich rufe dich an. Modal ile mastar birleşik kalır: Ich kann dich anrufen. Perfektte ön ek Partizip II içinde kalır: Ich habe dich angerufen. Bağlaçlı basit yan cümlede çekimli fiil birleşir: weil ich dich anrufe.',
      tables: [
        {
          headers: ['Fiil', 'Anlam', 'Örnek'],
          rows: [
            ['aufstehen', 'kalkmak', 'Ich stehe um 7 Uhr auf.'],
            ['einkaufen', 'alışveriş yapmak', 'Ich kaufe im Supermarkt ein.'],
            ['anrufen', 'telefon etmek', 'Ich rufe dich morgen an.'],
            ['fernsehen', 'TV izlemek', 'Am Abend sehe ich fern.'],
            ['mitkommen', 'birlikte gelmek', 'Kommst du mit?'],
            ['anfangen', 'başlamak', 'Der Kurs fängt um 9 Uhr an.'],
          ],
        },
      ],
      examples: [{ de: 'Ich möchte früh aufstehen.', tr: 'Erken kalkmak istiyorum. (modal → ayrılmaz)' }],
    },
  },
  {
    id: '3.13',
    title: 'Emir Kipi (Imperativ)',
    block: {
      type: 'grammar',
      title: 'Emir Kipi (Imperativ)',
      explanationMd: 'Birine bir şey söylemek/rica etmek için. Üç biçim var: du, ihr, Sie.',
      tables: [
        {
          headers: ['Kime', 'Kural', 'Örnek'],
          rows: [
            ['du (samimi)', 'fiil kökü', 'Komm! · Warte! · Lies!'],
            ['ihr (çoğul)', '-t eki', 'Kommt! · Wartet!'],
            ['Sie (resmî)', 'mastar + Sie', 'Kommen Sie! · Warten Sie, bitte!'],
          ],
        },
      ],
      examples: [
        { de: 'Sprechen Sie bitte langsam!', tr: 'Lütfen yavaş konuşun.' },
        { de: 'Sei ruhig! / Seien Sie ruhig!', tr: 'Sakin ol/olun. (sein düzensiz)' },
      ],
    },
  },
  {
    id: '3.14',
    title: 'İyelik Artikelleri',
    block: {
      type: 'grammar',
      title: 'İyelik Artikelleri (Possessivartikel)',
      explanationMd:
        '"Benim, senin, onun..." Sahiplik bildirir. İsmin önünde, "ein" gibi çekilir. Nominativde dişil/çoğulda -e eklenir; Akkusativde sadece eril değişir (meinen).',
      tables: [
        {
          headers: ['Kişi', 'İyelik', 'Türkçe'],
          rows: [
            ['ich', 'mein', 'benim'],
            ['du', 'dein', 'senin'],
            ['er/es', 'sein', 'onun (erkek)'],
            ['sie', 'ihr', 'onun (kadın)'],
            ['wir', 'unser', 'bizim'],
            ['ihr', 'euer', 'sizin'],
            ['sie', 'ihr', 'onların'],
            ['Sie', 'Ihr', 'sizin (resmî)'],
          ],
        },
      ],
      examples: [
        { de: 'Das ist meine Familie.', tr: 'Bu benim ailem.' },
        { de: 'Ich liebe meinen Job.', tr: 'İşimi seviyorum. (Akk. eril → meinen)' },
      ],
    },
  },
  {
    id: '3.15',
    title: 'Akkusativ Zamirleri',
    block: {
      type: 'grammar',
      title: 'Şahıs Zamirleri – Akkusativ (Nesne Zamirleri)',
      explanationMd: '"Beni, seni, onu..." karşılığı.',
      tables: [
        {
          headers: ['Nominativ', 'Akkusativ', 'Türkçe'],
          rows: [
            ['ich', 'mich', 'beni'],
            ['du', 'dich', 'seni'],
            ['er', 'ihn', 'onu (erkek)'],
            ['sie', 'sie', 'onu (kadın)'],
            ['es', 'es', 'onu (nesne)'],
            ['wir', 'uns', 'bizi'],
            ['ihr', 'euch', 'sizi'],
            ['sie', 'sie', 'onları'],
            ['Sie', 'Sie', 'sizi (resmî)'],
          ],
        },
      ],
      examples: [
        { de: 'Ich liebe dich.', tr: 'Seni seviyorum.' },
        { de: 'Ich rufe ihn an.', tr: 'Onu arıyorum.' },
      ],
    },
  },
  {
    id: '3.16',
    title: 'Edatlar (Präpositionen)',
    block: {
      type: 'grammar',
      title: 'Edatlar – Temel A1',
      explanationMd: 'A1’de en çok zaman ve yer/yön ifadelerinde lazım. Kalıpları hazır öğren.',
      tables: [
        {
          headers: ['Edat', 'Kullanım', 'Örnek'],
          rows: [
            ['um', 'saat', 'um 8 Uhr (saat 8’de)'],
            ['am', 'gün / tarih', 'am Montag; am 3. Mai'],
            ['im', 'ay / mevsim', 'im Januar; im Sommer'],
            ['von ... bis', '-den -e', 'von 9 bis 17 Uhr'],
            ['in', '-de / içinde', 'Ich wohne in Wien.'],
            ['nach', '-e (şehir/ülke)', 'Ich fahre nach Österreich.'],
            ['aus', '-den (köken)', 'Ich komme aus der Türkei.'],
            ['mit', 'ile (araç)', 'Ich fahre mit dem Bus.'],
            ['zu', '-e (kişi/yer)', 'Ich gehe zum Arzt. / zu Hause'],
            ['bei', 'yanında / -de', 'Ich arbeite bei Google.'],
          ],
        },
      ],
      examples: [{ de: 'Ich fahre mit der U-Bahn nach Hause.', tr: 'Metroyla eve gidiyorum.' }],
    },
  },
  {
    id: '3.17',
    title: 'Geçmiş Zaman: Perfekt',
    block: {
      type: 'grammar',
      title: 'Geçmiş Zaman: Perfekt',
      explanationMd:
        'Konuşma dilinde geçmişin ana yolu **Perfekt**. Yapı: *haben* veya *sein* (çekimli, 2. sırada) + **Partizip II** (SONDA). Düzenli: ge-...-t (gemacht). -ieren bitenlerde ge- yok (studiert).',
      tables: [
        {
          headers: ['Yardımcı', 'Ne zaman', 'Örnek'],
          rows: [
            ['sein', 'hareket / durum değişimi', 'Ich bin nach Wien gefahren.'],
            ['haben', 'diğer fiillerin çoğu', 'Ich habe Kaffee getrunken.'],
          ],
        },
        {
          headers: ['Mastar', 'Partizip II'],
          rows: [
            ['machen', 'gemacht'],
            ['trinken', 'getrunken'],
            ['sehen', 'gesehen'],
            ['fahren', 'gefahren'],
            ['studieren', 'studiert (ge- yok)'],
            ['aufstehen', 'aufgestanden'],
          ],
        },
      ],
      examples: [{ de: 'Ich habe gestern einen Film gesehen.', tr: 'Dün bir film izledim.' }],
    },
  },
  {
    id: '3.18',
    title: 'Sıfatlar (Yüklem) + gern',
    block: {
      type: 'grammar',
      title: 'Sıfatlar (Yüklem Olarak) + gern',
      explanationMd:
        'A1’de sıfatları en kolay biçimde **fiilden sonra** kullanırsın — çekim yok. **gern/gerne** = severek; fiilden sonra gelir.',
      examples: [
        { de: 'Der Kaffee ist heiß.', tr: 'Kahve sıcak.' },
        { de: 'Ich trinke gern Kaffee.', tr: 'Kahve içmeyi severim.' },
        { de: 'Ich koche nicht gern.', tr: 'Yemek yapmayı sevmem.' },
      ],
    },
  },
  {
    id: '3.19',
    title: '"es gibt" (… var)',
    block: {
      type: 'grammar',
      title: 'es gibt (… var)',
      explanationMd: 'Bir şeyin var olduğunu söyler. **Akkusativ** ister.',
      examples: [
        { de: 'In Wien gibt es viele Cafés.', tr: 'Viyana’da çok kafe var.' },
        { de: 'Hier gibt es einen Supermarkt.', tr: 'Burada bir market var. (eril → einen)' },
        { de: 'Gibt es hier WLAN?', tr: 'Burada wifi var mı?' },
      ],
    },
  },
  {
    id: '3.20',
    title: 'Bağlaçlar (Konjunktionen)',
    block: {
      type: 'grammar',
      title: 'Bağlaçlar – Temel',
      explanationMd: 'Bu dört bağlaç cümle dizilişini bozmaz (fiil yine 2. sırada kalır).',
      tables: [
        {
          headers: ['Bağlaç', 'Anlam', 'Örnek'],
          rows: [
            ['und', 've', 'Ich lerne Deutsch und ich arbeite.'],
            ['oder', 'veya', 'Kaffee oder Tee?'],
            ['aber', 'ama', 'Es ist teuer, aber schön.'],
            ['denn', 'çünkü', 'Ich bin müde, denn ich arbeite viel.'],
          ],
        },
      ],
      examples: [{ de: 'Ich lerne Deutsch, denn ich möchte studieren.', tr: 'Almanca öğreniyorum çünkü okumak istiyorum.' }],
    },
  },
  {
    id: '3.21',
    title: 'Saat ve Tarih',
    block: {
      type: 'grammar',
      title: 'Saat (Uhrzeit) ve Tarih (Datum)',
      explanationMd:
        'Saat sorusu: *Wie spät ist es?* Günlük saatte ⚠️ **halb vier = 3:30** (bir sonraki saate göre!). Tarihte sıra sayıları: der erste, der zweite... "ne zaman?" → am + sıra sayısı.',
      tables: [
        {
          headers: ['Saat', 'Günlük söyleyiş'],
          rows: [
            ['3:00', 'Es ist drei Uhr.'],
            ['3:15', 'Viertel nach drei.'],
            ['3:30', 'halb vier (⚠️ dörde yarım)'],
            ['3:45', 'Viertel vor vier.'],
          ],
        },
      ],
      examples: [
        { de: 'Der Kurs beginnt um halb neun.', tr: 'Kurs 8:30’da başlar.' },
        { de: 'Ich habe am dritten Mai Geburtstag.', tr: '3 Mayıs’ta doğum günüm var.' },
      ],
      pitfalls: ['halb + sonraki saat: "halb vier" = 3:30, "halb zwölf" = 11:30. Başta kafa karıştırır, bol pratik yap.'],
    },
  },
  {
    id: '3.22',
    title: 'Dativ (temel)',
    block: {
      type: 'grammar',
      title: 'Dativ — mit, zu, bei, aus, von, nach sonrası',
      explanationMd:
        'Bazı edatlardan sonra isim her zaman **Dativ** olur: **mit, zu, bei, aus, von, nach** (ve seit). A1’de bunları hazır kalıp olarak öğren: *mit dem Bus, zum Arzt, beim Arzt, aus der Türkei*. Artikel değişir: der/das → **dem**, die → **der**, çoğul die → **den** (+ isme -n).',
      tables: [
        {
          headers: ['', 'Nominativ', 'Dativ', 'Örnek'],
          rows: [
            ['eril', 'der / ein', 'dem / einem', 'mit dem Bus'],
            ['dişil', 'die / eine', 'der / einer', 'mit der U-Bahn'],
            ['nötr', 'das / ein', 'dem / einem', 'mit dem Fahrrad'],
            ['çoğul', 'die', 'den (+n)', 'mit den Kindern'],
          ],
        },
        {
          headers: ['Kısaltma', 'Açılımı', 'Örnek'],
          rows: [
            ['zum', 'zu dem', 'Ich gehe zum Arzt.'],
            ['zur', 'zu der', 'Ich gehe zur Apotheke.'],
            ['beim', 'bei dem', 'Ich bin beim Arzt.'],
            ['vom', 'von dem', 'Ich komme vom Bahnhof.'],
          ],
        },
      ],
      examples: [
        { de: 'Ich fahre mit der Straßenbahn zur Arbeit.', tr: 'Tramvayla işe gidiyorum.' },
        { de: 'Ich wohne bei meiner Tante.', tr: 'Teyzemin yanında kalıyorum.' },
      ],
      pitfalls: ['"mit den Bus" değil → **mit dem Bus**. mit her zaman Dativ ister.'],
    },
  },
  {
    id: '3.23',
    title: 'Yer edatları + Dativ (Wo?)',
    block: {
      type: 'grammar',
      title: 'Wo? — in, auf, an, neben, unter, vor, hinter + Dativ',
      explanationMd:
        '"Nerede?" (**Wo?**) sorusuna cevap verirken bu edatlardan sonra **Dativ** gelir. Kısaltmalar: **im** = in dem, **am** = an dem.',
      tables: [
        {
          headers: ['Edat', 'Anlam', 'Örnek'],
          rows: [
            ['in', 'içinde', 'Der Fernseher ist im Wohnzimmer.'],
            ['auf', 'üstünde (yüzeyde)', 'Das Handy liegt auf dem Tisch.'],
            ['an', 'yanında / kenarında (dikey yüzey)', 'Das Bild hängt an der Wand.'],
            ['neben', 'yanında', 'Die Lampe steht neben dem Sofa.'],
            ['unter', 'altında', 'Die Katze ist unter dem Bett.'],
            ['vor / hinter', 'önünde / arkasında', 'Das Auto steht vor dem Haus.'],
          ],
        },
      ],
      examples: [
        { de: 'Wo ist die Apotheke? – Neben der Bank.', tr: 'Eczane nerede? – Bankanın yanında.' },
        { de: 'Wir treffen uns am Bahnhof.', tr: 'Garda buluşuyoruz.' },
      ],
      pitfalls: ['Yön ("Wohin?" — nereye?) sorusunda bu edatlar Akkusativ alır (*Ich gehe in die Küche*); A1’de önce "Wo? + Dativ" kalıplarını otur.'],
    },
  },
  {
    id: '3.24',
    title: 'Dativ zamirleri (mir, dir …)',
    block: {
      type: 'grammar',
      title: 'Dativ zamirleri — mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen',
      explanationMd:
        'Bazı fiiller kişiyi **Dativ** ile ister: *gefallen, schmecken, helfen, gehören, danken*, ayrıca *Wie geht es dir?* ve *Mir ist kalt.* kalıpları.',
      tables: [
        {
          headers: ['Nominativ', 'Dativ', 'Örnek'],
          rows: [
            ['ich', 'mir', 'Das gefällt mir. (Hoşuma gidiyor.)'],
            ['du', 'dir', 'Wie geht es dir?'],
            ['er / es', 'ihm', 'Das Essen schmeckt ihm.'],
            ['sie', 'ihr', 'Ich helfe ihr.'],
            ['wir', 'uns', 'Das Haus gehört uns.'],
            ['ihr', 'euch', 'Wie geht es euch?'],
            ['sie / Sie', 'ihnen / Ihnen', 'Wie geht es Ihnen?'],
          ],
        },
      ],
      examples: [
        { de: 'Schmeckt dir die Suppe?', tr: 'Çorbayı beğendin mi?' },
        { de: 'Kannst du mir helfen?', tr: 'Bana yardım edebilir misin?' },
      ],
      pitfalls: ['"Ich helfe dich" değil → **Ich helfe dir**. helfen Dativ ister.'],
    },
  },
  {
    id: '3.25',
    title: 'war & hatte (Präteritum)',
    block: {
      type: 'grammar',
      title: 'sein ve haben geçmişte: war & hatte',
      explanationMd:
        'Konuşmada geçmiş zaman için genelde **Perfekt** kullanılır; ama **sein** ve **haben** için kısa geçmiş biçimi daha yaygındır: **war** (idi), **hatte** (vardı / sahipti).',
      tables: [
        {
          headers: ['', 'sein → war', 'haben → hatte'],
          rows: [
            ['ich', 'war', 'hatte'],
            ['du', 'warst', 'hattest'],
            ['er/sie/es', 'war', 'hatte'],
            ['wir', 'waren', 'hatten'],
            ['ihr', 'wart', 'hattet'],
            ['sie/Sie', 'waren', 'hatten'],
          ],
        },
      ],
      examples: [
        { de: 'Gestern war ich krank.', tr: 'Dün hastaydım.' },
        { de: 'Wir hatten keine Zeit.', tr: 'Vaktimiz yoktu.' },
        { de: 'Wo warst du am Wochenende?', tr: 'Hafta sonu neredeydin?' },
      ],
    },
  },
];

export function grammarById(id: string): GrammarBlock | undefined {
  return GRAMMAR.find((g) => g.id === id)?.block;
}
