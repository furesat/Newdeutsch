// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m03: Module = {
  "id": "c1m03",
  "order": 3,
  "title": "Argüman Kurma ve Eleştirel Düşünme",
  "titleDe": "Argumentation & kritisches Denken",
  "goal": "Tez, gerekçe, örnek, karşı argüman ve sentezle C1 düzeyinde fikir savunmak.",
  "icon": "Scale",
  "lessons": [
    {
      "id": "c1m03-l1",
      "order": 1,
      "title": "Tez Cümlesi ve Argüman Zinciri",
      "canDo": "Net bir tez kurup onu gerekçe ve örnekle destekleyebilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "Ich vertrete die Auffassung, dass ...",
              "tr": "Şu görüşü savunuyorum: ...",
              "example": {
                "de": "Ich vertrete die Auffassung, dass Bildung digitaler werden muss.",
                "tr": "Şu görüşü savunuyorum: ..."
              }
            },
            {
              "de": "dies lässt sich daran erkennen, dass ...",
              "tr": "bu şundan anlaşılır: ...",
              "example": {
                "de": "Dies lässt sich daran erkennen, dass immer mehr Kurse online stattfinden.",
                "tr": "bu şundan anlaşılır: ..."
              }
            },
            {
              "de": "ein zentrales Argument lautet ...",
              "tr": "temel bir argüman şudur",
              "example": {
                "de": "Ein zentrales Argument lautet, dass Flexibilität Lernchancen erhöht.",
                "tr": "temel bir argüman şudur"
              }
            },
            {
              "de": "daraus ergibt sich",
              "tr": "buradan şu sonuç çıkar",
              "example": {
                "de": "Daraus ergibt sich ein klarer Handlungsbedarf.",
                "tr": "buradan şu sonuç çıkar"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1 argüman zinciri: Tez → gerekçe → örnek → sonuç. Örnek: *Ich vertrete die Auffassung, dass Homeoffice langfristig sinnvoll ist, weil es Pendelzeiten reduziert. Dies zeigt sich insbesondere bei Arbeitnehmern in ländlichen Regionen. Daraus ergibt sich, dass flexible Arbeitsmodelle gefördert werden sollten.*",
          "examples": [],
          "pitfalls": [
            "Tez olmadan örnek vermek.",
            "Örneği açıklamadan bırakmak.",
            "Her paragrafı yeni fikirle doldurup ana çizgiyi kaybetmek."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Tez Cümlesi ve Argüman Zinciri ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Tez Cümlesi ve Argüman Zinciri neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Ich vertrete die Auffassung, dass Bildung digitaler werden muss.",
            "Dies lässt sich daran erkennen, dass immer mehr Kurse online stattfinden.",
            "Ein zentrales Argument lautet, dass Flexibilität Lernchancen erhöht.",
            "Daraus ergibt sich ein klarer Handlungsbedarf."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "Şu görüşü savunuyorum: ...",
              "back": "Ich vertrete die Auffassung, dass ..."
            },
            {
              "front": "bu şundan anlaşılır: ...",
              "back": "dies lässt sich daran erkennen, dass ..."
            },
            {
              "front": "temel bir argüman şudur",
              "back": "ein zentrales Argument lautet ..."
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: Ich vertrete die Auffassung, dass ...",
              "back": "Şu görüşü savunuyorum: ..."
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Ich vertrete die Auffassung, dass Bildung digitaler werden muss.",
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
          "instruction": "Tez Cümlesi ve Argüman Zinciri konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m03-l2",
      "order": 2,
      "title": "Karşı Argüman ve Çürütme",
      "canDo": "Karşı fikri adil biçimde verip kendi pozisyonumu güçlendirebilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "Dem lässt sich entgegenhalten, dass ...",
              "tr": "Buna karşı şu söylenebilir: ...",
              "example": {
                "de": "Dem lässt sich entgegenhalten, dass nicht alle Zugang haben.",
                "tr": "Buna karşı şu söylenebilir: ..."
              }
            },
            {
              "de": "Zwar ..., jedoch ...",
              "tr": "Gerçi ..., ancak ...",
              "example": {
                "de": "Zwar ist die Lösung teuer, jedoch langfristig effizient.",
                "tr": "Gerçi ..., ancak ..."
              }
            },
            {
              "de": "Dieses Argument überzeugt nur teilweise",
              "tr": "Bu argüman sadece kısmen ikna edici",
              "example": {
                "de": "Dieses Argument überzeugt nur teilweise, weil es soziale Unterschiede ignoriert.",
                "tr": "Bu argüman sadece kısmen ikna edici"
              }
            },
            {
              "de": "nicht außer Acht lassen",
              "tr": "göz ardı etmemek",
              "example": {
                "de": "Man darf die Kosten nicht außer Acht lassen.",
                "tr": "göz ardı etmemek"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1'de karşı argümanı zayıf göstermeden aktarmak gerekir. Formül: *Zwar ... , jedoch ...* veya *Dem lässt sich entgegenhalten, dass ... Allerdings ...*",
          "examples": [],
          "pitfalls": [
            "Karşı fikri karikatürize etmek.",
            "*aber* ile her şeyi bağlamak.",
            "Kendi fikrine dönmeyi unutmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Karşı Argüman ve Çürütme ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Karşı Argüman ve Çürütme neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Dem lässt sich entgegenhalten, dass nicht alle Zugang haben.",
            "Zwar ist die Lösung teuer, jedoch langfristig effizient.",
            "Dieses Argument überzeugt nur teilweise, weil es soziale Unterschiede ignoriert.",
            "Man darf die Kosten nicht außer Acht lassen."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "Buna karşı şu söylenebilir: ...",
              "back": "Dem lässt sich entgegenhalten, dass ..."
            },
            {
              "front": "Gerçi ..., ancak ...",
              "back": "Zwar ..., jedoch ..."
            },
            {
              "front": "Bu argüman sadece kısmen ikna edici",
              "back": "Dieses Argument überzeugt nur teilweise"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: Dem lässt sich entgegenhalten, dass ...",
              "back": "Buna karşı şu söylenebilir: ..."
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Dem lässt sich entgegenhalten, dass nicht alle Zugang haben.",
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
          "instruction": "Karşı Argüman ve Çürütme konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m03-l3",
      "order": 3,
      "title": "Sonuç, Sentez ve Tavsiye",
      "canDo": "Tartışmayı sadece özetlemeyip olgun bir sonuca bağlayabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "zusammenfassend lässt sich sagen",
              "tr": "özetle söylenebilir ki",
              "example": {
                "de": "Zusammenfassend lässt sich sagen, dass ...",
                "tr": "özetle söylenebilir ki"
              }
            },
            {
              "de": "unter Abwägung der Argumente",
              "tr": "argümanlar tartıldığında",
              "example": {
                "de": "Unter Abwägung der Argumente erscheint ... sinnvoll.",
                "tr": "argümanlar tartıldığında"
              }
            },
            {
              "de": "es wäre empfehlenswert",
              "tr": "tavsiye edilir",
              "example": {
                "de": "Es wäre empfehlenswert, klare Regeln einzuführen.",
                "tr": "tavsiye edilir"
              }
            },
            {
              "de": "langfristig betrachtet",
              "tr": "uzun vadede bakıldığında",
              "example": {
                "de": "Langfristig betrachtet überwiegen die Vorteile.",
                "tr": "uzun vadede bakıldığında"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1 sonuç paragrafı: sadece \"bu yüzden katılıyorum\" değildir. Kısa sentez + ana pozisyon + şart/öneri içerir.",
          "examples": [],
          "pitfalls": [
            "Sonuçta yeni ve açıklanmamış argüman vermek.",
            "Aynı cümleleri kopyalayıp tekrar etmek.",
            "Öneriyi çok genel bırakmak: *Man muss etwas machen.* zayıftır."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Sonuç, Sentez ve Tavsiye ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Sonuç, Sentez ve Tavsiye neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Zusammenfassend lässt sich sagen, dass ...",
            "Unter Abwägung der Argumente erscheint ... sinnvoll.",
            "Es wäre empfehlenswert, klare Regeln einzuführen.",
            "Langfristig betrachtet überwiegen die Vorteile."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "özetle söylenebilir ki",
              "back": "zusammenfassend lässt sich sagen"
            },
            {
              "front": "argümanlar tartıldığında",
              "back": "unter Abwägung der Argumente"
            },
            {
              "front": "tavsiye edilir",
              "back": "es wäre empfehlenswert"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: zusammenfassend lässt sich sagen",
              "back": "özetle söylenebilir ki"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Zusammenfassend lässt sich sagen, dass ...",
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
          "instruction": "Sonuç, Sentez ve Tavsiye konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m03-test",
    "title": "Argüman Kurma ve Eleştirel Düşünme — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**Ich vertrete die Auffassung, dass ...** — Türkçe karşılığı nedir?",
        "options": [
          "buradan şu sonuç çıkar",
          "Şu görüşü savunuyorum: ...",
          "Buna karşı şu söylenebilir: ...",
          "argümanlar tartıldığında"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**dies lässt sich daran erkennen, dass ...** — Türkçe karşılığı nedir?",
        "options": [
          "tavsiye edilir",
          "Gerçi ..., ancak ...",
          "buradan şu sonuç çıkar",
          "bu şundan anlaşılır: ..."
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**ein zentrales Argument lautet ...** — Türkçe karşılığı nedir?",
        "options": [
          "argümanlar tartıldığında",
          "temel bir argüman şudur",
          "tavsiye edilir",
          "uzun vadede bakıldığında"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**daraus ergibt sich** — Türkçe karşılığı nedir?",
        "options": [
          "buradan şu sonuç çıkar",
          "Şu görüşü savunuyorum: ...",
          "uzun vadede bakıldığında",
          "Gerçi ..., ancak ..."
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**Dem lässt sich entgegenhalten, dass ...** — Türkçe karşılığı nedir?",
        "options": [
          "Buna karşı şu söylenebilir: ...",
          "Gerçi ..., ancak ...",
          "göz ardı etmemek",
          "uzun vadede bakıldığında"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**Zwar ..., jedoch ...** — Türkçe karşılığı nedir?",
        "options": [
          "bu şundan anlaşılır: ...",
          "Gerçi ..., ancak ...",
          "temel bir argüman şudur",
          "Bu argüman sadece kısmen ikna edici"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**Dieses Argument überzeugt nur teilweise** — Türkçe karşılığı nedir?",
        "options": [
          "Bu argüman sadece kısmen ikna edici",
          "özetle söylenebilir ki",
          "Buna karşı şu söylenebilir: ...",
          "buradan şu sonuç çıkar"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**nicht außer Acht lassen** — Türkçe karşılığı nedir?",
        "options": [
          "temel bir argüman şudur",
          "tavsiye edilir",
          "göz ardı etmemek",
          "özetle söylenebilir ki"
        ],
        "correctIndex": 2
      }
    ],
    "passScore": 60
  }
};
