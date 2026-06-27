// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m05: Module = {
  "id": "c1m05",
  "order": 5,
  "title": "Dinleme: Ders, Tartışma ve Röportaj Anlama",
  "titleDe": "Hören auf C1",
  "goal": "Uzun konuşmalarda yapı, vurgu, ima ve konuşmacı tutumunu anlayabilmek.",
  "icon": "Headphones",
  "lessons": [
    {
      "id": "c1m05-l1",
      "order": 1,
      "title": "Akademik Ders Dinleme",
      "canDo": "Bir ders kaydında ana tez, örnek ve geçişleri not alabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "zunächst",
              "tr": "öncelikle",
              "example": {
                "de": "Zunächst wird der Begriff definiert.",
                "tr": "öncelikle"
              }
            },
            {
              "de": "im weiteren Verlauf",
              "tr": "ilerleyen kısımda",
              "example": {
                "de": "Im weiteren Verlauf werden Beispiele genannt.",
                "tr": "ilerleyen kısımda"
              }
            },
            {
              "de": "hervorheben",
              "tr": "vurgulamak",
              "example": {
                "de": "Der Dozent hebt die Kosten hervor.",
                "tr": "vurgulamak"
              }
            },
            {
              "de": "zusammenfassend",
              "tr": "özetle",
              "example": {
                "de": "Zusammenfassend nennt sie drei Punkte.",
                "tr": "özetle"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Dinlerken her kelimeyi değil, sinyal kelimelerini yakala: *erstens, außerdem, jedoch, daraus folgt, zusammenfassend*. Notlar kısa olmalı: anahtar kelime + ok işareti + sonuç.",
          "examples": [],
          "pitfalls": [
            "Her cümleyi yazmaya çalışmak.",
            "Örnekleri ana fikir sanmak.",
            "Vurgu kelimelerini kaçırmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Akademik Ders Dinleme ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Akademik Ders Dinleme neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Zunächst wird der Begriff definiert.",
            "Im weiteren Verlauf werden Beispiele genannt.",
            "Der Dozent hebt die Kosten hervor.",
            "Zusammenfassend nennt sie drei Punkte."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "öncelikle",
              "back": "zunächst"
            },
            {
              "front": "ilerleyen kısımda",
              "back": "im weiteren Verlauf"
            },
            {
              "front": "vurgulamak",
              "back": "hervorheben"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: zunächst",
              "back": "öncelikle"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Zunächst wird der Begriff definiert.",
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
          "instruction": "Akademik Ders Dinleme konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m05-l2",
      "order": 2,
      "title": "Tartışma ve Görüş Ayrılığı Dinleme",
      "canDo": "Birden fazla konuşmacının pozisyonunu ayırabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "zustimmen",
              "tr": "katılmak",
              "example": {
                "de": "Er stimmt der Expertin teilweise zu.",
                "tr": "katılmak"
              }
            },
            {
              "de": "widersprechen",
              "tr": "itiraz etmek",
              "example": {
                "de": "Sie widerspricht dem Moderator.",
                "tr": "itiraz etmek"
              }
            },
            {
              "de": "einräumen",
              "tr": "kabul etmek",
              "example": {
                "de": "Er räumt ein, dass es Risiken gibt.",
                "tr": "kabul etmek"
              }
            },
            {
              "de": "relativieren",
              "tr": "yumuşatmak",
              "example": {
                "de": "Sie relativiert ihre frühere Aussage.",
                "tr": "yumuşatmak"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1 dinlemede konuşmacı bazen doğrudan karşı çıkmaz: *Das mag stimmen, allerdings ...* Bu kalıp \"kısmi kabul + itiraz\" demektir.",
          "examples": [],
          "pitfalls": [
            "Sadece \"ja/nein\" aramak.",
            "Kısmi katılımı tam katılım sanmak.",
            "Tonlamayı dikkate almamak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Tartışma ve Görüş Ayrılığı Dinleme ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Tartışma ve Görüş Ayrılığı Dinleme neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Er stimmt der Expertin teilweise zu.",
            "Sie widerspricht dem Moderator.",
            "Er räumt ein, dass es Risiken gibt.",
            "Sie relativiert ihre frühere Aussage."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "katılmak",
              "back": "zustimmen"
            },
            {
              "front": "itiraz etmek",
              "back": "widersprechen"
            },
            {
              "front": "kabul etmek",
              "back": "einräumen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: zustimmen",
              "back": "katılmak"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Er stimmt der Expertin teilweise zu.",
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
          "instruction": "Tartışma ve Görüş Ayrılığı Dinleme konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m05-l3",
      "order": 3,
      "title": "Not Alma ve Cevap Üretme",
      "canDo": "Dinledikten sonra yapılandırılmış cevap verebilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "Stichpunkte",
              "tr": "madde notlar",
              "example": {
                "de": "Ich notiere nur Stichpunkte.",
                "tr": "madde notlar"
              }
            },
            {
              "de": "Kernaussage",
              "tr": "ana mesaj",
              "example": {
                "de": "Die Kernaussage lautet ...",
                "tr": "ana mesaj"
              }
            },
            {
              "de": "Beispiel hierfür",
              "tr": "buna örnek",
              "example": {
                "de": "Ein Beispiel hierfür ist ...",
                "tr": "buna örnek"
              }
            },
            {
              "de": "daraus folgt",
              "tr": "buradan çıkar",
              "example": {
                "de": "Daraus folgt, dass ...",
                "tr": "buradan çıkar"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Not alma şablonu: Konu → 3 ana nokta → örnek → sonuç. Sınavda cevap yazarken tam cümle kur: *Die Sprecherin betont, dass ...*",
          "examples": [],
          "pitfalls": [
            "Notu Türkçe alıp Almancaya çevirmeye zaman harcamak.",
            "Kişi zamirlerini karıştırmak.",
            "Notu cevap yerine aynen bırakmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Not Alma ve Cevap Üretme ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Not Alma ve Cevap Üretme neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Ich notiere nur Stichpunkte.",
            "Die Kernaussage lautet ...",
            "Ein Beispiel hierfür ist ...",
            "Daraus folgt, dass ..."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "madde notlar",
              "back": "Stichpunkte"
            },
            {
              "front": "ana mesaj",
              "back": "Kernaussage"
            },
            {
              "front": "buna örnek",
              "back": "Beispiel hierfür"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: Stichpunkte",
              "back": "madde notlar"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Ich notiere nur Stichpunkte.",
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
          "instruction": "Not Alma ve Cevap Üretme konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m05-test",
    "title": "Dinleme: Ders, Tartışma ve Röportaj Anlama — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**zunächst** — Türkçe karşılığı nedir?",
        "options": [
          "ana mesaj",
          "özetle",
          "öncelikle",
          "ilerleyen kısımda"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**im weiteren Verlauf** — Türkçe karşılığı nedir?",
        "options": [
          "ana mesaj",
          "vurgulamak",
          "buradan çıkar",
          "ilerleyen kısımda"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**hervorheben** — Türkçe karşılığı nedir?",
        "options": [
          "buna örnek",
          "kabul etmek",
          "vurgulamak",
          "madde notlar"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**zusammenfassend** — Türkçe karşılığı nedir?",
        "options": [
          "buna örnek",
          "özetle",
          "kabul etmek",
          "madde notlar"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**zustimmen** — Türkçe karşılığı nedir?",
        "options": [
          "öncelikle",
          "yumuşatmak",
          "katılmak",
          "buna örnek"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**widersprechen** — Türkçe karşılığı nedir?",
        "options": [
          "buna örnek",
          "itiraz etmek",
          "buradan çıkar",
          "madde notlar"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**einräumen** — Türkçe karşılığı nedir?",
        "options": [
          "madde notlar",
          "öncelikle",
          "kabul etmek",
          "vurgulamak"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**relativieren** — Türkçe karşılığı nedir?",
        "options": [
          "ana mesaj",
          "öncelikle",
          "katılmak",
          "yumuşatmak"
        ],
        "correctIndex": 3
      }
    ],
    "passScore": 60
  }
};
