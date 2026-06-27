// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m06: Module = {
  "id": "c1m06",
  "order": 6,
  "title": "C1 Yazma: Erörterung, Stellungnahme, Leserbrief",
  "titleDe": "Schreiben auf C1",
  "goal": "Sınav ve üniversite düzeyinde yapılandırılmış, tutarlı ve ikna edici metinler yazmak.",
  "icon": "PenLine",
  "lessons": [
    {
      "id": "c1m06-l1",
      "order": 1,
      "title": "Stellungnahme Yazma",
      "canDo": "Kısa bir görüş metnini giriş, gelişme ve sonuçla yazabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "einleitend",
              "tr": "giriş olarak",
              "example": {
                "de": "Einleitend lässt sich sagen, dass ...",
                "tr": "giriş olarak"
              }
            },
            {
              "de": "meines Erachtens",
              "tr": "bana göre",
              "example": {
                "de": "Meines Erachtens sollte ...",
                "tr": "bana göre"
              }
            },
            {
              "de": "dafür spricht",
              "tr": "bunun lehine şu var",
              "example": {
                "de": "Dafür spricht vor allem, dass ...",
                "tr": "bunun lehine şu var"
              }
            },
            {
              "de": "abschließend",
              "tr": "sonuç olarak",
              "example": {
                "de": "Abschließend möchte ich betonen, dass ...",
                "tr": "sonuç olarak"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Stellungnahme yapısı: 1) Konuyu tanıt, 2) pozisyonunu belirt, 3) iki gerekçe ver, 4) karşı görüşe değin, 5) sonuç çıkar.",
          "examples": [],
          "pitfalls": [
            "Girişte hemen çok sert fikir vermek.",
            "Paragrafsız yazmak.",
            "Sonuçta yeni konu açmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Stellungnahme Yazma ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Stellungnahme Yazma neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Einleitend lässt sich sagen, dass ...",
            "Meines Erachtens sollte ...",
            "Dafür spricht vor allem, dass ...",
            "Abschließend möchte ich betonen, dass ..."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "giriş olarak",
              "back": "einleitend"
            },
            {
              "front": "bana göre",
              "back": "meines Erachtens"
            },
            {
              "front": "bunun lehine şu var",
              "back": "dafür spricht"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: einleitend",
              "back": "giriş olarak"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Einleitend lässt sich sagen, dass ...",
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
          "instruction": "Stellungnahme Yazma konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m06-l2",
      "order": 2,
      "title": "Erörterung: Pro-Contra ve Tartma",
      "canDo": "Bir konuyu iki yönlü tartıp dengeli sonuca bağlayabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "einerseits ... andererseits",
              "tr": "bir yandan ... diğer yandan",
              "example": {
                "de": "Einerseits ist es praktisch, andererseits entstehen Risiken.",
                "tr": "bir yandan ... diğer yandan"
              }
            },
            {
              "de": "überwiegen",
              "tr": "ağır basmak",
              "example": {
                "de": "Die Vorteile überwiegen.",
                "tr": "ağır basmak"
              }
            },
            {
              "de": "unter Berücksichtigung",
              "tr": "dikkate alındığında",
              "example": {
                "de": "Unter Berücksichtigung der Kosten ...",
                "tr": "dikkate alındığında"
              }
            },
            {
              "de": "differenziert betrachten",
              "tr": "nüanslı değerlendirmek",
              "example": {
                "de": "Man muss die Frage differenziert betrachten.",
                "tr": "nüanslı değerlendirmek"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Erörterung'da amaç \"liste\" değil tartmadır. Her pro/contra maddesi açıklanmalı ve sonuçta hangisinin neden ağır bastığı belirtilmelidir.",
          "examples": [],
          "pitfalls": [
            "Sadece Pro/Contra listesi yapmak.",
            "Kendi pozisyonunu saklamak.",
            "Aynı bağlacı sürekli kullanmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Erörterung: Pro-Contra ve Tartma ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Erörterung: Pro-Contra ve Tartma neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Einerseits ist es praktisch, andererseits entstehen Risiken.",
            "Die Vorteile überwiegen.",
            "Unter Berücksichtigung der Kosten ...",
            "Man muss die Frage differenziert betrachten."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "bir yandan ... diğer yandan",
              "back": "einerseits ... andererseits"
            },
            {
              "front": "ağır basmak",
              "back": "überwiegen"
            },
            {
              "front": "dikkate alındığında",
              "back": "unter Berücksichtigung"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: einerseits ... andererseits",
              "back": "bir yandan ... diğer yandan"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Einerseits ist es praktisch, andererseits entstehen Risiken.",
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
          "instruction": "Erörterung: Pro-Contra ve Tartma konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m06-l3",
      "order": 3,
      "title": "Leserbrief ve Resmi Şikâyet",
      "canDo": "Resmi ama etkili bir okuyucu mektubu/şikâyet yazabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "hiermit möchte ich ...",
              "tr": "bu yazıyla ...",
              "example": {
                "de": "Hiermit möchte ich mich über ... beschweren.",
                "tr": "bu yazıyla ..."
              }
            },
            {
              "de": "mit großem Interesse habe ich gelesen",
              "tr": "büyük ilgiyle okudum",
              "example": {
                "de": "Mit großem Interesse habe ich Ihren Artikel gelesen.",
                "tr": "büyük ilgiyle okudum"
              }
            },
            {
              "de": "ich möchte darauf hinweisen",
              "tr": "şuna dikkat çekmek istiyorum",
              "example": {
                "de": "Ich möchte darauf hinweisen, dass ...",
                "tr": "şuna dikkat çekmek istiyorum"
              }
            },
            {
              "de": "ich bitte um Stellungnahme",
              "tr": "açıklama rica ediyorum",
              "example": {
                "de": "Ich bitte um eine Stellungnahme.",
                "tr": "açıklama rica ediyorum"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Leserbrief yapısı: hitap → makaleye referans → ana görüş → gerekçeler → talep/sonuç → kapanış. Şikâyette duygu değil, olay ve talep netliği önemlidir.",
          "examples": [],
          "pitfalls": [
            "Çok sinirli ton kullanmak.",
            "Talebi net yazmamak.",
            "Hitap ve kapanış unutmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Leserbrief ve Resmi Şikâyet ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Leserbrief ve Resmi Şikâyet neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Hiermit möchte ich mich über ... beschweren.",
            "Mit großem Interesse habe ich Ihren Artikel gelesen.",
            "Ich möchte darauf hinweisen, dass ...",
            "Ich bitte um eine Stellungnahme."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "bu yazıyla ...",
              "back": "hiermit möchte ich ..."
            },
            {
              "front": "büyük ilgiyle okudum",
              "back": "mit großem Interesse habe ich gelesen"
            },
            {
              "front": "şuna dikkat çekmek istiyorum",
              "back": "ich möchte darauf hinweisen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: hiermit möchte ich ...",
              "back": "bu yazıyla ..."
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Hiermit möchte ich mich über ... beschweren.",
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
          "instruction": "Leserbrief ve Resmi Şikâyet konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m06-test",
    "title": "C1 Yazma: Erörterung, Stellungnahme, Leserbrief — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**einleitend** — Türkçe karşılığı nedir?",
        "options": [
          "dikkate alındığında",
          "giriş olarak",
          "bana göre",
          "bu yazıyla ..."
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**meines Erachtens** — Türkçe karşılığı nedir?",
        "options": [
          "bana göre",
          "büyük ilgiyle okudum",
          "açıklama rica ediyorum",
          "bunun lehine şu var"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**dafür spricht** — Türkçe karşılığı nedir?",
        "options": [
          "bunun lehine şu var",
          "bu yazıyla ...",
          "bir yandan ... diğer yandan",
          "bana göre"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**abschließend** — Türkçe karşılığı nedir?",
        "options": [
          "şuna dikkat çekmek istiyorum",
          "sonuç olarak",
          "giriş olarak",
          "açıklama rica ediyorum"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**einerseits ... andererseits** — Türkçe karşılığı nedir?",
        "options": [
          "bunun lehine şu var",
          "şuna dikkat çekmek istiyorum",
          "bir yandan ... diğer yandan",
          "bana göre"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**überwiegen** — Türkçe karşılığı nedir?",
        "options": [
          "bir yandan ... diğer yandan",
          "şuna dikkat çekmek istiyorum",
          "dikkate alındığında",
          "ağır basmak"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**unter Berücksichtigung** — Türkçe karşılığı nedir?",
        "options": [
          "giriş olarak",
          "bunun lehine şu var",
          "dikkate alındığında",
          "sonuç olarak"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**differenziert betrachten** — Türkçe karşılığı nedir?",
        "options": [
          "açıklama rica ediyorum",
          "giriş olarak",
          "bana göre",
          "nüanslı değerlendirmek"
        ],
        "correctIndex": 3
      }
    ],
    "passScore": 60
  }
};
