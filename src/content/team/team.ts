// Aile + havuz + teknik, ekipte çalışmak ve güvenlik, lehçe.
import type { TeamModule } from './build';
import { family3, tech4 } from './more';

export const m09: TeamModule = {
  n: 9,
  title: ['Çocuklar, havuz, teknik', 'Kids, pool, maintenance'],
  de: 'Kinder, Pool & Technik',
  goal: ['Frida’daki ailelere yardım eder, arızayı anlatabilirim.', 'I can help families at the Frida and describe a fault.'],
  icon: 'Baby',
  lessons: [
    {
      title: ['Frida’da aile günü', 'A family day at the Frida'],
      can: ['Çocuklara ve ailelere olanakları anlatabilirim.', 'I can tell families what there is to do.'],
      min: 12,
      words: [
        { w: ['das Kind', 'çocuk', 'child'], pl: 'die Kinder', ex: ['Die Kinder spielen in der Spielewelt.', 'Çocuklar oyun dünyasında oynuyor.', 'The children are playing in the play area.'] },
        { w: ['die Rutsche', 'kaydırak', 'slide'], pl: 'die Rutschen', ex: ['Die Rutsche ist 80 Meter lang.', 'Kaydırak 80 metre uzunluğunda.', 'The slide is 80 metres long.'] },
        { w: ['schwimmen', 'yüzmek', 'to swim'], ex: ['Kann dein Kind schwimmen?', 'Çocuğun yüzebiliyor mu?', 'Can your child swim?'] },
        { w: ['das Schwimmbecken', 'havuz', 'swimming pool'], pl: 'die Schwimmbecken', ex: ['Das Schwimmbecken ist warm.', 'Havuz sıcak.', 'The pool is warm.'] },
        { w: ['aufpassen', 'dikkat etmek, göz kulak olmak', 'to look after, watch out'], ex: ['Bitte passt auf eure Kinder auf.', 'Lütfen çocuklarınıza göz kulak olun.', 'Please keep an eye on your children.'] },
        { w: ['laufen', 'koşmak', 'to run'], ex: ['Bitte nicht laufen, es ist rutschig!', 'Koşma lütfen, kaygan!', 'Please don’t run, it is slippery!'] },
        { w: ['die Malwerkstatt', 'resim atölyesi', 'art workshop'], pl: 'die Malwerkstätten', ex: ['Die Malwerkstatt beginnt um 14 Uhr.', 'Resim atölyesi 14’te başlıyor.', 'The art workshop starts at 2 pm.'] },
        { w: ['das Kino', 'sinema', 'cinema'], pl: 'die Kinos', ex: ['Am Abend gehen wir ins Kino.', 'Akşam sinemaya gidiyoruz.', 'In the evening we go to the cinema.'] },
        { w: ['müde', 'yorgun', 'tired'], ex: ['Die Kinder sind müde.', 'Çocuklar yorgun.', 'The children are tired.'] },
        { w: ['lustig', 'eğlenceli, komik', 'fun, funny'], ex: ['Das war sehr lustig!', 'Çok eğlenceliydi!', 'That was great fun!'] },
      ],
      dialogue: {
        at: ['Wasserwelt’te', 'In the Wasserwelt'],
        lines: [
          ['Emma', 'Hallo! Bitte nicht laufen, der Boden ist nass.', 'Merhaba! Koşma lütfen, zemin ıslak.', 'Hello! Please don’t run, the floor is wet.'],
          ['Jonas', 'Entschuldigung! Wo ist die große Rutsche?', 'Pardon! Büyük kaydırak nerede?', 'Sorry! Where is the big slide?'],
          ['Emma', 'Dort drüben. Sie ist 80 Meter lang!', 'Orada. 80 metre uzunluğunda!', 'Over there. It is 80 metres long!'],
          ['Jonas', 'Cool! Darf ich allein rutschen?', 'Harika! Tek başıma kayabilir miyim?', 'Cool! May I go down on my own?'],
          ['Emma', 'Frag bitte zuerst deine Eltern. Wo sind sie?', 'Önce anne babana sor. Neredeler?', 'Please ask your parents first. Where are they?'],
          ['Jonas', 'Mama ist beim Schwimmbecken.', 'Annem havuzun yanında.', 'Mum is by the pool.'],
        ],
      },
      grammar: {
        title: ['Ricayla yasak: Bitte nicht …', 'Friendly rules: Bitte nicht …'],
        md: [
          'Çocuklara ve misafirlere en kolay kural: **Bitte nicht** + mastar. *Bitte nicht laufen! Bitte nicht springen!* Olumlu söylemek daha naziktir: *Bitte langsam gehen.*',
          'The easiest way to give a rule: **Bitte nicht** + infinitive. *Bitte nicht laufen! Bitte nicht springen!* The positive form is friendlier: *Bitte langsam gehen.*',
        ],
        ex: [
          ['Bitte hier nicht springen!', 'Lütfen buradan atlama!', 'Please don’t jump here!'],
          ['Bitte langsam gehen.', 'Yavaş yürü lütfen.', 'Please walk slowly.'],
          ['Bitte vorher duschen.', 'Önce duş al lütfen.', 'Please take a shower first.'],
        ],
        pit: [['Avusturya ve Güney Almanya’da "laufen" = koşmak.', 'In Austria "laufen" means to run, not to walk.']],
      },
      reading: {
        title: ['Frida’da bir gün', 'A day at the Frida'],
        text: [
          'Im Frida ist immer etwas los. Am Vormittag gehen viele Familien in die Wasserwelt. Dort gibt es ein warmes Schwimmbecken, ein Babybecken und eine 80 Meter lange Rutsche. Von 14 bis 17 Uhr ist die Malwerkstatt offen. Danach spielen die Kinder in der Turnhalle oder gehen ins Kino. Das All-inklusive-Paket heißt "Tuttiii KomPletti".',
          'Frida’da hep bir şeyler oluyor. Öğleden önce birçok aile Wasserwelt’e gidiyor. Orada sıcak havuz, bebek havuzu ve 80 metrelik kaydırak var. 14–17 arası resim atölyesi açık. Sonra çocuklar spor salonunda oynuyor ya da sinemaya gidiyor. Her şey dahil paketin adı "Tuttiii KomPletti".',
          'There is always something going on at the Frida. In the morning many families go to the Wasserwelt. It has a warm pool, a baby pool and an 80-metre slide. The art workshop is open from 2 to 5 pm. Then the children play in the gym or go to the cinema. The all-inclusive package is called "Tuttiii KomPletti".',
        ],
        qa: [['Wie lang ist die Rutsche?', '80 Meter.'], ['Wann ist die Malwerkstatt offen?', 'Von 14 bis 17 Uhr.'], ['Wie heißt das All-inklusive-Paket?', 'Tuttiii KomPletti.']],
      },
      note: {
        title: ['Çocuk güvenliği', 'Child safety'],
        md: [
          'Tek başına ağlayan çocuk: yanında kal, resepsiyonu ara. *"Wie heißt du? Wo sind Mama und Papa?"* Çocuğu otelden çıkarma ve fotoğrafını çekme. Sauna 20–22 arası yalnızca yetişkinler için.',
          'A child crying alone: stay with them and call reception. *"Wie heißt du? Wo sind Mama und Papa?"* Never take a child out of the hotel and never take photos. The sauna is for adults only from 8 to 10 pm.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Çocuk ıslak zeminde koşuyor:', 'A child is running on the wet floor:'], o: ['Bitte nicht laufen!', 'Bitte nicht schwimmen!', 'Bitte nicht essen!'] },
        { k: 'fill', q: 'Die Rutsche ist 80 Meter ___.', a: 'lang' },
        { k: 'order', s: ['Die Malwerkstatt beginnt um 14 Uhr.', 'Resim atölyesi 14’te başlıyor.', 'The art workshop starts at 2 pm.'] },
        { k: 'mcb', q: ['Dinle: Çocuk ne söylüyor?', 'Listen: what does the child say?'], audio: 'Ich finde meine Mama nicht!', o: [['annesini bulamıyor', 'he can’t find his mum'], ['annesi yüzüyor', 'his mum is swimming'], ['annesi yorgun', 'his mum is tired']] },
        { k: 'tf', text: 'Die Sauna ist von 20 bis 22 Uhr nur für Erwachsene.', s: 'Um 21 Uhr dürfen Kinder in die Sauna.', a: false },
        { k: 'say', s: ['Wo sind deine Eltern?', 'Anne baban nerede?', 'Where are your parents?'] },
      ],
      spot: [['Kannst dein Kind schwimmen?', 0, 'Kann', ['dein Kind = es → kann.', 'dein Kind = es → kann.']]],
      speak: [
        ['Bitte nicht laufen, der Boden ist nass!', 'Koşma lütfen, zemin ıslak!', 'Please don’t run, the floor is wet!'],
        ['Die Rutsche ist 80 Meter lang.', 'Kaydırak 80 metre uzunluğunda.', 'The slide is 80 metres long.'],
        ['Kann dein Kind schwimmen?', 'Çocuğun yüzebiliyor mu?', 'Can your child swim?'],
      ],
    },
    {
      title: ['Otel tekniği', 'Hotel maintenance'],
      can: ['Arızayı yeriyle birlikte anlatabilirim.', 'I can describe a fault and where it is.'],
      min: 11,
      words: [
        { w: ['der Haustechniker', 'otel teknisyeni', 'maintenance technician'], pl: 'die Haustechniker', ex: ['Der Haustechniker kommt gleich.', 'Teknisyen hemen geliyor.', 'The technician is coming right away.'] },
        { w: ['das Werkzeug', 'alet', 'tool'], pl: 'die Werkzeuge', ex: ['Das Werkzeug ist in der Werkstatt.', 'Aletler atölyede.', 'The tools are in the workshop.'] },
        { w: ['reparieren', 'tamir etmek', 'to repair'], ex: ['Ich repariere die Dusche.', 'Duşu tamir ediyorum.', 'I am repairing the shower.'] },
        { w: ['der Strom', 'elektrik', 'electricity'], ex: ['Im Zimmer ist kein Strom.', 'Odada elektrik yok.', 'There is no electricity in the room.'] },
        { w: ['die Steckdose', 'priz', 'socket'], pl: 'die Steckdosen', ex: ['Die Steckdose ist neben dem Bett.', 'Priz yatağın yanında.', 'The socket is next to the bed.'] },
        { w: ['der Wasserhahn', 'musluk', 'tap'], pl: 'die Wasserhähne', ex: ['Der Wasserhahn tropft.', 'Musluk damlıyor.', 'The tap is dripping.'] },
        { w: ['die Glühbirne', 'ampul', 'light bulb'], pl: 'die Glühbirnen', ex: ['Ich brauche eine neue Glühbirne.', 'Yeni ampul lazım.', 'I need a new light bulb.'] },
        { w: ['tropfen', 'damlamak', 'to drip'], ex: ['Die Dusche tropft seit gestern.', 'Duş dünden beri damlıyor.', 'The shower has been dripping since yesterday.'] },
        { w: ['dringend', 'acil', 'urgent'], ex: ['Es ist dringend.', 'Acil.', 'It is urgent.'] },
        { w: ['außer Betrieb', 'hizmet dışı', 'out of order'], ex: ['Der Lift im Hotel Sepp ist außer Betrieb.', 'Sepp Otel’in asansörü hizmet dışı.', 'The lift at Hotel Sepp is out of order.'] },
      ],
      dialogue: {
        at: ['Telsizle arıza bildirimi', 'Reporting a fault by radio'],
        lines: [
          ['Lena', 'Hallo Murat, hier ist die Rezeption vom Frida. Hast du kurz Zeit?', 'Merhaba Murat, Frida resepsiyonu. Biraz vaktin var mı?', 'Hi Murat, this is reception at the Frida. Do you have a minute?'],
          ['Murat', 'Ja, was gibt es?', 'Evet, ne oldu?', 'Yes, what is it?'],
          ['Lena', 'In Zimmer 305 tropft der Wasserhahn.', '305’te musluk damlıyor.', 'The tap is dripping in room 305.'],
          ['Murat', 'Ist es dringend?', 'Acil mi?', 'Is it urgent?'],
          ['Lena', 'Ja, die Gäste kommen um 15 Uhr.', 'Evet, misafirler 15’te geliyor.', 'Yes, the guests arrive at 3 pm.'],
          ['Murat', 'Passt, ich bin in zehn Minuten dort.', 'Tamam, on dakikada oradayım.', 'Fine, I will be there in ten minutes.'],
        ],
      },
      grammar: {
        title: ['Nerede? neben, unter, hinter + Dativ', 'Where? neben, unter, hinter + dative'],
        md: [
          'Arızanın yeri: **neben dem** Bett, **unter dem** Waschbecken, **hinter der** Tür, **im** Bad. der/das → **dem**, die → **der**.',
          'Where the fault is: **neben dem** Bett, **unter dem** Waschbecken, **hinter der** Tür, **im** Bad. der/das → **dem**, die → **der**.',
        ],
        ex: [
          ['Unter dem Waschbecken ist Wasser.', 'Lavabonun altında su var.', 'There is water under the sink.'],
          ['Die Steckdose hinter der Tür ist kaputt.', 'Kapının arkasındaki priz bozuk.', 'The socket behind the door is broken.'],
          ['Der Schalter ist neben dem Kasten.', 'Düğme dolabın yanında.', 'The switch is next to the wardrobe.'],
        ],
        pit: [['"unter das Waschbecken ist" değil: unter dem.', 'Not "unter das Waschbecken ist": unter dem.']],
      },
      reading: {
        title: ['Arıza listesi', 'The fault list'],
        text: [
          'Heute auf der Liste im Hotel Eder: In Zimmer 112 ist die Glühbirne kaputt. In Zimmer 207 geht die Heizung nicht, das ist dringend. Beim Eingang ist es glatt, bitte Salz streuen. Im Skidepot fehlt ein Haken. Alles erledigt? Dann bitte in der Liste abhaken.',
          'Eder Otel’de bugünkü liste: 112’de ampul bozuk. 207’de kalorifer çalışmıyor, bu acil. Girişte kayganlık var, tuz serpin lütfen. Kayak deposunda bir askı eksik. Hepsi bitti mi? O zaman listede işaretleyin.',
          'On today’s list at Hotel Eder: in room 112 the light bulb is broken. In room 207 the heating doesn’t work, this is urgent. It is slippery at the entrance, please put down salt. A hook is missing in the ski depot. All done? Then please tick it off the list.',
        ],
        qa: [['Was ist in Zimmer 207 kaputt?', 'Die Heizung.'], ['Was macht man beim Eingang?', 'Salz streuen.'], ['Was fehlt im Skidepot?', 'Ein Haken.']],
      },
      note: {
        title: ['Haber verirken dört bilgi', 'Four facts when you report'],
        md: [
          '1. **Wo?** oda numarası, 2. **Was?** ne bozuk, 3. **Seit wann?** ne zamandan beri, 4. **Dringend?** acil mi. Elektrik ve gazda kendin deneme: *"Bitte nicht angreifen!"* (Avusturya’da **angreifen** = dokunmak).',
          '1. **Wo?** room number, 2. **Was?** what is broken, 3. **Seit wann?** since when, 4. **Dringend?** is it urgent. Never try electricity or gas yourself: *"Bitte nicht angreifen!"* (in Austria **angreifen** = to touch).',
        ],
      },
      ex: [
        { k: 'mcb', q: ['Avusturya’da "Bitte nicht angreifen!" ne demek?', 'What does "Bitte nicht angreifen!" mean in Austria?'], o: [['Lütfen dokunma!', 'Please don’t touch!'], ['Lütfen saldırma!', 'Please don’t attack!'], ['Lütfen koşma!', 'Please don’t run!']] },
        { k: 'fill', q: 'Unter ___ Waschbecken ist Wasser.', a: 'dem', hint: ['das Waschbecken', 'das Waschbecken'] },
        { k: 'order', s: ['Der Lift ist heute außer Betrieb.', 'Asansör bugün hizmet dışı.', 'The lift is out of order today.'] },
        { k: 'mcb', q: ['Dinle: Sorun ne?', 'Listen: what is the problem?'], audio: 'In Zimmer 305 ist kein Strom.', o: [['elektrik yok', 'no electricity'], ['su yok', 'no water'], ['anahtar yok', 'no key']] },
        { k: 'tf', text: 'Die Heizung in Zimmer 207 ist kaputt. Das ist dringend.', s: 'Der Techniker kann damit bis morgen warten.', a: false },
        { k: 'say', s: ['Ist es dringend?', 'Acil mi?', 'Is it urgent?'], alts: ['Ist das dringend?'] },
      ],
      spot: [['Die Steckdose ist neben das Bett.', 4, 'dem', ['Wo? → Dativ: neben dem Bett.', 'Wo? → dative: neben dem Bett.']]],
      speak: [
        ['In Zimmer 305 tropft der Wasserhahn.', '305’te musluk damlıyor.', 'The tap is dripping in room 305.'],
        ['Der Lift ist außer Betrieb.', 'Asansör hizmet dışı.', 'The lift is out of order.'],
        ['Ich bin in zehn Minuten dort.', 'On dakikada oradayım.', 'I will be there in ten minutes.'],
      ],
    },
    family3,
    tech4,
  ],
};

export const m10: TeamModule = {
  n: 10,
  title: ['Ekipte çalışmak ve güvenlik', 'Working in the team and safety'],
  de: 'Team, Dienstplan & Sicherheit',
  goal: ['Vardiya, izin ve hastalık konuşabilir, acil durumda yardım çağırabilirim.', 'I can talk about shifts, leave and illness, and call for help.'],
  icon: 'Users',
  lessons: [
    {
      title: ['Vardiya, izin, hastalık', 'Shifts, leave, illness'],
      can: ['Vardiya değiştirmeyi ve hastalık bildirmeyi yapabilirim.', 'I can swap shifts and call in sick.'],
      min: 12,
      words: [
        { w: ['der Dienstplan', 'vardiya planı', 'work schedule'], pl: 'die Dienstpläne', ex: ['Der Dienstplan hängt im Büro.', 'Vardiya planı ofiste asılı.', 'The schedule is up in the office.'] },
        { w: ['der Frühdienst', 'sabah vardiyası', 'early shift'], pl: 'die Frühdienste', ex: ['Morgen habe ich Frühdienst im Frida.', 'Yarın Frida’da sabah vardiyam var.', 'I have the early shift at the Frida tomorrow.'] },
        { w: ['der Spätdienst', 'akşam vardiyası', 'late shift'], pl: 'die Spätdienste', ex: ['Der Spätdienst dauert bis 22 Uhr.', 'Akşam vardiyası 22’ye kadar sürüyor.', 'The late shift lasts until 10 pm.'] },
        { w: ['die Zimmerstunde', 'gün ortası uzun ara', 'split-shift break'], pl: 'die Zimmerstunden', ex: ['In der Zimmerstunde gehe ich am Natrun Ski fahren.', 'Gün arasında Natrun’da kayağa gidiyorum.', 'In my break between shifts I go skiing on the Natrun.'] },
        { w: ['der freie Tag', 'izin günü', 'day off'], pl: 'die freien Tage', ex: ['Dienstag ist mein freier Tag.', 'Salı benim izin günüm.', 'Tuesday is my day off.'] },
        { w: ['tauschen', 'değiştirmek, takas', 'to swap'], ex: ['Können wir den Dienst tauschen?', 'Vardiyayı değişebilir miyiz?', 'Can we swap shifts?'] },
        { w: ['krank', 'hasta', 'ill'], ex: ['Ich bin heute krank.', 'Bugün hastayım.', 'I am ill today.'] },
        { w: ['die Krankmeldung', 'hastalık raporu', 'sick note'], pl: 'die Krankmeldungen', ex: ['Ich schicke dir die Krankmeldung.', 'Sana raporu gönderiyorum.', 'I will send you the sick note.'] },
        { w: ['die Überstunde', 'fazla mesai saati', 'hour of overtime'], pl: 'die Überstunden', ex: ['Ich habe diese Woche drei Überstunden.', 'Bu hafta üç saat fazla mesaim var.', 'I have three hours of overtime this week.'] },
        { w: ['die Kollegin', 'iş arkadaşı (kadın)', 'colleague (female)'], pl: 'die Kolleginnen', ex: ['Meine Kollegin hilft mir.', 'İş arkadaşım bana yardım ediyor.', 'My colleague is helping me.'] },
      ],
      dialogue: {
        at: ['Hasta olduğunu haber vermek', 'Calling in sick'],
        lines: [
          ['Ivana', 'Guten Morgen, Petra. Hier ist Ivana. Ich bin leider krank.', 'Günaydın Petra. Ben Ivana. Maalesef hastayım.', 'Good morning, Petra. This is Ivana. I am afraid I am ill.'],
          ['Petra', 'Oje! Was hast du?', 'Eyvah! Neyin var?', 'Oh dear! What is wrong?'],
          ['Ivana', 'Ich habe Fieber und Halsschmerzen.', 'Ateşim ve boğaz ağrım var.', 'I have a fever and a sore throat.'],
          ['Petra', 'Gehst du zum Arzt?', 'Doktora gidiyor musun?', 'Are you going to the doctor?'],
          ['Ivana', 'Ja, um neun Uhr. Danach schicke ich dir die Krankmeldung.', 'Evet, dokuzda. Sonra raporu gönderirim.', 'Yes, at nine. Then I will send you the sick note.'],
          ['Petra', 'Danke für die Info. Gute Besserung!', 'Haber verdiğin için sağ ol. Geçmiş olsun!', 'Thanks for letting me know. Get well soon!'],
        ],
      },
      grammar: {
        title: ['weil ve wenn: fiil sona', 'weil and wenn: verb to the end'],
        md: [
          '**weil** (çünkü) ve **wenn** (-ince, -se) fiili sona atar: *Ich komme später, **weil** der Bus nicht **fährt**. **Wenn** ich krank **bin**, rufe ich an.*',
          '**weil** (because) and **wenn** (if, when) send the verb to the end: *Ich komme später, **weil** der Bus nicht **fährt**. **Wenn** ich krank **bin**, rufe ich an.*',
        ],
        ex: [
          ['Ich kann nicht arbeiten, weil ich Fieber habe.', 'Çalışamam çünkü ateşim var.', 'I can’t work because I have a fever.'],
          ['Wenn du Hilfe brauchst, ruf mich an.', 'Yardıma ihtiyacın olursa beni ara.', 'If you need help, call me.'],
          ['Ich möchte tauschen, weil meine Familie kommt.', 'Değişmek istiyorum çünkü ailem geliyor.', 'I would like to swap because my family is coming.'],
        ],
        pit: [['"weil ich habe Fieber" değil: weil ich Fieber habe.', 'Not "weil ich habe Fieber": weil ich Fieber habe.']],
      },
      reading: {
        title: ['Vardiya değişimi mesajı', 'A message about swapping shifts'],
        text: [
          'Hallo Lukas! Ich habe am Samstag Spätdienst im Eder. Meine Schwester kommt aus Kroatien nach Maria Alm. Können wir tauschen? Ich mache dafür deinen Frühdienst am Sonntag. Ich frage natürlich zuerst die Chefin. Sag mir bitte bis heute Abend Bescheid. Danke dir! Ivana',
          'Merhaba Lukas! Cumartesi Eder’de akşam vardiyam var. Kız kardeşim Hırvatistan’dan Maria Alm’e geliyor. Değişebilir miyiz? Karşılığında senin pazar sabah vardiyanı yaparım. Tabii önce şefe soracağım. Bu akşama kadar haber ver lütfen. Teşekkürler! Ivana',
          'Hi Lukas! I have the late shift at the Eder on Saturday. My sister is coming to Maria Alm from Croatia. Can we swap? I will do your early shift on Sunday in return. Of course I will ask the manager first. Please let me know by this evening. Thank you! Ivana',
        ],
        qa: [['Wann hat Ivana Spätdienst?', 'Am Samstag.'], ['Warum möchte sie tauschen?', 'Ihre Schwester kommt nach Maria Alm.'], ['Wen fragt sie zuerst?', 'Die Chefin.']],
      },
      note: {
        title: ['Zimmerstunde ve haklar', 'Zimmerstunde and your rights'],
        md: [
          '**Zimmerstunde** Avusturya gastronomisine özgü: öğle ile akşam servisi arasındaki uzun ara. Hastalıkta **ilk gün, işten önce** haber ver; rapor kuralı sözleşmende yazar. Çalışma hakları için bağımsız bilgi: **Arbeiterkammer (AK) Salzburg**.',
          '**Zimmerstunde** is typical of Austrian hospitality: the long break between lunch and dinner service. If you are ill, tell your manager **on the first day, before your shift**; the rule for sick notes is in your contract. Independent advice on your rights: **Arbeiterkammer (AK) Salzburg**.',
        ],
      },
      ex: [
        { k: 'mcb', q: ['"Zimmerstunde" nedir?', 'What is a "Zimmerstunde"?'], o: [['vardiya ortasındaki uzun ara', 'the long break between shifts'], ['oda temizleme süresi', 'the time to clean a room'], ['bir saatlik oda', 'a room for one hour']] },
        { k: 'fill', q: 'Ich kann nicht arbeiten, weil ich krank ___.', a: 'bin', hint: ['sein', 'sein'] },
        { k: 'order', s: ['Können wir am Samstag den Dienst tauschen?', 'Cumartesi vardiyayı değişebilir miyiz?', 'Can we swap shifts on Saturday?'] },
        { k: 'mcb', q: ['Dinle: İş arkadaşının nesi var?', 'Listen: what is wrong with your colleague?'], audio: 'Ich habe Fieber und Halsschmerzen.', o: [['ateş ve boğaz ağrısı', 'fever and a sore throat'], ['baş ağrısı', 'a headache'], ['karın ağrısı', 'a stomach ache']] },
        { k: 'tf', text: 'Ivana hat am Samstag Spätdienst.', s: 'Ivana arbeitet am Samstag am Abend.', a: true },
        { k: 'say', s: ['Gute Besserung!', 'Geçmiş olsun!', 'Get well soon!'] },
      ],
      spot: [['Wenn ich krank bist, rufe ich an.', 3, 'bin', ['ich → bin.', 'ich → bin.']]],
      speak: [
        ['Ich bin leider krank.', 'Maalesef hastayım.', 'I am afraid I am ill.'],
        ['Können wir den Dienst tauschen?', 'Vardiyayı değişebilir miyiz?', 'Can we swap shifts?'],
        ['Wann habe ich morgen Dienst?', 'Yarın ne zaman çalışıyorum?', 'When am I working tomorrow?'],
      ],
    },
    {
      title: ['Acil durum', 'Emergencies'],
      can: ['Doğru numarayı arar, durumu kısaca anlatırım.', 'I can call the right number and describe the situation.'],
      min: 12,
      words: [
        { w: ['die Hilfe', 'yardım', 'help'], pl: 'die Hilfen', ex: ['Wir brauchen Hilfe!', 'Yardıma ihtiyacımız var!', 'We need help!'] },
        { w: ['der Notruf', 'acil çağrı', 'emergency call'], pl: 'die Notrufe', ex: ['Wähl den Notruf 144!', 'Acil 144’ü ara!', 'Call the emergency number 144!'] },
        { w: ['die Rettung', 'ambulans', 'ambulance'], ex: ['Die Rettung kommt gleich.', 'Ambulans hemen geliyor.', 'The ambulance is on its way.'] },
        { w: ['die Feuerwehr', 'itfaiye', 'fire brigade'], pl: 'die Feuerwehren', ex: ['Die Feuerwehr hat die Nummer 122.', 'İtfaiyenin numarası 122.', 'The fire brigade’s number is 122.'] },
        { w: ['es brennt', 'yangın var', 'there is a fire'], ex: ['In der Küche brennt es!', 'Mutfakta yangın var!', 'There is a fire in the kitchen!'] },
        { w: ['verletzt', 'yaralı', 'injured'], ex: ['Ein Gast ist verletzt.', 'Bir misafir yaralı.', 'A guest is injured.'] },
        { w: ['der Notausgang', 'acil çıkış', 'emergency exit'], pl: 'die Notausgänge', ex: ['Der Notausgang ist links.', 'Acil çıkış solda.', 'The emergency exit is on the left.'] },
        { w: ['der Feuerlöscher', 'yangın söndürücü', 'fire extinguisher'], pl: 'die Feuerlöscher', ex: ['Der Feuerlöscher ist beim Lift.', 'Yangın söndürücü asansörün yanında.', 'The fire extinguisher is by the lift.'] },
        { w: ['ruhig bleiben', 'sakin kalmak', 'to stay calm'], ex: ['Bitte bleibt ruhig!', 'Lütfen sakin olun!', 'Please stay calm!'] },
        { w: ['der Sammelplatz', 'toplanma yeri', 'assembly point'], pl: 'die Sammelplätze', ex: ['Alle gehen zum Sammelplatz.', 'Herkes toplanma yerine gidiyor.', 'Everyone goes to the assembly point.'] },
      ],
      dialogue: {
        at: ['144’ü aramak', 'Calling 144'],
        lines: [
          ['Paul', 'Notruf Rettung, wo genau ist der Notfallort?', 'Ambulans acil hattı, olay yeri tam nerede?', 'Ambulance emergency, where exactly is the emergency?'],
          ['Emma', 'Hotel Eder, Am Dorfplatz 5 in Maria Alm.', 'Eder Otel, Am Dorfplatz 5, Maria Alm.', 'Hotel Eder, Am Dorfplatz 5 in Maria Alm.'],
          ['Paul', 'Was ist passiert?', 'Ne oldu?', 'What has happened?'],
          ['Emma', 'Ein Mann ist gestürzt. Er blutet am Kopf.', 'Bir adam düştü. Başı kanıyor.', 'A man has fallen. His head is bleeding.'],
          ['Paul', 'Ist er wach?', 'Bilinci açık mı?', 'Is he awake?'],
          ['Emma', 'Ja, er spricht mit uns.', 'Evet, bizimle konuşuyor.', 'Yes, he is talking to us.'],
          ['Paul', 'Gut. Bleiben Sie bei ihm. Die Rettung ist unterwegs.', 'İyi. Yanında kalın. Ambulans yolda.', 'Good. Stay with him. The ambulance is on its way.'],
        ],
      },
      grammar: {
        title: ['Ne oldu? sein ile Perfekt', 'What happened? Perfect with sein'],
        md: [
          'Hareket ve olaylar **sein** ister: *Ein Gast **ist** gestürzt. Was **ist** passiert?* Diğerleri **haben**: *Er **hat** sich verletzt.*',
          'Movement and events take **sein**: *Ein Gast **ist** gestürzt. Was **ist** passiert?* Others take **haben**: *Er **hat** sich verletzt.*',
        ],
        ex: [
          ['Eine Frau ist auf der Stiege gestürzt.', 'Bir kadın merdivende düştü.', 'A woman has fallen on the stairs.'],
          ['Ein Kind ist ins Wasser gefallen.', 'Bir çocuk suya düştü.', 'A child has fallen into the water.'],
          ['Er hat sich am Bein verletzt.', 'Bacağından yaralandı.', 'He has hurt his leg.'],
        ],
        pit: [['"Was hat passiert?" değil: Was ist passiert?', 'Not "Was hat passiert?": Was ist passiert?']],
      },
      reading: {
        title: ['Yangın alarmı', 'Fire alarm'],
        text: [
          'Der Feueralarm läutet. Bleib ruhig. Hilf den Gästen. Nehmt die Stiege, nicht den Lift! Geht durch den Notausgang zum Sammelplatz. Geh nicht zurück ins Haus. Sag der Feuerwehr, wenn jemand fehlt.',
          'Yangın alarmı çalıyor. Sakin kal. Misafirlere yardım et. Merdiveni kullanın, asansörü değil! Acil çıkıştan toplanma yerine gidin. Binaya geri dönme. Eksik biri varsa itfaiyeye söyle.',
          'The fire alarm is ringing. Stay calm. Help the guests. Take the stairs, not the lift! Go through the emergency exit to the assembly point. Do not go back into the building. Tell the fire brigade if someone is missing.',
        ],
        qa: [['Was darf man nicht nehmen?', 'Den Lift.'], ['Wohin gehen alle?', 'Zum Sammelplatz.'], ['Was sagst du der Feuerwehr?', 'Wenn jemand fehlt.']],
      },
      note: {
        title: ['Avusturya acil numaraları', 'Austrian emergency numbers'],
        md: [
          '**122** itfaiye · **133** polis · **144** ambulans · **140** dağ kurtarma · **112** Avrupa acil · **1450** sağlık danışma (acil değilse). Önce ara, sonra resepsiyona haber ver. Otelin kendi toplanma yerini ve çıkışlarını amirine sor.',
          '**122** fire · **133** police · **144** ambulance · **140** mountain rescue · **112** European emergency number · **1450** health advice (not urgent). Call first, then tell reception. Ask your supervisor where your hotel’s exits and assembly point are.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Ambulans numarası?', 'The number for an ambulance?'], o: ['144', '122', '133'] },
        { k: 'fill', q: 'Was ___ passiert?', a: 'ist' },
        { k: 'mc', q: ['Dağda kayak kazası, dağ kurtarma:', 'Ski accident on the mountain, mountain rescue:'], o: ['140', '1450', '122'] },
        { k: 'order', s: ['Ein Gast ist auf der Stiege gestürzt.', 'Bir misafir merdivende düştü.', 'A guest has fallen on the stairs.'] },
        { k: 'tf', text: 'Bei Feueralarm nehmen wir die Stiege.', s: 'Bei Feueralarm darf man den Lift nehmen.', a: false },
        { k: 'say', s: ['Wir brauchen Hilfe!', 'Yardıma ihtiyacımız var!', 'We need help!'], alts: ['Wir brauchen Hilfe'] },
      ],
      spot: [['Ein Mann hat gestürzt.', 2, 'ist', ['stürzen → sein: ist gestürzt.', 'stürzen → sein: ist gestürzt.']]],
      speak: [
        ['Wir brauchen die Rettung!', 'Ambulansa ihtiyacımız var!', 'We need an ambulance!', '¡Necesitamos una ambulancia!'],
        ['Hotel Eder, Am Dorfplatz 5 in Maria Alm.', 'Eder Otel, Am Dorfplatz 5, Maria Alm.', 'Hotel Eder, Am Dorfplatz 5 in Maria Alm.'],
        ['Bitte bleibt ruhig!', 'Lütfen sakin olun!', 'Please stay calm!'],
      ],
    },
  ],
};

export const m11: TeamModule = {
  n: 11,
  title: ['Lehçe 1: Salzburg’da günlük dil', 'Dialect 1: everyday Salzburg'],
  de: 'Dialekt: Griaß di & Co.',
  goal: ['Selamları ve sık duyulan lehçe cümlelerini anlarım.', 'I understand greetings and common dialect phrases.'],
  icon: 'MessageCircle',
  lessons: [
    {
      title: ['Selam ve veda', 'Hello and goodbye'],
      can: ['Yerel selamlara doğru karşılık verebilirim.', 'I can answer local greetings.'],
      min: 10,
      words: [
        { w: ['Griaß di!', 'Selam! (tek kişiye)', 'Hi! (to one person)'], ex: ['Grüß dich!', 'Selam!', 'Hi!'] },
        { w: ['Griaß eich!', 'Selam! (birden çok kişiye)', 'Hi! (to several people)'], ex: ['Grüßt euch!', 'Selam size!', 'Hi, everyone!'] },
        { w: ['Servus!', 'Selam! / Hoşça kal!', 'Hi! / Bye!'], ex: ['Hallo! Tschüss!', 'Selam! Hoşça kal!', 'Hello! Bye!'] },
        { w: ['Pfiat di!', 'Hoşça kal! (tek kişiye)', 'Bye! (to one person)'], ex: ['Auf Wiedersehen! Tschüss!', 'Hoşça kal!', 'Goodbye!'] },
        { w: ['Pfiat eich!', 'Hoşça kalın!', 'Bye! (to several people)'], ex: ['Auf Wiedersehen, ihr alle!', 'Hoşça kalın!', 'Goodbye, everyone!'] },
        { w: ['Wia geht’s da?', 'Nasılsın?', 'How are you?'], ex: ['Wie geht es dir?', 'Nasılsın?', 'How are you?'] },
        { w: ['Passt scho!', 'Tamam, sorun yok!', 'It’s fine!'], ex: ['Das ist in Ordnung.', 'Sorun yok.', 'That is fine.'] },
        { w: ['Gern gschegn!', 'Rica ederim!', 'You’re welcome!'], ex: ['Gern geschehen!', 'Rica ederim!', 'You are welcome!'] },
        { w: ['Mahlzeit!', 'Afiyet olsun! / öğle selamı', 'Enjoy your meal! / midday greeting'], ex: ['Guten Appetit!', 'Afiyet olsun!', 'Enjoy your meal!'] },
        { w: ['Guat’n Morgn!', 'Günaydın!', 'Good morning!'], ex: ['Guten Morgen!', 'Günaydın!', 'Good morning!'] },
      ],
      dialogue: {
        at: ['Sabah personel girişinde', 'In the morning at the staff entrance'],
        lines: [
          ['Seppi', 'Griaß di! Wia geht’s da?', 'Selam! Nasılsın?', 'Hi! How are you?'],
          ['Emma', 'Servus! Danke, gut. Und dir?', 'Selam! İyiyim, sağ ol. Ya sen?', 'Hi! Fine, thanks. And you?'],
          ['Seppi', 'Passt scho! Bist heit in da Kuchl?', 'İdare eder! Bugün mutfakta mısın?', 'All good! Are you in the kitchen today?'],
          ['Emma', 'Wie bitte? In der Küche? Nein, im Service.', 'Pardon? Mutfakta mı? Hayır, serviste.', 'Sorry? In the kitchen? No, in service.'],
          ['Seppi', 'Ah, guat! Donn pfiat di, bis späta!', 'Ah, iyi! O zaman hoşça kal, görüşürüz!', 'Ah, good! Bye then, see you later!'],
          ['Emma', 'Pfiat di, Seppi!', 'Hoşça kal Seppi!', 'Bye, Seppi!'],
        ],
      },
      grammar: {
        title: ['Üç ses kuralı', 'Three sound rules'],
        md: [
          'Kelime kelime ezberleme; üç kural çoğunu çözer. **1)** ü/ie → ia: *grüß → griaß, wie → wia*. **2)** gut → **guat**. **3)** Son ekler yutulur: *haben → hom, geschehen → gschegn*. Lehçe konuşmak zorunda değilsin; anlamak yeter.',
          'Don’t memorise word by word; three rules explain most of it. **1)** ü/ie → ia: *grüß → griaß, wie → wia*. **2)** gut → **guat**. **3)** Endings are swallowed: *haben → hom, geschehen → gschegn*. You don’t have to speak dialect; understanding is enough.',
        ],
        ex: [
          ['Des is guat.', 'Bu iyi. (Das ist gut.)', 'That is good. (Das ist gut.)'],
          ['Wia hoaßt du?', 'Adın ne? (Wie heißt du?)', 'What is your name? (Wie heißt du?)'],
          ['Mia hom koa Zeit.', 'Vaktimiz yok. (Wir haben keine Zeit.)', 'We have no time. (Wir haben keine Zeit.)'],
        ],
        pit: [['Anlamadıysan rahatça söyle: "Auf Hochdeutsch, bitte!"', 'If you don’t understand, just say: "Auf Hochdeutsch, bitte!"']],
      },
      reading: {
        title: ['Ne zaman hangisi?', 'Which one when?'],
        text: [
          'In Maria Alm sagt man fast nie "Guten Tag". Man sagt "Griaß di" oder "Griaß eich". Auch am Berg grüßen sich alle Wanderer. Zu Mittag hört man im Personalraum "Mahlzeit". Beim Gehen sagt man "Pfiat di". Das kommt von "Behüt dich Gott".',
          'Maria Alm’de neredeyse hiç "Guten Tag" denmez. "Griaß di" ya da "Griaß eich" denir. Dağda bütün yürüyüşçüler birbirini selamlar. Öğlen personel odasında "Mahlzeit" duyulur. Giderken "Pfiat di" denir. Bu, "Behüt dich Gott" (Tanrı korusun) sözünden gelir.',
          'In Maria Alm people hardly ever say "Guten Tag". They say "Griaß di" or "Griaß eich". On the mountain all hikers greet each other. At noon you hear "Mahlzeit" in the staff room. When leaving, people say "Pfiat di". It comes from "Behüt dich Gott" (may God protect you).',
        ],
        qa: [['Was sagt man statt "Guten Tag"?', 'Griaß di oder Griaß eich.'], ['Was hört man zu Mittag?', 'Mahlzeit.'], ['Woher kommt "Pfiat di"?', 'Von "Behüt dich Gott".']],
      },
      note: {
        title: ['Yazılışı değişir', 'Spelling varies'],
        md: [
          'Lehçenin resmî yazımı yoktur; köyden köye değişir. Burada duyulduğu gibi yazdık. Yerli bir iş arkadaşın başka türlü söylerse onunki de doğrudur, sor ve not al!',
          'Dialect has no official spelling and changes from village to village. We write it roughly as it sounds. If a local colleague says it differently, that is right too: ask and make a note!',
        ],
      },
      sort: { q: ['Selam mı, veda mı?', 'Hello or goodbye?'], buckets: [['Selam', 'Hello'], ['Veda', 'Goodbye']], items: [['Griaß di!', 0], ['Pfiat di!', 1], ['Griaß eich!', 0], ['Pfiat eich!', 1], ['Guat’n Morgn!', 0]] },
      ex: [
        { k: 'mc', q: ['İki misafire selam verirsin:', 'You greet two guests:'], o: ['Griaß eich!', 'Griaß di!', 'Pfiat di!'] },
        { k: 'mc', q: ['"Pfiat di" Hochdeutsch’ta?', '"Pfiat di" in standard German?'], o: ['Tschüss!', 'Guten Morgen!', 'Danke!'] },
        { k: 'mcb', q: ['"Passt scho!" ne demek?', 'What does "Passt scho!" mean?'], o: [['Tamam, sorun yok.', 'It’s fine.'], ['Kıyafet olmadı.', 'The clothes don’t fit.'], ['Çok geç.', 'Too late.']] },
        { k: 'fill', q: 'Wia geht’s da? = Wie geht es ___?', a: 'dir' },
        { k: 'tf', text: 'Zu Mittag sagen die Kollegen "Mahlzeit".', s: '"Mahlzeit" sagt man nur am Morgen.', a: false },
        { k: 'mcb', q: ['"Gern gschegn!" ne demek?', 'What does "Gern gschegn!" mean?'], o: [['Rica ederim!', 'You’re welcome!'], ['Günaydın!', 'Good morning!'], ['Üzgünüm!', 'Sorry!']] },
      ],
      spot: [],
      speak: [
        ['Griaß eich in Maria Alm!', 'Maria Alm’de selam size!', 'Hello and welcome to Maria Alm!'],
        ['Servus, wie geht es dir?', 'Selam, nasılsın?', 'Hi, how are you?'],
        ['Auf Hochdeutsch, bitte!', 'Standart Almanca lütfen!', 'In standard German, please!'],
      ],
    },
    {
      title: ['İşte duyacağın cümleler', 'Phrases you will hear at work'],
      can: ['İş arkadaşımın lehçe cümlesini anlayabilirim.', 'I can understand a colleague speaking dialect.'],
      min: 11,
      words: [
        { w: ['i woaß ned', 'bilmiyorum', 'I don’t know'], ex: ['Ich weiß nicht.', 'Bilmiyorum.', 'I don’t know.'] },
        { w: ['i hob koa Zeit', 'vaktim yok', 'I have no time'], ex: ['Ich habe keine Zeit.', 'Vaktim yok.', 'I have no time.'] },
        { w: ['a bissl', 'biraz', 'a little'], ex: ['Ich spreche ein bisschen Deutsch.', 'Biraz Almanca konuşuyorum.', 'I speak a little German.'] },
        { w: ['heit', 'bugün', 'today'], ex: ['Heute ist viel los.', 'Bugün çok yoğun.', 'It is busy today.'] },
        { w: ['heier', 'bu yıl', 'this year'], ex: ['Dieses Jahr gibt es viel Schnee am Hochkönig.', 'Bu yıl Hochkönig’de çok kar var.', 'There is a lot of snow on the Hochkönig this year.'] },
        { w: ['wos', 'ne', 'what'], ex: ['Was brauchst du?', 'Neye ihtiyacın var?', 'What do you need?'] },
        { w: ['kemma', 'gelmek; yapabilir miyiz (können wir)', 'to come; can we (können wir)'], ex: ['Können wir gehen?', 'Gidebilir miyiz?', 'Can we go?'] },
        { w: ['gemma!', 'hadi gidelim!', 'let’s go!'], ex: ['Gehen wir!', 'Gidelim!', 'Let’s go!'] },
        { w: ['oiwei', 'her zaman', 'always'], ex: ['Er ist immer pünktlich.', 'O her zaman dakik.', 'He is always on time.'] },
        { w: ['do', 'burada', 'here'], ex: ['Hier ist das Hotel Eder.', 'Burası Eder Otel.', 'Here is Hotel Eder.'] },
      ],
      dialogue: {
        at: ['Mutfak kapısında yoğun akşam', 'A busy evening at the kitchen door'],
        lines: [
          ['Kathi', 'Wos brauchst denn?', 'Neye ihtiyacın var?', 'What do you need?'],
          ['Cem', 'Zwei Teller, bitte.', 'İki tabak lütfen.', 'Two plates, please.'],
          ['Kathi', 'Do san s’. Heit is oba vü los!', 'İşte burada. Bugün de amma yoğun!', 'Here they are. It is really busy today!'],
          ['Cem', 'Ja, sehr viel. Weißt du, wo der Martin ist?', 'Evet, çok. Martin nerede biliyor musun?', 'Yes, very. Do you know where Martin is?'],
          ['Kathi', 'Na, i woaß ned. Vielleicht im Keller.', 'Yok, bilmiyorum. Belki bodrumda.', 'No, I don’t know. Maybe in the basement.'],
          ['Cem', 'Danke! Hast du später a bissl Zeit?', 'Teşekkürler! Sonra biraz vaktin var mı?', 'Thanks! Do you have a bit of time later?'],
          ['Kathi', 'Jo, passt!', 'Evet, olur!', 'Yes, sure!'],
        ],
      },
      grammar: {
        title: ['i, du, er: lehçede zamirler', 'Pronouns in dialect'],
        md: [
          'ich → **i**, wir → **mia**, ihr → **es / eis**, nicht → **ned / net**, ein → **a**, kein → **koa**, das → **des**, auch → **a / aa**. *Mia hom heit koa Zeit* = Wir haben heute keine Zeit.',
          'ich → **i**, wir → **mia**, ihr → **es / eis**, nicht → **ned / net**, ein → **a**, kein → **koa**, das → **des**, auch → **a / aa**. *Mia hom heit koa Zeit* = Wir haben heute keine Zeit.',
        ],
        ex: [
          ['I kimm glei.', 'Hemen geliyorum. (Ich komme gleich.)', 'I’m coming. (Ich komme gleich.)'],
          ['Host du des gseng?', 'Bunu gördün mü? (Hast du das gesehen?)', 'Did you see that? (Hast du das gesehen?)'],
          ['Mia san fertig.', 'Bitirdik. (Wir sind fertig.)', 'We’re done. (Wir sind fertig.)'],
        ],
        pit: [['"mia" = wir, "mir" değil!', '"mia" means wir (we), not mir!']],
      },
      reading: {
        title: ['Lehçeden Hochdeutsch’a', 'From dialect to standard German'],
        text: [
          'Seppi sagt: "Kimmst heit a?" Emma versteht nur "heit". Sie sagt: "Auf Hochdeutsch, bitte!" Seppi lacht und sagt: "Kommst du heute auch?" Jetzt versteht Emma alles. Nach der Arbeit im Frida gehen sie zusammen zum Dorfplatz in Maria Alm. Dort sagt Seppi: "Gemma!" Und Emma antwortet: "Passt!"',
          'Seppi "Kimmst heit a?" diyor. Emma sadece "heit" kelimesini anlıyor. "Hochdeutsch lütfen!" diyor. Seppi gülüp "Kommst du heute auch?" diyor. Şimdi Emma her şeyi anlıyor. Frida’daki işten sonra birlikte Maria Alm köy meydanına gidiyorlar. Orada Seppi "Gemma!" diyor. Emma da "Passt!" diye cevap veriyor.',
          'Seppi says: "Kimmst heit a?" Emma only understands "heit". She says: "In standard German, please!" Seppi laughs and says: "Are you coming today too?" Now Emma understands everything. After work at the Frida they go to the village square in Maria Alm together. There Seppi says: "Gemma!" And Emma answers: "Passt!"',
        ],
        qa: [['Was versteht Emma zuerst?', 'Nur "heit".'], ['Was bedeutet "Kimmst heit a?"', 'Kommst du heute auch?'], ['Wohin gehen sie nach der Arbeit?', 'Zum Dorfplatz.']],
      },
      note: {
        title: ['Lehçe yakınlık demektir', 'Dialect means closeness'],
        md: [
          'İş arkadaşın lehçe konuşuyorsa seni dışlamıyor; kendini rahat hissediyor. Birkaç kelimeyi geri kullan: "Passt!", "Servus!", "Gemma!" Herkes sevinir. Yazılı mesajda ve misafirle Hochdeutsch kal.',
          'If a colleague speaks dialect, they are not shutting you out; they feel at ease. Use a few words back: "Passt!", "Servus!", "Gemma!" People love it. In writing and with guests stay with standard German.',
        ],
      },
      sort: { q: ['Zaman mı, soru/cevap mı?', 'Time word or reply?'], buckets: [['Zaman', 'Time'], ['Cevap / cümle', 'Reply / phrase']], items: [['heit', 0], ['heier', 0], ['oiwei', 0], ['i woaß ned', 1], ['gemma!', 1]] },
      ex: [
        { k: 'mc', q: ['"I woaß ned" Hochdeutsch’ta?', '"I woaß ned" in standard German?'], o: ['Ich weiß nicht.', 'Ich will nicht.', 'Ich war nicht da.'] },
        { k: 'mc', q: ['"Mia hom koa Zeit":', '"Mia hom koa Zeit":'], o: ['Wir haben keine Zeit.', 'Mir geht es gut.', 'Ich habe viel Zeit.'] },
        { k: 'mcb', q: ['"Gemma!" ne demek?', 'What does "Gemma!" mean?'], o: [['Hadi gidelim!', 'Let’s go!'], ['Bana ver!', 'Give me!'], ['Dur!', 'Stop!']] },
        { k: 'fill', q: 'heit = ___', a: 'heute', hint: ['Hochdeutsch', 'standard German'] },
        { k: 'tf', text: 'Kathi sagt: "Heit is vü los!"', s: 'Heute gibt es viel Arbeit.', a: true },
        { k: 'fill', q: 'a bissl = ein ___', a: 'bisschen', hint: ['Hochdeutsch', 'standard German'] },
      ],
      spot: [],
      speak: [
        ['Hast du später a bissl Zeit?', 'Sonra biraz vaktin var mı?', 'Do you have a bit of time later?'],
        ['Passt!', 'Tamam!', 'Fine!'],
        ['Kannst du das bitte langsam sagen?', 'Bunu yavaş söyler misin?', 'Can you say that slowly, please?'],
      ],
    },
  ],
};

export const m12: TeamModule = {
  n: 12,
  title: ['Lehçe 2: Pinzgau’ya özgü', 'Dialect 2: only in the Pinzgau'],
  de: 'Pinzgauerisch',
  goal: ['Pinzgau’ya özgü kelimeleri tanır, yöreyi daha iyi anlarım.', 'I recognise words typical of the Pinzgau.'],
  icon: 'Languages',
  lessons: [
    {
      title: ['Pinzgau kelimeleri', 'Pinzgau words'],
      can: ['Salzburg şehrinde bile bilinmeyen kelimeleri tanırım.', 'I know words that even people in Salzburg city may not know.'],
      min: 11,
      words: [
        { w: ['de Mötz', 'kız', 'girl'], ex: ['das Mädchen', 'kız', 'the girl'] },
        { w: ['da Bua', 'oğlan', 'boy'], ex: ['der Junge', 'oğlan', 'the boy'] },
        { w: ['da Iachtaug', 'salı', 'Tuesday'], ex: ['der Dienstag', 'salı', 'Tuesday'] },
        { w: ['agratt', 'tam da şimdi, inadına', 'right now, of all times'], ex: ['ausgerechnet, genau jetzt', 'tam da şimdi', 'right now of all times'] },
        { w: ['de Doggln', 'keçe ev ayakkabısı', 'felt slippers'], ex: ['die Filzpatschen', 'keçe terlik', 'the felt slippers'] },
        { w: ['bacheiwoam', 'tatlı sıcak, ılık', 'pleasantly warm'], ex: ['angenehm warm', 'hoş bir sıcaklıkta', 'pleasantly warm'] },
        { w: ['schiach', 'çirkin, kötü', 'ugly, nasty'], ex: ['Heute ist das Wetter hässlich.', 'Bugün hava kötü.', 'The weather is nasty today.'] },
        { w: ['gach', 'çabuk, ani', 'quick, sudden'], ex: ['Das ist schnell gegangen.', 'Bu çabuk oldu.', 'That was quick.'] },
        { w: ['eppa', 'yaklaşık; acaba', 'about; perhaps'], ex: ['ungefähr, etwa', 'yaklaşık', 'about'] },
        { w: ['auffi', 'yukarıya', 'up (there)'], ex: ['Wir gehen hinauf.', 'Yukarı çıkıyoruz.', 'We are going up.'] },
      ],
      dialogue: {
        at: ['Kahve molasında', 'On a coffee break'],
        lines: [
          ['Kathi', 'Mei, heit is schiach draußn!', 'Of, bugün dışarısı berbat!', 'Oh, it is nasty outside today!'],
          ['Mert', 'Schiach? Was heißt das?', 'Schiach mı? O ne demek?', 'Schiach? What does that mean?'],
          ['Kathi', 'Hässlich, schlecht. Schau, der Regen!', 'Çirkin, kötü. Yağmura bak!', 'Ugly, bad. Look at the rain!'],
          ['Mert', 'Ah! Aber hier drinnen ist es … bacheiwoam?', 'Ha! Ama burası içeride … bacheiwoam mı?', 'Ah! But in here it is … bacheiwoam?'],
          ['Kathi', 'Bravo! Bist ja schon a Pinzgauer!', 'Bravo! Pinzgaulu oldun bile!', 'Bravo! You are already a Pinzgauer!'],
          ['Mert', 'Noch nicht ganz, aber i lern oiwei!', 'Daha tam değil ama hep öğreniyorum!', 'Not quite yet, but I am always learning!'],
        ],
      },
      grammar: {
        title: ['auffi, owi, eini, aussi: yön kelimeleri', 'auffi, owi, eini, aussi: direction words'],
        md: [
          'Dağ köyünde yön her şeydir. **auffi** = hinauf (yukarı), **owi** = hinunter (aşağı), **eini** = hinein (içeri), **aussi** = hinaus (dışarı), **umi** = hinüber (karşıya). *I geh auffi* = Ich gehe hinauf.',
          'In a mountain village direction is everything. **auffi** = hinauf (up), **owi** = hinunter (down), **eini** = hinein (in), **aussi** = hinaus (out), **umi** = hinüber (across). *I geh auffi* = Ich gehe hinauf.',
        ],
        ex: [
          ['Geh ma auffi?', 'Yukarı çıkalım mı? (Gehen wir hinauf?)', 'Shall we go up? (Gehen wir hinauf?)'],
          ['Kimm eini!', 'İçeri gel! (Komm herein!)', 'Come in! (Komm herein!)'],
          ['I muaß no owi in Keller.', 'Bodruma inmem lazım. (Ich muss noch in den Keller hinunter.)', 'I still have to go down to the basement. (Ich muss noch in den Keller hinunter.)'],
        ],
        pit: [['Köyden köye değişir: owi, obi, ochi hepsi "aşağı".', 'It varies by village: owi, obi, ochi all mean "down".']],
      },
      reading: {
        title: ['Neden her vadi başka konuşur?', 'Why every valley speaks differently'],
        text: [
          'Früher waren die Täler im Winter oft lange getrennt. Darum hat jede Gegend ihren eigenen Dialekt. Der Pinzgau liegt neben Tirol. Deshalb klingt Pinzgauerisch ein bisschen tirolerisch. Im Flachgau bei Salzburg sagt man "Dirndl" zu einem Mädchen. Im Pinzgau sagt man "Mötz".',
          'Eskiden kışın vadiler uzun süre birbirinden kopuk kalırdı. Bu yüzden her yörenin kendi lehçesi var. Pinzgau, Tirol’ün yanında. O yüzden Pinzgauerisch biraz Tirol gibi duyulur. Salzburg yakınındaki Flachgau’da kıza "Dirndl" denir. Pinzgau’da "Mötz" denir.',
          'In the past the valleys were often cut off for a long time in winter. That is why every area has its own dialect. The Pinzgau is next to Tyrol, so Pinzgauerisch sounds a little Tyrolean. In the Flachgau near Salzburg a girl is called "Dirndl". In the Pinzgau people say "Mötz".',
        ],
        qa: [['Warum hat jede Gegend ihren Dialekt?', 'Die Täler waren im Winter lange getrennt.'], ['Neben welchem Land liegt der Pinzgau?', 'Neben Tirol.'], ['Wie sagt man im Pinzgau zu einem Mädchen?', 'Mötz.']],
      },
      note: {
        title: ['Dikkatli kullan', 'Handle with care'],
        md: [
          'Bu kelimeleri **anlamak** için öğren. "Mötz" ve "Bua" aile ve arkadaş arasında sıcaktır; misafire ya da tanımadığın birine söyleme. "Doggl" bazen "saf kişi" anlamında da kullanılır.',
          'Learn these words to **understand** them. "Mötz" and "Bua" are warm among family and friends; don’t use them with guests or strangers. "Doggl" can also mean a simple-minded person.',
        ],
      },
      sort: { q: ['Kişi, zaman, yoksa nitelik mi?', 'Person, time or quality?'], buckets: [['Kişi', 'Person'], ['Zaman', 'Time'], ['Nitelik', 'Quality']], items: [['de Mötz', 0], ['da Bua', 0], ['da Iachtaug', 1], ['agratt', 1], ['schiach', 2], ['bacheiwoam', 2]] },
      ex: [
        { k: 'mcb', q: ['"Da Iachtaug" hangi gün?', 'Which day is "da Iachtaug"?'], o: [['salı', 'Tuesday'], ['perşembe', 'Thursday'], ['cuma', 'Friday']] },
        { k: 'mc', q: ['"Mötz" Hochdeutsch’ta?', '"Mötz" in standard German?'], o: ['das Mädchen', 'die Mütze', 'die Metzgerei'] },
        { k: 'mcb', q: ['"I geh auffi" ne demek?', 'What does "I geh auffi" mean?'], o: [['Yukarı çıkıyorum.', 'I am going up.'], ['Aşağı iniyorum.', 'I am going down.'], ['Dışarı çıkıyorum.', 'I am going out.']] },
        { k: 'fill', q: 'bacheiwoam = angenehm ___', a: 'warm' },
        { k: 'tf', text: 'Kathi sagt: "Heit is schiach draußn."', s: 'Das Wetter ist heute schön.', a: false },
        { k: 'mcb', q: ['"Kimm eini!" diyorlar. Ne yaparsın?', 'They say "Kimm eini!" What do you do?'], o: [['içeri girerim', 'go in'], ['dışarı çıkarım', 'go out'], ['beklerim', 'wait']] },
      ],
      spot: [],
      speak: [
        ['Was heißt das auf Hochdeutsch?', 'Bu Hochdeutsch’ta ne demek?', 'What does that mean in standard German?'],
        ['Wie sagt man das im Pinzgau?', 'Pinzgau’da buna ne denir?', 'How do you say that in the Pinzgau?'],
        ['Komm bitte herein!', 'İçeri gel lütfen!', 'Please come in!'],
      ],
    },
    {
      title: ['Sofrada ve kutlamalarda', 'At the table and at festivals'],
      can: ['Yöre yemeklerini ve geleneklerini tanırım.', 'I know regional food and traditions.'],
      min: 11,
      words: [
        { w: ['de Kasnockn', 'peynirli hamur (yöre yemeği)', 'cheese dumplings'], ex: ['die Käsenocken', 'peynirli Nocken', 'cheese dumplings'] },
        { w: ['de Jausn', 'ara öğün', 'snack'], ex: ['die Zwischenmahlzeit', 'ara öğün', 'the snack'] },
        { w: ['da Speck', 'tütsülenmiş domuz eti', 'smoked pork, bacon'], ex: ['das geräucherte Schweinefleisch', 'tütsülenmiş domuz eti', 'smoked pork'] },
        { w: ['a Hoibe', 'yarım litre bira', 'half a litre of beer'], ex: ['ein halber Liter Bier', 'yarım litre bira', 'half a litre of beer'] },
        { w: ['da Schnaps', 'sert içki', 'schnapps'], ex: ['der Obstbrand', 'meyve rakısı', 'fruit brandy'] },
        { w: ['de Perchtn', 'maskeli kış figürleri', 'masked winter figures'], ex: ['die Perchten', 'Percht figürleri', 'the Perchten'] },
        { w: ['da Kramperl', 'Krampus (6 Aralık öncesi)', 'Krampus (early December)'], ex: ['der Krampus', 'Krampus', 'the Krampus'] },
        { w: ['da Almabtrieb', 'sürülerin yayladan inişi', 'cattle drive from the alp'], ex: ['Im Herbst kommen die Kühe ins Tal.', 'Sonbaharda inekler vadiye iner.', 'In autumn the cows come down to the valley.'] },
        { w: ['de Tracht', 'geleneksel kıyafet', 'traditional costume'], ex: ['Dirndl und Lederhose sind Tracht.', 'Dirndl ve Lederhose geleneksel kıyafettir.', 'Dirndl and Lederhosen are traditional costume.'] },
        { w: ['Prost!', 'Şerefe!', 'Cheers!'], ex: ['Zum Wohl!', 'Şerefe!', 'Cheers!'] },
      ],
      dialogue: {
        at: ['Misafir geleneği soruyor', 'A guest asks about a tradition'],
        lines: [
          ['Nora', 'Was sind denn Perchten?', 'Perchten nedir?', 'What are Perchten?'],
          ['Lukas', 'Das sind Leute mit großen Masken aus Holz.', 'Büyük ahşap maskeli insanlar.', 'They are people wearing big wooden masks.'],
          ['Nora', 'Und was machen sie?', 'Peki ne yaparlar?', 'And what do they do?'],
          ['Lukas', 'Sie vertreiben im Winter die bösen Geister. Das ist sehr laut!', 'Kışın kötü ruhları kovarlar. Çok gürültülüdür!', 'They drive away the evil spirits in winter. It is very loud!'],
          ['Nora', 'Haben Kinder da keine Angst?', 'Çocuklar korkmaz mı?', 'Aren’t children scared?'],
          ['Lukas', 'Manche schon. Bleibt am besten ein bisschen weiter hinten.', 'Bazıları korkar. Biraz geride durmanız iyi olur.', 'Some are. It is best to stand a little further back.'],
        ],
      },
      grammar: {
        title: ['Misafire anlatmak: Das ist … / Das sind …', 'Explaining to guests: Das ist … / Das sind …'],
        md: [
          'Tek şey: **Das ist** ein/eine …; çoğul: **Das sind** … *Das **ist** eine Jause. Das **sind** Kasnocken.* Bilinmeyen kelimeyi böyle basitçe açıklayabilirsin: *Das ist wie …* (… gibidir).',
          'One thing: **Das ist** ein/eine …; plural: **Das sind** … *Das **ist** eine Jause. Das **sind** Kasnocken.* You can explain any unknown word like this: *Das ist wie …* (it is like …).',
        ],
        ex: [
          ['Das sind Nocken mit viel Käse.', 'Bunlar bol peynirli Nocken.', 'These are dumplings with lots of cheese.'],
          ['Das ist ein altes Fest.', 'Bu eski bir şenlik.', 'It is an old festival.'],
          ['Das ist wie ein kleiner Pfannkuchen.', 'Küçük bir pankek gibi.', 'It is like a small pancake.'],
        ],
        pit: [['Çoğulda "Das ist Kasnocken" değil: Das sind.', 'Plural: not "Das ist Kasnocken" but Das sind.']],
      },
      reading: {
        title: ['Köyde yıl', 'The year in the village'],
        text: [
          'In Maria Alm und im ganzen Pinzgau gibt es viele Bräuche. Anfang Dezember kommt der Krampus. Nach Weihnachten laufen in manchen Orten die Perchten. Im Mai stellen viele Dörfer einen Maibaum auf. Ende August ist die Almer Wallfahrt. Im Herbst kommen die Kühe von der Alm zurück ins Tal. Das heißt Almabtrieb. An Festtagen tragen viele Leute Tracht.',
          'Maria Alm’de ve bütün Pinzgau’da çok gelenek var. Aralık başında Krampus gelir. Noel’den sonra bazı yerlerde Perchten koşar. Mayısta birçok köy Maibaum (mayıs direği) diker. Ağustos sonunda Almer Wallfahrt vardır. Sonbaharda inekler yayladan vadiye döner. Buna Almabtrieb denir. Bayram günlerinde birçok kişi geleneksel kıyafet giyer.',
          'There are many traditions in Maria Alm and all over the Pinzgau. The Krampus comes in early December. After Christmas the Perchten run in some places. In May many villages put up a maypole. At the end of August there is the Almer Wallfahrt. In autumn the cows return from the alp to the valley. That is called Almabtrieb. On festive days many people wear traditional costume.',
        ],
        qa: [['Wann kommt der Krampus?', 'Anfang Dezember.'], ['Was stellen viele Dörfer im Mai auf?', 'Einen Maibaum.'], ['Wie heißt es, wenn die Kühe ins Tal kommen?', 'Almabtrieb.']],
      },
      note: {
        title: ['Speck ve alkol', 'Speck and alcohol'],
        md: [
          'Yöre yemeklerinin çoğunda **Speck** (domuz) veya et suyu vardır. Kendin yemiyorsan rahatça söyle: *"Ich esse kein Schweinefleisch."* İçki teklifini de nazikçe geri çevirebilirsin: *"Danke, für mich ein Almdudler."*',
          'Many regional dishes contain **Speck** (pork) or meat stock. If you don’t eat it, just say so: *"Ich esse kein Schweinefleisch."* You can also politely turn down a drink: *"Danke, für mich ein Almdudler."*',
        ],
      },
      sort: { q: ['Yemek/içecek mi, gelenek mi?', 'Food and drink or tradition?'], buckets: [['Yemek / içecek', 'Food / drink'], ['Gelenek', 'Tradition']], items: [['de Kasnockn', 0], ['a Hoibe', 0], ['de Jausn', 0], ['de Perchtn', 1], ['da Almabtrieb', 1], ['de Tracht', 1]] },
      ex: [
        { k: 'mcb', q: ['Misafir "a Hoibe" istiyor. Ne getirirsin?', 'A guest orders "a Hoibe". What do you bring?'], o: [['yarım litre bira', 'half a litre of beer'], ['yarım ekmek', 'half a loaf'], ['yarım porsiyon', 'half a portion']] },
        { k: 'fill', q: 'Das ___ Kasnocken.', a: 'sind', hint: ['çoğul', 'plural'] },
        { k: 'mcb', q: ['Almabtrieb nedir?', 'What is the Almabtrieb?'], o: [['ineklerin yayladan vadiye inişi', 'the cows coming down from the alp'], ['kayak yarışı', 'a ski race'], ['köy pazarı', 'a village market']] },
        { k: 'order', s: ['Ich esse kein Schweinefleisch.', 'Domuz eti yemiyorum.', 'I don’t eat pork.'] },
        { k: 'tf', text: 'Perchten tragen große Masken aus Holz.', s: 'Perchten tragen Masken.', a: true },
        { k: 'say', alts: ['Es ist ein altes Fest.'], s: ['Das ist ein altes Fest.', 'Bu eski bir şenlik.', 'It is an old festival.'] },
      ],
      spot: [['Das ist Nocken mit viel Käse.', 1, 'sind', ['Nocken çoğul → Das sind.', 'Nocken is plural → Das sind.']]],
      speak: [
        ['Das sind Nocken mit viel Käse.', 'Bunlar bol peynirli Nocken.', 'These are dumplings with lots of cheese.'],
        ['Im Herbst kommen die Kühe ins Tal.', 'Sonbaharda inekler vadiye iner.', 'In autumn the cows come down to the valley.'],
        ['Danke, für mich ein Almdudler.', 'Teşekkürler, bana bir Almdudler.', 'Thanks, an Almdudler for me.'],
      ],
    },
  ],
};
