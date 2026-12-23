// Bölümler: resepsiyon, kat hizmetleri, servis, mutfak, aile + teknik, ekip ve güvenlik.
// Misafire du/ihr (dağ oteli kültürü). Otel bilgileri: docs/EDER_TEAM.md.
import type { TeamModule } from './build';
import { housekeeping3, kitchen3, reception3, service3 } from './more';

export const m05: TeamModule = {
  n: 5,
  title: ['Resepsiyon', 'Reception'],
  de: 'Rezeption',
  goal: ['Giriş, telefon ve şikâyet konuşmalarını yönetebilirim.', 'I can handle check-in, phone calls and complaints.'],
  icon: 'ConciergeBell',
  lessons: [
    {
      title: ['Giriş ve çıkış', 'Check-in and check-out'],
      can: ['Misafiri karşılayıp giriş işlemini yapabilirim.', 'I can welcome guests and check them in.'],
      min: 13,
      words: [
        { w: ['willkommen', 'hoş geldiniz', 'welcome'], ex: ['Herzlich willkommen in Maria Alm!', 'Maria Alm’e hoş geldiniz!', 'A warm welcome to Maria Alm!'] },
        { w: ['die Reservierung', 'rezervasyon', 'reservation'], pl: 'die Reservierungen', ex: ['Ich habe eure Reservierung gefunden.', 'Rezervasyonunuzu buldum.', 'I have found your reservation.'] },
        { w: ['der Ausweis', 'kimlik', 'ID card'], pl: 'die Ausweise', ex: ['Kann ich bitte euren Ausweis haben?', 'Kimliğinizi alabilir miyim?', 'Can I have your ID, please?'] },
        { w: ['der Meldeschein', 'konaklama kayıt formu', 'registration form'], pl: 'die Meldescheine', ex: ['Bitte füllt den Meldeschein aus.', 'Lütfen kayıt formunu doldurun.', 'Please fill in the registration form.'] },
        { w: ['die Zimmerkarte', 'oda kartı', 'room key card'], pl: 'die Zimmerkarten', ex: ['Hier ist eure Zimmerkarte.', 'İşte oda kartınız.', 'Here is your key card.'] },
        { w: ['der Stock', 'kat', 'floor'], pl: 'die Stockwerke', ex: ['Euer Zimmer ist im zweiten Stock.', 'Odanız ikinci katta.', 'Your room is on the second floor.'] },
        { w: ['das Gepäck', 'bagaj', 'luggage'], ex: ['Ich helfe euch mit dem Gepäck.', 'Bagajda size yardım edeyim.', 'I will help you with the luggage.'] },
        { w: ['die Rechnung', 'fatura, hesap', 'bill'], pl: 'die Rechnungen', ex: ['Hier ist die Rechnung.', 'Buyurun fatura.', 'Here is the bill.'] },
        { w: ['bezahlen', 'ödemek', 'to pay'], ex: ['Möchtet ihr bar oder mit Karte bezahlen?', 'Nakit mi kartla mı ödemek istersiniz?', 'Would you like to pay cash or by card?'] },
        { w: ['die Ortstaxe', 'konaklama vergisi', 'local tourist tax'], pl: 'die Ortstaxen', ex: ['Die Ortstaxe steht auf der Rechnung.', 'Konaklama vergisi faturada yazıyor.', 'The tourist tax is on the bill.'] },
      ],
      dialogue: {
        at: ['Frida’da giriş', 'Check-in at the Frida'],
        lines: [
          ['Lena', 'Griaß eich und herzlich willkommen im Frida!', 'Merhaba, Frida’ya hoş geldiniz!', 'Hello and a warm welcome to the Frida!'],
          ['Thomas', 'Hallo! Wir haben eine Reservierung. Familie Huber.', 'Merhaba! Rezervasyonumuz var. Huber ailesi.', 'Hello! We have a reservation. The Huber family.'],
          ['Lena', 'Super, ich habe euch gefunden. Kann ich bitte die Ausweise haben?', 'Harika, buldum. Kimlikleri alabilir miyim?', 'Great, I found you. Can I have your IDs, please?'],
          ['Thomas', 'Hier, bitte. Wo ist unser Zimmer?', 'Buyurun. Odamız nerede?', 'Here you are. Where is our room?'],
          ['Lena', 'Im zweiten Stock. Der Lift ist dort rechts.', 'İkinci katta. Asansör orada sağda.', 'On the second floor. The lift is over there on the right.'],
          ['Thomas', 'Danke! Wann gibt es Abendessen?', 'Teşekkürler! Akşam yemeği ne zaman?', 'Thanks! When is dinner?'],
          ['Lena', 'Von 17:30 bis 20:30 Uhr. Schönen Urlaub!', '17.30’dan 20.30’a kadar. İyi tatiller!', 'From 5:30 to 8:30 pm. Enjoy your holiday!'],
        ],
      },
      grammar: {
        title: ['Kibar rica: Kann ich …? / Könntet ihr …?', 'Polite requests: Kann ich …? / Könntet ihr …?'],
        md: [
          'Modal fiil ikinci sırada, asıl fiil **sonda**: *Kann ich bitte euren Ausweis **haben**? Könntet ihr hier **unterschreiben**?* **Könntet ihr** daha kibardır.',
          'The modal verb is second (first in questions), the main verb goes to the **end**: *Kann ich bitte euren Ausweis **haben**? Könntet ihr hier **unterschreiben**?* **Könntet ihr** is more polite.',
        ],
        ex: [
          ['Könntet ihr bitte hier unterschreiben?', 'Burayı imzalar mısınız?', 'Could you please sign here?'],
          ['Kann ich euch noch helfen?', 'Başka yardımcı olabilir miyim?', 'Can I help you with anything else?'],
          ['Darf ich euch das Hotel zeigen?', 'Size oteli gösterebilir miyim?', 'May I show you around the hotel?'],
        ],
        pit: [['"Kann ich haben euren Ausweis?" yanlış: haben sona gider.', 'Not "Kann ich haben euren Ausweis?": haben goes to the end.']],
      },
      reading: {
        title: ['Çıkış günü', 'Departure day'],
        text: [
          'Am Sonntag reist Familie Huber ab. Sie kommt um 10:30 Uhr zur Rezeption. Lena fragt: War alles in Ordnung? Die Kinder sagen: Die Rutsche war super! Der Vater bezahlt die Rechnung mit Karte. Lena sagt: Pfiat eich und bis zum nächsten Mal!',
          'Pazar günü Huber ailesi ayrılıyor. 10.30’da resepsiyona geliyorlar. Lena soruyor: Her şey yolunda mıydı? Çocuklar "Kaydırak süperdi!" diyor. Baba faturayı kartla ödüyor. Lena "Hoşça kalın, bir dahakine!" diyor.',
          'On Sunday the Huber family leaves. They come to reception at 10:30. Lena asks: was everything all right? The children say: the slide was great! The father pays by card. Lena says: goodbye and see you next time!',
        ],
        qa: [['Wann kommt die Familie zur Rezeption?', 'Um 10:30 Uhr.'], ['Was war super?', 'Die Rutsche.'], ['Wie bezahlt der Vater?', 'Mit Karte.']],
      },
      note: {
        title: ['Lift: asansör mü, teleski mi?', 'Lift: elevator or ski lift?'],
        md: [
          'Avusturya’da **der Lift** hem asansör hem teleski demektir. Otelin içinde asansör, dağda teleski. **Stock:** *Erdgeschoss* (EG) zemin, *erster Stock* birinci kat.',
          'In Austria **der Lift** means both elevator and ski lift. Inside the hotel it is the elevator, on the mountain the ski lift. **Stock:** *Erdgeschoss* (EG) is the ground floor, *erster Stock* the first floor above it.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Hangisi doğru ve kibar?', 'Which one is correct and polite?'], o: ['Kann ich bitte euren Ausweis haben?', 'Kann ich haben euren Ausweis?', 'Ausweis geben!'] },
        { k: 'fill', q: 'Euer Zimmer ist im zweiten ___.', a: 'Stock', hint: ['kat', 'floor'] },
        { k: 'order', s: ['Könntet ihr bitte hier unterschreiben?', 'Burayı imzalar mısınız?', 'Could you please sign here?'] },
        { k: 'mcb', q: ['Dinle: Misafir ne soruyor?', 'Listen: what is the guest asking?'], audio: 'Können wir mit Karte bezahlen?', o: [['kartla ödeme', 'paying by card'], ['oda kartı', 'the key card'], ['harita', 'a map']] },
        { k: 'tf', text: 'Familie Huber reist am Sonntag ab.', s: 'Familie Huber kommt am Sonntag an.', a: false },
        { k: 'say', alts: ['Das ist eure Zimmerkarte.'], s: ['Hier ist eure Zimmerkarte.', 'İşte oda kartınız.', 'Here is your key card.'] },
      ],
      spot: [['Kann ich euch noch hilfe?', 4, 'helfen', ['Sonda mastar: helfen.', 'Infinitive at the end: helfen.']]],
      speak: [
        ['Herzlich willkommen in Maria Alm!', 'Maria Alm’e hoş geldiniz!', 'A warm welcome to Maria Alm!'],
        ['Euer Zimmer ist im zweiten Stock.', 'Odanız ikinci katta.', 'Your room is on the second floor.'],
        ['War alles in Ordnung?', 'Her şey yolunda mıydı?', 'Was everything all right?'],
      ],
    },
    {
      title: ['Telefon ve şikâyet', 'Phone calls and complaints'],
      can: ['Telefona cevap verip bir şikâyeti çözebilirim.', 'I can answer the phone and solve a complaint.'],
      min: 13,
      words: [
        { w: ['der Anruf', 'telefon araması', 'phone call'], pl: 'die Anrufe', ex: ['Danke für den Anruf im Hotel Eder!', 'Eder Otel’i aradığınız için teşekkürler!', 'Thank you for calling Hotel Eder!'] },
        { w: ['verbinden', 'bağlamak', 'to put through'], ex: ['Ich verbinde dich mit der Reservierung.', 'Seni rezervasyona bağlıyorum.', 'I will put you through to reservations.'] },
        { w: ['zurückrufen', 'geri aramak', 'to call back'], ex: ['Wir rufen dich gleich zurück.', 'Seni hemen geri arayacağız.', 'We will call you right back.'] },
        { w: ['buchstabieren', 'hecelemek', 'to spell'], ex: ['Kannst du das bitte buchstabieren?', 'Bunu heceler misin?', 'Can you spell that, please?'] },
        { w: ['frei', 'boş, müsait', 'free, available'], ex: ['Im Frida haben wir noch Zimmer frei.', 'Frida’da hâlâ boş odamız var.', 'We still have rooms available at the Frida.'] },
        { w: ['ausgebucht', 'tamamen dolu', 'fully booked'], ex: ['Zu Silvester sind viele Hotels in Maria Alm ausgebucht.', 'Yılbaşında Maria Alm’de birçok otel tamamen dolu.', 'At New Year many hotels in Maria Alm are fully booked.', 'En Nochevieja muchos hoteles de Maria Alm están completos.'] },
        { w: ['die Beschwerde', 'şikâyet', 'complaint'], pl: 'die Beschwerden', ex: ['Ich nehme die Beschwerde auf.', 'Şikâyeti not alıyorum.', 'I am taking down the complaint.'] },
        { w: ['kaputt', 'bozuk', 'broken'], ex: ['Der Föhn ist kaputt.', 'Saç kurutma makinesi bozuk.', 'The hairdryer is broken.'] },
        { w: ['sich kümmern um', 'ilgilenmek', 'to take care of'], ex: ['Ich kümmere mich sofort darum.', 'Hemen ilgileniyorum.', 'I will take care of it right away.'] },
        { w: ['es tut mir leid', 'üzgünüm', 'I am sorry'], ex: ['Das tut mir sehr leid.', 'Çok üzgünüm.', 'I am very sorry about that.'] },
      ],
      dialogue: {
        at: ['Oda çok sıcak', 'The room is too hot'],
        lines: [
          ['Julia', 'Entschuldigung, in unserem Zimmer ist es viel zu warm.', 'Pardon, odamız fazla sıcak.', 'Excuse me, it is much too warm in our room.'],
          ['Mert', 'Oje, das tut mir leid. Welche Zimmernummer habt ihr?', 'Eyvah, üzgünüm. Oda numaranız kaç?', 'Oh dear, I am sorry. What is your room number?'],
          ['Julia', 'Zweihundertvierzehn.', 'İki yüz on dört.', 'Two hundred and fourteen.'],
          ['Mert', 'Danke. Ich kümmere mich sofort darum.', 'Teşekkürler. Hemen ilgileniyorum.', 'Thank you. I will take care of it right away.'],
          ['Julia', 'Wie lange dauert das?', 'Ne kadar sürer?', 'How long will it take?'],
          ['Mert', 'Unser Techniker kommt in zehn Minuten. Ich rufe euch danach an.', 'Teknisyenimiz on dakikada geliyor. Sonra sizi ararım.', 'Our technician will be there in ten minutes. I will call you afterwards.'],
        ],
      },
      grammar: {
        title: ['Ayrılan fiiller: anrufen, zurückrufen', 'Separable verbs: anrufen, zurückrufen'],
        md: [
          'Ön ek cümlenin sonuna gider: **an**rufen → *Ich rufe euch **an**.* **zurück**rufen → *Wir rufen dich **zurück**.* Modal fiille birleşir: *Ich kann dich **zurückrufen**.*',
          'The prefix goes to the end: **an**rufen → *Ich rufe euch **an**.* **zurück**rufen → *Wir rufen dich **zurück**.* With a modal verb it stays together: *Ich kann dich **zurückrufen**.*',
        ],
        ex: [
          ['Ich rufe den Techniker an.', 'Teknisyeni arıyorum.', 'I am calling the technician.'],
          ['Die Rezeption im Eder ruft dich gleich zurück.', 'Eder resepsiyonu seni hemen geri arayacak.', 'Reception at the Eder will call you right back.'],
          ['Kannst du mich bitte zurückrufen?', 'Beni geri arar mısın?', 'Can you call me back, please?'],
        ],
        pit: [['"Ich anrufe dich" değil: Ich rufe dich an.', 'Not "Ich anrufe dich": Ich rufe dich an.']],
      },
      reading: {
        title: ['Şikâyette 4 adım', 'Four steps for a complaint'],
        text: [
          'Ein Gast ist unzufrieden. Was machst du? Erstens: Hör gut zu. Zweitens: Sag, dass es dir leidtut. Drittens: Schreib die Zimmernummer und das Problem auf. Viertens: Sag, was du jetzt machst. Und ganz wichtig: Frag später noch einmal nach!',
          'Misafir memnun değil. Ne yaparsın? Birincisi: İyi dinle. İkincisi: Üzgün olduğunu söyle. Üçüncüsü: Oda numarasını ve sorunu yaz. Dördüncüsü: Şimdi ne yapacağını söyle. Ve çok önemli: Sonra bir kez daha sor!',
          'A guest is unhappy. What do you do? First: listen well. Second: say you are sorry. Third: write down the room number and the problem. Fourth: say what you will do now. And very important: check back later!',
        ],
        qa: [['Was machst du zuerst?', 'Gut zuhören.'], ['Was schreibst du auf?', 'Die Zimmernummer und das Problem.'], ['Was ist später wichtig?', 'Noch einmal nachfragen.']],
      },
      note: {
        title: ['Güvenlik: sahte mesajlar', 'Security: fake messages'],
        md: [
          'Otelin sitesinde uyarı var: Bazı misafirlere sahte WhatsApp mesajları gidiyor. Misafir böyle bir mesaj gösterirse: *"Bitte nicht auf den Link klicken und keine Kartendaten eingeben."* Mesajı info@ederhotels.com’a iletmesini söyle ve amirine haber ver.',
          'The hotel’s website warns that some guests receive fake WhatsApp messages. If a guest shows you one: *"Bitte nicht auf den Link klicken und keine Kartendaten eingeben."* Ask them to forward it to info@ederhotels.com and tell your supervisor.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Misafir şikâyet ediyor. İlk cümlen?', 'A guest complains. Your first sentence?'], o: ['Das tut mir leid. Ich kümmere mich darum.', 'Das ist nicht mein Problem.', 'Komm morgen wieder.'] },
        { k: 'fill', q: 'Ich rufe dich in fünf Minuten ___.', a: 'zurück', alts: ['an'], hint: ['geri aramak', 'call back'] },
        { k: 'order', s: ['Ich rufe den Techniker an.', 'Teknisyeni arıyorum.', 'I am calling the technician.'] },
        { k: 'mcb', q: ['Dinle: Sorun ne?', 'Listen: what is the problem?'], audio: 'Der Föhn in unserem Zimmer ist kaputt.', o: [['saç kurutma makinesi bozuk', 'the hairdryer is broken'], ['televizyon bozuk', 'the TV is broken'], ['oda soğuk', 'the room is cold']] },
        { k: 'tf', text: 'Die Rezeption im Eder ist von 8 bis 22 Uhr geöffnet.', s: 'Um 23 Uhr ist die Rezeption im Eder besetzt.', a: false },
        { k: 'say', s: ['Kannst du das bitte buchstabieren?', 'Bunu heceler misin?', 'Can you spell that, please?'], alts: ['Kannst du das buchstabieren?', 'Kannst du es bitte buchstabieren?'] },
      ],
      spot: [['Ich anrufe euch später.', 1, 'rufe', ['Ön ek sona gider: Ich rufe euch später an.', 'The prefix goes to the end: Ich rufe euch später an.']]],
      speak: [
        ['Ich kümmere mich sofort darum.', 'Hemen ilgileniyorum.', 'I will take care of it right away.'],
        ['Welche Zimmernummer habt ihr?', 'Oda numaranız kaç?', 'What is your room number?'],
        ['Wir rufen dich gleich zurück.', 'Seni hemen geri arayacağız.', 'We will call you right back.'],
      ],
    },
    reception3,
  ],
};

export const m06: TeamModule = {
  n: 6,
  title: ['Kat hizmetleri', 'Housekeeping'],
  de: 'Housekeeping',
  goal: ['Odadaki eşyaları bilir, misafirle ve ekiple konuşabilirim.', 'I know the things in a room and can talk to guests and the team.'],
  icon: 'BedDouble',
  lessons: [
    {
      title: ['Oda temizliği', 'Cleaning the room'],
      can: ['Odayı temizlerken gereken kelimeleri ve fiilleri bilirim.', 'I know the words and verbs for cleaning a room.'],
      min: 12,
      words: [
        { w: ['das Bett', 'yatak', 'bed'], pl: 'die Betten', ex: ['Ich mache das Bett.', 'Yatağı yapıyorum.', 'I am making the bed.'] },
        { w: ['das Handtuch', 'havlu', 'towel'], pl: 'die Handtücher', ex: ['Hier sind frische Handtücher.', 'İşte temiz havlular.', 'Here are fresh towels.'] },
        { w: ['das Leintuch', 'çarşaf', 'bed sheet'], pl: 'die Leintücher', ex: ['Das Leintuch ist sauber.', 'Çarşaf temiz.', 'The sheet is clean.'] },
        { w: ['der Polster', 'yastık', 'pillow'], pl: 'die Pölster', ex: ['Der Gast braucht noch einen Polster.', 'Misafirin bir yastığa daha ihtiyacı var.', 'The guest needs one more pillow.'] },
        { w: ['die Decke', 'yorgan, battaniye', 'blanket, duvet'], pl: 'die Decken', ex: ['Die Decke liegt auf dem Bett.', 'Yorgan yatağın üstünde.', 'The duvet is on the bed.'] },
        { w: ['der Bademantel', 'bornoz', 'bathrobe'], pl: 'die Bademäntel', ex: ['Die Bademäntel im Frida sind in der Wellness-Tasche.', 'Frida’da bornozlar wellness çantasında.', 'The bathrobes at the Frida are in the wellness bag.'] },
        { w: ['der Mistkübel', 'çöp kovası', 'rubbish bin'], pl: 'die Mistkübel', ex: ['Ich leere den Mistkübel aus.', 'Çöp kovasını boşaltıyorum.', 'I am emptying the bin.'] },
        { w: ['putzen', 'temizlemek', 'to clean'], ex: ['Ich putze das Bad.', 'Banyoyu temizliyorum.', 'I am cleaning the bathroom.'] },
        { w: ['staubsaugen', 'elektrik süpürgesiyle süpürmek', 'to vacuum'], ex: ['Hast du schon staubgesaugt?', 'Süpürdün mü?', 'Have you vacuumed yet?'] },
        { w: ['sauber', 'temiz', 'clean'], ex: ['Alle Zimmer im Eder sind sauber.', 'Eder’deki bütün odalar temiz.', 'All the rooms at the Eder are clean.'] },
      ],
      dialogue: {
        at: ['Sabah ekip konuşması', 'Morning team talk'],
        lines: [
          ['Petra', 'Guten Morgen! Du machst heute im Frida den zweiten Stock.', 'Günaydın! Bugün Frida’da ikinci kat sende.', 'Good morning! You are doing the second floor at the Frida today.'],
          ['Ivana', 'Okay. Wie viele Abreisen gibt es?', 'Tamam. Kaç çıkış var?', 'Okay. How many departures are there?'],
          ['Petra', 'Sechs Abreisen und acht Bleiber.', 'Altı çıkış, sekiz devam eden.', 'Six departures and eight stay-overs.'],
          ['Ivana', 'Gibt es genug Handtücher?', 'Yeterince havlu var mı?', 'Are there enough towels?'],
          ['Petra', 'Ja, im Wagen. Bei den Abreisen bitte alles frisch beziehen.', 'Evet, arabada. Çıkışlarda her şeyi yeniden ser lütfen.', 'Yes, on the trolley. For the departures please change everything.'],
          ['Ivana', 'Alles klar. Ich fange mit den Abreisen an.', 'Anladım. Çıkışlardan başlıyorum.', 'Got it. I will start with the departures.'],
        ],
      },
      grammar: {
        title: ['Perfekt: Ich habe geputzt', 'Perfect tense: Ich habe geputzt'],
        md: [
          'Bitmiş iş: **haben** + **ge…t** sonda. *putzen → Ich habe das Bad **geputzt**. machen → Ich habe das Bett **gemacht**.* Amirin sorduğunda en çok bunu kullanırsın.',
          'Finished work: **haben** + **ge…t** at the end. *putzen → Ich habe das Bad **geputzt**. machen → Ich habe das Bett **gemacht**.* You need this when your supervisor asks.',
        ],
        ex: [
          ['Ich habe das Bad geputzt.', 'Banyoyu temizledim.', 'I have cleaned the bathroom.'],
          ['Hast du die Betten gemacht?', 'Yatakları yaptın mı?', 'Have you made the beds?'],
          ['Im Frida haben wir 93 Zimmer geputzt.', 'Frida’da 93 oda temizledik.', 'At the Frida we have cleaned 93 rooms.'],
        ],
        pit: [['"Ich habe geputzt das Bad" değil: geputzt sonda.', 'Not "Ich habe geputzt das Bad": geputzt goes last.']],
      },
      reading: {
        title: ['Bir odanın sırası', 'The order for one room'],
        text: [
          'Zuerst öffne ich das Fenster. Dann leere ich die Mistkübel aus und ziehe die Betten ab. Danach putze ich das Bad und lege frische Handtücher hin. Zum Schluss mache ich die Betten, wische Staub und sauge. Im Frida haben viele Zimmer auch ein Kinderbett, zum Beispiel ein Baumhaus im Zimmer Nature. Das beziehe ich natürlich auch frisch. Dann melde ich: Das Zimmer ist fertig!',
          'Önce pencereyi açarım. Sonra çöp kovalarını boşaltır, yatakların çarşaflarını çıkarırım. Ardından banyoyu temizler, temiz havlu koyarım. En son yatakları yapar, toz alır ve süpürürüm. Frida’da birçok odada çocuk yatağı da var, örneğin Nature odasında ağaç ev. Onu da tabii temiz sererim. Sonra bildiririm: Oda hazır!',
          'First I open the window. Then I empty the bins and strip the beds. After that I clean the bathroom and put out fresh towels. Finally I make the beds, dust and vacuum. At the Frida many rooms also have a children’s bed, for example a tree house in the Nature room. Of course I change that too. Then I report: the room is ready!',
        ],
        qa: [['Was macht sie zuerst?', 'Sie öffnet das Fenster.'], ['Was macht sie nach dem Bad?', 'Sie macht die Betten.'], ['Was meldet sie am Ende?', 'Das Zimmer ist fertig.']],
      },
      note: {
        title: ['Avusturya kelimeleri', 'Austrian words'],
        md: [
          'Kursta Almanya kelimesi öğrenmiş olabilirsin; burada şunları duyarsın: **der Polster** (Kissen), **das Leintuch** (Bettlaken), **der Mistkübel** (Mülleimer), **der Kasten** (Schrank), **der Sessel** (Stuhl).',
          'You may have learnt the words used in Germany; here you will hear: **der Polster** (Kissen, pillow), **das Leintuch** (Bettlaken, sheet), **der Mistkübel** (Mülleimer, bin), **der Kasten** (Schrank, wardrobe), **der Sessel** (Stuhl, chair).',
        ],
      },
      ex: [
        { k: 'mc', q: ['Avusturya’da "Kissen" yerine ne denir?', 'What do Austrians say for "Kissen"?'], o: ['der Polster', 'der Kasten', 'der Sessel'] },
        { k: 'fill', q: 'Ich habe das Bad ___.', a: 'geputzt', alts: ['gereinigt'], hint: ['putzen', 'putzen'] },
        { k: 'order', s: ['Ich habe die Betten schon gemacht.', 'Yatakları yaptım bile.', 'I have already made the beds.'] },
        { k: 'mcb', q: ['Dinle: Ne eksik?', 'Listen: what is missing?'], audio: 'In Zimmer 214 fehlen zwei Handtücher.', o: [['iki havlu', 'two towels'], ['iki yastık', 'two pillows'], ['iki bornoz', 'two bathrobes']] },
        { k: 'tf', text: 'Das Zimmer Nature im Frida hat ein Baumhaus als Kinderbett.', s: 'Im Zimmer Nature schlafen Kinder in einem Baumhaus.', a: true },
        { k: 'say', s: ['Das Zimmer ist fertig.', 'Oda hazır.', 'The room is ready.'], alts: ['Das Zimmer ist jetzt fertig.'] },
      ],
      spot: [['Ich habe das Bett gemachen.', 4, 'gemacht', ['machen → gemacht.', 'machen → gemacht.']]],
      speak: [
        ['Hier sind frische Handtücher.', 'İşte temiz havlular.', 'Here are fresh towels.'],
        ['Zimmer zweihundertvierzehn ist fertig.', '214 numaralı oda hazır.', 'Room two hundred and fourteen is ready.'],
        ['Ich fange mit den Abreisen an.', 'Çıkışlardan başlıyorum.', 'I will start with the departures.'],
      ],
    },
    {
      title: ['Misafir odada', 'The guest is in the room'],
      can: ['Kapıda kibarca konuşur, arıza ve kayıp eşya bildirebilirim.', 'I can speak politely at the door and report damage and lost items.'],
      min: 12,
      words: [
        { w: ['anklopfen', 'kapıyı çalmak', 'to knock'], ex: ['Bitte immer anklopfen!', 'Lütfen her zaman kapıyı çal!', 'Please always knock!'] },
        { w: ['stören', 'rahatsız etmek', 'to disturb'], ex: ['Bitte nicht stören.', 'Lütfen rahatsız etmeyin.', 'Please do not disturb.'] },
        { w: ['später', 'daha sonra', 'later'], ex: ['Ich komme später wieder.', 'Daha sonra tekrar gelirim.', 'I will come back later.'] },
        { w: ['brauchen', 'ihtiyacı olmak', 'to need'], ex: ['Braucht ihr noch etwas?', 'Başka bir şeye ihtiyacınız var mı?', 'Do you need anything else?'] },
        { w: ['fehlen', 'eksik olmak', 'to be missing'], ex: ['Im Hotel Sepp fehlt ein Bademantel.', 'Sepp Otel’de bir bornoz eksik.', 'A bathrobe is missing at Hotel Sepp.'] },
        { w: ['die Lampe', 'lamba', 'lamp'], pl: 'die Lampen', ex: ['Die Lampe geht nicht.', 'Lamba çalışmıyor.', 'The lamp does not work.'] },
        { w: ['die Heizung', 'kalorifer, ısıtma', 'heating'], pl: 'die Heizungen', ex: ['Die Heizung ist kalt.', 'Kalorifer soğuk.', 'The heating is cold.'] },
        { w: ['verstopft', 'tıkalı', 'blocked'], ex: ['Das Waschbecken ist verstopft.', 'Lavabo tıkalı.', 'The sink is blocked.'] },
        { w: ['die Fundsache', 'buluntu eşya', 'lost property'], pl: 'die Fundsachen', ex: ['Fundsachen aus dem Frida kommen zur Rezeption.', 'Frida’daki buluntu eşya resepsiyona gider.', 'Lost property from the Frida goes to reception.'] },
        { w: ['melden', 'bildirmek', 'to report'], ex: ['Ich melde das sofort.', 'Bunu hemen bildiriyorum.', 'I will report it right away.'] },
      ],
      dialogue: {
        at: ['Kapıda', 'At the door'],
        lines: [
          ['Ivana', 'Guten Morgen, Housekeeping! Darf ich hereinkommen?', 'Günaydın, kat hizmetleri! Girebilir miyim?', 'Good morning, housekeeping! May I come in?'],
          ['Tom', 'Oh, wir schlafen noch.', 'Ah, hâlâ uyuyoruz.', 'Oh, we are still sleeping.'],
          ['Ivana', 'Entschuldigung! Ich komme später wieder. Passt elf Uhr?', 'Özür dilerim! Sonra gelirim. Saat on bir uyar mı?', 'Sorry! I will come back later. Is eleven o’clock okay?'],
          ['Tom', 'Ja, perfekt. Können wir noch zwei Handtücher haben?', 'Evet, harika. İki havlu daha alabilir miyiz?', 'Yes, perfect. Can we have two more towels?'],
          ['Ivana', 'Natürlich, ich bringe sie gleich.', 'Tabii, hemen getiriyorum.', 'Of course, I will bring them right away.'],
          ['Tom', 'Danke! Und die Lampe im Bad geht nicht.', 'Teşekkürler! Bir de banyodaki lamba çalışmıyor.', 'Thanks! And the lamp in the bathroom doesn’t work.'],
          ['Ivana', 'Danke für die Info. Ich melde es sofort.', 'Haber verdiğiniz için sağ olun. Hemen bildiriyorum.', 'Thanks for telling me. I will report it right away.'],
        ],
      },
      grammar: {
        title: ['Çalışmıyor: geht nicht, ist kaputt, fehlt', 'Not working: geht nicht, ist kaputt, fehlt'],
        md: [
          'Üç kısa kalıp yeter: **… geht nicht** (çalışmıyor), **… ist kaputt** (bozuk/kırık), **Es fehlt …** (eksik; çoğulda **Es fehlen**). *Die Lampe geht nicht. Es fehl**en** zwei Handtücher.*',
          'Three short patterns are enough: **… geht nicht** (does not work), **… ist kaputt** (is broken), **Es fehlt …** (is missing; plural **Es fehlen**). *Die Lampe geht nicht. Es fehl**en** zwei Handtücher.*',
        ],
        ex: [
          ['Der Fernseher geht nicht.', 'Televizyon çalışmıyor.', 'The TV does not work.'],
          ['In Zimmer 12 ist das Glas kaputt.', '12 numarada bardak kırık.', 'In room 12 the glass is broken.'],
          ['Es fehlen zwei Handtücher.', 'İki havlu eksik.', 'Two towels are missing.'],
        ],
        pit: [['Çoğulda fehlen: Es fehlen zwei Handtücher.', 'Plural fehlen: Es fehlen zwei Handtücher.']],
      },
      reading: {
        title: ['Odada bulunan yüzük', 'A ring in the room'],
        text: [
          'Ivana arbeitet im Hotel Eder in Maria Alm. Sie putzt Zimmer 118. Die Gäste sind schon abgereist. Unter dem Bett findet sie einen Ring. Sie nimmt ihn nicht mit nach Hause. Sie schreibt auf: Zimmer 118, Datum, ein Ring. Dann bringt sie die Fundsache zur Rezeption. Am nächsten Tag ruft der Gast an und ist sehr glücklich.',
          'Ivana, Maria Alm’deki Eder Otel’de çalışıyor. 118 numarayı temizliyor. Misafirler ayrılmış. Yatağın altında bir yüzük buluyor. Onu eve götürmüyor. Yazıyor: Oda 118, tarih, bir yüzük. Sonra buluntuyu resepsiyona veriyor. Ertesi gün misafir arıyor ve çok mutlu oluyor.',
          'Ivana works at Hotel Eder in Maria Alm. She is cleaning room 118. The guests have already left. She finds a ring under the bed. She does not take it home. She writes down: room 118, date, one ring. Then she takes it to reception. The next day the guest calls and is very happy.',
        ],
        qa: [['Wo findet Ivana den Ring?', 'Unter dem Bett.'], ['Was schreibt sie auf?', 'Zimmer, Datum und einen Ring.'], ['Wohin bringt sie die Fundsache?', 'Zur Rezeption.']],
      },
      note: {
        title: ['Üç kere çal, sonra gir', 'Knock, wait, speak'],
        md: [
          'Kapıyı çal, "Housekeeping!" de, bekle. **"Bitte nicht stören"** kartı varsa girme; listene yaz ve amirine söyle. Misafir eşyalarını atma: emin değilsen sor.',
          'Knock, say "Housekeeping!", wait. If there is a **"Bitte nicht stören"** sign, do not go in; note it and tell your supervisor. Never throw away guests’ things: if unsure, ask.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Kapıda ilk ne dersin?', 'What do you say first at the door?'], o: ['Housekeeping! Darf ich hereinkommen?', 'Bitte nicht stören!', 'Ihr müsst gehen!'] },
        { k: 'fill', q: 'Es ___ zwei Handtücher.', a: 'fehlen', hint: ['fehlen, çoğul', 'fehlen, plural'] },
        { k: 'order', s: ['Ich komme später wieder.', 'Daha sonra tekrar gelirim.', 'I will come back later.'] },
        { k: 'mcb', q: ['Dinle: Ne sorunu var?', 'Listen: what is the problem?'], audio: 'Das Waschbecken im Bad ist verstopft.', o: [['lavabo tıkalı', 'the sink is blocked'], ['lamba bozuk', 'the lamp is broken'], ['su soğuk', 'the water is cold']] },
        { k: 'tf', text: 'Fundsachen kommen immer zur Rezeption.', s: 'Einen gefundenen Ring darf ich behalten.', a: false },
        { k: 'say', s: ['Die Lampe geht nicht.', 'Lamba çalışmıyor.', 'The lamp does not work.'], alts: ['Die Lampe funktioniert nicht.', 'Die Lampe ist kaputt.'] },
      ],
      spot: [['Es fehlt drei Bademäntel.', 1, 'fehlen', ['Üç bornoz çoğul → fehlen.', 'Three bathrobes = plural → fehlen.']]],
      speak: [
        ['Housekeeping! Darf ich hereinkommen?', 'Kat hizmetleri! Girebilir miyim?', 'Housekeeping! May I come in?'],
        ['Braucht ihr noch etwas?', 'Başka bir şeye ihtiyacınız var mı?', 'Do you need anything else?'],
        ['Ich melde das sofort.', 'Bunu hemen bildiriyorum.', 'I will report it right away.'],
      ],
    },
    housekeeping3,
  ],
};

export const m07: TeamModule = {
  n: 7,
  title: ['Restoran ve servis', 'Restaurant and service'],
  de: 'Restaurant & Service',
  goal: ['Kahvaltıda ve akşam servisinde misafirle rahat konuşabilirim.', 'I can talk to guests at breakfast and dinner.'],
  icon: 'UtensilsCrossed',
  lessons: [
    {
      title: ['Kahvaltı ve brunch', 'Breakfast and brunch'],
      can: ['Kahvaltıda misafire yardım edebilirim.', 'I can help guests at breakfast.'],
      min: 12,
      words: [
        { w: ['der Tisch', 'masa', 'table'], pl: 'die Tische', ex: ['Dieser Tisch ist für euch.', 'Bu masa sizin.', 'This table is for you.'] },
        { w: ['die Semmel', 'küçük ekmek', 'bread roll'], pl: 'die Semmeln', ex: ['Die Semmeln sind ganz frisch.', 'Ekmekler taptaze.', 'The rolls are very fresh.'] },
        { w: ['das Ei', 'yumurta', 'egg'], pl: 'die Eier', ex: ['Möchtest du ein weiches Ei?', 'Rafadan yumurta ister misin?', 'Would you like a soft-boiled egg?'] },
        { w: ['die Marmelade', 'reçel', 'jam'], pl: 'die Marmeladen', ex: ['Die Marillenmarmelade ist aus der Region.', 'Kayısı reçeli yöreden.', 'The apricot jam is from the region.'] },
        { w: ['der Saft', 'meyve suyu', 'juice'], pl: 'die Säfte', ex: ['Der Saft steht am Buffet.', 'Meyve suyu büfede.', 'The juice is at the buffet.'] },
        { w: ['der Verlängerte', 'sulandırılmış kahve', 'espresso with extra water'], pl: 'die Verlängerten', ex: ['Einen Verlängerten, bitte.', 'Bir Verlängerter lütfen.', 'One Verlängerter, please.'] },
        { w: ['die Melange', 'sütlü kahve (Viyana usulü)', 'Viennese coffee with milk'], pl: 'die Melangen', ex: ['Eine Melange ist Kaffee mit Milch.', 'Melange sütlü kahvedir.', 'A Melange is coffee with milk.'] },
        { w: ['das Buffet', 'büfe', 'buffet'], pl: 'die Buffets', ex: ['Das Buffet im Eder ist bis 10:30 Uhr offen.', 'Eder’de büfe 10.30’a kadar açık.', 'The buffet at the Eder is open until 10:30.', 'El bufé del Eder está abierto hasta las 10:30.'] },
        { w: ['bringen', 'getirmek', 'to bring'], ex: ['Ich bringe euch den Kaffee.', 'Kahvenizi getiriyorum.', 'I will bring you the coffee.'] },
        { w: ['abräumen', 'masayı toplamak', 'to clear away'], ex: ['Darf ich schon abräumen?', 'Toplayabilir miyim?', 'May I clear the table?'] },
      ],
      dialogue: {
        at: ['Eder’de kahvaltı', 'Breakfast at the Eder'],
        lines: [
          ['Anna', 'Guten Morgen! Habt ihr gut geschlafen?', 'Günaydın! İyi uyudunuz mu?', 'Good morning! Did you sleep well?'],
          ['Daniel', 'Ja, danke! Wo sollen wir sitzen?', 'Evet, teşekkürler! Nereye oturalım?', 'Yes, thank you! Where should we sit?'],
          ['Anna', 'Der Tisch beim Fenster ist für euch. Was möchtet ihr trinken?', 'Pencere kenarındaki masa sizin. Ne içmek istersiniz?', 'The table by the window is for you. What would you like to drink?'],
          ['Daniel', 'Eine Melange und einen Tee, bitte.', 'Bir Melange ve bir çay lütfen.', 'One Melange and one tea, please.'],
          ['Anna', 'Gern! Das Buffet ist dort drüben. Eier macht der Koch frisch.', 'Memnuniyetle! Büfe orada. Yumurtaları aşçı taze yapıyor.', 'With pleasure! The buffet is over there. The chef makes the eggs fresh.'],
          ['Daniel', 'Super, danke!', 'Süper, teşekkürler!', 'Great, thank you!'],
        ],
      },
      grammar: {
        title: ['Sipariş: einen, eine, ein', 'Ordering: einen, eine, ein'],
        md: [
          'Nesne olunca yalnızca **der** kelimeleri değişir: der Kaffee → **einen** Kaffee, die Melange → **eine** Melange, das Ei → **ein** Ei.',
          'As an object only **der** words change: der Kaffee → **einen** Kaffee, die Melange → **eine** Melange, das Ei → **ein** Ei.',
        ],
        ex: [
          ['Ich hätte gern einen Verlängerten.', 'Bir Verlängerter alayım.', 'I would like a Verlängerter.'],
          ['Möchtet ihr eine Semmel?', 'Bir ekmek ister misiniz?', 'Would you like a roll?'],
          ['Er nimmt ein Glas Saft.', 'O bir bardak meyve suyu alıyor.', 'He is having a glass of juice.'],
        ],
        pit: [['"ein Kaffee" sipariş ederken: einen Kaffee.', 'When ordering: einen Kaffee, not "ein Kaffee".']],
      },
      reading: {
        title: ['Üç otel, üç kahvaltı', 'Three hotels, three breakfasts'],
        text: [
          'Im Eder gibt es Frühstück von 7:30 bis 10:30 Uhr. Im Sepp gibt es einen langen Brunch von 7:30 bis 13 Uhr. Dort können die Gäste lange schlafen. Im Frida beginnt das Frühstück schon um 7 Uhr, denn Kinder sind früh wach. Und am Nachmittag gibt es im Frida eine süße Jause.',
          'Eder’de kahvaltı 7.30–10.30 arası. Sepp’te 7.30’dan 13’e kadar uzun bir brunch var. Orada misafirler uzun uyuyabilir. Frida’da kahvaltı 7’de başlar, çünkü çocuklar erken kalkar. Öğleden sonra Frida’da tatlı bir Jause var.',
          'At the Eder breakfast is from 7:30 to 10:30. The Sepp has a long brunch from 7:30 to 1 pm. Guests can sleep late there. At the Frida breakfast starts at 7 because children wake up early. And in the afternoon there is a sweet Jause at the Frida.',
        ],
        qa: [['Wo gibt es Brunch?', 'Im Sepp.'], ['Warum beginnt das Frühstück im Frida so früh?', 'Kinder sind früh wach.'], ['Was gibt es im Frida am Nachmittag?', 'Eine süße Jause.']],
      },
      note: {
        title: ['Avusturya kahve sözlüğü', 'Austrian coffee words'],
        md: [
          '**Kleiner Brauner:** az sütlü espresso. **Verlängerter:** sulandırılmış espresso. **Melange:** sütlü ve köpüklü. **Häferlkaffee:** büyük kupada kahve. Misafir sadece "Kaffee" derse sor: *"Verlängerter oder Melange?"*',
          '**Kleiner Brauner:** espresso with a little milk. **Verlängerter:** espresso with extra water. **Melange:** with milk and foam. **Häferlkaffee:** coffee in a big mug. If a guest just says "Kaffee", ask: *"Verlängerter oder Melange?"*',
        ],
      },
      ex: [
        { k: 'mc', q: ['"Bir Verlängerter lütfen":', '"One Verlängerter, please":'], o: ['Einen Verlängerten, bitte.', 'Eine Verlängerte, bitte.', 'Ein Verlängerter, bitte.'] },
        { k: 'fill', q: 'Möchtest du ___ Melange?', a: 'eine', hint: ['die Melange', 'die Melange'] },
        { k: 'order', s: ['Der Tisch beim Fenster ist für euch.', 'Pencere kenarındaki masa sizin.', 'The table by the window is for you.'] },
        { k: 'mc', q: ['Sepp’te 12.30’da misafir geldi. Ne dersin?', 'A guest comes at 12:30 at the Sepp. What do you say?'], o: ['Brunch gibt es noch bis 13 Uhr.', 'Es gibt leider nichts mehr.', 'Frühstück ist um 7 Uhr.'] },
        { k: 'tf', text: 'Im Frida gibt es am Nachmittag eine süße Jause.', s: 'Die Jause gibt es am Abend.', a: false },
        { k: 'say', s: ['Darf ich schon abräumen?', 'Toplayabilir miyim?', 'May I clear the table?'], alts: ['Darf ich abräumen?', 'Kann ich schon abräumen?'] },
      ],
      spot: [['Ich hätte gern ein Kaffee.', 3, 'einen', ['der Kaffee → einen Kaffee.', 'der Kaffee → einen Kaffee.']]],
      speak: [
        ['Habt ihr gut geschlafen?', 'İyi uyudunuz mu?', 'Did you sleep well?'],
        ['Was möchtet ihr trinken?', 'Ne içmek istersiniz?', 'What would you like to drink?'],
        ['Ich bringe euch gleich den Kaffee.', 'Kahvenizi hemen getiriyorum.', 'I will bring you the coffee right away.'],
      ],
    },
    {
      title: ['Akşam servisi ve alerjiler', 'Dinner service and allergies'],
      can: ['Sipariş alır, alerjiyi doğru sorarım.', 'I can take orders and ask about allergies correctly.'],
      min: 13,
      words: [
        { w: ['die Speisekarte', 'menü', 'menu'], pl: 'die Speisekarten', ex: ['Hier ist die Speisekarte.', 'Buyurun menü.', 'Here is the menu.'] },
        { w: ['bestellen', 'sipariş etmek', 'to order'], ex: ['Möchtet ihr schon bestellen?', 'Sipariş vermek ister misiniz?', 'Would you like to order?'] },
        { w: ['die Vorspeise', 'başlangıç', 'starter'], pl: 'die Vorspeisen', ex: ['Als Vorspeise gibt es Suppe.', 'Başlangıç olarak çorba var.', 'There is soup as a starter.'] },
        { w: ['die Hauptspeise', 'ana yemek', 'main course'], pl: 'die Hauptspeisen', ex: ['Die Hauptspeise kommt gleich.', 'Ana yemek hemen geliyor.', 'The main course is coming soon.'] },
        { w: ['die Nachspeise', 'tatlı', 'dessert'], pl: 'die Nachspeisen', ex: ['Möchtet ihr eine Nachspeise?', 'Tatlı ister misiniz?', 'Would you like a dessert?'] },
        { w: ['die Allergie', 'alerji', 'allergy'], pl: 'die Allergien', ex: ['Hat jemand eine Allergie?', 'Alerjisi olan var mı?', 'Does anyone have an allergy?'] },
        { w: ['die Nuss', 'kuruyemiş', 'nut'], pl: 'die Nüsse', ex: ['Sind da Nüsse drin?', 'İçinde kuruyemiş var mı?', 'Are there nuts in it?'] },
        { w: ['ohne', '-sız, olmadan', 'without'], ex: ['Ohne Nüsse, bitte.', 'Kuruyemişsiz lütfen.', 'Without nuts, please.'] },
        { w: ['vegetarisch', 'vejetaryen', 'vegetarian'], ex: ['Die Kasnocken sind vegetarisch.', 'Kasnocken vejetaryen.', 'The Kasnocken are vegetarian.'] },
        { w: ['schmecken', 'tadı hoşa gitmek', 'to taste (good)'], ex: ['Hat es euch geschmeckt?', 'Beğendiniz mi?', 'Did you enjoy it?'] },
      ],
      dialogue: {
        at: ['Akşam yemeğinde alerji', 'An allergy at dinner'],
        lines: [
          ['Lukas', 'Guten Abend im Hotel Eder! Möchtet ihr schon bestellen?', 'Eder Otel’e hoş geldiniz, iyi akşamlar! Sipariş vermek ister misiniz?', 'Good evening and welcome to Hotel Eder! Would you like to order?'],
          ['Sabine', 'Ja. Meine Tochter hat eine Nussallergie. Was kann sie essen?', 'Evet. Kızımın kuruyemiş alerjisi var. Ne yiyebilir?', 'Yes. My daughter has a nut allergy. What can she eat?'],
          ['Lukas', 'Danke, dass du es sagst. Ich frage sofort in der Küche.', 'Söylediğin için teşekkürler. Hemen mutfağa soruyorum.', 'Thank you for telling me. I will ask the kitchen right away.'],
          ['Sabine', 'Danke, das ist nett.', 'Teşekkürler, çok naziksin.', 'Thank you, that is kind.'],
          ['Lukas', 'Der Koch sagt: Das Schnitzel mit Reis geht. Der Kuchen geht nicht.', 'Aşçı diyor ki: Pilavlı şnitzel olur. Kek olmaz.', 'The chef says: the schnitzel with rice is fine. The cake is not.'],
          ['Sabine', 'Perfekt, dann nehmen wir das Schnitzel.', 'Harika, o zaman şnitzel alalım.', 'Perfect, then we will take the schnitzel.'],
        ],
      },
      grammar: {
        title: ['mit ve ohne', 'mit and ohne'],
        md: [
          '**mit** + Dativ: mit **dem** Reis, mit Salat. **ohne** + Akkusativ: ohne **den** Käse, ohne Nüsse. Artikelsiz söylersen kolaydır: *mit Pommes, ohne Zwiebeln*.',
          '**mit** + dative: mit **dem** Reis, mit Salat. **ohne** + accusative: ohne **den** Käse, ohne Nüsse. Without an article it is easy: *mit Pommes, ohne Zwiebeln*.',
        ],
        ex: [
          ['Ein Schnitzel mit Reis, bitte.', 'Pilavlı bir şnitzel lütfen.', 'A schnitzel with rice, please.'],
          ['Einmal die Kasnocken ohne Zwiebeln.', 'Bir Kasnocken, soğansız.', 'One Kasnocken without onions.'],
          ['Ist das Gericht ohne Milch?', 'Yemek sütsüz mü?', 'Is the dish without milk?'],
        ],
        pit: [['Alerjide asla tahmin etme: "Ich frage in der Küche."', 'Never guess about allergies: "Ich frage in der Küche."']],
      },
      reading: {
        title: ['Yöre mutfağı', 'Food from the region'],
        text: [
          'Im Pinzgau isst man gern Kasnocken. Das sind kleine Nocken mit viel Käse und Röstzwiebeln. Sie kommen oft direkt in der Pfanne auf den Tisch. Beliebt sind auch Schnitzel, Speckknödel und Kaiserschmarrn. In Salzburg gibt es noch eine berühmte Süßspeise: die Salzburger Nockerl. Sie sehen aus wie Berge mit Schnee.',
          'Pinzgau’da Kasnocken sevilir. Bunlar bol peynirli, kavrulmuş soğanlı küçük hamur parçaları. Çoğu zaman tavayla sofraya gelir. Şnitzel, Speckknödel ve Kaiserschmarrn da sevilir. Salzburg’un ünlü bir tatlısı daha var: Salzburger Nockerl. Karlı dağlara benzer.',
          'In the Pinzgau people love Kasnocken. These are small dumplings with lots of cheese and fried onions. They often come to the table in the pan. Schnitzel, Speckknödel and Kaiserschmarrn are popular too. Salzburg has another famous dessert: Salzburger Nockerl. They look like mountains with snow.',
        ],
        qa: [['Was sind Kasnocken?', 'Kleine Nocken mit Käse und Röstzwiebeln.'], ['Wie kommen sie auf den Tisch?', 'Oft in der Pfanne.'], ['Wie sehen Salzburger Nockerl aus?', 'Wie Berge mit Schnee.']],
      },
      note: {
        title: ['Alerjen harfleri', 'Allergen letters'],
        md: [
          'Avusturya menülerinde harf kodu vardır: **A** gluten, **C** yumurta, **D** balık, **E** yer fıstığı, **G** süt, **H** kabuklu yemiş, **L** kereviz, **M** hardal. Bu yalnızca bir kısmı: toplam 14 alerjen var. Speck domuz etidir; misafire söyle. Emin değilsen her zaman mutfağa sor.',
          'Austrian menus use letter codes: **A** gluten, **C** egg, **D** fish, **E** peanut, **G** milk, **H** tree nuts, **L** celery, **M** mustard. This is only part of the list: there are 14 allergens in total. Speck is pork; tell the guest. If you are not sure, always ask the kitchen.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Misafir "Sind da Nüsse drin?" diyor, emin değilsin:', 'A guest asks "Sind da Nüsse drin?" and you are not sure:'], o: ['Ich frage sofort in der Küche.', 'Ich glaube nicht.', 'Probier einfach!'] },
        { k: 'fill', q: 'Ein Schnitzel ___ Reis, bitte.', a: 'mit' },
        { k: 'order', s: ['Hat jemand am Tisch eine Allergie?', 'Masada alerjisi olan var mı?', 'Does anyone at the table have an allergy?'] },
        { k: 'mcb', q: ['Menüde G harfi:', 'The letter G on the menu:'], o: [['süt', 'milk'], ['gluten', 'gluten'], ['balık', 'fish']] },
        { k: 'tf', text: 'Speckknödel sind mit Speck. Speck ist Schweinefleisch.', s: 'Speckknödel sind vegetarisch.', a: false },
        { k: 'say', s: ['Hat es euch geschmeckt?', 'Beğendiniz mi?', 'Did you enjoy it?'], alts: ['Hat es geschmeckt?'] },
      ],
      spot: [['Einmal die Kasnocken mit Zwiebeln, sie mag keine Zwiebeln.', 3, 'ohne', ['Soğan sevmiyorsa: ohne.', 'She does not like onions: ohne.']]],
      speak: [
        ['Möchtet ihr schon bestellen?', 'Sipariş vermek ister misiniz?', 'Would you like to order?'],
        ['Hat jemand eine Allergie?', 'Alerjisi olan var mı?', 'Does anyone have an allergy?'],
        ['Ich frage sofort in der Küche.', 'Hemen mutfağa soruyorum.', 'I will ask the kitchen right away.'],
      ],
    },
    service3,
  ],
};

export const m08: TeamModule = {
  n: 8,
  title: ['Mutfak', 'Kitchen'],
  de: 'Küche',
  goal: ['Mutfakta talimatları anlar, güvenli çalışırım.', 'I understand instructions in the kitchen and work safely.'],
  icon: 'ChefHat',
  lessons: [
    {
      title: ['Aletler ve talimatlar', 'Tools and instructions'],
      can: ['Mutfaktaki kısa emirleri anlayabilirim.', 'I can understand short kitchen instructions.'],
      min: 12,
      words: [
        { w: ['das Messer', 'bıçak', 'knife'], pl: 'die Messer', ex: ['Vorsicht, das Messer ist scharf!', 'Dikkat, bıçak keskin!', 'Careful, the knife is sharp!'] },
        { w: ['die Pfanne', 'tava', 'pan'], pl: 'die Pfannen', ex: ['Die Pfanne ist heiß.', 'Tava sıcak.', 'The pan is hot.'] },
        { w: ['der Topf', 'tencere', 'pot'], pl: 'die Töpfe', ex: ['Hol bitte den großen Topf.', 'Büyük tencereyi getir lütfen.', 'Please get the big pot.'] },
        { w: ['der Teller', 'tabak', 'plate'], pl: 'die Teller', ex: ['Für das Abendessen im Frida brauchen wir viele Teller.', 'Frida’daki akşam yemeği için çok tabak lazım.', 'We need a lot of plates for dinner at the Frida.'] },
        { w: ['schneiden', 'kesmek', 'to cut'], ex: ['Schneid bitte die Zwiebeln.', 'Soğanları doğra lütfen.', 'Please cut the onions.'] },
        { w: ['kochen', 'pişirmek; kaynamak', 'to cook; to boil'], ex: ['Das Wasser kocht.', 'Su kaynıyor.', 'The water is boiling.'] },
        { w: ['abwaschen', 'bulaşık yıkamak', 'to wash up'], ex: ['Wer wäscht heute ab?', 'Bugün bulaşığı kim yıkıyor?', 'Who is washing up today?'] },
        { w: ['heiß', 'çok sıcak', 'hot'], ex: ['Achtung, heiß!', 'Dikkat, sıcak!', 'Careful, hot!'] },
        { w: ['scharf', 'keskin; acı', 'sharp; spicy'], ex: ['Die Suppe ist scharf.', 'Çorba acı.', 'The soup is spicy.'] },
        { w: ['die Erdäpfel', 'patates (çoğul)', 'potatoes'], ex: ['Schäl bitte die Erdäpfel.', 'Patatesleri soy lütfen.', 'Please peel the potatoes.'] },
      ],
      dialogue: {
        at: ['Akşam servisinden önce', 'Before dinner service'],
        lines: [
          ['Martin', 'Das Abendessen im Eder beginnt um 18 Uhr. Schälst du bitte die Erdäpfel?', 'Eder’de akşam yemeği 18’de başlıyor. Patatesleri soyar mısın?', 'Dinner at the Eder starts at 6 pm. Could you peel the potatoes, please?'],
          ['Cem', 'Ja, Chef. Wie viele Kilo?', 'Tamam şef. Kaç kilo?', 'Yes, chef. How many kilos?'],
          ['Martin', 'Zehn Kilo. Danach schneidest du die Zwiebeln.', 'On kilo. Sonra soğanları doğrarsın.', 'Ten kilos. After that you cut the onions.'],
          ['Cem', 'Klein oder groß?', 'Küçük mü büyük mü?', 'Small or big?'],
          ['Martin', 'Ganz klein, für die Kasnocken.', 'Çok küçük, Kasnocken için.', 'Very small, for the Kasnocken.'],
          ['Cem', 'Alles klar. Achtung, heiß! Ich gehe hinter dir vorbei.', 'Anlaşıldı. Dikkat, sıcak! Arkandan geçiyorum.', 'Got it. Careful, hot! I am passing behind you.'],
        ],
      },
      grammar: {
        title: ['Kısa emirler', 'Short commands'],
        md: [
          'Mutfakta emir kısadır: *Hol den Topf! Schneid die Zwiebeln! Wasch ab!* Ayrılan ön ek sonda: **ab**waschen → *Wasch bitte **ab**!* Anlamadıysan sor: *Wie bitte? Kannst du es zeigen?*',
          'Kitchen commands are short: *Hol den Topf! Schneid die Zwiebeln! Wasch ab!* Separable prefix at the end: **ab**waschen → *Wasch bitte **ab**!* If you don’t understand: *Wie bitte? Kannst du es zeigen?*',
        ],
        ex: [
          ['Hol bitte die Milch aus dem Kühlhaus.', 'Soğuk odadan sütü getir lütfen.', 'Please get the milk from the cold store.'],
          ['Gib mir bitte das Messer.', 'Bıçağı ver lütfen.', 'Please give me the knife.'],
          ['Kannst du mir das zeigen?', 'Bunu bana gösterir misin?', 'Can you show me that?'],
        ],
        pit: [['geben → Gib! nehmen → Nimm! (e → i)', 'geben → Gib! nehmen → Nimm! (e → i)']],
      },
      reading: {
        title: ['Kasnocken nasıl yapılır?', 'How to make Kasnocken'],
        text: [
          'Kasnocken sind ein typisches Essen im Pinzgau. Du brauchst Mehl, Eier, Wasser oder Milch, Salz, Käse und Zwiebeln. Mach zuerst den Teig. Koch die Nocken kurz in Salzwasser. Schneid die Zwiebeln und röste sie in Butter. Gib die Nocken und den Käse in die Pfanne. Zum Schluss kommen die Röstzwiebeln darauf.',
          'Kasnocken, Pinzgau’nun tipik yemeği. Un, yumurta, su veya süt, tuz, peynir ve soğan gerekir. Önce hamuru yap. Nocken’i tuzlu suda kısaca haşla. Soğanları doğra ve tereyağında kavur. Nocken’i ve peyniri tavaya koy. En son üstüne kavrulmuş soğan gelir.',
          'Kasnocken are a typical dish in the Pinzgau. You need flour, eggs, water or milk, salt, cheese and onions. First make the dough. Boil the dumplings briefly in salted water. Cut the onions and fry them in butter. Put the dumplings and cheese in the pan. Finally add the fried onions on top.',
        ],
        qa: [['Was machst du zuerst?', 'Den Teig.'], ['Worin kochst du die Nocken?', 'In Salzwasser.'], ['Was kommt zum Schluss darauf?', 'Die Röstzwiebeln.']],
      },
      note: {
        title: ['Avusturya mutfak kelimeleri', 'Austrian kitchen words'],
        md: [
          '**Erdäpfel** (Kartoffeln) patates, **Paradeiser** (Tomaten) domates, **Topfen** (Quark) lor, **Schlagobers** (Sahne) krema, **Faschiertes** (Hackfleisch) kıyma, **Karfiol** (Blumenkohl) karnabahar, **Fisolen** (grüne Bohnen) taze fasulye.',
          '**Erdäpfel** (Kartoffeln) potatoes, **Paradeiser** (Tomaten) tomatoes, **Topfen** (Quark) curd cheese, **Schlagobers** (Sahne) whipping cream, **Faschiertes** (Hackfleisch) minced meat, **Karfiol** (Blumenkohl) cauliflower, **Fisolen** (grüne Bohnen) green beans.',
        ],
      },
      ex: [
        { k: 'mcb', q: ['Aşçı "Hol die Paradeiser!" diyor. Ne getirirsin?', 'The chef says "Hol die Paradeiser!" What do you bring?'], o: [['domates', 'tomatoes'], ['patates', 'potatoes'], ['karnabahar', 'cauliflower']] },
        { k: 'fill', q: '___ mir bitte das Messer.', a: 'Gib', hint: ['geben, du-emri', 'geben, to one person'] },
        { k: 'order', s: ['Schneid bitte die Zwiebeln ganz klein.', 'Soğanları çok küçük doğra lütfen.', 'Please cut the onions very small.'] },
        { k: 'mcb', q: ['Dinle: Ne yapmalısın?', 'Listen: what should you do?'], audio: 'Schälst du bitte die Erdäpfel?', o: [['patates soymak', 'peel potatoes'], ['soğan doğramak', 'cut onions'], ['bulaşık yıkamak', 'wash up']] },
        { k: 'tf', text: 'Das Abendessen im Frida beginnt um 17:30 Uhr.', s: 'Um 17 Uhr muss in der Küche im Frida schon viel fertig sein.', a: true },
        { k: 'say', s: ['Achtung, heiß!', 'Dikkat, sıcak!', 'Careful, hot!'], alts: ['Vorsicht, heiß!'] },
      ],
      spot: [['Geb mir bitte den Topf.', 0, 'Gib', ['geben → Gib!', 'geben → Gib!']]],
      speak: [
        ['Achtung, heiß! Ich gehe hinter dir vorbei.', 'Dikkat, sıcak! Arkandan geçiyorum.', 'Careful, hot! I am passing behind you.'],
        ['Kannst du mir das zeigen?', 'Bunu bana gösterir misin?', 'Can you show me that?'],
        ['Wie viele Kilo brauchen wir?', 'Kaç kilo gerekiyor?', 'How many kilos do we need?'],
      ],
    },
    {
      title: ['Hijyen ve depo', 'Hygiene and storage'],
      can: ['Hijyen kurallarını anlar, eksik malzemeyi söylerim.', 'I understand hygiene rules and can say what is missing.'],
      min: 11,
      words: [
        { w: ['die Hand', 'el', 'hand'], pl: 'die Hände', ex: ['Wasch dir bitte die Hände.', 'Ellerini yıka lütfen.', 'Please wash your hands.'] },
        { w: ['der Handschuh', 'eldiven', 'glove'], pl: 'die Handschuhe', ex: ['Die Handschuhe sind in der Lade.', 'Eldivenler çekmecede.', 'The gloves are in the drawer.'] },
        { w: ['das Kühlhaus', 'soğuk oda', 'cold store'], pl: 'die Kühlhäuser', ex: ['Das Fleisch für das Hotel Sepp ist im Kühlhaus.', 'Sepp Otel’in eti soğuk odada.', 'The meat for Hotel Sepp is in the cold store.'] },
        { w: ['das Lager', 'depo', 'storeroom'], pl: 'die Lager', ex: ['Mehl ist im Lager.', 'Un depoda.', 'The flour is in the storeroom.'] },
        { w: ['das Datum', 'tarih', 'date'], ex: ['Schreib das Datum auf die Dose.', 'Kutunun üstüne tarihi yaz.', 'Write the date on the container.'] },
        { w: ['abgelaufen', 'tarihi geçmiş', 'expired'], ex: ['Die Milch ist abgelaufen.', 'Sütün tarihi geçmiş.', 'The milk has expired.'] },
        { w: ['frisch', 'taze', 'fresh'], ex: ['Der Fisch ist ganz frisch.', 'Balık çok taze.', 'The fish is very fresh.'] },
        { w: ['wegwerfen', 'atmak', 'to throw away'], ex: ['Das müssen wir wegwerfen.', 'Bunu atmamız lazım.', 'We have to throw this away.'] },
        { w: ['aus sein', 'bitmiş olmak', 'to be out of stock'], ex: ['Die Butter ist aus.', 'Tereyağı bitti.', 'We are out of butter.'] },
        { w: ['die Lieferung', 'teslimat', 'delivery'], pl: 'die Lieferungen', ex: ['Die Lieferung für das Frida kommt am Dienstag.', 'Frida’nın teslimatı salı geliyor.', 'The delivery for the Frida comes on Tuesday.'] },
      ],
      dialogue: {
        at: ['Soğuk odada kontrol', 'Checking the cold store'],
        lines: [
          ['Eva', 'Kontrollierst du bitte das Kühlhaus?', 'Soğuk odayı kontrol eder misin?', 'Could you check the cold store, please?'],
          ['Cem', 'Ja. Hier ist eine Milch vom letzten Montag.', 'Evet. Burada geçen pazartesiden bir süt var.', 'Yes. There is some milk from last Monday here.'],
          ['Eva', 'Ist sie abgelaufen?', 'Tarihi geçmiş mi?', 'Has it expired?'],
          ['Cem', 'Ja, seit gestern.', 'Evet, dünden beri.', 'Yes, since yesterday.'],
          ['Eva', 'Dann bitte wegwerfen. Was fehlt noch?', 'O zaman at lütfen. Başka ne eksik?', 'Then please throw it away. What else is missing?'],
          ['Cem', 'Die Butter ist aus und wir brauchen Eier.', 'Tereyağı bitti ve yumurta lazım.', 'We are out of butter and we need eggs.'],
        ],
      },
      grammar: {
        title: ['müssen, dürfen: kural dili', 'müssen, dürfen: the language of rules'],
        md: [
          '**müssen** = zorunlu: *Du **musst** Handschuhe tragen.* **nicht dürfen** = yasak: *Du **darfst** hier **nicht** rauchen.* Dikkat: *Du musst nicht* = "gerek yok", yasak değil!',
          '**müssen** = must: *Du **musst** Handschuhe tragen.* **nicht dürfen** = must not: *Du **darfst** hier **nicht** rauchen.* Careful: *Du musst nicht* = "you don’t have to", not a ban!',
        ],
        ex: [
          ['Du musst zuerst die Hände waschen.', 'Önce ellerini yıkamalısın.', 'You have to wash your hands first.'],
          ['Hier dürfen wir nicht rauchen.', 'Burada sigara içemeyiz.', 'We are not allowed to smoke here.'],
          ['Das Fleisch muss ins Kühlhaus.', 'Et soğuk odaya girmeli.', 'The meat has to go into the cold store.'],
        ],
        pit: [['Yasak: nicht dürfen, "nicht müssen" değil.', 'Ban: nicht dürfen, not "nicht müssen".']],
      },
      reading: {
        title: ['Mutfak kuralları', 'Kitchen rules'],
        text: [
          'Regeln in unserer Hotelküche in Maria Alm: Wasch dir vor der Arbeit die Hände. Trag saubere Kleidung. Fleisch und Gemüse nie auf demselben Brett schneiden! Schreib auf jede Dose das Datum. Bist du krank? Dann komm nicht in die Küche, sondern ruf deine Chefin an.',
          'Maria Alm’deki otel mutfağımızın kuralları: İşten önce ellerini yıka. Temiz kıyafet giy. Et ve sebzeyi asla aynı tahtada kesme! Her kutuya tarihi yaz. Hasta mısın? O zaman mutfağa gelme, amirini ara.',
          'Rules in our hotel kitchen in Maria Alm: wash your hands before work. Wear clean clothes. Never cut meat and vegetables on the same board! Write the date on every container. Are you ill? Then don’t come into the kitchen, call your manager.',
        ],
        qa: [['Was machst du vor der Arbeit?', 'Die Hände waschen.'], ['Was kommt auf jede Dose?', 'Das Datum.'], ['Was machst du, wenn du krank bist?', 'Die Chefin anrufen.']],
      },
      note: {
        title: ['Çöp ayırma', 'Sorting waste'],
        md: [
          '**Restmüll** genel çöp, **Biomüll** yemek artığı, **Altpapier** kâğıt, **Altglas** cam (Weißglas renksiz, Buntglas renkli). Çöp torbasına burada **Müllsackerl** denir.',
          '**Restmüll** general waste, **Biomüll** food waste, **Altpapier** paper, **Altglas** glass (Weißglas clear, Buntglas coloured). A rubbish bag is a **Müllsackerl** here.',
        ],
      },
      ex: [
        { k: 'mc', q: ['Yasak olan cümle hangisi?', 'Which sentence says it is forbidden?'], o: ['Du darfst hier nicht rauchen.', 'Du musst hier nicht warten.', 'Du kannst hier sitzen.'] },
        { k: 'fill', q: 'Du ___ zuerst die Hände waschen.', a: 'musst', alts: ['sollst'], hint: ['zorunlu', 'must'] },
        { k: 'order', s: ['Schreib bitte das Datum auf die Dose.', 'Kutunun üstüne tarihi yaz lütfen.', 'Please write the date on the container.'] },
        { k: 'mcb', q: ['Dinle: Ne bitti?', 'Listen: what is out of stock?'], audio: 'Wir brauchen neue Butter. Die Butter ist aus.', o: [['tereyağı', 'butter'], ['süt', 'milk'], ['yumurta', 'eggs']] },
        { k: 'tf', text: 'Die Milch ist seit gestern abgelaufen.', s: 'Die Milch ist noch gut.', a: false },
        { k: 'say', s: ['Das müssen wir wegwerfen.', 'Bunu atmamız lazım.', 'We have to throw this away.'], alts: ['Wir müssen das wegwerfen.'] },
      ],
      spot: [['Hier darfst wir nicht rauchen.', 1, 'dürfen', ['wir → dürfen.', 'wir → dürfen.']]],
      speak: [
        ['Im Eder ist die Butter aus.', 'Eder’de tereyağı bitti.', 'We are out of butter at the Eder.'],
        ['Das Fleisch muss ins Kühlhaus.', 'Et soğuk odaya girmeli.', 'The meat has to go into the cold store.'],
        ['Was fehlt noch?', 'Başka ne eksik?', 'What else is missing?'],
      ],
    },
    kitchen3,
  ],
};
