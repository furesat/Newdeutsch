import type { Module } from '@/types/content';

export const m10: Module = {
  id: 'm10',
  order: 10,
  title: 'İş, Eğitim ve Üniversite',
  titleDe: 'Arbeit, Bildung & Universität',
  goal: 'Mesleği/öğrenimi anlatmak, üniversite kelimelerini kullanmak, "Avusturya\'da okumak istiyorum" diyebilmek.',
  icon: 'GraduationCap',
  lessons: [
    {
      id: 'm10-l1',
      order: 1,
      title: 'İş ve Ofis',
      canDo: 'Nerede/ne iş yaptığımı anlatabilir, "zorundayım/-ebilirim" diyebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'İş',
          items: [
            { de: 'die Arbeit / der Job', tr: 'iş', pron: 'arbayt / cob' },
            { de: 'die Firma', tr: 'şirket', pron: 'firma', article: 'die' },
            { de: 'das Büro', tr: 'ofis', pron: 'büro', article: 'das' },
            { de: 'der Kollege / die Kollegin', tr: 'iş arkadaşı', pron: 'kolege(in)' },
            { de: 'der Chef / die Chefin', tr: 'patron/yönetici', pron: 'şef(in)' },
            { de: 'die Besprechung', tr: 'toplantı', pron: 'beşprehung', article: 'die' },
            { de: 'das Projekt', tr: 'proje', pron: 'proyekt', article: 'das' },
            { de: 'der Computer / der Laptop', tr: 'bilgisayar', pron: 'kompyuta / leptop' },
            { de: 'selbstständig', tr: 'serbest çalışan', pron: 'zelpşt-iştendih' },
            { de: 'das Homeoffice', tr: 'evden çalışma', pron: 'hom-ofis', article: 'das' },
            { de: 'die Pause', tr: 'mola', pron: 'pauze', article: 'die', plural: 'die Pausen' },
            { de: 'der Feierabend', tr: 'mesai bitişi', pron: 'fayır-aabınt', article: 'der' },
            { de: 'Teilzeit / Vollzeit', tr: 'yarı zamanlı / tam zamanlı', pron: 'tayl-tsayt / fol-tsayt' },
            { de: 'verdienen', tr: '(para) kazanmak', pron: 'fer-diinın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Şimdiki zaman + "müssen/können"',
          explanationMd:
            'Nerede: *Ich **arbeite bei** Google / **in einer** Firma / **im** Büro.* Ne: *Ich **mache** Content / **schreibe** E-Mails.* Zorunluluk: *Ich **muss** heute arbeiten.* İmkân: *Ich **kann** im Homeoffice arbeiten.* (asıl fiil sonda)',
          examples: [{ de: 'Ich arbeite in der IT und ich bin selbstständig.', tr: 'BT’de çalışıyorum ve serbest çalışıyorum.' }],
          pitfalls: [
            'bei + işveren (bei Google), in + şirket türü (in einer Firma), im + yer (im Büro).',
            'müssen/können + mastar sonda: Ich muss heute arbeiten.',
            'selbstständig artikelsiz: Ich bin selbstständig.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İş',
          register: 'informell',
          lines: [
            { speaker: 'Hannelore', de: 'Wo arbeitest du?', tr: 'Nerede çalışıyorsun?' },
            { speaker: 'Gülben', de: 'Ich arbeite in der IT. Ich bin selbstständig.', tr: 'BT’de çalışıyorum. Serbest çalışıyorum.' },
            { speaker: 'Hannelore', de: 'Arbeitest du im Büro?', tr: 'Ofiste mi çalışıyorsun?' },
            { speaker: 'Gülben', de: 'Nein, ich arbeite im Homeoffice. Aber manchmal muss ich zu Besprechungen gehen.', tr: 'Hayır, evden çalışıyorum. Ama bazen toplantılara gitmem gerekiyor.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben arbeitet in der IT und macht Content. Sie arbeitet meistens im Homeoffice. Jeden Tag schreibt sie E-Mails und macht Videos. Am Montag hat sie immer ein Meeting.',
          textTr: 'Gülben BT’de çalışır ve içerik üretir. Genelde evden çalışır. Her gün e-posta yazar ve video çeker. Pazartesi hep bir toplantısı var.',
          questions: [
            { q: 'Wo arbeitet Gülben meistens?', a: 'im Homeoffice.' },
            { q: 'Was macht sie jeden Tag?', a: 'E-Mails schreiben und Videos machen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wo arbeitest du?', answer: 'Wo arbeitest du?', tr: 'Nerede çalışıyorsun?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Ich arbeite in der IT. Ich bin ___.', blanks: [{ answer: 'selbstständig' }], audioText: 'Ich arbeite in der IT. Ich bin selbstständig.', hint: 'BT’de çalışıyorum. Serbest çalışıyorum.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"BT’de çalışıyorum."', answer: 'Ich arbeite in der IT' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Serbest çalışıyorum."', answer: 'Ich bin selbstständig', alts: ['Ich bin selbststaendig'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'müssen: "Bugün çalışmam gerek."', answer: 'Ich muss heute arbeiten' },
            { kind: 'translate', direction: 'tr-de', prompt: 'können: "Evden çalışabilirim."', answer: 'Ich kann im Homeoffice arbeiten' },
            { kind: 'fill', promptMd: 'bei/in/im: Ich arbeite ___ Google, ___ einer Firma, ___ Büro.', blanks: [{ answer: 'bei' }, { answer: 'in' }, { answer: 'im' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir e-posta yazmam gerek."', answer: 'Ich muss eine E-Mail schreiben' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Firma', right: 'şirket' }, { left: 'das Büro', right: 'ofis' }, { left: 'die Kollegin', right: 'iş arkadaşı (kadın)' }, { left: 'die Besprechung', right: 'toplantı' }, { left: 'selbstständig', right: 'serbest çalışan' }] },
            { kind: 'order', promptMd: '„Ofiste mi çalışıyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Arbeitest', 'du', 'im', 'Büro?'], answer: 'Arbeitest du im Büro?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Evden kaç gün çalışıyor?', audioText: 'Ich arbeite drei Tage im Büro und zwei Tage im Homeoffice.', options: ['İki', 'Üç', 'Beş'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Heute um zehn Uhr haben wir eine Besprechung.', statement: 'Die Besprechung ist um zehn Uhr.', answer: true, explanation: 'um zehn Uhr = saat onda → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'İşini anlat: nerede + ne yaparsın + bir "muss" cümlesi.',
          modelPhrases: ['Ich arbeite in der IT. = Bilişim (IT) alanında çalışıyorum.', 'Ich mache Content und schreibe E-Mails. = İçerik üretirim ve e-posta yazarım.', 'Manchmal muss ich zu Besprechungen gehen. = Bazen toplantılara gitmem gerekir.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Nerede çalışıyorsun?', back: 'Wo arbeitest du?' },
            { front: 'Serbest çalışıyorum', back: 'Ich bin selbstständig' },
            { front: 'evden çalışma', back: 'das Homeoffice' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Bewerbung & AMS',
          bodyMd:
            'İş başvurusu = **Bewerbung**; özgeçmiş = **Lebenslauf**. İş arayanlar için devlet kurumu **AMS (Arbeitsmarktservice)**. Çalışma izni, AB dışı vatandaşlar için oturum statüsüne bağlıdır (örn. **Rot-Weiß-Rot–Karte**). Öğrenciler kısıtlı saatlerde çalışabilir.',
        },
        {
          type: 'task',
          instruction: 'Mesleğini/işini 5 cümleyle anlat (yer, görevler, çalışma şekli, bir "muss" cümlesi).',
        },
      ],
    },
    {
      id: 'm10-l2',
      order: 2,
      title: 'Üniversite ve Öğrenim',
      canDo: 'Üniversite kelimelerini kullanabilir, ne okuduğumu/okumak istediğimi söyleyebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Üniversite',
          items: [
            { de: 'die Universität / die Uni', tr: 'üniversite', pron: 'univerzitet / uni', article: 'die' },
            { de: 'studieren', tr: '(üniversitede) okumak', pron: 'iştudiirın' },
            { de: 'das Studium', tr: 'öğrenim', pron: 'iştudyum', article: 'das' },
            { de: 'der Student / die Studentin', tr: 'öğrenci', pron: 'iştudent(in)' },
            { de: 'das Fach / das Studienfach', tr: 'bölüm/ders', pron: 'fah', article: 'das' },
            { de: 'die Vorlesung', tr: 'ders (anlatım)', pron: 'for-leezung', article: 'die' },
            { de: 'das Seminar', tr: 'seminer', pron: 'zeminar', article: 'das' },
            { de: 'die Prüfung', tr: 'sınav', pron: 'prüfung', article: 'die' },
            { de: 'die Note', tr: 'not', pron: 'note', article: 'die' },
            { de: 'die Bibliothek', tr: 'kütüphane', pron: 'biblio-teek', article: 'die' },
            { de: 'Informatik', tr: 'bilgisayar bilimi', pron: 'informatik' },
            { de: 'Mediendesign', tr: 'medya tasarımı', pron: 'medyen-dizayn' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "studieren" vs "lernen" + möchten',
          explanationMd:
            '**studieren** = üniversitede bölüm okumak: *Ich studiere Informatik.* **lernen** = öğrenmek/çalışmak: *Ich lerne Deutsch. / Ich lerne für die Prüfung.* İstek: *Ich **möchte** Informatik **studieren**.* (möchten + mastar sonda)',
          examples: [{ de: 'Ich möchte an der Universität Wien studieren.', tr: 'Viyana Üniversitesi’nde okumak istiyorum.' }],
          pitfalls: [
            'studieren (üniversite bölümü) ≠ lernen (genel öğrenme).',
            'für die Prüfung lernen = sınava çalışmak ("studieren für" değil).',
            'die Universität dişil → an der Universität studieren.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Okuma planı',
          register: 'informell',
          lines: [
            { speaker: 'Benedikt', de: 'Studierst du?', tr: 'Üniversitede okuyor musun?' },
            { speaker: 'Gülben', de: 'Noch nicht, aber ich möchte studieren.', tr: 'Henüz değil, ama okumak istiyorum.' },
            { speaker: 'Benedikt', de: 'Welches Fach?', tr: 'Hangi bölüm?' },
            { speaker: 'Gülben', de: 'Informatik oder Mediendesign.', tr: 'Bilgisayar bilimi ya da medya tasarımı.' },
            { speaker: 'Benedikt', de: 'Und wo?', tr: 'Nerede?' },
            { speaker: 'Gülben', de: 'An der Universität Wien. Aber zuerst muss ich gut Deutsch lernen.', tr: 'Viyana Üniversitesi’nde. Ama önce iyi Almanca öğrenmem gerek.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Mert studiert Wirtschaft an der Universität Wien. Er hat jeden Tag Vorlesungen. Er lernt oft in der Bibliothek. Nächste Woche hat er eine Prüfung, deshalb lernt er viel.',
          textTr: 'Mert Viyana Üniversitesi’nde iktisat okuyor. Her gün dersleri var. Sık sık kütüphanede çalışır. Gelecek hafta bir sınavı var, bu yüzden çok çalışıyor.',
          questions: [
            { q: 'Was studiert Mert?', a: 'Wirtschaft.' },
            { q: 'Warum lernt er viel?', a: 'Er hat eine Prüfung.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'studieren/lernen: Ich ___ Informatik. Ich ___ Deutsch.', blanks: [{ answer: 'studiere' }, { answer: 'lerne' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bilgisayar bilimi okumak istiyorum."', answer: 'Ich möchte Informatik studieren', alts: ['Ich moechte Informatik studieren'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Sınava çalışıyorum."', answer: 'Ich lerne für die Prüfung', alts: ['Ich lerne fuer die Pruefung'] },
            { kind: 'fill', promptMd: 'studieren: du ___ , sie (o-kadın) ___ .', blanks: [{ answer: 'studierst' }, { answer: 'studiert' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Her gün dersim var."', answer: 'Ich habe jeden Tag Vorlesungen' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kütüphanede çalışıyorum."', answer: 'Ich lerne in der Bibliothek' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Vorlesung', right: 'ders (anlatım)' }, { left: 'die Prüfung', right: 'sınav' }, { left: 'die Note', right: 'not' }, { left: 'die Bibliothek', right: 'kütüphane' }, { left: 'studieren', right: '(üniversitede) okumak' }] },
            { kind: 'order', promptMd: '„Hangi bölümü okuyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Welches', 'Fach', 'studierst', 'du?'], answer: 'Welches Fach studierst du?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Hangi bölümü okuyor?', audioText: 'Ich studiere Informatik an der Universität Wien.', options: ['Medya tasarımı', 'Bilgisayar bilimi', 'Tıp'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Morgen habe ich eine Prüfung. Heute lerne ich in der Bibliothek.', statement: 'Die Prüfung ist heute.', answer: false, explanation: 'Prüfung morgen = sınav yarın → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Ne okumak istediğini anlat: bölüm + üniversite + "zuerst muss ich Deutsch lernen".',
          modelPhrases: ['Ich möchte Informatik studieren. = Bilgisayar bilimleri okumak istiyorum.', 'An der Universität Wien. = Viyana Üniversitesi’nde.', 'Zuerst muss ich gut Deutsch lernen. = Önce iyi Almanca öğrenmem gerekiyor.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bilgisayar bilimi okumak istiyorum', back: 'Ich möchte Informatik studieren' },
            { front: 'sınav', back: 'die Prüfung' },
            { front: 'Hangi bölüm?', back: 'Welches Fach?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Ders türleri & Matura',
          bodyMd:
            'Ders türleri: **Vorlesung** (VO, anlatım), **Übung** (UE), **Seminar** (SE). Üniversiteye kayıt = **Inskription/Immatrikulation**. Lise diploması/giriş hakkı = **Matura** (Türk diploması için **denklik** gerekir).',
        },
        {
          type: 'task',
          instruction: '"Mein Traumstudium" hakkında 5 cümle yaz (bölüm + üniversite + neden + Deutsch hedefi).',
        },
      ],
    },
    {
      id: 'm10-l3',
      order: 3,
      title: 'Hedef Anlatma ve Başvuru',
      canDo: "Avusturya'da neden okumak istediğimi basitçe anlatabilirim.",
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Hedef & başvuru',
          items: [
            { de: 'das Ziel', tr: 'hedef', pron: 'tsiil', article: 'das' },
            { de: 'der Plan', tr: 'plan', pron: 'plan', article: 'der' },
            { de: 'die Zukunft', tr: 'gelecek', pron: 'tsukunft', article: 'die' },
            { de: 'die Zulassung', tr: 'kabul (admission)', pron: 'tsulasung', article: 'die' },
            { de: 'die Bewerbung', tr: 'başvuru', pron: 'beverbung', article: 'die' },
            { de: 'das Zeugnis', tr: 'diploma/karne', pron: 'tsoyknis', article: 'das' },
            { de: 'der Sprachkurs', tr: 'dil kursu', pron: 'şprah-kurs', article: 'der' },
            { de: 'das Niveau', tr: 'seviye', pron: 'nivo', article: 'das' },
            { de: 'bestehen', tr: 'sınavı geçmek', pron: 'beşteen' },
            { de: 'sich bewerben', tr: 'başvurmak', pron: 'zih beverbın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 hedef/plan kalıpları (möchten / wollen + denn)',
          explanationMd:
            '*Ich **möchte** in Österreich **studieren**.* · *Ich **will** B2 **erreichen**.* (wollen = kararlı istemek) Sebep (denn = çünkü, sıra bozmaz): *Ich lerne viel Deutsch, **denn** ich möchte studieren.* Zorunluluk: *Zuerst **muss** ich die Prüfung **bestehen**.*',
          examples: [{ de: 'Ich lerne jetzt A1, denn ich fange bei null an.', tr: 'Şimdi A1 öğreniyorum, çünkü sıfırdan başlıyorum.' }],
          pitfalls: [
            'möchten (yumuşak) vs wollen (kararlı) — ikisi de doğru, ton farkı.',
            'denn sıra bozmaz (fiil 2.): A1’de "weil" yerine "denn" daha güvenli.',
            'bestehen = sınavı geçmek; die Prüfung bestehen (Akkusativ).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Gelecek planları',
          register: 'informell',
          lines: [
            { speaker: 'Resi', de: 'Was sind deine Pläne für die Zukunft?', tr: 'Gelecek planların ne?' },
            { speaker: 'Gülben', de: 'Ich möchte in Wien studieren.', tr: 'Viyana’da okumak istiyorum.' },
            { speaker: 'Resi', de: 'Welches Niveau brauchst du dafür?', tr: 'Bunun için hangi seviye gerekiyor?' },
            { speaker: 'Gülben', de: 'B2. Ich lerne jetzt A1, denn ich fange bei null an.', tr: 'B2. Şimdi A1 öğreniyorum, çünkü sıfırdan başlıyorum.' },
            { speaker: 'Resi', de: 'Du schaffst das!', tr: 'Bunu başaracaksın!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülbens Ziel ist klar: Sie möchte in Österreich an der Universität studieren. Zuerst lernt sie Deutsch — Schritt für Schritt von A1 bis B2. Sie lernt jeden Tag, denn sie hat ein großes Ziel.',
          textTr: 'Gülben’in hedefi net: Avusturya’da üniversitede okumak istiyor. Önce Almanca öğreniyor — adım adım A1’den B2’ye. Her gün çalışıyor, çünkü büyük bir hedefi var.',
          questions: [
            { q: 'Was ist Gülbens Ziel?', a: 'in Österreich studieren.' },
            { q: 'Wie lernt sie?', a: 'jeden Tag, Schritt für Schritt.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Avusturya’da okumak istiyorum."', answer: 'Ich möchte in Österreich studieren', alts: ['Ich moechte in Oesterreich studieren', 'Ich möchte in Oesterreich studieren'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"B2’ye ulaşmak istiyorum."', answer: 'Ich will B2 erreichen' },
            { kind: 'translate', direction: 'tr-de', prompt: 'denn ile: "Çok çalışıyorum, çünkü okumak istiyorum."', answer: 'Ich lerne viel, denn ich möchte studieren', alts: ['Ich lerne viel denn ich möchte studieren', 'Ich lerne viel, denn ich moechte studieren'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Önce sınavı geçmem gerek."', answer: 'Zuerst muss ich die Prüfung bestehen', alts: ['Zuerst muss ich die Pruefung bestehen'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Gelecek planların ne?"', answer: 'Was sind deine Pläne für die Zukunft', alts: ['Was sind deine Pläne für die Zukunft?', 'Was sind deine Plaene fuer die Zukunft'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Sıfırdan başlıyorum."', answer: 'Ich fange bei null an' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'das Ziel', right: 'hedef' }, { left: 'die Bewerbung', right: 'başvuru' }, { left: 'das Zeugnis', right: 'diploma/karne' }, { left: 'der Sprachkurs', right: 'dil kursu' }, { left: 'bestehen', right: 'sınavı geçmek' }] },
            { kind: 'order', promptMd: '„Gelecek için planların neler?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'sind', 'deine', 'Pläne', 'für', 'die', 'Zukunft?'], answer: 'Was sind deine Pläne für die Zukunft?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Hedefi ne?', audioText: 'Mein Ziel ist B2. Dann bewerbe ich mich an der Uni.', options: ['A2 seviyesi', 'Yeni bir iş', 'B2 seviyesi'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Ich mache einen Sprachkurs und lerne jeden Tag.', statement: 'Die Person lernt nur am Wochenende.', answer: false, explanation: 'jeden Tag = her gün → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Hedefini 4 cümlede anlat: ne istersin + nerede + hangi seviye + bir "muss/denn" cümlesi.',
          modelPhrases: ['Ich möchte in Österreich studieren. = Avusturya’da okumak istiyorum.', 'Ich will B2 erreichen. = B2 seviyesine ulaşmak istiyorum.', 'Zuerst muss ich die Prüfung bestehen. = Önce sınavı geçmem gerekiyor.', 'Ich lerne viel Deutsch, denn ich möchte studieren. = Çok Almanca çalışıyorum, çünkü üniversitede okumak istiyorum.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Avusturya’da okumak istiyorum', back: 'Ich möchte in Österreich studieren' },
            { front: 'hedef', back: 'das Ziel' },
            { front: 'sınavı geçmek', back: 'die Prüfung bestehen' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Üniversite yolu',
          bodyMd:
            'Çoğu Almanca bölüm **B2/C1** ister. Dilin yetmezse hazırlık = **Vorstudienlehrgang (VWU)**. Kayıt = **Inskription**; öğrenci temsilciliği = **ÖH**. AB dışı için harç = **Studienbeitrag** (~€363 + ÖH). Lise diploma **denkliği** şarttır; bazen **Studienberechtigungsprüfung** gerekebilir.',
        },
        {
          type: 'task',
          instruction: '"Warum möchte ich in Österreich studieren?" başlıklı 5 cümlelik bir metin yaz (möchten + wollen + denn + muss kullan).',
        },
      ],
    },
  ],
  test: {
    id: 'm10-test',
    title: 'Modül 10 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: '"BT’de çalışıyorum."', answer: 'Ich arbeite in der IT' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Serbest çalışıyorum."', answer: 'Ich bin selbstständig', alts: ['Ich bin selbststaendig'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'müssen: "Bugün çalışmam gerek."', answer: 'Ich muss heute arbeiten' },
      { kind: 'fill', promptMd: 'studieren/lernen: Ich ___ Informatik. Ich ___ Deutsch.', blanks: [{ answer: 'studiere' }, { answer: 'lerne' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bilgisayar bilimi okumak istiyorum."', answer: 'Ich möchte Informatik studieren', alts: ['Ich moechte Informatik studieren'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Avusturya’da okumak istiyorum."', answer: 'Ich möchte in Österreich studieren', alts: ['Ich moechte in Oesterreich studieren'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'denn ile: "Çok çalışıyorum, çünkü okumak istiyorum."', answer: 'Ich lerne viel, denn ich möchte studieren', alts: ['Ich lerne viel denn ich möchte studieren'] },
      { kind: 'mc', promptMd: '🇦🇹 Üniversite öncesi dil hazırlık programı:', options: ['Vorstudienlehrgang (VWU)', 'AMS', 'Matura'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Nasıl çalışıyor?', audioText: 'Ich arbeite Teilzeit, von neun bis eins.', options: ['Yarı zamanlı', 'Tam zamanlı', 'Hiç çalışmıyor'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Ich lerne Deutsch, denn ich möchte in Wien studieren.', statement: 'Die Person möchte in Wien studieren.', answer: true, explanation: 'in Wien studieren = Viyana\'da okumak → richtig.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Firma', right: 'şirket' }, { left: 'das Büro', right: 'ofis' }, { left: 'die Prüfung', right: 'sınav' }, { left: 'die Bibliothek', right: 'kütüphane' }, { left: 'das Ziel', right: 'hedef' }] },
      { kind: 'order', promptMd: '„Nerede çalışıyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Wo', 'arbeitest', 'du?'], answer: 'Wo arbeitest du?' },
    ],
  },
};
