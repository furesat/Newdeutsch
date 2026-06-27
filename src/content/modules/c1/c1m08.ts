// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m08: Module = {
  "id": "c1m08",
  "order": 8,
  "title": "Redemittel ve Bağlaç Sistemi",
  "titleDe": "Diskursmarker & Kohärenz",
  "goal": "Metni ve konuşmayı bağlaçlarla mantıklı, akıcı ve C1 düzeyinde kurmak.",
  "icon": "Link",
  "lessons": [
    {
      "id": "c1m08-l1",
      "order": 1,
      "title": "Yapı Kurucu Redemittel",
      "canDo": "Giriş, geçiş ve sonuç kalıplarıyla metni taşıyabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "im Folgenden",
              "tr": "aşağıda / bundan sonra",
              "example": {
                "de": "Im Folgenden wird gezeigt, dass ...",
                "tr": "aşağıda / bundan sonra"
              }
            },
            {
              "de": "darüber hinaus",
              "tr": "bunun ötesinde",
              "example": {
                "de": "Darüber hinaus spielt die Finanzierung eine Rolle.",
                "tr": "bunun ötesinde"
              }
            },
            {
              "de": "im Gegensatz dazu",
              "tr": "buna karşılık",
              "example": {
                "de": "Im Gegensatz dazu steht die zweite Position.",
                "tr": "buna karşılık"
              }
            },
            {
              "de": "abschließend",
              "tr": "sonuç olarak",
              "example": {
                "de": "Abschließend lässt sich festhalten, dass ...",
                "tr": "sonuç olarak"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1 metin okurun elinden tutar. Bağlaçlar sadece süs değil, düşünce yönlendirmesidir.",
          "examples": [],
          "pitfalls": [
            "Bağlaçsız paragraf yazmak.",
            "Her cümleye *Außerdem* ile başlamak.",
            "Sonuç kalıbını girişte kullanmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Yapı Kurucu Redemittel ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Yapı Kurucu Redemittel neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Im Folgenden wird gezeigt, dass ...",
            "Darüber hinaus spielt die Finanzierung eine Rolle.",
            "Im Gegensatz dazu steht die zweite Position.",
            "Abschließend lässt sich festhalten, dass ..."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "aşağıda / bundan sonra",
              "back": "im Folgenden"
            },
            {
              "front": "bunun ötesinde",
              "back": "darüber hinaus"
            },
            {
              "front": "buna karşılık",
              "back": "im Gegensatz dazu"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: im Folgenden",
              "back": "aşağıda / bundan sonra"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Im Folgenden wird gezeigt, dass ...",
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
          "instruction": "Yapı Kurucu Redemittel konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m08-l2",
      "order": 2,
      "title": "Sebep, Sonuç, Amaç ve Koşul",
      "canDo": "Fikirler arası ilişkiyi açık kurabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "aufgrund + Gen.",
              "tr": "nedeniyle",
              "example": {
                "de": "Aufgrund der hohen Kosten ...",
                "tr": "nedeniyle"
              }
            },
            {
              "de": "infolgedessen",
              "tr": "bunun sonucunda",
              "example": {
                "de": "Infolgedessen steigen die Preise.",
                "tr": "bunun sonucunda"
              }
            },
            {
              "de": "damit",
              "tr": "böylece / amacıyla",
              "example": {
                "de": "Damit mehr Menschen teilnehmen können, ...",
                "tr": "böylece / amacıyla"
              }
            },
            {
              "de": "vorausgesetzt, dass",
              "tr": "şartıyla",
              "example": {
                "de": "Vorausgesetzt, dass die Qualität stimmt, ...",
                "tr": "şartıyla"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Bağlaç sistemi C1'de neden-sonuç zincirini görünür yapar: *Aufgrund ... infolgedessen ... daher ...*",
          "examples": [],
          "pitfalls": [
            "*wegen* yerine her yerde *weil* kullanmak.",
            "Amaç ve sonuç farkını karıştırmak.",
            "Koşul cümlesinde fiil sırasını bozmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Sebep, Sonuç, Amaç ve Koşul ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Sebep, Sonuç, Amaç ve Koşul neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Aufgrund der hohen Kosten ...",
            "Infolgedessen steigen die Preise.",
            "Damit mehr Menschen teilnehmen können, ...",
            "Vorausgesetzt, dass die Qualität stimmt, ..."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "nedeniyle",
              "back": "aufgrund + Gen."
            },
            {
              "front": "bunun sonucunda",
              "back": "infolgedessen"
            },
            {
              "front": "böylece / amacıyla",
              "back": "damit"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: aufgrund + Gen.",
              "back": "nedeniyle"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Aufgrund der hohen Kosten ...",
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
          "instruction": "Sebep, Sonuç, Amaç ve Koşul konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m08-l3",
      "order": 3,
      "title": "Zıtlık, Sınırlama ve Vurgu",
      "canDo": "Karşıt fikirleri ve istisnaları olgun biçimde bağlayabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "dennoch",
              "tr": "yine de",
              "example": {
                "de": "Die Kosten sind hoch. Dennoch lohnt sich das Projekt.",
                "tr": "yine de"
              }
            },
            {
              "de": "allerdings",
              "tr": "ancak",
              "example": {
                "de": "Allerdings gibt es praktische Probleme.",
                "tr": "ancak"
              }
            },
            {
              "de": "nichtsdestotrotz",
              "tr": "buna rağmen",
              "example": {
                "de": "Nichtsdestotrotz bleibt der Ansatz relevant.",
                "tr": "buna rağmen"
              }
            },
            {
              "de": "insbesondere",
              "tr": "özellikle",
              "example": {
                "de": "Insbesondere Studierende profitieren davon.",
                "tr": "özellikle"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Zıtlık bağlaçları metne derinlik verir. *aber* yerine bağlama göre *jedoch, allerdings, dennoch, hingegen* kullan.",
          "examples": [],
          "pitfalls": [
            "Her zıtlık için *aber* kullanmak.",
            "*dennoch* sonrası cümle sırasını unutmak: *Dennoch bleibt ...*",
            "Vurguyu abartmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Zıtlık, Sınırlama ve Vurgu ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Zıtlık, Sınırlama ve Vurgu neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Die Kosten sind hoch. Dennoch lohnt sich das Projekt.",
            "Allerdings gibt es praktische Probleme.",
            "Nichtsdestotrotz bleibt der Ansatz relevant.",
            "Insbesondere Studierende profitieren davon."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "yine de",
              "back": "dennoch"
            },
            {
              "front": "ancak",
              "back": "allerdings"
            },
            {
              "front": "buna rağmen",
              "back": "nichtsdestotrotz"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: dennoch",
              "back": "yine de"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Die Kosten sind hoch. Dennoch lohnt sich das Projekt.",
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
          "instruction": "Zıtlık, Sınırlama ve Vurgu konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m08-test",
    "title": "Redemittel ve Bağlaç Sistemi — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**im Folgenden** — Türkçe karşılığı nedir?",
        "options": [
          "sonuç olarak",
          "bunun sonucunda",
          "özellikle",
          "aşağıda / bundan sonra"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**darüber hinaus** — Türkçe karşılığı nedir?",
        "options": [
          "şartıyla",
          "bunun ötesinde",
          "sonuç olarak",
          "buna rağmen"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**im Gegensatz dazu** — Türkçe karşılığı nedir?",
        "options": [
          "buna karşılık",
          "buna rağmen",
          "böylece / amacıyla",
          "şartıyla"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**abschließend** — Türkçe karşılığı nedir?",
        "options": [
          "buna karşılık",
          "yine de",
          "sonuç olarak",
          "şartıyla"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**aufgrund + Gen.** — Türkçe karşılığı nedir?",
        "options": [
          "özellikle",
          "yine de",
          "nedeniyle",
          "şartıyla"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**infolgedessen** — Türkçe karşılığı nedir?",
        "options": [
          "bunun sonucunda",
          "şartıyla",
          "özellikle",
          "aşağıda / bundan sonra"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**damit** — Türkçe karşılığı nedir?",
        "options": [
          "sonuç olarak",
          "buna rağmen",
          "ancak",
          "böylece / amacıyla"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**vorausgesetzt, dass** — Türkçe karşılığı nedir?",
        "options": [
          "sonuç olarak",
          "şartıyla",
          "bunun ötesinde",
          "buna rağmen"
        ],
        "correctIndex": 1
      }
    ],
    "passScore": 60
  }
};
