// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m13: Module = {
  "id": "c1m13",
  "order": 13,
  "title": "Toplum, Kültür, Etik ve Politika Dili",
  "titleDe": "Gesellschaft, Kultur & Ethik",
  "goal": "Hassas toplumsal konularda tarafsız, analitik ve C1 düzeyi dil kullanmak.",
  "icon": "Users",
  "lessons": [
    {
      "id": "c1m13-l1",
      "order": 1,
      "title": "Göç, Uyum ve Kimlik",
      "canDo": "Göç ve uyum konularını genelleme yapmadan tartışabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "Integration",
              "tr": "uyum/entegrasyon",
              "example": {
                "de": "Integration ist ein wechselseitiger Prozess.",
                "tr": "uyum/entegrasyon"
              }
            },
            {
              "de": "Teilhabe",
              "tr": "katılım",
              "example": {
                "de": "Sprachkenntnisse fördern gesellschaftliche Teilhabe.",
                "tr": "katılım"
              }
            },
            {
              "de": "Herkunft",
              "tr": "köken",
              "example": {
                "de": "Die Herkunft allein erklärt nicht alles.",
                "tr": "köken"
              }
            },
            {
              "de": "Vorurteil",
              "tr": "önyargı",
              "example": {
                "de": "Vorurteile erschweren den Dialog.",
                "tr": "önyargı"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Bu temada dikkat: Genelleme yapma. C1 cümle: *Integration sollte nicht als einseitige Anpassung verstanden werden, sondern als gesellschaftlicher Prozess, der Teilhabe ermöglicht.*",
          "examples": [],
          "pitfalls": [
            "\"Tüm göçmenler...\" gibi genelleme.",
            "Kültürü sabit ve tek boyutlu anlatmak.",
            "Uyum kavramını sadece dil öğrenmeye indirmek."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Göç, Uyum ve Kimlik ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Göç, Uyum ve Kimlik neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Integration ist ein wechselseitiger Prozess.",
            "Sprachkenntnisse fördern gesellschaftliche Teilhabe.",
            "Die Herkunft allein erklärt nicht alles.",
            "Vorurteile erschweren den Dialog."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "uyum/entegrasyon",
              "back": "Integration"
            },
            {
              "front": "katılım",
              "back": "Teilhabe"
            },
            {
              "front": "köken",
              "back": "Herkunft"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: Integration",
              "back": "uyum/entegrasyon"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Integration ist ein wechselseitiger Prozess.",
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
          "instruction": "Göç, Uyum ve Kimlik konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m13-l2",
      "order": 2,
      "title": "İklim, Tüketim ve Sorumluluk",
      "canDo": "Çevre konularında birey, devlet ve şirket sorumluluğunu ayırabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "Nachhaltigkeit",
              "tr": "sürdürülebilirlik",
              "example": {
                "de": "Nachhaltigkeit erfordert langfristiges Denken.",
                "tr": "sürdürülebilirlik"
              }
            },
            {
              "de": "Konsumverhalten",
              "tr": "tüketim davranışı",
              "example": {
                "de": "Das Konsumverhalten muss reflektiert werden.",
                "tr": "tüketim davranışı"
              }
            },
            {
              "de": "Ressourcen",
              "tr": "kaynaklar",
              "example": {
                "de": "Ressourcen sind begrenzt.",
                "tr": "kaynaklar"
              }
            },
            {
              "de": "Verbindliche Regeln",
              "tr": "bağlayıcı kurallar",
              "example": {
                "de": "Verbindliche Regeln können Wirkung zeigen.",
                "tr": "bağlayıcı kurallar"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "İyi C1 argüman birey-devlet-şirket üçgenini ayırır. *Individuelle Entscheidungen sind wichtig, reichen jedoch ohne politische Rahmenbedingungen kaum aus.*",
          "examples": [],
          "pitfalls": [
            "Sorumluluğu tek tarafa yüklemek.",
            "Slogan gibi konuşmak.",
            "Somut politika/örnek vermemek."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "İklim, Tüketim ve Sorumluluk ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"İklim, Tüketim ve Sorumluluk neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Nachhaltigkeit erfordert langfristiges Denken.",
            "Das Konsumverhalten muss reflektiert werden.",
            "Ressourcen sind begrenzt.",
            "Verbindliche Regeln können Wirkung zeigen."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "sürdürülebilirlik",
              "back": "Nachhaltigkeit"
            },
            {
              "front": "tüketim davranışı",
              "back": "Konsumverhalten"
            },
            {
              "front": "kaynaklar",
              "back": "Ressourcen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: Nachhaltigkeit",
              "back": "sürdürülebilirlik"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Nachhaltigkeit erfordert langfristiges Denken.",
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
          "instruction": "İklim, Tüketim ve Sorumluluk konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m13-l3",
      "order": 3,
      "title": "Etik ve Politik Nötrlük",
      "canDo": "Hassas konularda ölçülü ve saygılı tartışabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "ethisch vertretbar",
              "tr": "etik olarak savunulabilir",
              "example": {
                "de": "Das ist nur unter bestimmten Bedingungen ethisch vertretbar.",
                "tr": "etik olarak savunulabilir"
              }
            },
            {
              "de": "kontrovers",
              "tr": "tartışmalı",
              "example": {
                "de": "Das Thema ist kontrovers.",
                "tr": "tartışmalı"
              }
            },
            {
              "de": "abwägen",
              "tr": "tartmak",
              "example": {
                "de": "Man muss Chancen und Risiken abwägen.",
                "tr": "tartmak"
              }
            },
            {
              "de": "gesellschaftlicher Zusammenhalt",
              "tr": "toplumsal birlik",
              "example": {
                "de": "Der gesellschaftliche Zusammenhalt darf nicht gefährdet werden.",
                "tr": "toplumsal birlik"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1'de hassas konularda dil çok önemlidir: *Ich möchte keine pauschale Aussage treffen, aber ...* Bu kalıp genellemeden kaçınmanı sağlar.",
          "examples": [],
          "pitfalls": [
            "Provokatif ama gerekçesiz ifade.",
            "İnsan grupları hakkında kaba genelleme.",
            "Karşı tarafı ahlaken küçümsemek."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Etik ve Politik Nötrlük ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Etik ve Politik Nötrlük neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Das ist nur unter bestimmten Bedingungen ethisch vertretbar.",
            "Das Thema ist kontrovers.",
            "Man muss Chancen und Risiken abwägen.",
            "Der gesellschaftliche Zusammenhalt darf nicht gefährdet werden."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "etik olarak savunulabilir",
              "back": "ethisch vertretbar"
            },
            {
              "front": "tartışmalı",
              "back": "kontrovers"
            },
            {
              "front": "tartmak",
              "back": "abwägen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: ethisch vertretbar",
              "back": "etik olarak savunulabilir"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Das ist nur unter bestimmten Bedingungen ethisch vertretbar.",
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
          "instruction": "Etik ve Politik Nötrlük konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m13-test",
    "title": "Toplum, Kültür, Etik ve Politika Dili — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**Integration** — Türkçe karşılığı nedir?",
        "options": [
          "uyum/entegrasyon",
          "önyargı",
          "toplumsal birlik",
          "etik olarak savunulabilir"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**Teilhabe** — Türkçe karşılığı nedir?",
        "options": [
          "sürdürülebilirlik",
          "katılım",
          "etik olarak savunulabilir",
          "toplumsal birlik"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**Herkunft** — Türkçe karşılığı nedir?",
        "options": [
          "tartmak",
          "sürdürülebilirlik",
          "köken",
          "tartışmalı"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**Vorurteil** — Türkçe karşılığı nedir?",
        "options": [
          "kaynaklar",
          "uyum/entegrasyon",
          "önyargı",
          "tartmak"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**Nachhaltigkeit** — Türkçe karşılığı nedir?",
        "options": [
          "tartışmalı",
          "sürdürülebilirlik",
          "köken",
          "tartmak"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**Konsumverhalten** — Türkçe karşılığı nedir?",
        "options": [
          "toplumsal birlik",
          "uyum/entegrasyon",
          "önyargı",
          "tüketim davranışı"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**Ressourcen** — Türkçe karşılığı nedir?",
        "options": [
          "kaynaklar",
          "katılım",
          "köken",
          "uyum/entegrasyon"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**Verbindliche Regeln** — Türkçe karşılığı nedir?",
        "options": [
          "bağlayıcı kurallar",
          "tüketim davranışı",
          "toplumsal birlik",
          "tartmak"
        ],
        "correctIndex": 0
      }
    ],
    "passScore": 60
  }
};
