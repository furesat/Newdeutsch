// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m14: Module = {
  "id": "c1m14",
  "order": 14,
  "title": "C1 Tekrar ve Sınav Simülasyonu",
  "titleDe": "Prüfungstraining & Wiederholung",
  "goal": "Tüm C1 becerilerini sınav formatında birleştirmek ve kişisel çalışma sistemine dönüştürmek.",
  "icon": "GraduationCap",
  "lessons": [
    {
      "id": "c1m14-l1",
      "order": 1,
      "title": "Okuma ve Dinleme Simülasyonu",
      "canDo": "Süre baskısıyla ana fikir, detay ve tutumu yakalayabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "unter Zeitdruck",
              "tr": "zaman baskısı altında",
              "example": {
                "de": "Unter Zeitdruck muss man strategisch lesen.",
                "tr": "zaman baskısı altında"
              }
            },
            {
              "de": "Aufgabentyp",
              "tr": "soru tipi",
              "example": {
                "de": "Jeder Aufgabentyp braucht eine eigene Strategie.",
                "tr": "soru tipi"
              }
            },
            {
              "de": "Ausschlussverfahren",
              "tr": "eleme yöntemi",
              "example": {
                "de": "Das Ausschlussverfahren hilft bei Multiple Choice.",
                "tr": "eleme yöntemi"
              }
            },
            {
              "de": "Signalwort",
              "tr": "sinyal kelime",
              "example": {
                "de": "Signalwörter zeigen die Struktur.",
                "tr": "sinyal kelime"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Sınavda önce soru tipi okunur. Okumada anahtar kelimeler işaretlenir; dinlemede ilk dinleme ana fikir, ikinci dinleme detay içindir.",
          "examples": [],
          "pitfalls": [
            "Metni baştan sona kusursuz çevirmeye çalışmak.",
            "Soru kökünü okumadan metne girmek.",
            "Yanlış şıkları neden yanlış olduğunu anlamadan geçmek."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Okuma ve Dinleme Simülasyonu ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Okuma ve Dinleme Simülasyonu neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Unter Zeitdruck muss man strategisch lesen.",
            "Jeder Aufgabentyp braucht eine eigene Strategie.",
            "Das Ausschlussverfahren hilft bei Multiple Choice.",
            "Signalwörter zeigen die Struktur."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "zaman baskısı altında",
              "back": "unter Zeitdruck"
            },
            {
              "front": "soru tipi",
              "back": "Aufgabentyp"
            },
            {
              "front": "eleme yöntemi",
              "back": "Ausschlussverfahren"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: unter Zeitdruck",
              "back": "zaman baskısı altında"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Unter Zeitdruck muss man strategisch lesen.",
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
          "instruction": "Okuma ve Dinleme Simülasyonu konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m14-l2",
      "order": 2,
      "title": "Yazma ve Konuşma Simülasyonu",
      "canDo": "Sınavda üretim becerilerini zaman içinde yönetebilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "Gliederung",
              "tr": "taslak/plan",
              "example": {
                "de": "Eine klare Gliederung spart Zeit.",
                "tr": "taslak/plan"
              }
            },
            {
              "de": "Überleitung",
              "tr": "geçiş",
              "example": {
                "de": "Eine gute Überleitung verbindet Absätze.",
                "tr": "geçiş"
              }
            },
            {
              "de": "Fazit ziehen",
              "tr": "sonuç çıkarmak",
              "example": {
                "de": "Am Ende sollte man ein Fazit ziehen.",
                "tr": "sonuç çıkarmak"
              }
            },
            {
              "de": "frei sprechen",
              "tr": "serbest konuşmak",
              "example": {
                "de": "Man sollte nicht auswendig sprechen.",
                "tr": "serbest konuşmak"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Yazmada 5 dakika plan, 30-40 dakika yazı, 5-10 dakika kontrol. Konuşmada ezber metin değil, esnek iskelet gerekir.",
          "examples": [],
          "pitfalls": [
            "Plansız yazmak.",
            "Konuşmada metin okur gibi olmak.",
            "Son kontrolü atlamak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Yazma ve Konuşma Simülasyonu ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Yazma ve Konuşma Simülasyonu neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Eine klare Gliederung spart Zeit.",
            "Eine gute Überleitung verbindet Absätze.",
            "Am Ende sollte man ein Fazit ziehen.",
            "Man sollte nicht auswendig sprechen."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "taslak/plan",
              "back": "Gliederung"
            },
            {
              "front": "geçiş",
              "back": "Überleitung"
            },
            {
              "front": "sonuç çıkarmak",
              "back": "Fazit ziehen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: Gliederung",
              "back": "taslak/plan"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Eine klare Gliederung spart Zeit.",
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
          "instruction": "Yazma ve Konuşma Simülasyonu konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m14-l3",
      "order": 3,
      "title": "30 Günlük C1 Drill Sistemi",
      "canDo": "Her gün küçük ama yüksek etkili C1 çalışması yapabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "tägliche Routine",
              "tr": "günlük rutin",
              "example": {
                "de": "Eine tägliche Routine ist entscheidend.",
                "tr": "günlük rutin"
              }
            },
            {
              "de": "gezieltes Feedback",
              "tr": "hedefli geri bildirim",
              "example": {
                "de": "Gezieltes Feedback beschleunigt den Fortschritt.",
                "tr": "hedefli geri bildirim"
              }
            },
            {
              "de": "Fehleranalyse",
              "tr": "hata analizi",
              "example": {
                "de": "Fehleranalyse ist wichtiger als Wiederholung ohne System.",
                "tr": "hata analizi"
              }
            },
            {
              "de": "Output",
              "tr": "üretim",
              "example": {
                "de": "Ohne Output bleibt Wissen passiv.",
                "tr": "üretim"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "30 gün sistemi: Her gün 20 dk okuma, 15 dk dinleme, 20 dk yazma veya konuşma, 5 dk hata analizi. Haftada bir tam simülasyon.",
          "examples": [],
          "pitfalls": [
            "Sadece input yapmak.",
            "Hata defteri tutmamak.",
            "Her gün konu değiştirip sistem kurmamak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "30 Günlük C1 Drill Sistemi ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"30 Günlük C1 Drill Sistemi neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Eine tägliche Routine ist entscheidend.",
            "Gezieltes Feedback beschleunigt den Fortschritt.",
            "Fehleranalyse ist wichtiger als Wiederholung ohne System.",
            "Ohne Output bleibt Wissen passiv."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "günlük rutin",
              "back": "tägliche Routine"
            },
            {
              "front": "hedefli geri bildirim",
              "back": "gezieltes Feedback"
            },
            {
              "front": "hata analizi",
              "back": "Fehleranalyse"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: tägliche Routine",
              "back": "günlük rutin"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Eine tägliche Routine ist entscheidend.",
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
          "instruction": "30 Günlük C1 Drill Sistemi konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m14-test",
    "title": "C1 Tekrar ve Sınav Simülasyonu — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**unter Zeitdruck** — Türkçe karşılığı nedir?",
        "options": [
          "zaman baskısı altında",
          "taslak/plan",
          "geçiş",
          "serbest konuşmak"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**Aufgabentyp** — Türkçe karşılığı nedir?",
        "options": [
          "sonuç çıkarmak",
          "soru tipi",
          "geçiş",
          "hedefli geri bildirim"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**Ausschlussverfahren** — Türkçe karşılığı nedir?",
        "options": [
          "sinyal kelime",
          "sonuç çıkarmak",
          "hedefli geri bildirim",
          "eleme yöntemi"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**Signalwort** — Türkçe karşılığı nedir?",
        "options": [
          "sinyal kelime",
          "hedefli geri bildirim",
          "serbest konuşmak",
          "eleme yöntemi"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**Gliederung** — Türkçe karşılığı nedir?",
        "options": [
          "hedefli geri bildirim",
          "taslak/plan",
          "zaman baskısı altında",
          "günlük rutin"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**Überleitung** — Türkçe karşılığı nedir?",
        "options": [
          "soru tipi",
          "sinyal kelime",
          "geçiş",
          "serbest konuşmak"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**Fazit ziehen** — Türkçe karşılığı nedir?",
        "options": [
          "sonuç çıkarmak",
          "zaman baskısı altında",
          "sinyal kelime",
          "üretim"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**frei sprechen** — Türkçe karşılığı nedir?",
        "options": [
          "eleme yöntemi",
          "hata analizi",
          "serbest konuşmak",
          "sonuç çıkarmak"
        ],
        "correctIndex": 2
      }
    ],
    "passScore": 60
  }
};
