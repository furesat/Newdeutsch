// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m11: Module = {
  "id": "c1m11",
  "order": 11,
  "title": "Üniversite, Bürokrasi ve Resmi Yazışma",
  "titleDe": "Studium, Behörden & formelle Kommunikation",
  "goal": "Avusturya'da üniversite, kurum ve resmi yazışmalarda C1 düzeyi iletişim kurmak.",
  "icon": "Building2",
  "lessons": [
    {
      "id": "c1m11-l1",
      "order": 1,
      "title": "Üniversite E-postası",
      "canDo": "Hocaya, öğrenci işleri veya danışmana net ve kibar e-posta yazabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "Sehr geehrte Frau ...",
              "tr": "Sayın Bayan ...",
              "example": {
                "de": "Sehr geehrte Frau Dr. Müller,",
                "tr": "Sayın Bayan ..."
              }
            },
            {
              "de": "ich wende mich an Sie, weil ...",
              "tr": "size şundan dolayı yazıyorum",
              "example": {
                "de": "Ich wende mich an Sie, weil ich eine Frage zur Zulassung habe.",
                "tr": "size şundan dolayı yazıyorum"
              }
            },
            {
              "de": "Für Ihre Rückmeldung danke ich Ihnen im Voraus",
              "tr": "Cevabınız için şimdiden teşekkür ederim",
              "example": {
                "de": "Für Ihre Rückmeldung danke ich Ihnen im Voraus.",
                "tr": "Cevabınız için şimdiden teşekkür ederim"
              }
            },
            {
              "de": "Mit freundlichen Grüßen",
              "tr": "Saygılarımla",
              "example": {
                "de": "Mit freundlichen Grüßen",
                "tr": "Saygılarımla"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Resmi e-posta yapısı: konu satırı → hitap → kısa bağlam → net talep → teşekkür → kapanış. C1'de uzun ama dağınık değil, kısa ve tam bilgi veren metin idealdir.",
          "examples": [],
          "pitfalls": [
            "Konu satırını belirsiz yazmak.",
            "Duygusal veya baskıcı ton.",
            "Talebi paragraf sonunda saklamak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Üniversite E-postası ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Üniversite E-postası neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Sehr geehrte Frau Dr. Müller,",
            "Ich wende mich an Sie, weil ich eine Frage zur Zulassung habe.",
            "Für Ihre Rückmeldung danke ich Ihnen im Voraus.",
            "Mit freundlichen Grüßen"
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "Sayın Bayan ...",
              "back": "Sehr geehrte Frau ..."
            },
            {
              "front": "size şundan dolayı yazıyorum",
              "back": "ich wende mich an Sie, weil ..."
            },
            {
              "front": "Cevabınız için şimdiden teşekkür ederim",
              "back": "Für Ihre Rückmeldung danke ich Ihnen im Voraus"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: Sehr geehrte Frau ...",
              "back": "Sayın Bayan ..."
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Sehr geehrte Frau Dr. Müller,",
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
          "instruction": "Üniversite E-postası konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m11-l2",
      "order": 2,
      "title": "Danışmanlık Görüşmesi ve Sprechstunde",
      "canDo": "Sprechstunde'de durumumu açıklayıp soru sorabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "Sprechstunde",
              "tr": "danışma saati",
              "example": {
                "de": "Ich würde gern einen Termin in Ihrer Sprechstunde vereinbaren.",
                "tr": "danışma saati"
              }
            },
            {
              "de": "Zulassung",
              "tr": "kabul",
              "example": {
                "de": "Ich habe eine Frage zur Zulassung.",
                "tr": "kabul"
              }
            },
            {
              "de": "Nachreichfrist",
              "tr": "eksik belge tamamlama süresi",
              "example": {
                "de": "Gibt es eine Nachreichfrist?",
                "tr": "eksik belge tamamlama süresi"
              }
            },
            {
              "de": "Anerkennung",
              "tr": "denklik/tanıma",
              "example": {
                "de": "Ich möchte mich nach der Anerkennung erkundigen.",
                "tr": "denklik/tanıma"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Görüşmede önce bağlam, sonra sorun, sonra net soru ver: *Ich studiere derzeit ... / Mein Anliegen betrifft ... / Könnten Sie mir sagen, ob ...?*",
          "examples": [],
          "pitfalls": [
            "Soru listesiz görüşmeye gitmek.",
            "Bütün hayat hikâyesini anlatmak.",
            "Resmi kişiye \"du\" kullanmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Danışmanlık Görüşmesi ve Sprechstunde ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Danışmanlık Görüşmesi ve Sprechstunde neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Ich würde gern einen Termin in Ihrer Sprechstunde vereinbaren.",
            "Ich habe eine Frage zur Zulassung.",
            "Gibt es eine Nachreichfrist?",
            "Ich möchte mich nach der Anerkennung erkundigen."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "danışma saati",
              "back": "Sprechstunde"
            },
            {
              "front": "kabul",
              "back": "Zulassung"
            },
            {
              "front": "eksik belge tamamlama süresi",
              "back": "Nachreichfrist"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: Sprechstunde",
              "back": "danışma saati"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Ich würde gern einen Termin in Ihrer Sprechstunde vereinbaren.",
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
          "instruction": "Danışmanlık Görüşmesi ve Sprechstunde konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    },
    {
      "id": "c1m11-l3",
      "order": 3,
      "title": "Bürokratik Dil ve Belgeler",
      "canDo": "Form, belge ve resmi açıklamaları anlayabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "erforderlich",
              "tr": "gerekli",
              "example": {
                "de": "Folgende Unterlagen sind erforderlich.",
                "tr": "gerekli"
              }
            },
            {
              "de": "fristgerecht",
              "tr": "süresi içinde",
              "example": {
                "de": "Der Antrag muss fristgerecht eingereicht werden.",
                "tr": "süresi içinde"
              }
            },
            {
              "de": "einreichen",
              "tr": "teslim etmek",
              "example": {
                "de": "Bitte reichen Sie die Dokumente ein.",
                "tr": "teslim etmek"
              }
            },
            {
              "de": "Nachweis",
              "tr": "kanıt/belge",
              "example": {
                "de": "Ein Sprachnachweis ist erforderlich.",
                "tr": "kanıt/belge"
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "Resmi dilde fiiller sıkça nominal veya passiv gelir: *Der Antrag ist fristgerecht einzureichen.* = Başvuru süresi içinde teslim edilmelidir.",
          "examples": [],
          "pitfalls": [
            "*Frist* kelimesini kaçırmak.",
            "Belge listesini tam okumamak.",
            "\"einreichen\" ve \"beantragen\" farkını karıştırmak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Bürokratik Dil ve Belgeler ist ein zentraler Bestandteil des C1-Niveaus. Wer diesen Bereich beherrscht, kann nicht nur einzelne Sätze korrekt bilden, sondern Gedanken logisch verbinden, Informationen einordnen und sprachlich angemessen reagieren. Besonders wichtig ist dabei, Beispiele nicht isoliert zu nennen, sondern sie mit einer klaren Aussage zu verknüpfen. Dadurch wirkt die Äußerung strukturiert und überzeugend.",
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
          "prompt": "90 saniye konuş: \"Bürokratik Dil ve Belgeler neden C1 için önemlidir?\" En az 4 Redemittel kullan.",
          "modelPhrases": [
            "Folgende Unterlagen sind erforderlich.",
            "Der Antrag muss fristgerecht eingereicht werden.",
            "Bitte reichen Sie die Dokumente ein.",
            "Ein Sprachnachweis ist erforderlich."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "gerekli",
              "back": "erforderlich"
            },
            {
              "front": "süresi içinde",
              "back": "fristgerecht"
            },
            {
              "front": "teslim etmek",
              "back": "einreichen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kelimeyi çevir: erforderlich",
              "back": "gerekli"
            },
            {
              "front": "✍️ Cümleyi Türkçeye çevir: Folgende Unterlagen sind erforderlich.",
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
          "instruction": "Bürokratik Dil ve Belgeler konusuyla ilgili 120 kelimelik kısa bir C1 paragraf yaz."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m11-test",
    "title": "Üniversite, Bürokrasi ve Resmi Yazışma — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**Sehr geehrte Frau ...** — Türkçe karşılığı nedir?",
        "options": [
          "Sayın Bayan ...",
          "denklik/tanıma",
          "süresi içinde",
          "teslim etmek"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**ich wende mich an Sie, weil ...** — Türkçe karşılığı nedir?",
        "options": [
          "size şundan dolayı yazıyorum",
          "kanıt/belge",
          "denklik/tanıma",
          "gerekli"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**Für Ihre Rückmeldung danke ich Ihnen im Voraus** — Türkçe karşılığı nedir?",
        "options": [
          "Saygılarımla",
          "gerekli",
          "Cevabınız için şimdiden teşekkür ederim",
          "denklik/tanıma"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**Mit freundlichen Grüßen** — Türkçe karşılığı nedir?",
        "options": [
          "Saygılarımla",
          "kabul",
          "danışma saati",
          "kanıt/belge"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**Sprechstunde** — Türkçe karşılığı nedir?",
        "options": [
          "kanıt/belge",
          "süresi içinde",
          "denklik/tanıma",
          "danışma saati"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**Zulassung** — Türkçe karşılığı nedir?",
        "options": [
          "eksik belge tamamlama süresi",
          "gerekli",
          "Cevabınız için şimdiden teşekkür ederim",
          "kabul"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**Nachreichfrist** — Türkçe karşılığı nedir?",
        "options": [
          "Saygılarımla",
          "size şundan dolayı yazıyorum",
          "kabul",
          "eksik belge tamamlama süresi"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**Anerkennung** — Türkçe karşılığı nedir?",
        "options": [
          "gerekli",
          "denklik/tanıma",
          "Cevabınız için şimdiden teşekkür ederim",
          "danışma saati"
        ],
        "correctIndex": 1
      }
    ],
    "passScore": 60
  }
};
