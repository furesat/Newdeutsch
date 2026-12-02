// A1 derslerine eklenen "Adım adım" dil bilgisi blokları (her dersin ilk dil bilgisi bloğunun arkasına yerleştirilir).
import type { GrammarBlock } from '@/types/content';

export const A1_DEPTH: Record<string, GrammarBlock> = {
  "m03-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: iyelik (mein, dein, sein…)",
    "explanationMd": "Türkçede sahibi **ek** gösterir: kitab-**ım**. Almancada isimden **önce** küçük bir sözcük gelir: **mein Buch**. Bu sözcüğün **kökü sahibe**, **sonu isme** bakar.\n\n**1) Sahibe bak (kök):** ich → mein · du → dein · er/es → sein · sie (o, kadın) → ihr · wir → unser · ihr → euer · sie (onlar) → ihr · Sie (resmî) → Ihr.\n\n**2) İsme bak (son):** eril ve nötr isimde **ek yok** (mein Vater, mein Kind); dişil ve çoğul isimde **-e** (meine Mutter, meine Eltern). Bu, **ein / eine** ile aynı kuraldır.",
    "tables": [
      {
        "headers": [
          "Sahip",
          "Kök",
          "der Vater",
          "die Mutter",
          "das Kind",
          "die Eltern"
        ],
        "rows": [
          [
            "ich",
            "mein",
            "mein Vater",
            "meine Mutter",
            "mein Kind",
            "meine Eltern"
          ],
          [
            "du",
            "dein",
            "dein Vater",
            "deine Mutter",
            "dein Kind",
            "deine Eltern"
          ],
          [
            "er / es",
            "sein",
            "sein Vater",
            "seine Mutter",
            "sein Kind",
            "seine Eltern"
          ],
          [
            "sie (o)",
            "ihr",
            "ihr Vater",
            "ihre Mutter",
            "ihr Kind",
            "ihre Eltern"
          ],
          [
            "wir",
            "unser",
            "unser Vater",
            "unsere Mutter",
            "unser Kind",
            "unsere Eltern"
          ],
          [
            "ihr",
            "euer",
            "euer Vater",
            "eure Mutter",
            "euer Kind",
            "eure Eltern"
          ],
          [
            "Sie (resmî)",
            "Ihr",
            "Ihr Vater",
            "Ihre Mutter",
            "Ihr Kind",
            "Ihre Eltern"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Das ist mein Bruder und das ist meine Schwester.",
        "tr": "Bu benim erkek kardeşim ve bu benim kız kardeşim."
      },
      {
        "de": "Wo ist dein Handy?",
        "tr": "Telefonun nerede?"
      },
      {
        "de": "Seine Frau heißt Anna.",
        "tr": "Onun (erkeğin) karısının adı Anna."
      },
      {
        "de": "Ihre Tochter ist neun Jahre alt.",
        "tr": "Onun (kadının) kızı dokuz yaşında."
      }
    ],
    "pitfalls": [
      "sein / ihr: **sahibe** bak, isme değil. Annesi için erkek “seine Mutter”, kadın “ihre Mutter” der.",
      "Sonu isme bak: “meine Vater” ✗ → mein Vater (Vater eril, ek yok)."
    ]
  },
  "m03-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: ein / kein ve çoğul",
    "explanationMd": "**kein** = “hiç … yok”, **ein** gibi çekilir. **Çoğulda ein yoktur** (“bir tane” çoğul olmaz): sayı söylersin (zwei Schwestern) ya da artikelsiz bırakırsın (Geschwister). Olumsuzda ise çoğul için **keine** kullanılır. **haben** nesnesi **Akkusativ**’dir: erilde **einen / keinen**.",
    "tables": [
      {
        "headers": [
          "",
          "der (eril)",
          "die (dişil)",
          "das (nötr)",
          "die (çoğul)"
        ],
        "rows": [
          [
            "ein (özne)",
            "ein Bruder",
            "eine Schwester",
            "ein Kind",
            "– Geschwister"
          ],
          [
            "ein (nesne)",
            "einen Bruder",
            "eine Schwester",
            "ein Kind",
            "– Geschwister"
          ],
          [
            "kein (nesne)",
            "keinen Bruder",
            "keine Schwester",
            "kein Kind",
            "keine Geschwister"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich habe einen Bruder und zwei Schwestern.",
        "tr": "Bir erkek ve iki kız kardeşim var."
      },
      {
        "de": "Ich habe keine Geschwister.",
        "tr": "Kardeşim yok."
      },
      {
        "de": "Hast du Kinder? – Nein, ich habe keine Kinder.",
        "tr": "Çocukların var mı? – Hayır, çocuğum yok."
      }
    ],
    "pitfalls": [
      "“einen Geschwister” ✗ → çoğulda ein yok: zwei Geschwister / Geschwister.",
      "“Ich habe nicht einen Bruder” ✗ → Ich habe keinen Bruder. (haben + isim olumsuzu: kein)"
    ]
  },
  "m03-l3": {
    "type": "grammar",
    "title": "🧱 Adım adım: bir kişiyi betimle",
    "explanationMd": "Betimlemek için iki kalıp yeter: **sein + sıfat** (Er ist groß.) ve **haben + isim** (Sie hat blaue Augen.). **sein**’dan sonra gelen sıfat **ek almaz**: groß, klein, nett. Zıt çiftleri birlikte öğren; hafızada daha iyi kalır.",
    "tables": [
      {
        "headers": [
          "Sıfat",
          "Zıddı",
          "Anlamı"
        ],
        "rows": [
          [
            "groß",
            "klein",
            "büyük / küçük (boy)"
          ],
          [
            "jung",
            "alt",
            "genç / yaşlı"
          ],
          [
            "nett",
            "unfreundlich",
            "cana yakın / soğuk"
          ],
          [
            "hübsch",
            "hässlich",
            "güzel / çirkin"
          ],
          [
            "lustig",
            "ernst",
            "eğlenceli / ciddi"
          ],
          [
            "kurz",
            "lang",
            "kısa / uzun (saç)"
          ],
          [
            "müde",
            "fit",
            "yorgun / zinde"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Mein Vater ist groß und freundlich.",
        "tr": "Babam uzun boylu ve cana yakın."
      },
      {
        "de": "Sie hat lange, dunkle Haare.",
        "tr": "Uzun, koyu saçları var."
      },
      {
        "de": "Er hat blaue Augen.",
        "tr": "Mavi gözleri var."
      }
    ],
    "pitfalls": [
      "Sıfatı sein’dan sonra çekme: “Er ist großer” ✗ → Er ist groß.",
      "Yaş için haben değil sein: “Ich habe 20 Jahre” ✗ → Ich bin 20 Jahre alt."
    ]
  },
  "m04-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: saati söylemek",
    "explanationMd": "Saati iki biçimde söylersin. **Resmî** (tren, randevu, TV): sayı + **Uhr** + dakika: **14:30 → vierzehn Uhr dreißig**. **Günlük konuşmada**: çeyrek ve yarım: **halb drei = 2:30** (üçe yarım var). En büyük tuzak budur: **halb, bir sonraki saati söyler**.",
    "tables": [
      {
        "headers": [
          "Saat",
          "Günlük",
          "Resmî"
        ],
        "rows": [
          [
            "8:00",
            "acht Uhr",
            "acht Uhr"
          ],
          [
            "8:05",
            "fünf nach acht",
            "acht Uhr fünf"
          ],
          [
            "8:15",
            "Viertel nach acht",
            "acht Uhr fünfzehn"
          ],
          [
            "8:30",
            "halb neun",
            "acht Uhr dreißig"
          ],
          [
            "8:45",
            "Viertel vor neun",
            "acht Uhr fünfundvierzig"
          ],
          [
            "8:55",
            "fünf vor neun",
            "acht Uhr fünfundfünfzig"
          ],
          [
            "0:30",
            "halb eins",
            "null Uhr dreißig"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Wie spät ist es? – Es ist halb drei.",
        "tr": "Saat kaç? – İkiyi yarım geçiyor (2:30)."
      },
      {
        "de": "Um wie viel Uhr beginnt der Kurs? – Um Viertel nach neun.",
        "tr": "Kurs saat kaçta başlıyor? – 9’u çeyrek geçe."
      },
      {
        "de": "Der Zug fährt um vierzehn Uhr dreißig.",
        "tr": "Tren 14:30’da kalkıyor."
      }
    ],
    "pitfalls": [
      "halb drei = **2:30**, 3:30 değil.",
      "Avusturya’da “Viertel neun” (8:15) ve “dreiviertel neun” (8:45) de duyabilirsin; ders kitaplarındaki “Viertel nach / vor” de doğrudur."
    ]
  },
  "m04-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: ayrılabilen fiiller",
    "explanationMd": "Bazı fiillerin başında bir **ön ek** vardır: **auf**-stehen. Ana cümlede fiil iki parçaya ayrılır: kök **2. sırada**, ön ek **cümlenin sonunda**. Modal fiille (mastar) parçalar bir arada kalır: **Ich muss früh aufstehen.** Cümle bitmeden anlam tamamlanmaz; dinlerken sonu bekle.",
    "tables": [
      {
        "headers": [
          "Fiil",
          "Anlamı",
          "Örnek"
        ],
        "rows": [
          [
            "aufstehen",
            "kalkmak",
            "Ich stehe um sieben Uhr auf."
          ],
          [
            "anrufen",
            "telefon etmek",
            "Ich rufe dich an."
          ],
          [
            "einkaufen",
            "alışveriş yapmak",
            "Wir kaufen heute ein."
          ],
          [
            "fernsehen",
            "TV izlemek",
            "Er sieht abends fern."
          ],
          [
            "ankommen",
            "varmak",
            "Der Zug kommt um acht an."
          ],
          [
            "abfahren",
            "(araçla) kalkmak",
            "Der Bus fährt um neun ab."
          ],
          [
            "mitkommen",
            "birlikte gelmek",
            "Kommst du mit?"
          ],
          [
            "aufräumen",
            "toparlamak",
            "Sie räumt das Zimmer auf."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich stehe jeden Tag um sechs Uhr auf.",
        "tr": "Her gün saat altıda kalkarım."
      },
      {
        "de": "Ich muss morgen früh aufstehen.",
        "tr": "Yarın erken kalkmam gerek."
      },
      {
        "de": "Wann kommt der Zug an?",
        "tr": "Tren ne zaman varıyor?"
      }
    ],
    "pitfalls": [
      "“Ich aufstehe um sieben” ✗ → Ich stehe um sieben auf.",
      "Modal varsa ön ek ayrılmaz: Ich muss einkaufen. (“Ich muss kaufen ein” ✗)"
    ]
  },
  "m04-l3": {
    "type": "grammar",
    "title": "🧱 Adım adım: ilk sıraya ne gelirse fiil 2.",
    "explanationMd": "Çekimli fiil **her zaman 2. sıradadır**. İlk sıraya özne ya da zaman/yer gelebilir. İlk sıraya **zaman** gelirse **özne fiilden sonra** gelir. “Am Montag” iki kelime olsa da **tek bir öğedir**; fiil ondan hemen sonra gelir.",
    "tables": [
      {
        "headers": [
          "1. öğe",
          "2. (fiil)",
          "Devamı"
        ],
        "rows": [
          [
            "Ich",
            "gehe",
            "heute ins Kino."
          ],
          [
            "Heute",
            "gehe",
            "ich ins Kino."
          ],
          [
            "Am Abend",
            "gehe",
            "ich ins Kino."
          ],
          [
            "Morgen",
            "fahre",
            "ich nach Wien."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Am Montag arbeite ich.",
        "tr": "Pazartesi günü çalışırım."
      },
      {
        "de": "Um sieben Uhr stehe ich auf.",
        "tr": "Saat yedide kalkarım."
      },
      {
        "de": "Jeden Morgen trinke ich Kaffee.",
        "tr": "Her sabah kahve içerim."
      }
    ],
    "pitfalls": [
      "“Heute ich gehe” ✗ → Heute gehe ich.",
      "2. sıra “ikinci kelime” değil “ikinci öğe”dir: Am Montag arbeite ich. ✓"
    ]
  },
  "m05-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: Akkusativ (kimi / neyi?)",
    "explanationMd": "Cümlede iki rol vardır: **yapan** (özne, Nominativ, “kim?”) ve **eylemden etkilenen** (nesne, Akkusativ, “kimi / neyi?”). Türkçede nesne **-i** ekiyle belli olur (kahve**yi**). Almancada işaret **artikelde** görünür ve **yalnızca eril isimde değişir**: der → **den**, ein → **einen**. Die, das ve çoğul aynı kalır.\n\nAkkusativ isteyen sık fiiller: **haben, brauchen, möchten, essen, trinken, kaufen, suchen, sehen**.",
    "tables": [
      {
        "headers": [
          "",
          "der (eril)",
          "die (dişil)",
          "das (nötr)",
          "die (çoğul)"
        ],
        "rows": [
          [
            "özne (Nominativ)",
            "der Apfel",
            "die Banane",
            "das Brot",
            "die Eier"
          ],
          [
            "nesne (Akkusativ)",
            "den Apfel",
            "die Banane",
            "das Brot",
            "die Eier"
          ],
          [
            "belirsiz, özne",
            "ein Apfel",
            "eine Banane",
            "ein Brot",
            "– Eier"
          ],
          [
            "belirsiz, nesne",
            "einen Apfel",
            "eine Banane",
            "ein Brot",
            "– Eier"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich esse einen Apfel.",
        "tr": "Bir elma yiyorum."
      },
      {
        "de": "Der Mann trinkt den Kaffee.",
        "tr": "Adam kahveyi içiyor."
      },
      {
        "de": "Ich möchte eine Suppe und ein Brot.",
        "tr": "Bir çorba ve bir ekmek istiyorum."
      }
    ],
    "pitfalls": [
      "“Ich möchte ein Kaffee” ✗ → einen Kaffee (der Kaffee eril).",
      "Özne mi nesne mi? Sor: **kim** yapıyor? (özne) · **kimi / neyi**? (nesne)."
    ]
  },
  "m07-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: nerede? (in + oda) ve Dativ’e ilk adım",
    "explanationMd": "“Nerede?” sorusuna (**Wo?**) cevap verirken **in, auf, an, neben** gibi edatlardan sonra artikel **Dativ** olur: der → **dem**, das → **dem**, die → **der**. Konuşmada çok duyacağın kısaltma: **in dem = im**. Şimdilik tek kural yeter: soru **Wo?** ise **dem / der**.",
    "tables": [
      {
        "headers": [
          "Yer",
          "Artikel",
          "Wo? (cevap)"
        ],
        "rows": [
          [
            "das Wohnzimmer",
            "das",
            "im Wohnzimmer"
          ],
          [
            "das Bad",
            "das",
            "im Bad"
          ],
          [
            "das Schlafzimmer",
            "das",
            "im Schlafzimmer"
          ],
          [
            "die Küche",
            "die",
            "in der Küche"
          ],
          [
            "der Flur",
            "der",
            "im Flur"
          ],
          [
            "der Balkon",
            "der",
            "auf dem Balkon"
          ],
          [
            "die Wand",
            "die",
            "an der Wand"
          ],
          [
            "der Tisch",
            "der",
            "auf dem Tisch"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Wo ist die Katze? – Sie ist in der Küche.",
        "tr": "Kedi nerede? – Mutfakta."
      },
      {
        "de": "Das Sofa steht im Wohnzimmer.",
        "tr": "Kanepe oturma odasında duruyor."
      },
      {
        "de": "Das Bild hängt an der Wand.",
        "tr": "Resim duvarda asılı."
      }
    ],
    "pitfalls": [
      "“im Küche” ✗ → in der Küche (Küche dişil). im = in + dem, yalnızca eril ve nötr isimle.",
      "Wo? (nerede) ile Wohin? (nereye) ayrı kurallardır; Wohin? A2’de gelir."
    ]
  },
  "m08-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: Dativ ve mit",
    "explanationMd": "**mit** (ile) her zaman **Dativ** ister. Dativ artikelleri: der → **dem**, die → **der**, das → **dem**, çoğul → **den** (+ isme -n). Ulaşım kalıbı: **mit dem Bus, mit der U-Bahn, mit dem Zug**. “Yürüyerek” için artikel yok: **zu Fuß**. Kısaltmalar: **zu + dem = zum** (zum Bahnhof), **zu + der = zur** (zur Schule).\n\nAynı kuralı izleyen sık edatlar: **aus, bei, nach, von, zu, seit**.",
    "tables": [
      {
        "headers": [
          "",
          "der",
          "die",
          "das",
          "çoğul"
        ],
        "rows": [
          [
            "Nominativ",
            "der Bus",
            "die Bahn",
            "das Auto",
            "die Kinder"
          ],
          [
            "Dativ",
            "dem Bus",
            "der Bahn",
            "dem Auto",
            "den Kindern"
          ]
        ]
      },
      {
        "headers": [
          "Araç",
          "Cümle"
        ],
        "rows": [
          [
            "der Bus",
            "mit dem Bus"
          ],
          [
            "die U-Bahn",
            "mit der U-Bahn"
          ],
          [
            "der Zug",
            "mit dem Zug"
          ],
          [
            "das Auto",
            "mit dem Auto"
          ],
          [
            "das Fahrrad",
            "mit dem Fahrrad"
          ],
          [
            "das Flugzeug",
            "mit dem Flugzeug"
          ],
          [
            "–",
            "zu Fuß"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich fahre mit dem Bus zur Arbeit.",
        "tr": "İşe otobüsle gidiyorum."
      },
      {
        "de": "Wie kommst du zum Bahnhof? – Mit der U-Bahn.",
        "tr": "İstasyona nasıl gidiyorsun? – Metroyla."
      },
      {
        "de": "Wir gehen zu Fuß.",
        "tr": "Yürüyerek gidiyoruz."
      }
    ],
    "pitfalls": [
      "“mit der Bus” ✗ → mit dem Bus (Bus eril → dem).",
      "“mit den Fahrrad” ✗ → mit dem Fahrrad (Fahrrad nötr → dem; den yalnızca çoğul)."
    ]
  },
  "m08-l3": {
    "type": "grammar",
    "title": "🧱 Adım adım: emir kipi ve yön tarifi",
    "explanationMd": "Yol sorarken ve tarif ederken **emir kipi** kullanılır. **Sie** (resmî): **fiil + Sie** (Gehen Sie…). **du**: fiil kökü (Geh…). **ihr**: **-t** (Geht…). Yön sözcükleri sabittir: **geradeaus, links, rechts**. Rica için **bitte** ekle: Gehen Sie bitte geradeaus.",
    "tables": [
      {
        "headers": [
          "Fiil",
          "du",
          "ihr",
          "Sie"
        ],
        "rows": [
          [
            "gehen",
            "Geh!",
            "Geht!",
            "Gehen Sie!"
          ],
          [
            "fahren",
            "Fahr!",
            "Fahrt!",
            "Fahren Sie!"
          ],
          [
            "nehmen",
            "Nimm!",
            "Nehmt!",
            "Nehmen Sie!"
          ],
          [
            "abbiegen",
            "Biege ab!",
            "Biegt ab!",
            "Biegen Sie ab!"
          ],
          [
            "kommen",
            "Komm!",
            "Kommt!",
            "Kommen Sie!"
          ],
          [
            "sein",
            "Sei!",
            "Seid!",
            "Seien Sie!"
          ]
        ]
      },
      {
        "headers": [
          "Almanca",
          "Türkçe"
        ],
        "rows": [
          [
            "geradeaus",
            "dümdüz"
          ],
          [
            "links / rechts",
            "sola / sağa"
          ],
          [
            "an der Ampel",
            "trafik ışığında"
          ],
          [
            "die erste / zweite Straße",
            "birinci / ikinci cadde"
          ],
          [
            "über die Brücke",
            "köprüden"
          ],
          [
            "bis zum Bahnhof",
            "istasyona kadar"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Gehen Sie geradeaus und dann links.",
        "tr": "Dümdüz gidin, sonra sola."
      },
      {
        "de": "Nehmen Sie die zweite Straße rechts.",
        "tr": "İkinci caddeden sağa dönün."
      },
      {
        "de": "Entschuldigung, wie komme ich zum Bahnhof?",
        "tr": "Pardon, istasyona nasıl giderim?"
      }
    ],
    "pitfalls": [
      "“Sie gehen geradeaus” bildirmedir; emirde fiil başa: **Gehen Sie** geradeaus!",
      "nehmen düzensizdir: du **Nimm**! (“Nehm!” ✗)."
    ]
  },
  "m10-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: modal fiiller",
    "explanationMd": "Modal fiil, asıl eyleme bir **tavır** katar: yapabilmek, zorunda olmak, istemek, izinli olmak. **Kural:** modal **2. sırada** çekilir, asıl fiil **mastar** olarak **cümlenin sonuna** gider. Çekimde **ich ve er/sie/es aynıdır** (ek yok).",
    "tables": [
      {
        "headers": [
          "",
          "können (yapabilmek)",
          "müssen (zorunda olmak)",
          "wollen (istemek)"
        ],
        "rows": [
          [
            "ich",
            "kann",
            "muss",
            "will"
          ],
          [
            "du",
            "kannst",
            "musst",
            "willst"
          ],
          [
            "er/sie/es",
            "kann",
            "muss",
            "will"
          ],
          [
            "wir",
            "können",
            "müssen",
            "wollen"
          ],
          [
            "ihr",
            "könnt",
            "müsst",
            "wollt"
          ],
          [
            "sie/Sie",
            "können",
            "müssen",
            "wollen"
          ]
        ]
      },
      {
        "headers": [
          "",
          "dürfen (izinli olmak)",
          "möchten (rica)"
        ],
        "rows": [
          [
            "ich",
            "darf",
            "möchte"
          ],
          [
            "du",
            "darfst",
            "möchtest"
          ],
          [
            "er/sie/es",
            "darf",
            "möchte"
          ],
          [
            "wir",
            "dürfen",
            "möchten"
          ],
          [
            "ihr",
            "dürft",
            "möchtet"
          ],
          [
            "sie/Sie",
            "dürfen",
            "möchten"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich kann gut kochen.",
        "tr": "İyi yemek yapabiliyorum."
      },
      {
        "de": "Ich muss heute arbeiten.",
        "tr": "Bugün çalışmam gerek."
      },
      {
        "de": "Möchten Sie einen Kaffee trinken?",
        "tr": "Bir kahve içmek ister misiniz?"
      },
      {
        "de": "Hier darf man nicht rauchen.",
        "tr": "Burada sigara içilmez."
      }
    ],
    "pitfalls": [
      "“Ich kann kochen gut” ✗ → Ich kann gut kochen (asıl fiil sona).",
      "**nicht müssen** = zorunda değilsin · **nicht dürfen** = yasak.",
      "“ich kanne” ✗ → ich kann (ich’te -e yok)."
    ]
  },
  "m13-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: Partizip II nasıl kurulur?",
    "explanationMd": "Perfekt = **haben / sein** (2. sırada) + **Partizip II** (en sonda). Partizip II’yi üç kalıpla kurarsın: **düzenli: ge + kök + t** (machen → ge**mach**t); **düzensiz: ge + kök (değişir) + en** (sehen → gesehen); **ayrılabilen: ön ek + ge + kök** (aufstehen → aufgestanden). **-ieren** fiillerinde ve **be-, ver-, ent-** ile başlayanlarda **ge yok** (telefoniert, besucht, verstanden).",
    "tables": [
      {
        "headers": [
          "Mastar",
          "Partizip II",
          "Tür"
        ],
        "rows": [
          [
            "machen",
            "gemacht",
            "düzenli"
          ],
          [
            "lernen",
            "gelernt",
            "düzenli"
          ],
          [
            "kaufen",
            "gekauft",
            "düzenli"
          ],
          [
            "essen",
            "gegessen",
            "düzensiz"
          ],
          [
            "trinken",
            "getrunken",
            "düzensiz"
          ],
          [
            "sehen",
            "gesehen",
            "düzensiz"
          ],
          [
            "schreiben",
            "geschrieben",
            "düzensiz"
          ],
          [
            "einkaufen",
            "eingekauft",
            "ayrılabilen"
          ],
          [
            "anrufen",
            "angerufen",
            "ayrılabilen"
          ],
          [
            "telefonieren",
            "telefoniert",
            "-ieren: ge yok"
          ],
          [
            "besuchen",
            "besucht",
            "be-: ge yok"
          ],
          [
            "verstehen",
            "verstanden",
            "ver-: ge yok"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich habe gestern Pizza gegessen.",
        "tr": "Dün pizza yedim."
      },
      {
        "de": "Wir haben Deutsch gelernt.",
        "tr": "Almanca öğrendik."
      },
      {
        "de": "Sie hat mich angerufen.",
        "tr": "Beni aradı."
      }
    ],
    "pitfalls": [
      "Partizip II her zaman en sonda: “Ich habe gemacht Pizza” ✗ → Ich habe Pizza gemacht.",
      "“geanrufen” ✗ → angerufen: ge, ön ekle kökün arasına girer."
    ]
  },
  "m13-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: hangi fiil sein ile?",
    "explanationMd": "Çoğu fiil **haben** ile kurulur. **sein** şu durumlarda kullanılır: (1) **yer değiştirme / hareket**: gehen, fahren, kommen, fliegen, laufen; (2) **durum değişimi**: aufstehen, einschlafen; ve (3) **sein** ile **bleiben**. Önce “hareket var mı?” diye sor; varsa sein, yoksa haben. Sonra listeyi ezberle.",
    "tables": [
      {
        "headers": [
          "Mastar",
          "Partizip II",
          "Örnek"
        ],
        "rows": [
          [
            "gehen",
            "gegangen",
            "Ich bin nach Hause gegangen."
          ],
          [
            "fahren",
            "gefahren",
            "Wir sind nach Wien gefahren."
          ],
          [
            "kommen",
            "gekommen",
            "Er ist um acht gekommen."
          ],
          [
            "fliegen",
            "geflogen",
            "Sie ist nach Berlin geflogen."
          ],
          [
            "aufstehen",
            "aufgestanden",
            "Ich bin früh aufgestanden."
          ],
          [
            "bleiben",
            "geblieben",
            "Wir sind zu Hause geblieben."
          ],
          [
            "sein",
            "gewesen",
            "Ich bin in Wien gewesen."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich bin gestern nach Graz gefahren.",
        "tr": "Dün Graz’a gittim."
      },
      {
        "de": "Wir sind lange geblieben.",
        "tr": "Uzun süre kaldık."
      },
      {
        "de": "Bist du schon aufgestanden?",
        "tr": "Kalktın mı artık?"
      }
    ],
    "pitfalls": [
      "“Ich habe nach Wien gefahren” ✗ → Ich bin nach Wien gefahren.",
      "Avusturya’da sitzen, stehen, liegen de sein ile kurulur (ich bin gesessen); Almanya’da haben. İkisi de duyulur."
    ]
  },
  "m02-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: meslek ve yaş söylemek",
    "explanationMd": "Meslek söylerken **artikel kullanılmaz**: **Ich bin Lehrerin.** Kadın mesleği çoğunlukla **-in** ekiyle yapılır: Lehrer → Lehrerin. Yaş için **sein** kullanılır, **haben değil**: **Ich bin 30 Jahre alt.** Meslek sorusu: **Was sind Sie von Beruf?**",
    "tables": [
      {
        "headers": [
          "Erkek",
          "Kadın",
          "Türkçesi"
        ],
        "rows": [
          [
            "der Lehrer",
            "die Lehrerin",
            "öğretmen"
          ],
          [
            "der Arzt",
            "die Ärztin",
            "doktor"
          ],
          [
            "der Student",
            "die Studentin",
            "üniversite öğrencisi"
          ],
          [
            "der Koch",
            "die Köchin",
            "aşçı"
          ],
          [
            "der Verkäufer",
            "die Verkäuferin",
            "satıcı"
          ],
          [
            "der Fahrer",
            "die Fahrerin",
            "sürücü"
          ],
          [
            "der Krankenpfleger",
            "die Krankenpflegerin",
            "hemşire / bakıcı"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich bin Lehrerin.",
        "tr": "Öğretmenim."
      },
      {
        "de": "Was sind Sie von Beruf? – Ich bin Arzt.",
        "tr": "Mesleğiniz nedir? – Doktorum."
      },
      {
        "de": "Meine Mutter ist Verkäuferin.",
        "tr": "Annem satıcı."
      }
    ],
    "pitfalls": [
      "Günlük dilde “Ich bin eine Lehrerin” değil → Ich bin Lehrerin.",
      "“Ich habe 30 Jahre” ✗ → Ich bin 30 Jahre alt."
    ]
  },
  "m06-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: fiyatı sormak ve okumak",
    "explanationMd": "**kostet** tekil, **kosten** çoğul: Was **kostet** der Käse? / Was **kosten** die Äpfel? Fiyat yazılırken virgül kullanılır: **2,50 € = zwei Euro fünfzig**. Günlük konuşmada **Cent** kelimesi genellikle düşer.",
    "tables": [
      {
        "headers": [
          "Yazılış",
          "Okunuş"
        ],
        "rows": [
          [
            "1,00 €",
            "ein Euro"
          ],
          [
            "2,50 €",
            "zwei Euro fünfzig"
          ],
          [
            "0,80 €",
            "achtzig Cent"
          ],
          [
            "3,99 €",
            "drei Euro neunundneunzig"
          ],
          [
            "12,00 €",
            "zwölf Euro"
          ],
          [
            "49,90 €",
            "neunundvierzig Euro neunzig"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Was kostet das Brot? – Das kostet zwei Euro fünfzig.",
        "tr": "Ekmek ne kadar? – İki elli."
      },
      {
        "de": "Was kosten die Tomaten? – Ein Kilo kostet drei Euro.",
        "tr": "Domatesler ne kadar? – Kilosu üç Euro."
      },
      {
        "de": "Das macht zusammen zehn Euro.",
        "tr": "Toplam on Euro."
      }
    ],
    "pitfalls": [
      "“Was kostet die Äpfel?” ✗ → Was kosten die Äpfel? (çoğul).",
      "Fiyatta nokta değil virgül: 2,50 €."
    ]
  },
  "m01-l3": {
    "type": "grammar",
    "title": "🧱 Adım adım: ülke ve şehir (aus / in)",
    "explanationMd": "**aus** (nereden) ve **in** (nerede) ülke adıyla kullanılır. **Çoğu ülkede artikel yoktur:** Ich komme aus Deutschland, aus Österreich, aus Italien. Bazı ülkelerde **artikel vardır** ve aus / in’den sonra **Dativ** olur: **aus der Türkei, in der Türkei** (die Türkei dişil → der). Şehirlerde artikel yok: aus Wien, in Graz. Sorular: **Woher kommst du?** (nereden) · **Wo wohnst du?** (nerede).",
    "tables": [
      {
        "headers": [
          "Yer",
          "aus (nereden)",
          "in (nerede)"
        ],
        "rows": [
          [
            "Deutschland",
            "aus Deutschland",
            "in Deutschland"
          ],
          [
            "Österreich",
            "aus Österreich",
            "in Österreich"
          ],
          [
            "Italien",
            "aus Italien",
            "in Italien"
          ],
          [
            "die Türkei",
            "aus der Türkei",
            "in der Türkei"
          ],
          [
            "die Schweiz",
            "aus der Schweiz",
            "in der Schweiz"
          ],
          [
            "die USA",
            "aus den USA",
            "in den USA"
          ],
          [
            "Wien (şehir)",
            "aus Wien",
            "in Wien"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich komme aus der Türkei und wohne in Wien.",
        "tr": "Türkiye’denim ve Viyana’da yaşıyorum."
      },
      {
        "de": "Woher kommst du? – Aus Italien.",
        "tr": "Nerelisin? – İtalya’dan."
      },
      {
        "de": "Wir wohnen in der Schweiz.",
        "tr": "İsviçre’de yaşıyoruz."
      }
    ],
    "pitfalls": [
      "“Ich komme aus Türkei” ✗ → aus der Türkei (artikelli ülkelerde der).",
      "“Ich wohne in der Wien” ✗ → şehirlerde artikel yok: in Wien."
    ]
  },
  "m09-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: gern, nicht gern, lieber",
    "explanationMd": "**gern** eylemi **severek** yaptığını söyler: **Ich spiele gern Fußball.** Fiil 2. sırada kalır, **gern** hemen arkasından gelir. Zıddı: **nicht gern**. Daha çok sevdiğin: **lieber**; en çok sevdiğin: **am liebsten**. Bir şeyi (isim) sevmek için ise **Ich mag + isim** kullanılır.",
    "tables": [
      {
        "headers": [
          "Kalıp",
          "Anlamı",
          "Örnek"
        ],
        "rows": [
          [
            "gern",
            "severek",
            "Ich lese gern."
          ],
          [
            "nicht gern",
            "sevmeyerek",
            "Ich koche nicht gern."
          ],
          [
            "lieber",
            "tercihen",
            "Ich schwimme lieber."
          ],
          [
            "am liebsten",
            "en çok",
            "Am liebsten tanze ich."
          ],
          [
            "Ich mag + isim",
            "… severim",
            "Ich mag Musik."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Was machst du gern? – Ich höre gern Musik.",
        "tr": "Ne yapmayı seversin? – Müzik dinlemeyi severim."
      },
      {
        "de": "Ich spiele nicht gern Karten.",
        "tr": "Kağıt oynamayı sevmem."
      },
      {
        "de": "Am Wochenende gehe ich am liebsten spazieren.",
        "tr": "Hafta sonu en çok yürüyüşe çıkmayı severim."
      }
    ],
    "pitfalls": [
      "“Ich gern spiele Fußball” ✗ → Ich spiele gern Fußball (fiil 2. sırada).",
      "“Ich gern Kaffee” ✗ → Ich trinke gern Kaffee / Ich mag Kaffee."
    ]
  },
  "m11-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: ağrıyı anlatmanın iki yolu",
    "explanationMd": "Ağrıyı iki kalıpla söylersin. **1) haben + …schmerzen** (birleşik isim): **Ich habe Kopfschmerzen.** **2) Mir tut … weh** (Dativ): **Mir tut der Kopf weh.** Burada ağrıyan yer cümlenin öznesidir, sen “bana” kısmısın (**mir**). Ağrıyan yer çoğulsa fiil **tun** olur: Mir tun die Füße weh.",
    "tables": [
      {
        "headers": [
          "Yer",
          "haben ile",
          "weh tun ile"
        ],
        "rows": [
          [
            "der Kopf",
            "Kopfschmerzen",
            "Mir tut der Kopf weh."
          ],
          [
            "der Bauch",
            "Bauchschmerzen",
            "Mir tut der Bauch weh."
          ],
          [
            "der Rücken",
            "Rückenschmerzen",
            "Mir tut der Rücken weh."
          ],
          [
            "der Hals",
            "Halsschmerzen",
            "Mir tut der Hals weh."
          ],
          [
            "der Zahn",
            "Zahnschmerzen",
            "Mir tut der Zahn weh."
          ],
          [
            "die Füße (çoğul)",
            "Fußschmerzen",
            "Mir tun die Füße weh."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich habe seit gestern Halsschmerzen.",
        "tr": "Dünden beri boğazım ağrıyor."
      },
      {
        "de": "Mir tut der Rücken weh.",
        "tr": "Sırtım ağrıyor."
      },
      {
        "de": "Wo tut es weh? – Hier, am Bauch.",
        "tr": "Nerende ağrıyor? – Burada, karnımda."
      }
    ],
    "pitfalls": [
      "“Ich tue Kopf weh” ✗ → Mir tut der Kopf weh (ağrıyan yer özne).",
      "Çoğul yer: tun (Mir tun die Füße weh), tut değil."
    ]
  },
  "m12-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: hava durumu",
    "explanationMd": "Hava anlatırken **es** kullanılır; bu “es” gerçek bir şey değildir, kalıbın parçasıdır: **Es regnet.** İki kalıp yeter: **Es + fiil** (regnet, schneit) ve **Es ist + sıfat** (kalt, warm, sonnig). Soru: **Wie ist das Wetter?** Sıcaklık: **Es hat 20 Grad.**",
    "tables": [
      {
        "headers": [
          "Kalıp",
          "Anlamı"
        ],
        "rows": [
          [
            "Es regnet.",
            "Yağmur yağıyor."
          ],
          [
            "Es schneit.",
            "Kar yağıyor."
          ],
          [
            "Es ist sonnig.",
            "Hava güneşli."
          ],
          [
            "Es ist bewölkt.",
            "Hava bulutlu."
          ],
          [
            "Es ist windig.",
            "Hava rüzgârlı."
          ],
          [
            "Es ist kalt / warm / heiß.",
            "Soğuk / ılık / sıcak."
          ],
          [
            "Es hat 20 Grad.",
            "Hava 20 derece."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Wie ist das Wetter heute? – Es ist sonnig und warm.",
        "tr": "Bugün hava nasıl? – Güneşli ve ılık."
      },
      {
        "de": "Im Winter schneit es oft.",
        "tr": "Kışın sık sık kar yağar."
      },
      {
        "de": "Morgen regnet es.",
        "tr": "Yarın yağmur yağacak."
      }
    ],
    "pitfalls": [
      "“Das ist kalt” ✗ (hava için) → Es ist kalt.",
      "Fiil hep es ile tekil: es regnet, es schneit (“es regnen” ✗)."
    ]
  },
  "m12-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: aylar, mevsimler ve im / am / um",
    "explanationMd": "Ay ve mevsim adları **eril** olduğundan **in dem = im** ile kullanılır: **im Januar, im Sommer**. Gün için **am** (am Montag), saat için **um** (um acht Uhr). Üçünü ayır: **um** saat · **am** gün · **im** ay ve mevsim.",
    "tables": [
      {
        "headers": [
          "Mevsim",
          "Aylar"
        ],
        "rows": [
          [
            "der Frühling",
            "im März, im April, im Mai"
          ],
          [
            "der Sommer",
            "im Juni, im Juli, im August"
          ],
          [
            "der Herbst",
            "im September, im Oktober, im November"
          ],
          [
            "der Winter",
            "im Dezember, im Januar, im Februar"
          ]
        ]
      },
      {
        "headers": [
          "Soru",
          "Edat",
          "Örnek"
        ],
        "rows": [
          [
            "Saat kaçta?",
            "um",
            "um acht Uhr"
          ],
          [
            "Hangi gün?",
            "am",
            "am Montag"
          ],
          [
            "Hangi ay / mevsim?",
            "im",
            "im Juli / im Sommer"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Im Sommer fahre ich ans Meer.",
        "tr": "Yazın denize giderim."
      },
      {
        "de": "Mein Geburtstag ist im März.",
        "tr": "Doğum günüm Mart’ta."
      },
      {
        "de": "Am Montag habe ich Kurs.",
        "tr": "Pazartesi kursum var."
      }
    ],
    "pitfalls": [
      "“in Juli” ✗ → im Juli.",
      "“am Sommer” ✗ → im Sommer; am yalnızca günlerle (am Montag, am Wochenende)."
    ]
  },
  "m02-l3": {
    "type": "grammar",
    "title": "🧱 Adım adım: telefon, e-posta ve adres",
    "explanationMd": "**Telefon numarası** rakam rakam okunur: 0664 123 45 67 → null sechs sechs vier, eins zwei drei, vier fünf, sechs sieben. Telefonda **2** için sık **zwo** denir (zwei ile karışmasın diye). **E-posta**da sembolleri söylersin. **Adres**te önce sokak ve numara, sonra posta kodu ve şehir gelir (Avusturya’da 4 haneli). Anlamazsan: **Können Sie das bitte wiederholen / buchstabieren?**",
    "tables": [
      {
        "headers": [
          "Sembol",
          "Almanca",
          "Örnek"
        ],
        "rows": [
          [
            "@",
            "at",
            "anna at mail Punkt at"
          ],
          [
            ".",
            "Punkt",
            "anna Punkt berger"
          ],
          [
            "-",
            "Bindestrich",
            "anna Bindestrich berger"
          ],
          [
            "_",
            "Unterstrich",
            "anna Unterstrich b"
          ]
        ]
      },
      {
        "headers": [
          "Soru",
          "Cevap kalıbı"
        ],
        "rows": [
          [
            "Wie ist Ihre Telefonnummer?",
            "Meine Nummer ist …"
          ],
          [
            "Wie ist Ihre E-Mail-Adresse?",
            "Meine E-Mail ist … at … Punkt …"
          ],
          [
            "Wie ist Ihre Adresse?",
            "Hauptstraße zwölf, 1010 Wien"
          ],
          [
            "Wie schreibt man das?",
            "G, Ü, L, B, E, N"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Meine Handynummer ist null sechs sechs vier, eins zwei drei, vier fünf, sechs sieben.",
        "tr": "Cep numaram 0664 123 45 67."
      },
      {
        "de": "Meine E-Mail ist gülben Punkt eser at mail Punkt at.",
        "tr": "E-postam gülben.eser@mail.at."
      },
      {
        "de": "Ich wohne in der Hauptstraße zwölf, 1010 Wien.",
        "tr": "Hauptstraße 12, 1010 Viyana’da oturuyorum."
      }
    ],
    "pitfalls": [
      "“@” için “et” ✗ → at (İngilizce gibi okunur).",
      "Telefon numarasını sayı olarak değil rakam rakam söyle: “bin altı yüz altmış dört” ✗."
    ]
  },
  "m05-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: restoranda sipariş ve hesap",
    "explanationMd": "Sipariş için üç kalıp yeter: **Ich nehme …** (… alıyorum), **Ich möchte …** (… istiyorum), **Ich hätte gern …** (… rica ederim, en kibar). **hätte gern** bir kalıp olarak öğrenilir. Hesap için **Die Rechnung, bitte.** Garson **Zusammen oder getrennt?** (birlikte mi, ayrı mı) diye sorabilir. Bahşiş: hesabı yuvarlarken **Stimmt so.** dersin (üstü kalsın).",
    "tables": [
      {
        "headers": [
          "Durum",
          "Kalıp"
        ],
        "rows": [
          [
            "Sipariş",
            "Ich nehme die Suppe. · Ich möchte einen Kaffee. · Ich hätte gern ein Wasser."
          ],
          [
            "Soru",
            "Was empfehlen Sie? · Haben Sie …? · Was ist das?"
          ],
          [
            "Hesap",
            "Die Rechnung, bitte. · Zusammen oder getrennt?"
          ],
          [
            "Bahşiş",
            "Stimmt so. · Das macht 12 Euro."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich hätte gern einen Tee und ein Stück Kuchen.",
        "tr": "Bir çay ve bir dilim pasta rica ediyorum."
      },
      {
        "de": "Zahlen, bitte! – Zusammen oder getrennt?",
        "tr": "Hesap lütfen! – Birlikte mi, ayrı mı?"
      },
      {
        "de": "Das macht zwölf Euro. – Stimmt so.",
        "tr": "Toplam on iki Euro. – Üstü kalsın."
      }
    ],
    "pitfalls": [
      "“Ich will einen Kaffee” ✗ (çok sert) → Ich möchte / Ich hätte gern einen Kaffee.",
      "“Ich möchte ein Kaffee” ✗ → einen Kaffee (der Kaffee eril, Akkusativ)."
    ]
  },
  "m05-l3": {
    "type": "grammar",
    "title": "🧱 Adım adım: beğeni ve öğünler",
    "explanationMd": "Yemeğin tadı için **schmecken** kullanılır ve **Dativ** ister: **Das schmeckt mir gut.** Yemek özne, sen “bana” kısmısın. Öğünler **nötr**dür; “…de, …için” **zum** (zu + dem) ile söylenir: **zum Frühstück**. Sevip sevmediğini **gern / nicht gern** ve **Ich mag …** ile de anlatabilirsin.",
    "tables": [
      {
        "headers": [
          "Öğün",
          "Almanca",
          "Örnek"
        ],
        "rows": [
          [
            "kahvaltı",
            "das Frühstück",
            "Zum Frühstück esse ich Brot."
          ],
          [
            "öğle yemeği",
            "das Mittagessen",
            "Zum Mittagessen gibt es Suppe."
          ],
          [
            "akşam yemeği",
            "das Abendessen",
            "Zum Abendessen koche ich."
          ]
        ]
      },
      {
        "headers": [
          "Kalıp",
          "Anlamı"
        ],
        "rows": [
          [
            "Das schmeckt mir gut.",
            "Bu bana lezzetli geliyor."
          ],
          [
            "Das schmeckt mir nicht.",
            "Bunu beğenmedim (tadı)."
          ],
          [
            "Das schmeckt lecker!",
            "Çok lezzetli!"
          ],
          [
            "Ich mag Fisch (nicht).",
            "Balığı severim (sevmem)."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Wie schmeckt dir die Suppe? – Sie schmeckt mir sehr gut.",
        "tr": "Çorba nasıl? – Çok lezzetli."
      },
      {
        "de": "Zum Frühstück trinke ich Tee.",
        "tr": "Kahvaltıda çay içerim."
      },
      {
        "de": "Fisch schmeckt mir nicht.",
        "tr": "Balık hoşuma gitmiyor."
      }
    ],
    "pitfalls": [
      "“Ich schmecke die Suppe” ✗ → Die Suppe schmeckt mir (yemek özne).",
      "“im Frühstück” ✗ → zum Frühstück (öğünle zum)."
    ]
  },
  "m06-l2": {
    "type": "grammar",
    "title": "🧱 Adım adım: miktar ve ödeme",
    "explanationMd": "Miktar söylerken **birim + isim**, araya **von** gerekmez: **ein Kilo Äpfel**. **Kilo, Gramm, Liter, Pfund** sayıdan sonra **tekil kalır** (zwei Kilo). **Dişil** birimler çoğul olur (zwei Flaschen, drei Packungen). Ödeme: **Ich zahle bar.** / **mit Karte.** Soru: **Kann ich mit Karte zahlen?**",
    "tables": [
      {
        "headers": [
          "Birim",
          "Örnek"
        ],
        "rows": [
          [
            "ein Kilo / ein Pfund",
            "ein Kilo Äpfel · ein Pfund Käse"
          ],
          [
            "hundert Gramm",
            "hundert Gramm Schinken"
          ],
          [
            "ein Liter",
            "ein Liter Milch"
          ],
          [
            "eine Flasche",
            "zwei Flaschen Wasser"
          ],
          [
            "eine Packung",
            "drei Packungen Nudeln"
          ],
          [
            "ein Stück",
            "ein Stück Kuchen"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Ich möchte ein Kilo Tomaten und zwei Flaschen Wasser.",
        "tr": "Bir kilo domates ve iki şişe su istiyorum."
      },
      {
        "de": "Kann ich mit Karte zahlen? – Nein, nur bar.",
        "tr": "Kartla ödeyebilir miyim? – Hayır, sadece nakit."
      },
      {
        "de": "Hundert Gramm Käse, bitte.",
        "tr": "Yüz gram peynir, lütfen."
      }
    ],
    "pitfalls": [
      "“zwei Kilos” ✗ → zwei Kilo (Kilo tekil).",
      "“zwei Flasche” ✗ → zwei Flaschen (dişil birim çoğul)."
    ]
  },
  "m06-l3": {
    "type": "grammar",
    "title": "🧱 Adım adım: giysi almak (beden, uyum, deneme)",
    "explanationMd": "**passen** (uymak) ve **stehen** (yakışmak) **Dativ** ister: **Die Hose passt mir.** · **Das Hemd steht dir gut.** Beden: **Welche Größe haben Sie?** – **Ich habe Größe 38.** Denemek için ayrılabilen fiil **anprobieren**: **Kann ich das anprobieren?** · Ich probiere die Hose **an**.",
    "tables": [
      {
        "headers": [
          "Almanca",
          "Anlamı"
        ],
        "rows": [
          [
            "zu groß",
            "çok büyük"
          ],
          [
            "zu klein",
            "çok küçük"
          ],
          [
            "zu eng",
            "çok dar"
          ],
          [
            "zu weit",
            "çok bol"
          ],
          [
            "Das passt mir.",
            "Bana uyuyor."
          ],
          [
            "Das steht mir gut.",
            "Bana yakışıyor."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Haben Sie das in Größe 40?",
        "tr": "Bunun 40 bedeni var mı?"
      },
      {
        "de": "Kann ich die Jacke anprobieren?",
        "tr": "Ceketi deneyebilir miyim?"
      },
      {
        "de": "Die Hose ist zu eng, aber der Pullover passt mir.",
        "tr": "Pantolon çok dar ama kazak bana uyuyor."
      }
    ],
    "pitfalls": [
      "“Das passt mich” ✗ → Das passt mir (Dativ).",
      "“Ich anprobiere” ✗ → Ich probiere die Hose an (ön ek sona)."
    ]
  },
  "m07-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: es gibt ve haben",
    "explanationMd": "Bir yerde **neyin bulunduğunu** söylemek için **es gibt + Akkusativ** kullanılır: **In der Wohnung gibt es einen Balkon.** **gibt** çoğulda da değişmez. **haben** ise sahiplik bildirir: **Die Wohnung hat einen Balkon.** İkisi de Akkusativ ister: eril isimde **einen**.",
    "tables": [
      {
        "headers": [
          "Nesne",
          "es gibt …"
        ],
        "rows": [
          [
            "der Balkon",
            "Es gibt einen Balkon."
          ],
          [
            "die Küche",
            "Es gibt eine Küche."
          ],
          [
            "das Bad",
            "Es gibt ein Bad."
          ],
          [
            "die Zimmer (çoğul)",
            "Es gibt drei Zimmer."
          ],
          [
            "kein + isim",
            "Es gibt keinen Aufzug."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "In der Wohnung gibt es zwei Zimmer und eine Küche.",
        "tr": "Dairede iki oda ve bir mutfak var."
      },
      {
        "de": "Gibt es hier einen Supermarkt?",
        "tr": "Burada bir market var mı?"
      },
      {
        "de": "Es gibt keinen Balkon.",
        "tr": "Balkon yok."
      }
    ],
    "pitfalls": [
      "“Es gibt ein Balkon” ✗ → einen Balkon (Akkusativ).",
      "“Es geben zwei Zimmer” ✗ → es gibt zwei Zimmer (gibt hep tekil)."
    ]
  },
  "m11-l1": {
    "type": "grammar",
    "title": "🧱 Adım adım: vücut bölümleri ve çoğulları",
    "explanationMd": "Vücut bölümlerini **artikel + çoğul** biçimiyle öğren; çoğulları düzensizdir. Ağrıdan söz ederken çoğul sık gelir: **die Füße**. Sahiplik için **mein / dein**: **mein Kopf, meine Hand** (iyelik kuralı geçerli).",
    "tables": [
      {
        "headers": [
          "Tekil",
          "Çoğul",
          "Anlamı"
        ],
        "rows": [
          [
            "der Kopf",
            "die Köpfe",
            "baş"
          ],
          [
            "die Hand",
            "die Hände",
            "el"
          ],
          [
            "der Fuß",
            "die Füße",
            "ayak"
          ],
          [
            "das Auge",
            "die Augen",
            "göz"
          ],
          [
            "das Ohr",
            "die Ohren",
            "kulak"
          ],
          [
            "der Arm",
            "die Arme",
            "kol"
          ],
          [
            "das Bein",
            "die Beine",
            "bacak"
          ],
          [
            "der Finger",
            "die Finger",
            "parmak"
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Meine Hände sind kalt.",
        "tr": "Ellerim soğuk."
      },
      {
        "de": "Er hat große Füße.",
        "tr": "Büyük ayakları var."
      },
      {
        "de": "Ich sehe mit den Augen und höre mit den Ohren.",
        "tr": "Gözlerimle görür, kulaklarımla duyarım."
      }
    ],
    "pitfalls": [
      "“die Hand” çoğulda “die Hände”dir; “die Hands” ✗.",
      "Ağrıyan yer çoğulsa fiil tun: Mir tun die Füße weh."
    ]
  },
  "m11-l3": {
    "type": "grammar",
    "title": "🧱 Adım adım: doktorda konuşma",
    "explanationMd": "Doktora **Sie** ile konuşursun. Doktor soruları kalıptır: **Wo tut es weh?** · **Seit wann haben Sie das?** (cevap: **seit zwei Tagen**) · **Haben Sie Fieber?** Talimatlar emir kipidir: **Nehmen Sie die Tabletten dreimal täglich.** Kendi cümlen: **Ich habe Fieber und Husten.** · **Ich brauche ein Rezept.**",
    "tables": [
      {
        "headers": [
          "Durum",
          "Kalıp"
        ],
        "rows": [
          [
            "Randevu",
            "Ich möchte einen Termin. · Haben Sie heute noch einen Termin frei?"
          ],
          [
            "Belirti",
            "Ich habe Fieber und Husten. · Ich fühle mich schlecht."
          ],
          [
            "Doktor sorar",
            "Wo tut es weh? · Seit wann haben Sie das? · Haben Sie Fieber?"
          ],
          [
            "Tedavi",
            "Nehmen Sie die Tabletten dreimal täglich. · Bleiben Sie im Bett."
          ],
          [
            "Reçete",
            "Ich brauche ein Rezept."
          ]
        ]
      }
    ],
    "examples": [
      {
        "de": "Seit wann haben Sie Husten? – Seit drei Tagen.",
        "tr": "Öksürüğünüz ne zamandır var? – Üç gündür."
      },
      {
        "de": "Ich möchte einen Termin für morgen.",
        "tr": "Yarın için randevu istiyorum."
      },
      {
        "de": "Nehmen Sie die Tabletten nach dem Essen.",
        "tr": "Hapları yemekten sonra alın."
      }
    ],
    "pitfalls": [
      "“Seit wann” cevabı seit + Dativ: seit drei Tagen (Tage → Tagen).",
      "Doktora “du” ✗ → Sie: Haben Sie Fieber?"
    ]
  }
};
