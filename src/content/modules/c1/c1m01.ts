// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.
// Elle düzenleme yerine üreticiyi güncelleyin.
import type { Module } from '@/types/content';

export const c1m01: Module = {
  "id": "c1m01",
  "order": 1,
  "title": "C1 Zihniyeti ve Kayıt Yönetimi",
  "titleDe": "Register, Stil & Ausdrucksniveau",
  "goal": "C1 seviyesinde konuşma ve yazının sadece doğru değil, bağlama uygun, kontrollü ve nüanslı olması gerektiğini öğrenmek.",
  "icon": "Compass",
  "lessons": [
    {
      "id": "c1m01-l1",
      "order": 1,
      "title": "C1 Ne Demektir? Basitten Nüanslıya Geçiş",
      "canDo": "B2 ile C1 arasındaki farkı ayırt eder, basit cümleyi C1 seviyesine yükseltebilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "differenziert",
              "tr": "nüanslı, ayrıntılı",
              "example": {
                "de": "Eine differenzierte Betrachtung ist notwendig.",
                "tr": "Nüanslı bir değerlendirme gereklidir."
              }
            },
            {
              "de": "präzise",
              "tr": "net, kesin",
              "example": {
                "de": "Die Formulierung ist präzise.",
                "tr": "İfade nettir."
              }
            },
            {
              "de": "nachvollziehbar",
              "tr": "anlaşılır, takip edilebilir",
              "example": {
                "de": "Das Argument ist nachvollziehbar.",
                "tr": "Argüman takip edilebilir."
              }
            },
            {
              "de": "oberflächlich",
              "tr": "yüzeysel",
              "example": {
                "de": "Diese Analyse bleibt oberflächlich.",
                "tr": "Bu analiz yüzeysel kalıyor."
              }
            },
            {
              "de": "vielschichtig",
              "tr": "çok katmanlı",
              "example": {
                "de": "Das Thema ist vielschichtig.",
                "tr": "Konu çok katmanlıdır."
              }
            },
            {
              "de": "sich beziehen auf + Akk.",
              "tr": "... ile ilgili olmak / atıfta bulunmak",
              "example": {
                "de": "Ich beziehe mich auf Ihre Aussage.",
                "tr": "İfadenize atıfta bulunuyorum."
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1'de amaç daha uzun cümle yazmak değildir. Amaç, düşünceyi kontrollü şekilde yapılandırmaktır. \"Ich finde das gut\" B1/B2 düzeyinde kalır. C1'de fikir gerekçe, sınır ve örnekle desteklenir: *Ich halte diesen Ansatz grundsätzlich für sinnvoll, sofern er sozial ausgewogen umgesetzt wird.* = Bu yaklaşımı, sosyal açıdan dengeli uygulanması şartıyla temelde mantıklı buluyorum.",
          "examples": [],
          "pitfalls": [
            "Uzun cümle yazınca otomatik C1 olur sanmak.",
            "Her fikri \"Ich denke\" ile başlatmak.",
            "Kesin bilmediğin konuda aşırı kesin ifadeler kullanmak: *Das ist immer so* yerine *Das lässt sich häufig beobachten* daha C1'dir."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Viele Lernende verwechseln C1 mit komplizierten Sätzen. Tatsächlich zeigt sich C1 jedoch vor allem daran, dass man Gedanken präzise ordnet, Gegenpositionen berücksichtigt und sprachlich angemessen reagiert. Wer nur lange Sätze bildet, aber keine klare Struktur hat, wirkt nicht fortgeschritten, sondern unkontrolliert.",
          "questions": [
            {
              "q": "C1 sadece uzun cümle midir?",
              "a": "Hayır. Asıl mesele yapı, nüans ve uygunluktur."
            },
            {
              "q": "Metne göre kontrolsüz uzun cümle nasıl görünür?",
              "a": "İleri değil, kontrolsüz görünür."
            }
          ]
        },
        {
          "type": "speaking",
          "prompt": "60 saniye konuş: \"C1 neden sadece gramer seviyesi değildir?\" En az 3 Redemittel kullan.",
          "modelPhrases": [
            "Eine differenzierte Betrachtung ist notwendig.",
            "Die Formulierung ist präzise.",
            "Das Argument ist nachvollziehbar.",
            "Diese Analyse bleibt oberflächlich."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "nüanslı",
              "back": "differenziert"
            },
            {
              "front": "Bana göre",
              "back": "Meines Erachtens"
            },
            {
              "front": "çok katmanlı",
              "back": "vielschichtig"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Basit cümleyi yükselt: Ich finde Online-Unterricht gut.",
              "back": "Ich halte Online-Unterricht für sinnvoll, weil er zeitliche Flexibilität ermöglicht."
            },
            {
              "front": "✍️ C1'e uygun olmayanı bul: a) differenziert b) voll krass c) nachvollziehbar",
              "back": "b) voll krass"
            },
            {
              "front": "✍️ \"Bu konu karmaşık\" cümlesini C1 Almancaya çevir.",
              "back": "Dieses Thema ist vielschichtig."
            },
            {
              "front": "✍️ \"Bana göre\" için 3 C1 kalıp yaz.",
              "back": "Meines Erachtens / Aus meiner Sicht / Ich vertrete die Auffassung, dass ..."
            },
            {
              "front": "✍️ Aşırı kesin ifadeyi yumuşat: Das ist immer schlecht.",
              "back": "Das kann unter bestimmten Umständen problematisch sein."
            },
            {
              "front": "✍️ \"Bu argüman anlaşılır\" çevir.",
              "back": "Dieses Argument ist nachvollziehbar."
            }
          ]
        },
        {
          "type": "culture",
          "title": "C1",
          "bodyMd": "Avusturya'da üniversite ve resmi ortamlarda aşırı iddialı, keskin konuşmak yerine ölçülü, gerekçeli ve nazik ifade güçlü görünür. \"Ich würde sagen ...\" ve \"Meines Erachtens ...\" gibi kalıplar doğal durur.",
          "austria": true
        },
        {
          "type": "task",
          "instruction": "Bir B1 cümle seç ve onu 3 seviyede yaz: B1, B2, C1."
        }
      ]
    },
    {
      "id": "c1m01-l2",
      "order": 2,
      "title": "Resmî, Akademik ve Samimi Kayıtlar",
      "canDo": "Aynı fikri samimi, profesyonel ve akademik biçimde ayrı ayrı ifade edebilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "umgangssprachlich",
              "tr": "günlük/samimi dil",
              "example": {
                "de": "Das klingt umgangssprachlich.",
                "tr": "Bu günlük dil gibi geliyor."
              }
            },
            {
              "de": "sachlich",
              "tr": "nesnel, sakin",
              "example": {
                "de": "Bitte formulieren Sie sachlich.",
                "tr": "Lütfen nesnel ifade edin."
              }
            },
            {
              "de": "förmlich",
              "tr": "resmî",
              "example": {
                "de": "Eine förmliche E-Mail ist hier angemessen.",
                "tr": "Burada resmi e-posta uygundur."
              }
            },
            {
              "de": "wissenschaftlich",
              "tr": "bilimsel/akademik",
              "example": {
                "de": "Der Text ist wissenschaftlich formuliert.",
                "tr": "Metin akademik formüle edilmiş."
              }
            },
            {
              "de": "unangemessen",
              "tr": "uygunsuz",
              "example": {
                "de": "Der Ton ist unangemessen.",
                "tr": "Ton uygun değil."
              }
            },
            {
              "de": "adressatengerecht",
              "tr": "muhataba uygun",
              "example": {
                "de": "Der Text muss adressatengerecht sein.",
                "tr": "Metin muhataba uygun olmalı."
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1'de \"doğru\" cümle yetmez. Kime yazdığın veya konuştuğun belirleyicidir. Samimi: *Kannst du mir kurz helfen?* Resmî: *Könnten Sie mir bitte weiterhelfen?* Akademik: *Im Folgenden soll untersucht werden, inwiefern diese Annahme zutrifft.*",
          "examples": [],
          "pitfalls": [
            "Hocaya \"Hi\" ile mail başlatmak.",
            "Arkadaşa gereksiz ağır akademik dil kullanmak.",
            "Resmî yazıda duygu patlaması: *Ich bin total genervt* yerine *Ich möchte darauf hinweisen, dass ...*"
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Ein sprachlich angemessener Text orientiert sich nicht nur am Thema, sondern auch an der Beziehung zwischen Schreibendem und Empfänger. Während eine Nachricht an Freunde kurz und direkt sein darf, erfordert eine E-Mail an eine Universität eine höfliche, strukturierte und sachliche Form.",
          "questions": [
            {
              "q": "Metne göre dil uygunluğu neye bağlıdır?",
              "a": "Konuya ve alıcıyla ilişkiye bağlıdır."
            },
            {
              "q": "Üniversiteye e-posta nasıl olmalıdır?",
              "a": "Kibar, yapılandırılmış ve nesnel."
            }
          ]
        },
        {
          "type": "speaking",
          "prompt": "Aynı talebi 3 kişiye söyle: arkadaş, hoca, belediye memuru.",
          "modelPhrases": [
            "Das klingt umgangssprachlich.",
            "Bitte formulieren Sie sachlich.",
            "Eine förmliche E-Mail ist hier angemessen.",
            "Der Text ist wissenschaftlich formuliert."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "nesnel",
              "back": "sachlich"
            },
            {
              "front": "resmî",
              "back": "förmlich"
            },
            {
              "front": "muhataba uygun",
              "back": "adressatengerecht"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Samimi kalıbı resmîleştir: Schick mir die Infos.",
              "back": "Könnten Sie mir bitte die Informationen zusenden?"
            },
            {
              "front": "✍️ Akademik başlangıç yaz: \"Bu metinde ... incelenecek.\"",
              "back": "In diesem Text wird untersucht, ..."
            },
            {
              "front": "✍️ Yanlış tonu düzelt: Ich will sofort eine Antwort.",
              "back": "Ich wäre Ihnen für eine zeitnahe Rückmeldung dankbar."
            },
            {
              "front": "✍️ \"muhataba uygun\" Almanca?",
              "back": "adressatengerecht"
            },
            {
              "front": "✍️ \"Bu ifade fazla günlük\" çevir.",
              "back": "Diese Formulierung ist zu umgangssprachlich."
            },
            {
              "front": "✍️ Aynı fikri 2 kayıtla yaz: \"Bunu anlamadım.\"",
              "back": "Ich verstehe das nicht. / Diese Passage ist für mich nicht ganz nachvollziehbar."
            }
          ]
        },
        {
          "type": "culture",
          "title": "C1",
          "bodyMd": "Avusturya'da akademik ve resmi unvanlar daha görünürdür. *Herr/Frau Magister, Doktor, Professor* gibi unvanlarla karşılaşabilirsin. Emin değilsen aşırı samimi olmamak daha güvenlidir.",
          "austria": true
        },
        {
          "type": "task",
          "instruction": "Bir üniversite danışmanına 6 cümlelik resmi e-posta taslağı yaz."
        }
      ]
    },
    {
      "id": "c1m01-l3",
      "order": 3,
      "title": "Nüans, Ölçülülük ve Akademik Tavır",
      "canDo": "Kesin, yumuşatılmış ve dengeli ifadeleri ayırt edip C1 düzeyinde kullanabilirim.",
      "estMinutes": 14,
      "blocks": [
        {
          "type": "vocab",
          "title": "C1 Kelime / Redemittel",
          "items": [
            {
              "de": "tendenziell",
              "tr": "eğilim olarak",
              "example": {
                "de": "Tendenziell nimmt die Nutzung zu.",
                "tr": "Kullanım eğilim olarak artıyor."
              }
            },
            {
              "de": "in gewissem Maße",
              "tr": "bir ölçüde",
              "example": {
                "de": "Das stimmt in gewissem Maße.",
                "tr": "Bu bir ölçüde doğru."
              }
            },
            {
              "de": "unter bestimmten Umständen",
              "tr": "belirli koşullarda",
              "example": {
                "de": "Das kann unter bestimmten Umständen sinnvoll sein.",
                "tr": "Bu belirli koşullarda mantıklı olabilir."
              }
            },
            {
              "de": "nicht zwangsläufig",
              "tr": "zorunlu olarak değil",
              "example": {
                "de": "Das führt nicht zwangsläufig zu besseren Ergebnissen.",
                "tr": "Bu zorunlu olarak daha iyi sonuçlara yol açmaz."
              }
            },
            {
              "de": "kaum zu bestreiten",
              "tr": "inkâr edilmesi zor",
              "example": {
                "de": "Es ist kaum zu bestreiten, dass ...",
                "tr": "... olduğu inkâr edilmesi zor."
              }
            },
            {
              "de": "relativieren",
              "tr": "mutlaklığı yumuşatmak",
              "example": {
                "de": "Man sollte diese Aussage relativieren.",
                "tr": "Bu ifadeyi yumuşatmak gerekir."
              }
            }
          ]
        },
        {
          "type": "grammar",
          "title": "Dilbilgisi / Strateji",
          "explanationMd": "C1'de güçlü görünmek, her şeyi kesin söylemek değildir. Güçlü ifade çoğu zaman ölçülüdür: *Es ist kaum zu bestreiten, dass digitale Medien den Alltag verändert haben. Dennoch bedeutet dies nicht zwangsläufig, dass alle Veränderungen positiv sind.*",
          "examples": [],
          "pitfalls": [
            "Her yerde *immer, nie, alle, niemand* kullanmak.",
            "Karşı fikri tamamen yok saymak.",
            "\"Belki\" deyip argümanı zayıflatmak yerine kontrollü kalıplar kullanmamak."
          ]
        },
        {
          "type": "reading",
          "title": "Okuma Metni",
          "textDe": "Eine überzeugende Stellungnahme zeichnet sich dadurch aus, dass sie weder übertreibt noch ausweicht. Sie benennt eine klare Position, erkennt aber zugleich Grenzen und Gegenargumente an. Gerade diese Balance wirkt auf C1-Niveau sprachlich reif.",
          "questions": [
            {
              "q": "İkna edici metin ne yapmaz?",
              "a": "Ne abartır ne de konudan kaçar."
            },
            {
              "q": "C1'de olgunluk neyle oluşur?",
              "a": "Net pozisyon + sınır + karşı argüman dengesiyle."
            }
          ]
        },
        {
          "type": "speaking",
          "prompt": "90 saniye: \"Sosyal medya zararlı mı?\" Mutlak cevap verme. Ölçülü konuş.",
          "modelPhrases": [
            "Tendenziell nimmt die Nutzung zu.",
            "Das stimmt in gewissem Maße.",
            "Das kann unter bestimmten Umständen sinnvoll sein.",
            "Das führt nicht zwangsläufig zu besseren Ergebnissen."
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "bir ölçüde",
              "back": "in gewissem Maße"
            },
            {
              "front": "zorunlu olarak değil",
              "back": "nicht zwangsläufig"
            },
            {
              "front": "belirli koşullarda",
              "back": "unter bestimmten Umständen"
            }
          ]
        },
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "✍️ Kesin ifadeyi yumuşat: Alle Jugendlichen sind abhängig vom Handy.",
              "back": "Viele Jugendliche nutzen ihr Handy sehr intensiv; von Abhängigkeit kann jedoch nicht in jedem Fall gesprochen werden."
            },
            {
              "front": "✍️ \"zorunlu olarak değil\" Almanca?",
              "back": "nicht zwangsläufig"
            },
            {
              "front": "✍️ Cümleyi tamamla: Das ist unter bestimmten Umständen ...",
              "back": "Örn. sinnvoll/problematisch/nachvollziehbar."
            },
            {
              "front": "✍️ \"Bu bir ölçüde doğru\" çevir.",
              "back": "Das stimmt in gewissem Maße."
            },
            {
              "front": "✍️ Karşı fikir girişi yaz.",
              "back": "Dem lässt sich entgegenhalten, dass ..."
            },
            {
              "front": "✍️ Bir C1 cümle yaz: sosyal medya + olumlu ama sınırlı.",
              "back": "Örn. Soziale Medien können den Zugang zu Informationen erleichtern, sofern die Quellen kritisch geprüft werden."
            }
          ]
        },
        {
          "type": "culture",
          "title": "C1",
          "bodyMd": "Avusturya'daki tartışma kültüründe özellikle üniversite ortamında \"ölçülü karşı çıkma\" önemlidir: *Ich sehe Ihren Punkt, allerdings ...* kalıbı sert görünmeden fikir ayrılığı yaratır.",
          "austria": true
        },
        {
          "type": "task",
          "instruction": "Bir konuda çok kesin 5 Türkçe iddia yaz, sonra hepsini C1 Almancada ölçülü hale getir."
        }
      ]
    }
  ],
  "test": {
    "id": "c1m01-test",
    "title": "C1 Zihniyeti ve Kayıt Yönetimi — Modül Testi",
    "items": [
      {
        "kind": "mc",
        "promptMd": "**differenziert** — Türkçe karşılığı nedir?",
        "options": [
          "muhataba uygun",
          "resmî",
          "inkâr edilmesi zor",
          "nüanslı, ayrıntılı"
        ],
        "correctIndex": 3
      },
      {
        "kind": "mc",
        "promptMd": "**präzise** — Türkçe karşılığı nedir?",
        "options": [
          "inkâr edilmesi zor",
          "net, kesin",
          "nesnel, sakin",
          "yüzeysel"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**nachvollziehbar** — Türkçe karşılığı nedir?",
        "options": [
          "belirli koşullarda",
          "anlaşılır, takip edilebilir",
          "yüzeysel",
          "uygunsuz"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**oberflächlich** — Türkçe karşılığı nedir?",
        "options": [
          "resmî",
          "muhataba uygun",
          "yüzeysel",
          "inkâr edilmesi zor"
        ],
        "correctIndex": 2
      },
      {
        "kind": "mc",
        "promptMd": "**vielschichtig** — Türkçe karşılığı nedir?",
        "options": [
          "çok katmanlı",
          "muhataba uygun",
          "mutlaklığı yumuşatmak",
          "bir ölçüde"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**sich beziehen auf + Akk.** — Türkçe karşılığı nedir?",
        "options": [
          "muhataba uygun",
          "... ile ilgili olmak / atıfta bulunmak",
          "inkâr edilmesi zor",
          "günlük/samimi dil"
        ],
        "correctIndex": 1
      },
      {
        "kind": "mc",
        "promptMd": "**umgangssprachlich** — Türkçe karşılığı nedir?",
        "options": [
          "günlük/samimi dil",
          "bir ölçüde",
          "çok katmanlı",
          "resmî"
        ],
        "correctIndex": 0
      },
      {
        "kind": "mc",
        "promptMd": "**sachlich** — Türkçe karşılığı nedir?",
        "options": [
          "bir ölçüde",
          "nesnel, sakin",
          "muhataba uygun",
          "çok katmanlı"
        ],
        "correctIndex": 1
      }
    ],
    "passScore": 60
  }
};
