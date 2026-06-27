// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m04: Module = {
  "id": "c1m04",
  "order": 4,
  "title": "Akademik Okuma ve Metin Analizi",
  "titleDe": "Lesen & Textanalyse",
  "goal": "Uzun metinlerde ana fikir, yazar tavrı, argüman akışı ve ima edilen anlamı çözmek.",
  "icon": "BookOpen",
  "lessons": [
    {
      "id": "c1m04-l1",
      "order": 1,
      "title": "Skimming, Scanning ve Ana Fikir",
      "canDo": "Metni önce genel yapı, sonra detay için okuyabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "die Kernaussage",
              "tr": "ana ifade",
              "article": "die",
              "example": {
                "de": "Die Kernaussage des Textes ist klar.",
                "tr": "ana ifade"
              }
            },
            {
              "de": "überfliegen",
              "tr": "gözden geçirmek",
              "example": {
                "de": "Ich überfliege zuerst die Überschriften.",
                "tr": "gözden geçirmek"
              }
            },
            {
              "de": "gezielt suchen",
              "tr": "hedefli aramak",
              "example": {
                "de": "Ich suche gezielt nach Zahlen und Namen.",
                "tr": "hedefli aramak"
              }
            },
            {
              "de": "Abschnitt",
              "tr": "paragraf/bölüm",
              "example": {
                "de": "Der zweite Abschnitt enthält ein Gegenargument.",
                "tr": "paragraf/bölüm"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Skimming = metni hızlıca genel fikir için okumak. Scanning = belirli bilgi aramak. C1'de her kelimeyi çevirmek zaman kaybıdır. Önce başlık, giriş, sonuç ve bağlaçlar okunur.",
          "examples": [],
          "pitfalls": [
            "Bilinmeyen her kelimede durmak.",
            "Detay sorusunu ana fikir sanmak.",
            "Paragraf işlevini görmeden cümle çevirmek."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Skimming, Scanning ve Ana Fikir ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
          "questions": [
            {
              "q": "Metne göre bu beceri C1'de neden önemlidir?",
              "a": "Çünkü tek tek cümlelerden ziyade düşünceyi mantıklı ve uygun biçimde bağlamayı sağlar."
            },
            {
              "q": "Örnekler nasıl kullanılmalıdır?",
              "a": "Ana ifadeyle bağlantılı ve açıklanmış şekilde kullanılmalıdır."
            }
          ]
        },
        {
          "type": "speaking",
          "prompt": "90 saniye konuş: \"Skimming, Scanning ve Ana Fikir neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Die Kernaussage des Textes ist klar.",
            "Ich überfliege zuerst die Überschriften.",
            "Ich suche gezielt nach Zahlen und Namen.",
            "Der zweite Abschnitt enthält ein Gegenargument."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "ana ifade",
              "back": "die Kernaussage"
            },
            {
              "front": "gözden geçirmek",
              "back": "überfliegen"
            },
            {
              "front": "hedefli aramak",
              "back": "gezielt suchen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: die Kernaussage",
              "back": "ana ifade"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Die Kernaussage des Textes ist klar.",
              "back": "Anlam bağlama göre çevrilir."
            },
            {
              "front": "✍️ Aşağıdaki fikri C1 seviyesine çıkar: Das ist gut.",
              "back": "Dieser Ansatz erscheint grundsätzlich sinnvoll, sofern er konsequent umgesetzt wird."
            },
            {
              "front": "✍️ Bir karşı argüman girişi yaz.",
              "back": "Dem lässt sich entgegenhalten, dass ..."
            },
            {
              "front": "✍️ Bir sonuç cümlesi yaz.",
              "back": "Zusammenfassend lässt sich sagen, dass ..."
            },
            {
              "front": "✍️ Bu Lektion konusuyla ilgili 1 Almanca örnek cümle üret.",
              "back": "Öğrenci cevabı. Kontrol: doğru bağlaç, doğru fiil sırası, net anlam."
            },
            {
              "front": "✍️ Aşırı kesin ifadeyi yumuşat: Das ist immer falsch.",
              "back": "Das ist nicht in jedem Fall angemessen / Das kann unter bestimmten Umständen problematisch sein."
            },
            {
              "front": "✍️ Bir paragraf geçişi yaz.",
              "back": "Darüber hinaus sollte berücksichtigt werden, dass ..."
            }
          ]
        },
        {
          "type": "culture",
          "title": "C1",
          "bodyMd": "Avusturya bağlamında bu beceri özellikle üniversite, resmi kurumlar ve profesyonel yazışmalarda önemlidir. Dil ne kadar düzgün olursa olsun, ton ve bağlam uygun değilse ifade zayıf görünür.",
          "austria": true
        },
        {
          "type": "task",
          "instruction": "Skimming, Scanning ve Ana Fikir konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m04-l2",
      "order": 2,
      "title": "Yazar Tavrı ve Değerlendirme Dili",
      "canDo": "Metindeki tutumu, eleştiriyi ve mesafeli dili anlayabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "kritisch gegenüber + Dat.",
              "tr": "... karşı eleştirel",
              "example": {
                "de": "Der Autor steht der Reform kritisch gegenüber.",
                "tr": "... karşı eleştirel"
              }
            },
            {
              "de": "befürworten",
              "tr": "desteklemek",
              "example": {
                "de": "Die Autorin befürwortet strengere Regeln.",
                "tr": "desteklemek"
              }
            },
            {
              "de": "infrage stellen",
              "tr": "sorgulamak",
              "example": {
                "de": "Der Text stellt diese Annahme infrage.",
                "tr": "sorgulamak"
              }
            },
            {
              "de": "ambivalent",
              "tr": "ikircikli/çift yönlü",
              "example": {
                "de": "Die Haltung bleibt ambivalent.",
                "tr": "ikircikli/çift yönlü"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Yazar her zaman \"Ich finde\" demez. Tavır; sıfat, bağlaç ve seçilen fiillerden anlaşılır: *problematisch, fraglich, überzeugend, bedenklich, begrüßenswert*.",
          "examples": [],
          "pitfalls": [
            "Metni kendi fikrinle karıştırmak.",
            "Olumsuz sıfatları kaçırmak.",
            "*jedoch/allerdings* sonrası gelen dönüşü önemsememek."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Yazar Tavrı ve Değerlendirme Dili ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
          "questions": [
            {
              "q": "Metne göre bu beceri C1'de neden önemlidir?",
              "a": "Çünkü tek tek cümlelerden ziyade düşünceyi mantıklı ve uygun biçimde bağlamayı sağlar."
            },
            {
              "q": "Örnekler nasıl kullanılmalıdır?",
              "a": "Ana ifadeyle bağlantılı ve açıklanmış şekilde kullanılmalıdır."
            }
          ]
        },
        {
          "type": "speaking",
          "prompt": "90 saniye konuş: \"Yazar Tavrı ve Değerlendirme Dili neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Der Autor steht der Reform kritisch gegenüber.",
            "Die Autorin befürwortet strengere Regeln.",
            "Der Text stellt diese Annahme infrage.",
            "Die Haltung bleibt ambivalent."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "... karşı eleştirel",
              "back": "kritisch gegenüber + Dat."
            },
            {
              "front": "desteklemek",
              "back": "befürworten"
            },
            {
              "front": "sorgulamak",
              "back": "infrage stellen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: kritisch gegenüber + Dat.",
              "back": "... karşı eleştirel"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Der Autor steht der Reform kritisch gegenüber.",
              "back": "Anlam bağlama göre çevrilir."
            },
            {
              "front": "✍️ Aşağıdaki fikri C1 seviyesine çıkar: Das ist gut.",
              "back": "Dieser Ansatz erscheint grundsätzlich sinnvoll, sofern er konsequent umgesetzt wird."
            },
            {
              "front": "✍️ Bir karşı argüman girişi yaz.",
              "back": "Dem lässt sich entgegenhalten, dass ..."
            },
            {
              "front": "✍️ Bir sonuç cümlesi yaz.",
              "back": "Zusammenfassend lässt sich sagen, dass ..."
            },
            {
              "front": "✍️ Bu Lektion konusuyla ilgili 1 Almanca örnek cümle üret.",
              "back": "Öğrenci cevabı. Kontrol: doğru bağlaç, doğru fiil sırası, net anlam."
            },
            {
              "front": "✍️ Aşırı kesin ifadeyi yumuşat: Das ist immer falsch.",
              "back": "Das ist nicht in jedem Fall angemessen / Das kann unter bestimmten Umständen problematisch sein."
            },
            {
              "front": "✍️ Bir paragraf geçişi yaz.",
              "back": "Darüber hinaus sollte berücksichtigt werden, dass ..."
            }
          ]
        },
        {
          "type": "culture",
          "title": "C1",
          "bodyMd": "Avusturya bağlamında bu beceri özellikle üniversite, resmi kurumlar ve profesyonel yazışmalarda önemlidir. Dil ne kadar düzgün olursa olsun, ton ve bağlam uygun değilse ifade zayıf görünür.",
          "austria": true
        },
        {
          "type": "task",
          "instruction": "Yazar Tavrı ve Değerlendirme Dili konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m04-l3",
      "order": 3,
      "title": "Metin Haritası Çıkarma",
      "canDo": "Uzun akademik metni tez, gerekçe, örnek, karşı fikir şeklinde haritalayabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "These",
              "tr": "tez",
              "example": {
                "de": "Die These steht meist am Anfang.",
                "tr": "tez"
              }
            },
            {
              "de": "Beleg",
              "tr": "kanıt",
              "example": {
                "de": "Der Autor liefert mehrere Belege.",
                "tr": "kanıt"
              }
            },
            {
              "de": "Einwand",
              "tr": "itiraz",
              "example": {
                "de": "Ein möglicher Einwand wird später genannt.",
                "tr": "itiraz"
              }
            },
            {
              "de": "Schlussfolgerung",
              "tr": "çıkarım",
              "example": {
                "de": "Die Schlussfolgerung ist nachvollziehbar.",
                "tr": "çıkarım"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Metin haritası şu sorularla çıkarılır: Yazar ne iddia ediyor? Hangi gerekçeyi veriyor? Hangi örneği kullanıyor? Karşı görüş var mı? Sonuç ne?",
          "examples": [],
          "pitfalls": [
            "Özet yerine metni yeniden yazmak.",
            "Örnekle ana fikri karıştırmak.",
            "Yazarın sonucunu kendi sonucuyla değiştirmek."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Metin Haritası Çıkarma ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
          "questions": [
            {
              "q": "Metne göre bu beceri C1'de neden önemlidir?",
              "a": "Çünkü tek tek cümlelerden ziyade düşünceyi mantıklı ve uygun biçimde bağlamayı sağlar."
            },
            {
              "q": "Örnekler nasıl kullanılmalıdır?",
              "a": "Ana ifadeyle bağlantılı ve açıklanmış şekilde kullanılmalıdır."
            }
          ]
        },
        {
          "type": "speaking",
          "prompt": "90 saniye konuş: \"Metin Haritası Çıkarma neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Die These steht meist am Anfang.",
            "Der Autor liefert mehrere Belege.",
            "Ein möglicher Einwand wird später genannt.",
            "Die Schlussfolgerung ist nachvollziehbar."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "tez",
              "back": "These"
            },
            {
              "front": "kanıt",
              "back": "Beleg"
            },
            {
              "front": "itiraz",
              "back": "Einwand"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: These",
              "back": "tez"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Die These steht meist am Anfang.",
              "back": "Anlam bağlama göre çevrilir."
            },
            {
              "front": "✍️ Aşağıdaki fikri C1 seviyesine çıkar: Das ist gut.",
              "back": "Dieser Ansatz erscheint grundsätzlich sinnvoll, sofern er konsequent umgesetzt wird."
            },
            {
              "front": "✍️ Bir karşı argüman girişi yaz.",
              "back": "Dem lässt sich entgegenhalten, dass ..."
            },
            {
              "front": "✍️ Bir sonuç cümlesi yaz.",
              "back": "Zusammenfassend lässt sich sagen, dass ..."
            },
            {
              "front": "✍️ Bu Lektion konusuyla ilgili 1 Almanca örnek cümle üret.",
              "back": "Öğrenci cevabı. Kontrol: doğru bağlaç, doğru fiil sırası, net anlam."
            },
            {
              "front": "✍️ Aşırı kesin ifadeyi yumuşat: Das ist immer falsch.",
              "back": "Das ist nicht in jedem Fall angemessen / Das kann unter bestimmten Umständen problematisch sein."
            },
            {
              "front": "✍️ Bir paragraf geçişi yaz.",
              "back": "Darüber hinaus sollte berücksichtigt werden, dass ..."
            }
          ]
        },
        {
          "type": "culture",
          "title": "C1",
          "bodyMd": "Avusturya bağlamında bu beceri özellikle üniversite, resmi kurumlar ve profesyonel yazışmalarda önemlidir. Dil ne kadar düzgün olursa olsun, ton ve bağlam uygun değilse ifade zayıf görünür.",
          "austria": true
        },
        {
          "type": "task",
          "instruction": "Metin Haritası Çıkarma konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m04-test",
    "title": "Akademik Okuma ve Metin Analizi — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**die Kernaussage** — Türkçe karşılığı nedir?",
        "options": [
          "kanıt",
          "paragraf/bölüm",
          "ana ifade",
          "... karşı eleştirel"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**überfliegen** — Türkçe karşılığı nedir?",
        "options": [
          "... karşı eleştirel",
          "kanıt",
          "gözden geçirmek",
          "hedefli aramak"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**gezielt suchen** — Türkçe karşılığı nedir?",
        "options": [
          "desteklemek",
          "... karşı eleştirel",
          "hedefli aramak",
          "kanıt"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**Abschnitt** — Türkçe karşılığı nedir?",
        "options": [
          "hedefli aramak",
          "tez",
          "desteklemek",
          "paragraf/bölüm"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**kritisch gegenüber + Dat.** — Türkçe karşılığı nedir?",
        "options": [
          "gözden geçirmek",
          "... karşı eleştirel",
          "kanıt",
          "tez"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**befürworten** — Türkçe karşılığı nedir?",
        "options": [
          "desteklemek",
          "gözden geçirmek",
          "ana ifade",
          "çıkarım"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**infrage stellen** — Türkçe karşılığı nedir?",
        "options": [
          "tez",
          "paragraf/bölüm",
          "sorgulamak",
          "hedefli aramak"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**ambivalent** — Türkçe karşılığı nedir?",
        "options": [
          "... karşı eleştirel",
          "kanıt",
          "ikircikli/çift yönlü",
          "tez"
        ],
        "correctIndex": 2
      }
    ],
    "passScore": 60
  }
};
