// Oteller, Maria Alm, kış ve yaz. Bilgi kaynakları ve tarihleri: docs/EDER_TEAM.md (Aralık 2026).
import type { TeamModule } from './build';

export const m01: TeamModule = {
  n: 1,
  title: ['Otellerimiz', 'Our hotels'],
  de: 'Unsere Hotels',
  goal: ['Üç otelimizi tanıtabilir, misafire doğru bilgiyi verebilirim.', 'I can introduce our three hotels and give guests the right information.'],
  icon: 'Hotel',
  lessons: [
    {
      title: ['Üç otel, üç tarz', 'Three hotels, three styles'],
      can: ['Hangi otel kimin için, basitçe anlatabilirim.', 'I can say which hotel suits whom.'],
      min: 12,
      words: [
        { w: ['das Hotel', 'otel', 'hotel'], pl: 'die Hotels', ex: ['Das Hotel Frida hat 93 Zimmer.', 'Frida Otel’in 93 odası var.', 'Hotel Frida has 93 rooms.'] },
        { w: ['das Zimmer', 'oda', 'room'], pl: 'die Zimmer', ex: ['Das Zimmer ist ruhig.', 'Oda sessiz.', 'The room is quiet.'] },
        { w: ['der Gast', 'misafir', 'guest'], pl: 'die Gäste', ex: ['Der Gast kommt aus Wien.', 'Misafir Viyana’dan geliyor.', 'The guest comes from Vienna.'] },
        { w: ['der Dorfplatz', 'köy meydanı', 'village square'], pl: 'die Dorfplätze', ex: ['Das Hotel Eder ist am Dorfplatz.', 'Eder Otel köy meydanında.', 'Hotel Eder is on the village square.'] },
        { w: ['die Familie', 'aile', 'family'], pl: 'die Familien', ex: ['Das Frida ist für Familien.', 'Frida aileler için.', 'The Frida is for families.'] },
        { w: ['der Erwachsene', 'yetişkin', 'adult'], pl: 'die Erwachsenen', ex: ['Das Hotel Sepp ist nur für Erwachsene.', 'Sepp Otel yalnızca yetişkinler için.', 'Hotel Sepp is for adults only.'] },
        { w: ['das Bergquellwasser', 'dağ kaynağı suyu', 'mountain spring water'], ex: ['Im Pool ist Bergquellwasser.', 'Havuzda dağ kaynağı suyu var.', 'There is mountain spring water in the pool.'] },
        { w: ['nur', 'sadece', 'only'], ex: ['Das Hotel ist nur für Erwachsene.', 'Otel sadece yetişkinler için.', 'The hotel is for adults only.'] },
        { w: ['gehören zu', '-e ait olmak', 'to belong to'], ex: ['Drei Hotels gehören zur Eder Collection.', 'Eder Collection’a üç otel ait.', 'Three hotels belong to the Eder Collection.'] },
        { w: ['liegen', 'bulunmak (konum)', 'to be located'], ex: ['Das Frida liegt an der Hochkönigstraße.', 'Frida, Hochkönigstraße üzerinde.', 'The Frida is on Hochkönigstraße.'] },
      ],
      dialogue: {
        at: ['Telefonda: Hangi otel uygun?', 'On the phone: which hotel fits?'],
        lines: [
          ['Lena', 'Eder Hotels, griaß di, hier ist Lena.', 'Eder Hotels, merhaba, ben Lena.', 'Eder Hotels, hello, this is Lena.'],
          ['Martin', 'Hallo! Wir sind zwei Erwachsene und zwei Kinder. Welches Hotel passt?', 'Merhaba! İki yetişkin, iki çocuğuz. Hangi otel uygun?', 'Hello! We are two adults and two children. Which hotel suits us?'],
          ['Lena', 'Das Frida! Das ist unser Familienhotel.', 'Frida! O bizim aile otelimiz.', 'The Frida! That is our family hotel.'],
          ['Martin', 'Und das Hotel Sepp?', 'Peki Sepp Otel?', 'And Hotel Sepp?'],
          ['Lena', 'Das Sepp ist nur für Erwachsene.', 'Sepp sadece yetişkinler için.', 'The Sepp is for adults only.'],
          ['Martin', 'Alles klar. Wie viele Zimmer hat das Frida?', 'Anladım. Frida’nın kaç odası var?', 'Got it. How many rooms does the Frida have?'],
          ['Lena', 'Das Frida hat 93 Zimmer.', 'Frida’nın 93 odası var.', 'The Frida has 93 rooms.'],
        ],
      },
      grammar: {
        title: ['haben ve sein: otel hakkında konuşmak', 'haben and sein: talking about the hotel'],
        md: [
          '**haben** = sahip olmak, **sein** = olmak. Otel için: *Das Hotel **hat** 93 Zimmer. Es **ist** in Maria Alm.* Birden çok otel: *Die Hotels **haben** … Sie **sind** …*',
          '**haben** = to have, **sein** = to be. For the hotel: *Das Hotel **hat** 93 Zimmer. Es **ist** in Maria Alm.* For several hotels: *Die Hotels **haben** … Sie **sind** …*',
        ],
        ex: [
          ['Das Frida hat 93 Zimmer.', 'Frida’nın 93 odası var.', 'The Frida has 93 rooms.'],
          ['Das Hotel Eder ist am Dorfplatz.', 'Eder Otel köy meydanında.', 'Hotel Eder is on the village square.'],
          ['Wir haben drei Hotels in Maria Alm.', 'Maria Alm’de üç otelimiz var.', 'We have three hotels in Maria Alm.'],
        ],
        pit: [['"Das Hotel haben 93 Zimmer" yanlış: tek otel → hat.', 'Not "Das Hotel haben 93 Zimmer": one hotel → hat.']],
      },
      reading: {
        title: ['Üç evimiz', 'Our three houses'],
        text: [
          'In Maria Alm gibt es drei Eder Hotels. Das Hotel Eder ist am Dorfplatz. Das Hotel Sepp ist nur für Erwachsene. Das Frida ist ein Familienhotel und hat 93 Zimmer. Alle drei Hotels sind im Salzburger Land.',
          'Maria Alm’de üç Eder oteli var. Eder Otel köy meydanında. Sepp Otel sadece yetişkinler için. Frida bir aile oteli ve 93 odası var. Üç otel de Salzburg eyaletinde.',
          'There are three Eder hotels in Maria Alm. Hotel Eder is on the village square. Hotel Sepp is for adults only. The Frida is a family hotel and has 93 rooms. All three hotels are in the province of Salzburg.',
        ],
        qa: [['Wo ist das Hotel Eder?', 'Am Dorfplatz.'], ['Für wen ist das Hotel Sepp?', 'Nur für Erwachsene.'], ['Wie viele Zimmer hat das Frida?', '93 Zimmer.']],
      },
      note: {
        title: ['İsimlerin yazılışı', 'How the names are written'],
        md: [
          'Resmî yazılış: **Hotel eder** (Alpine Lifestyle), **Hotel SEPP** (Adults Only), **EdeR FriDa** (Family Time). Şirket: **Eder Hotels GmbH**, Am Dorfplatz 5, 5761 Maria Alm. Derslerde okuma kolaylığı için "Eder", "Sepp", "Frida" yazıyoruz; misafire yazarken resmî yazılışı kullan.',
          'Official spelling: **Hotel eder** (Alpine Lifestyle), **Hotel SEPP** (Adults Only), **EdeR FriDa** (Family Time). Company: **Eder Hotels GmbH**, Am Dorfplatz 5, 5761 Maria Alm. The lessons write "Eder", "Sepp", "Frida" because it is easier to read; use the official spelling when you write to guests.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Bir çift çocuksuz, sakin tatil istiyor. Hangi otel?', 'A couple wants a quiet holiday without children. Which hotel?'], o: ['Hotel Sepp', 'Hotel Frida', 'Beide sind Familienhotels'] },
        { k: 'fill', q: 'Das Frida ___ 93 Zimmer.', a: 'hat', hint: ['haben', 'haben'] },
        { k: 'fill', q: 'Das Hotel Eder ___ am Dorfplatz.', a: 'ist', alts: ['liegt'], hint: ['sein', 'sein'] },
        { k: 'order', s: ['Das Hotel Sepp ist nur für Erwachsene.', 'Sepp Otel sadece yetişkinler için.', 'Hotel Sepp is for adults only.'] },
        { k: 'tf', text: 'Das Frida ist ein Familienhotel. Es hat 93 Zimmer.', s: 'Das Frida ist nur für Erwachsene.', a: false },
        { k: 'dict', s: ['Das Frida hat 93 Zimmer.', 'Frida’nın 93 odası var.', 'The Frida has 93 rooms.'] },
      ],
      spot: [['Das Hotel haben 93 Zimmer.', 2, 'hat', ['Tek otel (das Hotel) → hat.', 'One hotel (das Hotel) → hat.']]],
      speak: [
        ['Das Frida ist unser Familienhotel.', 'Frida bizim aile otelimiz.', 'The Frida is our family hotel.'],
        ['Das Hotel Sepp ist nur für Erwachsene.', 'Sepp Otel sadece yetişkinler için.', 'Hotel Sepp is for adults only.'],
        ['Das Hotel Eder ist am Dorfplatz.', 'Eder Otel köy meydanında.', 'Hotel Eder is on the village square.'],
      ],
    },
    {
      title: ['Saatler ve hikâyemiz', 'Times and our story'],
      can: ['Giriş, çıkış ve yemek saatlerini söyleyebilirim.', 'I can give check-in, check-out and meal times.'],
      min: 13,
      words: [
        { w: ['die Anreise', 'varış, giriş günü', 'arrival'], pl: 'die Anreisen', ex: ['Die Anreise im Frida ist ab 15 Uhr.', 'Frida’da giriş saat 15’ten itibaren.', 'Arrival at the Frida is from 3 pm.'] },
        { w: ['die Abreise', 'ayrılış, çıkış günü', 'departure'], pl: 'die Abreisen', ex: ['Die Abreise im Frida ist bis 11 Uhr.', 'Frida’da çıkış en geç saat 11.', 'Departure at the Frida is by 11 am.', 'En el Frida la salida es hasta las 11 h.'] },
        { w: ['ab', '-den itibaren', 'from (a time)'], ex: ['Ab 15 Uhr ist das Zimmer im Frida fertig.', 'Frida’da oda saat 15’ten itibaren hazır.', 'The room at the Frida is ready from 3 pm.', 'En el Frida la habitación está lista a partir de las 15 h.'] },
        { w: ['bis', '-e kadar', 'until, by'], ex: ['Im Eder gibt es bis 10:30 Uhr Frühstück.', 'Eder’de kahvaltı 10.30’a kadar.', 'Breakfast at the Eder is until 10:30.', 'En el Eder hay desayuno hasta las 10:30.'] },
        { w: ['das Frühstück', 'kahvaltı', 'breakfast'], ex: ['Das Frühstück im Eder beginnt um 7:30 Uhr.', 'Eder’de kahvaltı 7.30’da başlıyor.', 'Breakfast at the Eder starts at 7:30.'] },
        { w: ['das Abendessen', 'akşam yemeği', 'dinner'], pl: 'die Abendessen', ex: ['Das Abendessen im Eder beginnt um 18 Uhr.', 'Eder’de akşam yemeği saat 18’de başlıyor.', 'Dinner at the Eder starts at 6 pm.', 'En el Eder la cena empieza a las 18 h.'] },
        { w: ['geöffnet', 'açık (işletme)', 'open'], ex: ['Die Rezeption im Frida ist bis 21 Uhr geöffnet.', 'Frida’nın resepsiyonu 21’e kadar açık.', 'Reception at the Frida is open until 9 pm.', 'La recepción del Frida está abierta hasta las 21 h.'] },
        { w: ['die Geschichte', 'tarih, hikâye', 'history, story'], pl: 'die Geschichten', ex: ['Unsere Geschichte beginnt 1961.', 'Hikâyemiz 1961’de başlıyor.', 'Our story begins in 1961.'] },
        { w: ['der Stall', 'ahır', 'stable'], pl: 'die Ställe', ex: ['Früher war hier ein Pferdestall.', 'Eskiden burada at ahırı vardı.', 'There used to be a horse stable here.'] },
        { w: ['der Gastgeber', 'ev sahibi', 'host'], pl: 'die Gastgeber', ex: ['Wir sind rund 160 Gastgeber.', 'Yaklaşık 160 ev sahibiyiz.', 'We are about 160 hosts.'] },
      ],
      dialogue: {
        at: ['Frida resepsiyonu: Saat soran misafir', 'Frida reception: a guest asks about times'],
        lines: [
          ['Petra', 'Hallo! Wann können wir ins Zimmer?', 'Merhaba! Odaya ne zaman girebiliriz?', 'Hello! When can we go to our room?'],
          ['Murat', 'Ab 15 Uhr. Ihr könnt aber das Gepäck schon hierlassen.', 'Saat 15’ten itibaren. Ama bagajınızı şimdiden bırakabilirsiniz.', 'From 3 pm. But you can already leave your luggage here.'],
          ['Petra', 'Super. Und wann gibt es Frühstück?', 'Süper. Kahvaltı ne zaman?', 'Great. And when is breakfast?'],
          ['Murat', 'Von 7 Uhr bis 10:30 Uhr.', 'Saat 7’den 10.30’a kadar.', 'From 7 to 10:30.'],
          ['Petra', 'Und wann müssen wir am Sonntag abreisen?', 'Pazar günü ne zaman çıkmamız gerekiyor?', 'And when do we have to leave on Sunday?'],
          ['Murat', 'Bis 11 Uhr bitte.', 'Saat 11’e kadar lütfen.', 'By 11 o’clock, please.'],
        ],
      },
      grammar: {
        title: ['ab, bis, von … bis, um', 'ab, bis, von … bis, um'],
        md: [
          '**um** 15 Uhr = saat tam 15’te · **ab** 15 Uhr = 15’ten itibaren · **bis** 11 Uhr = 11’e kadar · **von** 7 **bis** 10:30 Uhr = 7’den 10.30’a. Saat ifadesiyle başlarsan fiil yine ikinci sırada: **Ab 15 Uhr** ist das Zimmer fertig.',
          '**um** 15 Uhr = at 3 pm · **ab** 15 Uhr = from 3 pm · **bis** 11 Uhr = by/until 11 · **von** 7 **bis** 10:30 Uhr = from 7 to 10:30. If you start with the time, the verb still comes second: **Ab 15 Uhr** ist das Zimmer fertig.',
        ],
        ex: [
          ['Die Anreise im Sepp ist ab 15 Uhr.', 'Sepp’te giriş 15’ten itibaren.', 'Arrival at the Sepp is from 3 pm.'],
          ['Brunch gibt es im Sepp von 7:30 bis 13 Uhr.', 'Sepp’te brunch 7.30’dan 13’e kadar.', 'Brunch at the Sepp is from 7:30 to 1 pm.'],
          ['Im Eder beginnt die Anreise um 14 Uhr.', 'Eder’de giriş saat 14’te başlıyor.', 'At the Eder arrival starts at 2 pm.'],
        ],
        pit: [['"in 15 Uhr" yok: um 15 Uhr.', 'Never "in 15 Uhr": um 15 Uhr.']],
      },
      reading: {
        title: ['1961’den bugüne', 'From 1961 to today'],
        text: [
          'Im Jahr 1961 kauft Opa Sepp einen Pferdestall am Dorfplatz in Maria Alm. Er macht daraus einen Gasthof mit wenigen Zimmern. Seine Frau Franzi arbeitet mit. Heute führt sein Enkel Sepp Schwaiger mit seiner Frau Tanja den Familienbetrieb. Im Team arbeiten rund 160 Gastgeber.',
          'Dede Sepp 1961’de Maria Alm köy meydanında bir at ahırı alıyor. Onu birkaç odalı bir hana çeviriyor. Eşi Franzi de birlikte çalışıyor. Bugün aile işletmesini torunu Sepp Schwaiger, eşi Tanja ile yönetiyor. Ekipte yaklaşık 160 ev sahibi çalışıyor.',
          'In 1961 Grandpa Sepp buys a horse stable on the village square in Maria Alm. He turns it into an inn with a few rooms. His wife Franzi works with him. Today his grandson Sepp Schwaiger runs the family business with his wife Tanja. About 160 hosts work in the team.',
        ],
        qa: [['Was kauft Opa Sepp 1961?', 'Einen Pferdestall.'], ['Wer führt den Betrieb heute?', 'Sepp Schwaiger mit seiner Frau Tanja.'], ['Wie viele Gastgeber arbeiten im Team?', 'Rund 160.']],
      },
      note: {
        title: ['Saat tablosu (Aralık 2026)', 'Timetable (December 2026)'],
        md: [
          '**Eder:** giriş 14’ten, çıkış 11’e kadar, resepsiyon 8–22, kahvaltı 7.30–10.30, akşam 18–20. **Sepp:** giriş 15’ten, çıkış 12’ye kadar, resepsiyon 8–17.30, brunch 7.30–13, akşam 18.30–20. **Frida:** giriş 15’ten, çıkış 11’e kadar, resepsiyon 7.30–21, kahvaltı 7–10.30, öğle 12–14, Jause 14–17, akşam 17.30–20.30. Saatler değişebilir; emin değilsen resepsiyona sor.',
          '**Eder:** check-in from 2 pm, check-out by 11, reception 8–22, breakfast 7:30–10:30, dinner 18–20. **Sepp:** check-in from 3 pm, check-out by 12, reception 8–17:30, brunch 7:30–13, dinner 18:30–20. **Frida:** check-in from 3 pm, check-out by 11, reception 7:30–21, breakfast 7–10:30, lunch 12–14, Jause 14–17, dinner 17:30–20:30. Times can change; if unsure, ask reception.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Frida’da giriş saati?', 'Check-in time at the Frida?'], o: ['ab 15 Uhr', 'ab 11 Uhr', 'ab 18 Uhr'] },
        { k: 'fill', q: 'Frühstück gibt es im Frida von 7 Uhr ___ 10:30 Uhr.', a: 'bis' },
        { k: 'fill', q: 'Das Zimmer ist ___ 15 Uhr fertig.', a: 'ab', alts: ['um'], hint: ['-den itibaren', 'from'] },
        { k: 'order', s: ['Die Abreise im Sepp ist bis 12 Uhr.', 'Sepp’te çıkış saat 12’ye kadar.', 'Departure at the Sepp is by 12.', 'En el Sepp la salida es hasta las 12 h.'] },
        { k: 'tf', text: 'Brunch gibt es im Sepp von 7:30 bis 13 Uhr.', s: 'Um 12 Uhr gibt es noch Brunch.', a: true },
        { k: 'say', s: ['Wann gibt es Frühstück?', 'Kahvaltı ne zaman?', 'When is breakfast?'], alts: ['Wann ist Frühstück?', 'Wann ist das Frühstück?'] },
      ],
      spot: [['Die Anreise ist in 15 Uhr.', 3, 'um', ['Saatle birlikte: um (ya da ab).', 'With clock times: um (or ab).']]],
      speak: [
        ['Das Zimmer im Frida ist ab 15 Uhr fertig.', 'Frida’da oda saat 15’ten itibaren hazır.', 'The room at the Frida is ready from 3 pm.', 'La habitación del Frida está lista a partir de las 15 h.'],
        ['Im Frida gibt es von 7 bis 10:30 Uhr Frühstück.', 'Frida’da kahvaltı 7’den 10.30’a kadar.', 'Breakfast at the Frida is from 7 to 10:30.', 'En el Frida hay desayuno de 7 a 10:30.'],
        ['Unsere Geschichte beginnt 1961.', 'Hikâyemiz 1961’de başlıyor.', 'Our story begins in 1961.'],
      ],
    },
  ],
};

export const m02: TeamModule = {
  n: 2,
  title: ['Maria Alm ve çevresi', 'Maria Alm and around'],
  de: 'Maria Alm & Umgebung',
  goal: ['Köyümüzü ve bölgeyi anlatabilir, yol tarif edebilirim.', 'I can describe our village and region and give directions.'],
  icon: 'MapPin',
  lessons: [
    {
      title: ['Köyümüz Maria Alm', 'Our village Maria Alm'],
      can: ['Maria Alm hakkında üç dört cümle kurabilirim.', 'I can say three or four sentences about Maria Alm.'],
      min: 12,
      words: [
        { w: ['das Dorf', 'köy', 'village'], pl: 'die Dörfer', ex: ['Maria Alm ist ein Dorf im Pinzgau.', 'Maria Alm, Pinzgau’da bir köy.', 'Maria Alm is a village in the Pinzgau.'] },
        { w: ['der Berg', 'dağ', 'mountain'], pl: 'die Berge', ex: ['Der Hochkönig ist ein hoher Berg.', 'Hochkönig yüksek bir dağ.', 'The Hochkönig is a high mountain.'] },
        { w: ['die Kirche', 'kilise', 'church'], pl: 'die Kirchen', ex: ['Die Kirche steht in der Mitte vom Dorf.', 'Kilise köyün ortasında.', 'The church is in the middle of the village.'] },
        { w: ['der Kirchturm', 'kilise kulesi', 'church tower'], pl: 'die Kirchtürme', ex: ['Der Kirchturm ist 76 Meter hoch.', 'Kilise kulesi 76 metre yüksekliğinde.', 'The church tower is 76 metres high.'] },
        { w: ['hoch', 'yüksek', 'high'], ex: ['Der Hochkönig ist 2.941 Meter hoch.', 'Hochkönig 2.941 metre yüksekliğinde.', 'The Hochkönig is 2,941 metres high.'] },
        { w: ['das Tal', 'vadi', 'valley'], pl: 'die Täler', ex: ['Das Dorf liegt im Tal.', 'Köy vadide.', 'The village is in the valley.'] },
        { w: ['die Aussicht', 'manzara', 'view'], pl: 'die Aussichten', ex: ['Die Aussicht ist wunderschön.', 'Manzara harika.', 'The view is beautiful.'] },
        { w: ['die Gegend', 'yöre', 'area'], pl: 'die Gegenden', ex: ['Ich kenne die Gegend gut.', 'Yöreyi iyi biliyorum.', 'I know the area well.'] },
        { w: ['berühmt', 'ünlü', 'famous'], ex: ['Die Kirche ist berühmt.', 'Kilise ünlü.', 'The church is famous.'] },
        { w: ['die Wallfahrt', 'hac yürüyüşü', 'pilgrimage'], pl: 'die Wallfahrten', ex: ['Die Almer Wallfahrt ist im August.', 'Alm hac yürüyüşü ağustosta.', 'The Alm pilgrimage is in August.'] },
      ],
      dialogue: {
        at: ['Lobide: Misafir köyü soruyor', 'In the lobby: a guest asks about the village'],
        lines: [
          ['Julia', 'Was können wir uns im Dorf anschauen?', 'Köyde neyi gezebiliriz?', 'What can we look at in the village?'],
          ['Mert', 'Die Kirche! Der Turm ist 76 Meter hoch.', 'Kiliseyi! Kulesi 76 metre yüksekliğinde.', 'The church! The tower is 76 metres high.'],
          ['Julia', 'Wow! Und wie heißen die Berge dort?', 'Vay! Peki oradaki dağların adı ne?', 'Wow! And what are those mountains called?'],
          ['Mert', 'Das ist das Steinerne Meer. Und dort ist der Hochkönig.', 'Orası Steinernes Meer. Şurası da Hochkönig.', 'That is the Steinernes Meer. And over there is the Hochkönig.'],
          ['Julia', 'Wie hoch ist der Hochkönig?', 'Hochkönig ne kadar yüksek?', 'How high is the Hochkönig?'],
          ['Mert', 'Fast 3.000 Meter: genau 2.941.', 'Neredeyse 3.000 metre: tam 2.941.', 'Almost 3,000 metres: 2,941 to be exact.'],
        ],
      },
      grammar: {
        title: ['Sıfat ve ölçü: Wie hoch ist …?', 'Adjectives and measures: Wie hoch ist …?'],
        md: [
          '**Wie** + sıfat ile ölçü sorarsın: *Wie hoch? Wie weit? Wie alt?* Cevapta ölçü sıfattan önce gelir: *Der Turm ist **76 Meter hoch**.*',
          'Ask for measures with **wie** + adjective: *Wie hoch? Wie weit? Wie alt?* In the answer the number comes before the adjective: *Der Turm ist **76 Meter hoch**.*',
        ],
        ex: [
          ['Wie hoch ist der Hochkönig?', 'Hochkönig ne kadar yüksek?', 'How high is the Hochkönig?'],
          ['Maria Alm liegt 802 Meter hoch.', 'Maria Alm 802 metre yükseklikte.', 'Maria Alm is at 802 metres.'],
          ['Wie weit ist es ins Dorf?', 'Köye ne kadar uzak?', 'How far is it to the village?'],
        ],
        pit: [['"hoch" isimden önce "hoh-" olur: ein hoher Berg.', 'Before a noun "hoch" becomes "hoh-": ein hoher Berg.']],
      },
      reading: {
        title: ['Maria Alm am Steinernen Meer', 'Maria Alm am Steinernen Meer'],
        text: [
          'Maria Alm liegt im Pinzgau, im Bundesland Salzburg. Das Dorf liegt 802 Meter hoch. Im Norden sieht man das Steinerne Meer. Die Kirche hat einen sehr hohen, spitzen Turm. Jedes Jahr im August gehen viele Menschen von Maria Alm über das Steinerne Meer zum Königssee. Das ist die Almer Wallfahrt.',
          'Maria Alm, Salzburg eyaletinde, Pinzgau’da. Köy 802 metre yükseklikte. Kuzeyde Steinernes Meer görülür. Kilisenin çok yüksek, sivri bir kulesi var. Her yıl ağustosta pek çok kişi Maria Alm’den Steinernes Meer üzerinden Königssee’ye yürür. Buna Almer Wallfahrt denir.',
          'Maria Alm is in the Pinzgau, in the province of Salzburg. The village is at 802 metres. To the north you see the Steinernes Meer. The church has a very tall, pointed tower. Every August many people walk from Maria Alm over the Steinernes Meer to the Königssee. That is the Almer Wallfahrt.',
        ],
        qa: [['Wo liegt Maria Alm?', 'Im Pinzgau, im Bundesland Salzburg.'], ['Wie hoch liegt das Dorf?', '802 Meter hoch.'], ['Wann ist die Almer Wallfahrt?', 'Im August.']],
      },
      note: {
        title: ['"Steinernes Meer" ne demek?', 'What does "Steinernes Meer" mean?'],
        md: [
          'Kelime anlamı "taş deniz". Deniz değil: kireçtaşından geniş bir dağ kütlesi. Köyün resmî adı **Maria Alm am Steinernen Meer**. Yerliler kısaca "**Oim**" (Alm) der. Almer Wallfahrt, 24 Ağustos’tan sonraki cumartesi yapılır.',
          'Literally "stone sea". It is no sea: it is a wide limestone mountain massif. The village’s full name is **Maria Alm am Steinernen Meer**. Locals often just say "**Oim**" (Alm). The Almer Wallfahrt takes place on the Saturday after 24 August.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Hochkönig kaç metre?', 'How high is the Hochkönig?'], o: ['2.941 Meter', '802 Meter', '76 Meter'] },
        { k: 'fill', q: 'Der Kirchturm ist 76 Meter ___.', a: 'hoch' },
        { k: 'order', s: ['Maria Alm liegt im Pinzgau.', 'Maria Alm Pinzgau’da.', 'Maria Alm is in the Pinzgau.'] },
        { k: 'tf', text: 'Das Steinerne Meer ist ein Gebirge.', s: 'Im Steinernen Meer kann man mit dem Schiff fahren.', a: false },
        { k: 'fill', q: 'Wie ___ ist es ins Dorf?', a: 'weit', hint: ['uzaklık', 'distance'] },
        { k: 'say', s: ['Die Aussicht ist wunderschön.', 'Manzara harika.', 'The view is beautiful.'], alts: ['Die Aussicht ist sehr schön.', 'Die Aussicht ist schön.'] },
      ],
      spot: [['Wie hohe ist der Kirchturm?', 1, 'hoch', ['ist ile sıfat ek almaz: hoch.', 'With ist the adjective has no ending: hoch.']]],
      speak: [
        ['Maria Alm liegt im Pinzgau.', 'Maria Alm Pinzgau’da.', 'Maria Alm is in the Pinzgau.'],
        ['Der Kirchturm ist 76 Meter hoch.', 'Kilise kulesi 76 metre yüksekliğinde.', 'The church tower is 76 metres high.'],
        ['Dort ist der Hochkönig.', 'Şurası Hochkönig.', 'Over there is the Hochkönig.'],
      ],
    },
    {
      title: ['Yol tarifi ve geziler', 'Directions and trips'],
      can: ['Misafire yol tarif edebilir, gezi önerebilirim.', 'I can give directions and suggest a trip.'],
      min: 12,
      words: [
        { w: ['links', 'sol, solda', 'left'], ex: ['Geh hier links.', 'Buradan sola git.', 'Go left here.'] },
        { w: ['rechts', 'sağ, sağda', 'right'], ex: ['Die Bank ist rechts.', 'Banka sağda.', 'The bank is on the right.'] },
        { w: ['geradeaus', 'düz', 'straight ahead'], ex: ['Geht immer geradeaus.', 'Hep düz gidin.', 'Keep going straight ahead.'] },
        { w: ['die Haltestelle', 'durak', 'bus stop'], pl: 'die Haltestellen', ex: ['Die Haltestelle ist beim Hotel.', 'Durak otelin yanında.', 'The bus stop is by the hotel.'] },
        { w: ['der Bus', 'otobüs', 'bus'], pl: 'die Busse', ex: ['Der Bus fährt nach Saalfelden.', 'Otobüs Saalfelden’e gidiyor.', 'The bus goes to Saalfelden.'] },
        { w: ['der Bahnhof', 'tren istasyonu', 'railway station'], pl: 'die Bahnhöfe', ex: ['Der nächste Bahnhof ist in Saalfelden.', 'En yakın istasyon Saalfelden’de.', 'The nearest station is in Saalfelden.'] },
        { w: ['zu Fuß', 'yürüyerek', 'on foot'], ex: ['Ins Dorf könnt ihr zu Fuß gehen.', 'Köye yürüyerek gidebilirsiniz.', 'You can walk to the village.'] },
        { w: ['der Ausflug', 'gezi', 'trip, outing'], pl: 'die Ausflüge', ex: ['Wir machen heute einen Ausflug.', 'Bugün geziye çıkıyoruz.', 'We are going on a trip today.'] },
        { w: ['empfehlen', 'önermek', 'to recommend'], ex: ['Was kannst du empfehlen?', 'Ne önerebilirsin?', 'What can you recommend?'] },
        { w: ['in der Nähe', 'yakında', 'nearby'], ex: ['Die Gondel ist in der Nähe.', 'Teleferik yakında.', 'The gondola is nearby.'] },
      ],
      dialogue: {
        at: ['Eder’in önünde: Yol soran misafir', 'In front of the Eder: a guest asks the way'],
        lines: [
          ['Daniel', 'Entschuldige, wie kommen wir zur Natrunbahn?', 'Pardon, Natrunbahn’a nasıl gideriz?', 'Excuse me, how do we get to the Natrunbahn?'],
          ['Emma', 'Das ist ganz in der Nähe. Ihr könnt zu Fuß gehen.', 'Çok yakın. Yürüyerek gidebilirsiniz.', 'It is very close. You can walk.'],
          ['Daniel', 'Super. Und wo ist der nächste Bahnhof?', 'Süper. En yakın tren istasyonu nerede?', 'Great. And where is the nearest railway station?'],
          ['Emma', 'In Saalfelden. Dorthin fährt ein Bus.', 'Saalfelden’de. Oraya otobüs gidiyor.', 'In Saalfelden. There is a bus.'],
          ['Daniel', 'Wo ist die Haltestelle?', 'Durak nerede?', 'Where is the bus stop?'],
          ['Emma', 'Ich zeige sie euch auf der Karte.', 'Size haritada göstereyim.', 'I will show you on the map.'],
        ],
      },
      grammar: {
        title: ['nach, zum, zur, in', 'nach, zum, zur, in'],
        md: [
          'Şehir ve köy: **nach** Saalfelden, **nach** Salzburg. Bir yere/kişiye: **zum** Bahnhof (der/das), **zur** Kirche (die). Bir yerin içine: **ins** Dorf, **in die** Berge.',
          'Towns: **nach** Saalfelden, **nach** Salzburg. To a place: **zum** Bahnhof (der/das), **zur** Kirche (die). Into somewhere: **ins** Dorf, **in die** Berge.',
        ],
        ex: [
          ['Der Bus fährt nach Zell am See.', 'Otobüs Zell am See’ye gidiyor.', 'The bus goes to Zell am See.'],
          ['Wie komme ich zur Kirche?', 'Kiliseye nasıl giderim?', 'How do I get to the church?'],
          ['Geht hier rechts zum Dorfplatz.', 'Buradan sağa, köy meydanına gidin.', 'Go right here to the village square.'],
        ],
        pit: [['"zu Saalfelden" değil: nach Saalfelden.', 'Not "zu Saalfelden": nach Saalfelden.']],
      },
      reading: {
        title: ['Üç gezi fikri', 'Three ideas for a trip'],
        text: [
          'Ein Gast fragt: Was kann man in der Nähe machen? Du kannst sagen: Zell am See hat einen schönen See. In Saalfelden gibt es viele Geschäfte und einen Bahnhof. Und die Stadt Salzburg ist perfekt für einen Tagesausflug. Schau immer zuerst auf den Fahrplan!',
          'Misafir soruyor: Yakında ne yapılabilir? Şöyle diyebilirsin: Zell am See’nin güzel bir gölü var. Saalfelden’de çok dükkân ve bir tren istasyonu var. Salzburg şehri ise günübirlik gezi için harika. Önce mutlaka sefer saatlerine bak!',
          'A guest asks: what can you do nearby? You can say: Zell am See has a beautiful lake. Saalfelden has many shops and a railway station. And the city of Salzburg is perfect for a day trip. Always check the timetable first!',
        ],
        qa: [['Wo gibt es einen schönen See?', 'In Zell am See.'], ['Wo ist ein Bahnhof?', 'In Saalfelden.'], ['Was ist perfekt für einen Tagesausflug?', 'Die Stadt Salzburg.']],
      },
      note: {
        title: ['du, ihr, Sie', 'du, ihr, Sie'],
        md: [
          'Dağ otellerinde misafire çoğu zaman **du / ihr** denir ve bizim derslerimiz de böyle. Misafir seninle **Sie** diye konuşuyorsa sen de **Sie** kullan. Ofis, doktor ve resmî yazılarda her zaman **Sie**.',
          'In mountain hotels guests are often addressed with **du / ihr**, and so do our lessons. If a guest says **Sie** to you, answer with **Sie**. In offices, at the doctor and in formal letters always use **Sie**.',
        ],
      },
      ex: [
        { k: 'mc', q: ['"Saalfelden’e giden otobüs" nasıl denir?', 'How do you say "the bus to Saalfelden"?'], o: ['der Bus nach Saalfelden', 'der Bus zu Saalfelden', 'der Bus in Saalfelden hin'] },
        { k: 'fill', q: 'Wie komme ich ___ Kirche?', a: 'zur' },
        { k: 'fill', q: 'Ihr könnt zu ___ gehen.', a: 'Fuß', hint: ['yürüyerek', 'on foot'] },
        { k: 'order', s: ['Geht hier links und dann geradeaus.', 'Buradan sola, sonra düz gidin.', 'Go left here and then straight ahead.'] },
        { k: 'mcb', q: ['Dinle: Misafir ne arıyor?', 'Listen: what is the guest looking for?'], audio: 'Entschuldigung, wo ist hier die nächste Haltestelle?', o: [['otobüs durağını', 'the bus stop'], ['tren istasyonunu', 'the railway station'], ['kiliseyi', 'the church']] },
        { k: 'tf', text: 'Der nächste Bahnhof ist in Saalfelden.', s: 'In Maria Alm ist ein Bahnhof.', a: false },
      ],
      spot: [['Der Bus fährt zu Salzburg.', 3, 'nach', ['Şehirlerle: nach.', 'With towns: nach.']]],
      speak: [
        ['Das ist ganz in der Nähe.', 'Çok yakın.', 'It is very close.'],
        ['Geht hier links und dann geradeaus.', 'Buradan sola, sonra düz gidin.', 'Go left here and then straight ahead.'],
        ['Ich zeige es euch auf der Karte.', 'Size haritada göstereyim.', 'I will show you on the map.'],
      ],
    },
  ],
};

export const m03: TeamModule = {
  n: 3,
  title: ['Kış ve kayak', 'Winter and skiing'],
  de: 'Winter & Skifahren',
  goal: ['Kayak bölgemizi anlatabilir, kayakçı misafire yardım edebilirim.', 'I can explain our ski area and help skiing guests.'],
  icon: 'Snowflake',
  lessons: [
    {
      title: ['Hochkönig kayak bölgesi', 'The Hochkönig ski area'],
      can: ['Kayak bölgesinin temel bilgilerini verebilirim.', 'I can give the key facts about the ski area.'],
      min: 13,
      words: [
        { w: ['Ski fahren', 'kayak yapmak', 'to ski'], ex: ['Viele Gäste fahren hier Ski.', 'Birçok misafir burada kayak yapıyor.', 'Many guests ski here.'] },
        { w: ['die Piste', 'kayak pisti', 'ski slope'], pl: 'die Pisten', ex: ['Die Piste ist heute sehr gut.', 'Pist bugün çok iyi.', 'The slope is very good today.'] },
        { w: ['der Lift', 'teleski, lift', 'ski lift'], pl: 'die Lifte', ex: ['Der Lift fährt heute.', 'Lift bugün çalışıyor.', 'The lift is running today.'] },
        { w: ['die Gondel', 'kabinli teleferik', 'gondola'], pl: 'die Gondeln', ex: ['Die Gondel ist gleich beim Dorf.', 'Teleferik hemen köyün yanında.', 'The gondola is right by the village.'] },
        { w: ['der Schnee', 'kar', 'snow'], ex: ['Heute gibt es viel Schnee.', 'Bugün çok kar var.', 'There is a lot of snow today.'] },
        { w: ['der Skipass', 'kayak kartı', 'ski pass'], pl: 'die Skipässe', ex: ['Den Skipass gibt es an der Kassa.', 'Kayak kartı gişede.', 'You get the ski pass at the ticket office.'] },
        { w: ['die Skischule', 'kayak okulu', 'ski school'], pl: 'die Skischulen', ex: ['Die Kinder gehen in die Skischule.', 'Çocuklar kayak okuluna gidiyor.', 'The children go to ski school.'] },
        { w: ['der Anfänger', 'başlangıç seviyesindeki kişi', 'beginner'], pl: 'die Anfänger', ex: ['Diese Piste ist gut für Anfänger.', 'Bu pist yeni başlayanlar için iyi.', 'This slope is good for beginners.'] },
        { w: ['der Gipfel', 'zirve', 'summit'], pl: 'die Gipfel', ex: ['Die Königstour hat sechs Gipfel.', 'Königstour’da altı zirve var.', 'The Königstour has six peaks.'] },
        { w: ['die Talstation', 'alt istasyon', 'valley station'], pl: 'die Talstationen', ex: ['Das Skidepot ist bei der Talstation.', 'Kayak deposu alt istasyonda.', 'The ski depot is at the valley station.'] },
      ],
      dialogue: {
        at: ['Kahvaltıda: Kayak planı', 'At breakfast: ski plans'],
        lines: [
          ['Tom', 'Wir fahren heute zum ersten Mal hier Ski. Was empfiehlst du?', 'Bugün burada ilk kez kayacağız. Ne önerirsin?', 'We are skiing here for the first time today. What do you recommend?'],
          ['Anna', 'Fahrt ihr gut Ski?', 'İyi kayar mısınız?', 'Are you good skiers?'],
          ['Tom', 'Ja, ziemlich gut.', 'Evet, oldukça iyi.', 'Yes, quite good.'],
          ['Anna', 'Dann macht die Königstour! 35 Kilometer und sechs Gipfel.', 'O zaman Königstour’u yapın! 35 kilometre ve altı zirve.', 'Then do the Königstour! 35 kilometres and six peaks.'],
          ['Tom', 'Klingt super. Wo starten wir?', 'Harika. Nereden başlıyoruz?', 'Sounds great. Where do we start?'],
          ['Anna', 'Direkt in Maria Alm. Startet früh, die Tour dauert lang.', 'Doğrudan Maria Alm’den. Erken başlayın, tur uzun sürüyor.', 'Right here in Maria Alm. Start early, the tour takes a long time.'],
        ],
      },
      grammar: {
        title: ['fahren: Ski fahren', 'fahren: Ski fahren'],
        md: [
          '**fahren** düzensizdir: ich fahre, du **fährst**, er/sie **fährt**, wir fahren, ihr **fahrt**, sie fahren. Kayak: *Ich fahre **Ski***. "Ski" cümlenin sonuna gider: *Sie fährt heute mit den Kindern **Ski**.*',
          '**fahren** is irregular: ich fahre, du **fährst**, er/sie **fährt**, wir fahren, ihr **fahrt**, sie fahren. To ski: *Ich fahre **Ski***. "Ski" goes to the end: *Sie fährt heute mit den Kindern **Ski**.*',
        ],
        ex: [
          ['Fährst du gern Ski?', 'Kayak yapmayı sever misin?', 'Do you like skiing?'],
          ['Meine Kollegin fährt am Sonntag Ski.', 'İş arkadaşım pazar günü kayıyor.', 'My colleague is going skiing on Sunday.'],
          ['Fahrt ihr heute die Königstour?', 'Bugün Königstour’u mu yapıyorsunuz?', 'Are you doing the Königstour today?'],
        ],
        pit: [['"Ich mache Ski" değil: Ich fahre Ski. "Ski" [şi] diye okunur.', 'Not "Ich mache Ski": Ich fahre Ski. "Ski" sounds like "she".']],
      },
      reading: {
        title: ['Rakamlarla kayak bölgemiz', 'Our ski area in numbers'],
        text: [
          'Das Skigebiet Hochkönig verbindet drei Orte: Maria Alm, Dienten und Mühlbach. Es gibt rund 120 Kilometer Pisten und 34 Lifte. Die bekannteste Tour ist die Königstour. Sie ist 35 Kilometer lang und geht über sechs Gipfel. Das Skigebiet gehört zu Ski amadé.',
          'Hochkönig kayak bölgesi üç yeri bağlar: Maria Alm, Dienten ve Mühlbach. Yaklaşık 120 kilometre pist ve 34 lift var. En bilinen tur Königstour. 35 kilometre uzunluğunda ve altı zirveden geçiyor. Bölge, Ski amadé’ye ait.',
          'The Hochkönig ski area connects three villages: Maria Alm, Dienten and Mühlbach. There are about 120 kilometres of slopes and 34 lifts. The best-known tour is the Königstour. It is 35 kilometres long and crosses six peaks. The ski area is part of Ski amadé.',
        ],
        qa: [['Welche drei Orte verbindet das Skigebiet?', 'Maria Alm, Dienten und Mühlbach.'], ['Wie viele Lifte gibt es?', '34 Lifte.'], ['Wie lang ist die Königstour?', '35 Kilometer.']],
      },
      note: {
        title: ['Pist renkleri', 'Slope colours'],
        md: [
          '**Blau** = kolay, **Rot** = orta, **Schwarz** = zor. Sezon 2026/27’de tam işletme 4 Nisan 2027’ye kadar planlı; hava ve kar durumuna bağlı. Güncel lift ve pist durumu için misafiri hochkoenig.at’e yönlendir, tahmin söyleme.',
          '**Blau** = easy, **Rot** = medium, **Schwarz** = difficult. In 2026/27 full operation is planned until 4 April 2027, depending on snow. For current lifts and slopes send guests to hochkoenig.at; do not guess.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Königstour kaç kilometre?', 'How long is the Königstour?'], o: ['35 Kilometer', '120 Kilometer', '34 Kilometer'] },
        { k: 'fill', q: 'Meine Kollegin ___ heute Ski.', a: 'fährt', hint: ['fahren', 'fahren'] },
        { k: 'mc', q: ['Yeni başlayan misafir için hangi renk?', 'Which colour for a beginner?'], o: ['eine blaue Piste', 'eine rote Piste', 'eine schwarze Piste'] },
        { k: 'order', s: ['Die Königstour hat sechs Gipfel.', 'Königstour’da altı zirve var.', 'The Königstour has six peaks.'] },
        { k: 'tf', text: 'Das Skigebiet Hochkönig hat rund 120 Kilometer Pisten.', s: 'Das Skigebiet verbindet Maria Alm, Dienten und Mühlbach.', a: true },
        { k: 'say', s: ['Heute gibt es viel Schnee.', 'Bugün çok kar var.', 'There is a lot of snow today.'], alts: ['Es gibt heute viel Schnee.'] },
      ],
      spot: [['Er fahrt heute mit den Kindern Ski.', 1, 'fährt', ['er/sie → fährt (ä ile).', 'er/sie → fährt (with ä).']]],
      speak: [
        ['Macht die Königstour!', 'Königstour’u yapın!', 'Do the Königstour!'],
        ['Es gibt rund 120 Kilometer Pisten.', 'Yaklaşık 120 kilometre pist var.', 'There are about 120 kilometres of slopes.'],
        ['Diese Piste ist gut für Anfänger.', 'Bu pist yeni başlayanlar için iyi.', 'This slope is good for beginners.'],
      ],
    },
    {
      title: ['Kayak deposu, Skibus, ekipman', 'Ski room, ski bus, equipment'],
      can: ['Kayakların nereye konacağını ve otobüsü anlatabilirim.', 'I can explain where skis go and how the bus works.'],
      min: 12,
      words: [
        { w: ['das Skidepot', 'kayak deposu', 'ski depot'], pl: 'die Skidepots', ex: ['Das Skidepot im Frida ist im Keller.', 'Frida’da kayak deposu bodrumda.', 'The ski depot at the Frida is in the basement.'] },
        { w: ['der Skischuh', 'kayak ayakkabısı', 'ski boot'], pl: 'die Skischuhe', ex: ['Bitte keine Skischuhe im Zimmer.', 'Odada kayak ayakkabısı olmasın lütfen.', 'No ski boots in the room, please.'] },
        { w: ['der Helm', 'kask', 'helmet'], pl: 'die Helme', ex: ['Vergiss deinen Helm nicht!', 'Kaskını unutma!', 'Don’t forget your helmet!'] },
        { w: ['der Skibus', 'kayak otobüsü', 'ski bus'], pl: 'die Skibusse', ex: ['Der Skibus fährt zur Gondel.', 'Kayak otobüsü teleferiğe gidiyor.', 'The ski bus goes to the gondola.'] },
        { w: ['der Keller', 'bodrum', 'basement'], pl: 'die Keller', ex: ['Der Skiraum ist im Keller.', 'Kayak odası bodrumda.', 'The ski room is in the basement.'] },
        { w: ['der Schlüssel', 'anahtar', 'key'], pl: 'die Schlüssel', ex: ['Den Schlüssel gibt es an der Rezeption.', 'Anahtar resepsiyonda.', 'You get the key at reception.'] },
        { w: ['ausleihen', 'kiralamak, ödünç almak', 'to rent, borrow'], ex: ['Wo kann ich Ski ausleihen?', 'Nereden kayak kiralayabilirim?', 'Where can I rent skis?'] },
        { w: ['trocken', 'kuru', 'dry'], ex: ['Morgen sind die Schuhe trocken.', 'Yarın ayakkabılar kuru olur.', 'The boots will be dry tomorrow.'] },
        { w: ['nass', 'ıslak', 'wet'], ex: ['Die Handschuhe sind nass.', 'Eldivenler ıslak.', 'The gloves are wet.'] },
        { w: ['rodeln', 'kızakla kaymak', 'to toboggan'], ex: ['Am Abend gehen wir rodeln.', 'Akşam kızak kaymaya gidiyoruz.', 'In the evening we go tobogganing.'] },
      ],
      dialogue: {
        at: ['Frida’da: Kayaklar nereye?', 'At the Frida: where do the skis go?'],
        lines: [
          ['Ivana', 'Hallo! Wo können wir die Ski hinstellen?', 'Merhaba! Kayakları nereye koyabiliriz?', 'Hello! Where can we put the skis?'],
          ['Lukas', 'Unten im Keller, im Skidepot.', 'Aşağıda bodrumda, kayak deposunda.', 'Downstairs in the basement, in the ski depot.'],
          ['Ivana', 'Und die nassen Schuhe?', 'Peki ıslak ayakkabılar?', 'And the wet boots?'],
          ['Lukas', 'Auch ins Skidepot, bitte nicht ins Zimmer.', 'Onlar da depoya, lütfen odaya değil.', 'Also in the ski depot, please not in the room.'],
          ['Ivana', 'Wie kommen wir morgen zur Gondel?', 'Yarın teleferiğe nasıl gideriz?', 'How do we get to the gondola tomorrow?'],
          ['Lukas', 'Mit dem Skibus. Er hält beim Hotel.', 'Kayak otobüsüyle. Otelin yanında duruyor.', 'By ski bus. It stops by the hotel.'],
        ],
      },
      grammar: {
        title: ['Wo? / Wohin?: im Keller, in den Keller', 'Wo? / Wohin?: im Keller, in den Keller'],
        md: [
          '**Wo?** (nerede, hareket yok) → **im** Keller, **im** Skidepot. **Wohin?** (nereye, hareket var) → **in den** Keller, **ins** Skidepot. *Die Ski **sind** im Keller. Ich **bringe** sie in den Keller.*',
          '**Wo?** (where, no movement) → **im** Keller, **im** Skidepot. **Wohin?** (where to, movement) → **in den** Keller, **ins** Skidepot. *Die Ski **sind** im Keller. Ich **bringe** sie in den Keller.*',
        ],
        ex: [
          ['Die Schuhe sind im Skidepot.', 'Ayakkabılar kayak deposunda.', 'The boots are in the ski depot.'],
          ['Ich bringe die Schuhe ins Skidepot.', 'Ayakkabıları kayak deposuna götürüyorum.', 'I take the boots to the ski depot.'],
          ['Stellt die Ski bitte in den Keller.', 'Kayakları bodruma koyun lütfen.', 'Please put the skis in the basement.'],
        ],
        pit: [['Hareket yoksa im: Ich bin im Keller.', 'No movement → im: Ich bin im Keller.']],
      },
      reading: {
        title: ['Kayaklar nerede?', 'Where are the skis?'],
        text: [
          'Im Frida ist das Skidepot im Keller. Im Hotel Sepp gibt es einen Bike- und Skiraum im ersten Stock. Gäste vom Eder und vom Sepp können ihre Ski auch im Skidepot bei der Natrunbahn lassen. Das Depot ist nicht weit. Den Schlüssel bekommen die Gäste an der Rezeption.',
          'Frida’da kayak deposu bodrumda. Sepp Otel’de birinci katta bisiklet ve kayak odası var. Eder ve Sepp misafirleri kayaklarını Natrunbahn’daki depoya da bırakabilir. Depo uzak değil. Misafirler anahtarı resepsiyondan alır.',
          'At the Frida the ski depot is in the basement. Hotel Sepp has a bike and ski room on the first floor. Guests of the Eder and the Sepp can also leave their skis in the depot at the Natrunbahn. It is not far. Guests get the key at reception.',
        ],
        qa: [['Wo ist das Skidepot im Frida?', 'Im Keller.'], ['Wo ist der Skiraum im Hotel Sepp?', 'Im ersten Stock.'], ['Wo bekommen die Gäste den Schlüssel?', 'An der Rezeption.']],
      },
      note: {
        title: ['Avusturya’da "Kassa" ve "Jänner"', 'Austrian words: Kassa and Jänner'],
        md: [
          'Burada gişe/kasa **die Kassa** (Almanya’da Kasse), ocak ayı **Jänner** (Januar), bu yıl **heuer**. Kayak kazası gördüğünde: dağda **140** (Bergrettung), her yerde **112** ya da **144**.',
          'Here the ticket desk is **die Kassa** (Kasse in Germany), January is **Jänner**, this year is **heuer**. If you see a ski accident: **140** in the mountains (Bergrettung), **112** or **144** anywhere.',
        ],
      },
      ex: [
        { k: 'fill', q: 'Die Ski sind ___ Keller.', a: 'im' },
        { k: 'mc', q: ['Misafir ıslak ayakkabıyla odaya gidiyor. Ne dersin?', 'A guest walks to the room in wet boots. What do you say?'], o: ['Die Schuhe bitte ins Skidepot bringen.', 'Die Schuhe bitte im Zimmer trocknen.', 'Die Schuhe bitte ins Restaurant bringen.'] },
        { k: 'order', s: ['Der Skibus fährt zur Gondel.', 'Kayak otobüsü teleferiğe gidiyor.', 'The ski bus goes to the gondola.'] },
        { k: 'mcb', q: ['Dinle: Misafir ne istiyor?', 'Listen: what does the guest want?'], audio: 'Wo kann ich hier Ski ausleihen?', o: [['kayak kiralamak', 'to rent skis'], ['kayak satmak', 'to sell skis'], ['kayak okuluna gitmek', 'to go to ski school']] },
        { k: 'tf', text: 'Im Hotel Sepp ist der Skiraum im ersten Stock.', s: 'Der Skiraum im Hotel Sepp ist im Keller.', a: false },
        { k: 'say', s: ['Den Schlüssel gibt es an der Rezeption.', 'Anahtar resepsiyonda.', 'You get the key at reception.'], alts: ['Der Schlüssel ist an der Rezeption.', 'Den Schlüssel bekommt ihr an der Rezeption.'] },
      ],
      spot: [['Die Schuhe sind ins Skidepot.', 3, 'im', ['Hareket yok (sind) → im Skidepot.', 'No movement (sind) → im Skidepot.']]],
      speak: [
        ['Das Skidepot ist im Keller.', 'Kayak deposu bodrumda.', 'The ski depot is in the basement.'],
        ['Der Skibus hält beim Hotel.', 'Kayak otobüsü otelin yanında duruyor.', 'The ski bus stops by the hotel.'],
        ['Bitte keine Skischuhe im Zimmer.', 'Odada kayak ayakkabısı olmasın lütfen.', 'No ski boots in the room, please.'],
      ],
    },
  ],
};

export const m04: TeamModule = {
  n: 4,
  title: ['Yaz, dağlar, hava', 'Summer, mountains, weather'],
  de: 'Sommer, Berge & Wetter',
  goal: ['Yürüyüş önerebilir, havadan konuşabilirim.', 'I can suggest a hike and talk about the weather.'],
  icon: 'Mountain',
  lessons: [
    {
      title: ['Yürüyüş ve yaz', 'Hiking and summer'],
      can: ['Misafire yaz etkinliği önerebilirim.', 'I can suggest summer activities.'],
      min: 12,
      words: [
        { w: ['wandern', 'doğa yürüyüşü yapmak', 'to hike'], ex: ['Im Sommer wandern viele Gäste.', 'Yazın birçok misafir yürüyüş yapıyor.', 'In summer many guests go hiking.'] },
        { w: ['die Alm', 'yayla', 'alpine pasture'], pl: 'die Almen', ex: ['Auf der Alm gibt es eine Jause.', 'Yaylada atıştırmalık var.', 'You can have a snack on the alpine pasture.'] },
        { w: ['die Hütte', 'dağ kulübesi', 'mountain hut'], pl: 'die Hütten', ex: ['Die Hütte hat heute offen.', 'Dağ kulübesi bugün açık.', 'The hut is open today.'] },
        { w: ['der Weg', 'yol', 'path, way'], pl: 'die Wege', ex: ['Der Weg ist leicht.', 'Yol kolay.', 'The path is easy.'] },
        { w: ['der Wanderschuh', 'yürüyüş ayakkabısı', 'hiking boot'], pl: 'die Wanderschuhe', ex: ['Ihr braucht gute Wanderschuhe.', 'İyi yürüyüş ayakkabısı gerekiyor.', 'You need good hiking boots.'] },
        { w: ['das Fahrrad', 'bisiklet', 'bicycle'], pl: 'die Fahrräder', ex: ['Das Fahrrad steht im Bikedepot.', 'Bisiklet bisiklet deposunda.', 'The bike is in the bike depot.'] },
        { w: ['die Karte', 'harita; kart', 'map; card'], pl: 'die Karten', ex: ['Nehmt bitte eine Karte mit.', 'Yanınıza harita alın lütfen.', 'Please take a map with you.'] },
        { w: ['leicht', 'kolay; hafif', 'easy; light'], ex: ['Die Wanderung ist leicht.', 'Yürüyüş kolay.', 'The hike is easy.'] },
        { w: ['anstrengend', 'yorucu', 'tiring'], ex: ['Der Weg ist lang und anstrengend.', 'Yol uzun ve yorucu.', 'The path is long and tiring.'] },
        { w: ['inklusive', 'dahil', 'included'], ex: ['Die Hochkönig Card ist im Sommer inklusive.', 'Hochkönig Card yazın dahil.', 'The Hochkönig Card is included in summer.'] },
      ],
      dialogue: {
        at: ['Resepsiyonda: Çocuklu aile', 'At reception: a family with children'],
        lines: [
          ['Sabine', 'Wir möchten mit den Kindern wandern. Hast du einen Tipp?', 'Çocuklarla yürüyüş yapmak istiyoruz. Bir önerin var mı?', 'We would like to go hiking with the children. Do you have a tip?'],
          ['Mert', 'Ja! Der Wallfahrerweg ist leicht. Er startet am Dorfplatz.', 'Evet! Wallfahrerweg kolay. Köy meydanından başlıyor.', 'Yes! The Wallfahrerweg is easy. It starts on the village square.'],
          ['Sabine', 'Wie lang ist der Weg?', 'Yol ne kadar uzun?', 'How long is the path?'],
          ['Mert', 'Rund neun Kilometer. Das dauert fast drei Stunden.', 'Yaklaşık dokuz kilometre. Neredeyse üç saat sürüyor.', 'About nine kilometres. It takes almost three hours.'],
          ['Sabine', 'Für die Kleinen ist das zu lang.', 'Küçükler için fazla uzun.', 'That is too long for the little ones.'],
          ['Mert', 'Dann geht zum Waldrutschenpark. Kinder lieben ihn!', 'O zaman Waldrutschenpark’a gidin. Çocuklar bayılıyor!', 'Then go to the Waldrutschenpark. Kids love it!'],
        ],
      },
      grammar: {
        title: ['Öneri: Emir kipi (du / ihr)', 'Suggestions: imperative (du / ihr)'],
        md: [
          'Tek kişiye: fiil kökü → *Geh! Nimm! Probier!* Birden çok kişiye: **ihr** biçimi, öznesiz → *Geht! Nehmt! Probiert!* "bitte" ve "doch" yumuşatır: *Geht **doch** auf die Alm!*',
          'To one person: verb stem → *Geh! Nimm! Probier!* To several: the **ihr** form without subject → *Geht! Nehmt! Probiert!* "bitte" and "doch" soften it: *Geht **doch** auf die Alm!*',
        ],
        ex: [
          ['Nehmt genug Wasser mit!', 'Yanınıza yeterince su alın!', 'Take enough water with you!'],
          ['Geh heute auf den Natrun!', 'Bugün Natrun’a çık!', 'Go up the Natrun today!'],
          ['Probiert doch den Kaiserschmarrn!', 'Kaiserschmarrn’ı deneyin!', 'Do try the Kaiserschmarrn!'],
        ],
        pit: [['nehmen: du-emri "Nimm!", ihr-emri "Nehmt!".', 'nehmen: "Nimm!" to one person, "Nehmt!" to several.']],
      },
      reading: {
        title: ['Maria Alm’de yaz', 'Summer in Maria Alm'],
        text: [
          'Im Sommer ist Maria Alm grün und voller Blumen. Die Gäste wandern, fahren Rad oder spielen Golf. Viele fahren mit der Gondel auf den Berg und gehen zu Fuß zurück. Auf einer Hütte essen sie Kaiserschmarrn und trinken einen Almdudler. Die Hochkönig Card ist bei einem Sommerurlaub in unseren Hotels inklusive.',
          'Yazın Maria Alm yemyeşil ve çiçek dolu. Misafirler yürüyüş yapar, bisiklete biner veya golf oynar. Birçoğu teleferikle dağa çıkıp yürüyerek döner. Dağ kulübesinde Kaiserschmarrn yer, Almdudler içerler. Hochkönig Card otellerimizde yaz tatiline dahil.',
          'In summer Maria Alm is green and full of flowers. Guests hike, cycle or play golf. Many take the gondola up the mountain and walk back. In a hut they eat Kaiserschmarrn and drink an Almdudler. The Hochkönig Card is included in a summer holiday at our hotels.',
        ],
        qa: [['Was machen die Gäste im Sommer?', 'Sie wandern, fahren Rad oder spielen Golf.'], ['Was essen sie auf der Hütte?', 'Kaiserschmarrn.'], ['Was ist im Sommer inklusive?', 'Die Hochkönig Card.']],
      },
      note: {
        title: ['Alm, Oim, Jause', 'Alm, Oim, Jause'],
        md: [
          '**Alm** yayladır; köyümüzün adı da buradan gelir. **Jause** ara öğün: ekmek, peynir, Speck. **Kaiserschmarrn** parçalanmış, tatlı bir pankek. **Almdudler** Avusturya’nın otlu gazozu; adında "Alm" var.',
          '**Alm** is an alpine pasture; our village is named after it. **Jause** is a snack: bread, cheese, Speck. **Kaiserschmarrn** is a sweet, torn pancake. **Almdudler** is the Austrian herbal lemonade, with "Alm" in its name.',
        ],
      },
      ex: [
        { k: 'mc', q: ['İki misafire "su alın" dersin:', 'You tell two guests to take water:'], o: ['Nehmt Wasser mit!', 'Nimm Wasser mit!', 'Nehmen Wasser mit!'] },
        { k: 'fill', q: 'Ihr braucht gute ___.', a: 'Wanderschuhe', hint: ['yürüyüş ayakkabısı, çoğul', 'hiking boots'] },
        { k: 'order', s: ['Der Weg ist leicht und schön.', 'Yol kolay ve güzel.', 'The path is easy and beautiful.'] },
        { k: 'tf', text: 'Die Hochkönig Card ist im Sommer inklusive.', s: 'Im Sommer ist die Hochkönig Card dabei.', a: true },
        { k: 'mcb', q: ['Dinle: Yol nasıl?', 'Listen: what is the path like?'], audio: 'Der Weg ist lang und anstrengend.', o: [['uzun ve yorucu', 'long and tiring'], ['kısa ve kolay', 'short and easy'], ['düz ve sıkıcı', 'flat and boring']] },
        { k: 'say', s: ['Hast du einen Tipp?', 'Bir önerin var mı?', 'Do you have a tip?'], alts: ['Hast du einen Tipp für uns?'] },
      ],
      spot: [['Nimmt genug Wasser mit, ihr zwei!', 0, 'Nehmt', ['İki kişiye: Nehmt!', 'To two people: Nehmt!']]],
      speak: [
        ['Der Weg startet am Dorfplatz.', 'Yol köy meydanından başlıyor.', 'The path starts on the village square.'],
        ['Nehmt genug Wasser mit!', 'Yanınıza yeterince su alın!', 'Take enough water with you!'],
        ['Die Hütte hat heute offen.', 'Dağ kulübesi bugün açık.', 'The hut is open today.'],
      ],
    },
    {
      title: ['Hava nasıl?', 'What is the weather like?'],
      can: ['Havayı anlatabilir, misafiri uyarabilirim.', 'I can describe the weather and warn guests.'],
      min: 11,
      words: [
        { w: ['das Wetter', 'hava', 'weather'], ex: ['Das Wetter wird morgen schön.', 'Hava yarın güzel olacak.', 'The weather will be nice tomorrow.'] },
        { w: ['die Sonne', 'güneş', 'sun'], pl: 'die Sonnen', ex: ['Heute scheint die Sonne.', 'Bugün güneş var.', 'The sun is shining today.'] },
        { w: ['der Regen', 'yağmur', 'rain'], ex: ['Am Nachmittag kommt Regen.', 'Öğleden sonra yağmur geliyor.', 'Rain is coming in the afternoon.'] },
        { w: ['das Gewitter', 'gök gürültülü fırtına', 'thunderstorm'], pl: 'die Gewitter', ex: ['Achtung, am Abend kommt ein Gewitter.', 'Dikkat, akşam fırtına geliyor.', 'Careful, a thunderstorm is coming in the evening.'] },
        { w: ['der Nebel', 'sis', 'fog'], pl: 'die Nebel', ex: ['Oben ist Nebel.', 'Yukarıda sis var.', 'There is fog up there.'] },
        { w: ['kalt', 'soğuk', 'cold'], ex: ['Heute ist es sehr kalt.', 'Bugün çok soğuk.', 'It is very cold today.'] },
        { w: ['es schneit', 'kar yağıyor', 'it is snowing'], ex: ['In Maria Alm schneit es.', 'Maria Alm’de kar yağıyor.', 'It is snowing in Maria Alm.'] },
        { w: ['glatt', 'kaygan', 'slippery'], ex: ['Vorsicht, der Weg ist glatt!', 'Dikkat, yol kaygan!', 'Careful, the path is slippery!'] },
        { w: ['minus fünf Grad', 'eksi beş derece', 'minus five degrees'], ex: ['Es hat minus fünf Grad.', 'Hava eksi beş derece.', 'It is minus five degrees.'] },
        { w: ['die Lawine', 'çığ', 'avalanche'], pl: 'die Lawinen', ex: ['Es gibt heute Lawinengefahr.', 'Bugün çığ tehlikesi var.', 'There is a risk of avalanches today.'] },
      ],
      dialogue: {
        at: ['Sabah girişte', 'In the morning at the entrance'],
        lines: [
          ['Felix', 'Guten Morgen! Wie wird das Wetter heute?', 'Günaydın! Bugün hava nasıl olacak?', 'Good morning! What will the weather be like today?'],
          ['Lena', 'Am Vormittag scheint die Sonne. Am Nachmittag schneit es.', 'Öğleden önce güneş var. Öğleden sonra kar yağacak.', 'Sunshine in the morning. In the afternoon it will snow.'],
          ['Felix', 'Und wie kalt ist es?', 'Peki ne kadar soğuk?', 'And how cold is it?'],
          ['Lena', 'Es hat minus fünf Grad. Zieht euch warm an!', 'Eksi beş derece. Kalın giyinin!', 'It is minus five degrees. Dress warmly!'],
          ['Felix', 'Ist der Weg ins Dorf frei?', 'Köye giden yol açık mı?', 'Is the way to the village clear?'],
          ['Lena', 'Ja, aber Vorsicht: Er ist glatt.', 'Evet ama dikkat: kaygan.', 'Yes, but be careful: it is slippery.'],
        ],
      },
      grammar: {
        title: ['es: havadan konuşmak', 'es: talking about the weather'],
        md: [
          'Hava cümlelerinde özne **es**: **Es** schneit. **Es** regnet. **Es** ist kalt. Avusturya’da derece için **Es hat** denir: *Es **hat** minus fünf Grad.* Zaman başa gelirse: *Heute **schneit es**.*',
          'Weather sentences use **es**: **Es** schneit. **Es** regnet. **Es** ist kalt. For temperatures Austrians say **Es hat**: *Es **hat** minus fünf Grad.* With the time first: *Heute **schneit es**.*',
        ],
        ex: [
          ['Morgen regnet es.', 'Yarın yağmur yağıyor.', 'It will rain tomorrow.'],
          ['Es hat heute zehn Grad.', 'Bugün on derece.', 'It is ten degrees today.'],
          ['Oben am Berg ist es windig.', 'Yukarıda dağda rüzgârlı.', 'It is windy up on the mountain.'],
        ],
        pit: [['"Heute es schneit" değil: Heute schneit es.', 'Not "Heute es schneit": Heute schneit es.']],
      },
      reading: {
        title: ['Hava durumu panosu', 'The weather board'],
        text: [
          'Liebe Gäste! Heute scheint in Maria Alm die Sonne. Es hat minus drei Grad im Tal und minus acht Grad am Berg. Am Abend schneit es. Die Wege sind glatt. Bitte seid vorsichtig und zieht warme Schuhe an. Einen schönen Tag!',
          'Sevgili misafirler! Bugün Maria Alm’de güneş var. Vadide eksi üç, dağda eksi sekiz derece. Akşam kar yağacak. Yollar kaygan. Lütfen dikkatli olun ve sıcak ayakkabı giyin. İyi günler!',
          'Dear guests! Today the sun is shining in Maria Alm. It is minus three degrees in the valley and minus eight on the mountain. In the evening it will snow. The paths are slippery. Please be careful and wear warm shoes. Have a nice day!',
        ],
        qa: [['Wie kalt ist es am Berg?', 'Minus acht Grad.'], ['Wann schneit es?', 'Am Abend.'], ['Wie sind die Wege?', 'Glatt.']],
      },
      note: {
        title: ['Dağda hava ciddidir', 'Mountain weather is serious'],
        md: [
          'Dağda hava hızlı değişir. Yazın öğleden sonra fırtına sıktır: erken çıkmayı öner. Çığ durumu için "bilmiyorum" demek doğrudur; misafiri resmî sayfaya yönlendir: **lawine.salzburg.at**.',
          'Weather changes fast in the mountains. In summer thunderstorms are common in the afternoon: suggest an early start. For avalanche risk it is right to say "I don’t know" and point to the official page: **lawine.salzburg.at**.',
        ],
      },
      ex: [
        { k: 'mc', q: ['"Bugün kar yağıyor":', '"It is snowing today":'], o: ['Heute schneit es.', 'Heute es schneit.', 'Heute ist Schneit.'] },
        { k: 'fill', q: 'Es ___ minus fünf Grad.', a: 'hat', alts: ['sind'], hint: ['Avusturya kullanımı', 'Austrian use'] },
        { k: 'order', s: ['Am Nachmittag kommt ein Gewitter.', 'Öğleden sonra fırtına geliyor.', 'A thunderstorm is coming in the afternoon.'] },
        { k: 'mcb', q: ['Dinle: Neden dikkat etmeli?', 'Listen: why be careful?'], audio: 'Vorsicht, der Weg ist glatt!', o: [['yol kaygan', 'the path is slippery'], ['yol kapalı', 'the path is closed'], ['yol uzun', 'the path is long']] },
        { k: 'tf', text: 'Im Tal scheint die Sonne. Oben ist Nebel.', s: 'Am Berg oben ist das Wetter schlechter.', a: true },
        { k: 'say', s: ['Zieht euch warm an!', 'Kalın giyinin!', 'Dress warmly!'] },
      ],
      spot: [['Morgen regnet er in Maria Alm.', 2, 'es', ['Hava cümlesinin öznesi es: Morgen regnet es.', 'Weather sentences use es: Morgen regnet es.']]],
      speak: [
        ['Heute scheint die Sonne.', 'Bugün güneş var.', 'The sun is shining today.'],
        ['Vorsicht, der Weg ist glatt!', 'Dikkat, yol kaygan!', 'Careful, the path is slippery!'],
        ['Es hat minus fünf Grad.', 'Eksi beş derece.', 'It is minus five degrees.'],
      ],
    },
  ],
};
