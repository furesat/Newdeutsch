// Bölüm dersleri, 2. kat: her bölüm için bir gerçek iş dersi daha (m05–m08 üçüncü ders, m09 üçüncü ve dördüncü).
// Metin sırası: [Türkçe, English, Español, Deutsch]; cümlelerde [Deutsch, Türkçe, English, Español].
// Otel kuralları otellerin SSS sayfalarından (23 Aralık 2026); fiyat yazılmaz, çünkü değişir (tek istisna: köpek ücreti, üç otelin SSS sayfasında aynı).
import type { TeamLesson } from './build';

/** Resepsiyon: köpek, araba, geç çıkış. */
export const reception3: TeamLesson = {
  title: ['Özel istekler: köpek, araba, geç çıkış', 'Special requests: dog, car, late check-out', 'Peticiones: perro, coche, salida tardía', 'Extrawünsche: Hund, Auto, späte Abreise'],
  can: ['Özel isteklere nazikçe evet ya da hayır diyebilirim.', 'I can say yes or no politely to special requests.', 'Puedo decir sí o no con amabilidad a peticiones especiales.', 'Ich kann auf Extrawünsche höflich Ja oder Nein sagen.'],
  min: 13,
  words: [
    { w: ['der Hund', 'köpek', 'dog', 'el perro'], pl: 'die Hunde', ex: ['Der Hund darf mit ins Zimmer.', 'Köpek odaya girebilir.', 'The dog may come into the room.', 'El perro puede entrar en la habitación.'], d: 'Tier, das bellt' },
    { w: ['der Parkplatz', 'park yeri', 'parking space', 'el aparcamiento'], pl: 'die Parkplätze', ex: ['Vor dem Frida gibt es Parkplätze.', 'Frida’nın önünde park yeri var.', 'There are parking spaces in front of the Frida.', 'Delante del Frida hay aparcamiento.'], d: 'dort stellt man das Auto ab' },
    { w: ['die Tiefgarage', 'yeraltı garajı', 'underground garage', 'el garaje subterráneo'], pl: 'die Tiefgaragen', ex: ['Die Tiefgarage ist unter dem Hotel.', 'Garaj otelin altında.', 'The garage is under the hotel.', 'El garaje está debajo del hotel.'], d: 'unter dem Haus, für Autos' },
    { w: ['laden', 'şarj etmek', 'to charge', 'cargar'], ex: ['Wo kann ich mein Auto laden?', 'Arabamı nerede şarj edebilirim?', 'Where can I charge my car?', '¿Dónde puedo cargar mi coche?'], d: 'Strom in ein Elektroauto geben' },
    { w: ['der Wunsch', 'istek', 'request, wish', 'el deseo, la petición'], pl: 'die Wünsche', ex: ['Habt ihr noch einen Wunsch?', 'Başka bir isteğiniz var mı?', 'Is there anything else you would like?', '¿Desean algo más?'], d: 'etwas, das der Gast gern möchte' },
    { w: ['möglich', 'mümkün', 'possible', 'posible'], ex: ['Das ist leider nicht möglich.', 'Bu maalesef mümkün değil.', 'Unfortunately that is not possible.', 'Lamentablemente no es posible.'], d: 'es geht, man kann es machen' },
    { w: ['verlängern', 'uzatmak', 'to extend', 'prolongar'], ex: ['Wir möchten eine Nacht verlängern.', 'Bir gece uzatmak istiyoruz.', 'We would like to stay one more night.', 'Queremos quedarnos una noche más.'], d: 'länger bleiben als geplant' },
    { w: ['der Aufpreis', 'ek ücret', 'surcharge', 'el suplemento'], pl: 'die Aufpreise', ex: ['Das geht gegen Aufpreis.', 'Ek ücretle olur.', 'That is possible for a surcharge.', 'Es posible con un suplemento.'], d: 'Geld, das man extra bezahlt' },
    { w: ['nachsehen', 'bakmak, kontrol etmek', 'to check, look up', 'mirar, comprobar'], ex: ['Ich sehe schnell im Computer nach.', 'Hemen bilgisayardan bakayım.', 'I will quickly check on the computer.', 'Lo miro rápido en el ordenador.'], d: 'kurz prüfen, zum Beispiel im Computer' },
    { w: ['leider', 'maalesef', 'unfortunately', 'lamentablemente'], ex: ['Leider sind wir heute voll.', 'Maalesef bugün doluyuz.', 'Unfortunately we are full today.', 'Lamentablemente hoy estamos completos.'], d: 'Wort für eine schlechte Nachricht' },
  ],
  dialogue: {
    at: ['Eder resepsiyonu: Köpekli misafir', 'Eder reception: a guest with a dog', 'Recepción del Eder: un huésped con perro', 'Rezeption im Eder: ein Gast mit Hund'],
    lines: [
      ['Herr Berger', 'Hallo! Wir haben unseren Hund dabei. Ist das in Ordnung?', 'Merhaba! Köpeğimiz yanımızda. Sorun olur mu?', 'Hello! We have our dog with us. Is that all right?', '¡Hola! Traemos a nuestro perro. ¿Hay algún problema?'],
      ['Lena', 'Ich sehe kurz nach. Ja, der Hund ist angemeldet.', 'Hemen bakayım. Evet, köpek kayıtlı.', 'Let me check. Yes, the dog is registered.', 'Lo miro un momento. Sí, el perro está registrado.'],
      ['Herr Berger', 'Super. Darf er mit in den Wellnessbereich?', 'Süper. Wellness bölümüne girebilir mi?', 'Great. May he come to the wellness area?', 'Genial. ¿Puede entrar en la zona de wellness?'],
      ['Lena', 'Nein, das geht leider nicht. Aber im Restaurant habt ihr einen Tisch mit Platz für ihn.', 'Hayır, maalesef olmuyor. Ama restoranda onun için de yeri olan bir masanız var.', 'No, unfortunately not. But in the restaurant you have a table with space for him.', 'No, lamentablemente no. Pero en el restaurante tienen una mesa con sitio para él.'],
      ['Herr Berger', 'Danke! Können wir am Sonntag später abreisen?', 'Teşekkürler! Pazar günü daha geç çıkabilir miyiz?', 'Thank you! Can we leave later on Sunday?', '¡Gracias! ¿Podemos salir más tarde el domingo?'],
      ['Lena', 'Wenn das Zimmer frei ist, geht das gegen Aufpreis. Ich frage nach und rufe euch an.', 'Oda boşsa ek ücretle olur. Sorup sizi ararım.', 'If the room is free, it is possible for a surcharge. I will ask and call you.', 'Si la habitación está libre, es posible con un suplemento. Pregunto y les llamo.'],
    ],
  },
  grammar: {
    title: ['Nazikçe hayır demek', 'Saying no politely', 'Decir que no con amabilidad', 'Höflich Nein sagen'],
    md: [
      'Üç adım: **leider** + sorun + çözüm. *Das geht **leider** nicht, **aber** ich habe eine Idee.* **leider** çoğu zaman fiilden sonra gelir; başa gelirse fiil yine 2. sırada: *Leider **sind** wir voll.* **wenn** (eğer) cümlesinde fiil sonda: *Wenn das Zimmer frei **ist**, geht das.*',
      'Three steps: **leider** + the problem + a solution. *Das geht **leider** nicht, **aber** ich habe eine Idee.* **leider** usually follows the verb; at the start the verb still comes second: *Leider **sind** wir voll.* After **wenn** (if) the verb goes to the end: *Wenn das Zimmer frei **ist**, geht das.*',
      'Tres pasos: **leider** + el problema + una solución. *Das geht **leider** nicht, **aber** ich habe eine Idee.* **leider** va normalmente después del verbo; si empieza la frase, el verbo sigue en segundo lugar: *Leider **sind** wir voll.* Con **wenn** (si) el verbo va al final: *Wenn das Zimmer frei **ist**, geht das.*',
      'Drei Schritte: **leider** + Problem + Lösung. *Das geht **leider** nicht, **aber** ich habe eine Idee.* **leider** steht oft nach dem Verb. Steht es am Anfang, bleibt das Verb an Position 2: *Leider **sind** wir voll.* Nach **wenn** steht das Verb am Ende: *Wenn das Zimmer frei **ist**, geht das.*',
    ],
    ex: [
      ['Das geht leider nicht, aber ich frage gern nach.', 'Maalesef olmuyor ama memnuniyetle sorarım.', 'Unfortunately that is not possible, but I am happy to ask.', 'Lamentablemente no es posible, pero pregunto con gusto.'],
      ['Leider ist das Hotel Sepp heute voll, aber im Eder ist etwas frei.', 'Maalesef Sepp bugün dolu ama Eder’de yer var.', 'Unfortunately Hotel Sepp is full today, but the Eder has something free.', 'Lamentablemente el Sepp está completo hoy, pero en el Eder hay algo libre.'],
      ['Wenn ihr einen Hund habt, sagt es uns bitte vorher.', 'Köpeğiniz varsa lütfen önceden söyleyin.', 'If you have a dog, please tell us in advance.', 'Si tienen perro, dígannoslo antes, por favor.'],
    ],
    pit: [['Sadece "Nein" deme: neden ve çözüm ekle.', 'Never just say "Nein": add a reason and a solution.', 'No digas solo "Nein": añade un motivo y una solución.', 'Sag nie nur "Nein": Nenn einen Grund und eine Lösung.']],
  },
  reading: {
    title: ['Kısa kurallar', 'Short rules', 'Reglas cortas', 'Kurze Regeln'],
    text: [
      'Im Frida sind Hunde erlaubt, aber nur zwei Hunde gleichzeitig. Ein Hund kostet 30 Euro pro Nacht. Die Gäste sollen ihn vorher anmelden. Ins Restaurant und in die Wasserwelt darf er nicht. Auch im Eder und im Sepp sind Hunde auf Anfrage erlaubt und kosten 30 Euro pro Nacht. In den Wellnessbereich dürfen sie nicht. Beim Frida kann man vor dem Hotel oder in der Tiefgarage parken. Eine späte Abreise ist möglich, wenn das Zimmer frei ist. Sie kostet extra.',
      'Frida’da köpek serbest, ama aynı anda yalnızca iki köpek olabilir. Bir köpek gecelik 30 euro. Misafirler onu önceden bildirmeli. Restorana ve su dünyasına giremez. Eder ve Sepp’te de köpek önceden sorularak kabul edilir ve gecelik 30 eurodur. Wellness bölümüne giremez. Frida’da otelin önüne ya da yeraltı garajına park edilebilir. Oda boşsa geç çıkış mümkündür. Ek ücretlidir.',
      'Dogs are allowed at the Frida, but only two dogs at the same time. A dog costs 30 euros per night. The guests should register it in advance. It may not enter the restaurant or the water world. Dogs are also allowed on request at the Eder and the Sepp and cost 30 euros per night. They may not enter the wellness area. At the Frida you can park in front of the hotel or in the underground garage. A late check-out is possible if the room is free. It costs extra.',
      'En el Frida se admiten perros, pero solo dos a la vez. Un perro cuesta 30 euros por noche. Los huéspedes deben avisar antes. No puede entrar en el restaurante ni en la zona de agua. En el Eder y el Sepp también se admiten perros si se pregunta antes, y cuestan 30 euros por noche. No pueden entrar en la zona de wellness. En el Frida se puede aparcar delante del hotel o en el garaje subterráneo. La salida tardía es posible si la habitación está libre. Tiene un suplemento.',
    ],
    qa: [['Wie viele Hunde dürfen gleichzeitig im Frida sein?', 'Zwei.'], ['Was kostet ein Hund im Frida?', '30 Euro pro Nacht.'], ['Wo kann man beim Frida parken?', 'Vor dem Hotel oder in der Tiefgarage.'], ['Wann ist eine späte Abreise möglich?', 'Wenn das Zimmer frei ist.']],
  },
  note: {
    title: ['Söz vermeden önce bak', 'Check before you promise', 'Comprueba antes de prometer', 'Erst nachsehen, dann versprechen'],
    md: [
      'Fiyat ve boş yer her gün değişir. Ezberden fiyat söyleme: *"Ich sehe kurz nach."* Emin değilsen: *"Ich frage nach und melde mich in zehn Minuten."* Sonra gerçekten ara.',
      'Prices and free rooms change every day. Do not quote prices from memory: *"Ich sehe kurz nach."* If you are not sure: *"Ich frage nach und melde mich in zehn Minuten."* Then really call back.',
      'Los precios y las plazas cambian cada día. No digas precios de memoria: *"Ich sehe kurz nach."* Si no estás seguro: *"Ich frage nach und melde mich in zehn Minuten."* Y después llama de verdad.',
      'Preise und freie Zimmer ändern sich jeden Tag. Nenn keine Preise aus dem Kopf: *"Ich sehe kurz nach."* Bist du nicht sicher: *"Ich frage nach und melde mich in zehn Minuten."* Und dann ruf wirklich an.',
    ],
  },
  ex: [
    { k: 'mc', q: ['Bir misafir Eder’de köpeğini saunaya götürmek istiyor. Ne dersin?', 'A guest at the Eder wants to take the dog to the sauna. What do you say?', 'Un huésped del Eder quiere llevar al perro a la sauna. ¿Qué dices?', 'Ein Gast im Eder möchte mit dem Hund in die Sauna. Was sagst du?'], o: ['Das geht leider nicht. Hunde dürfen nicht in den Wellnessbereich.', 'Ja, sehr gern. Die Sauna ist im Keller.', 'Ja, aber nur, wenn der Hund klein ist.'] },
    { k: 'fill', q: 'Das ist ___ nicht möglich.', a: 'leider', hint: ['maalesef', 'unfortunately', 'lamentablemente', 'schlechte Nachricht'] },
    { k: 'order', s: ['Ich sehe schnell im Computer nach.', 'Hemen bilgisayardan bakayım.', 'I will quickly check on the computer.', 'Lo miro rápido en el ordenador.'] },
    { k: 'mcb', q: ['Dinle: Misafir ne istiyor?', 'Listen: what does the guest want?', 'Escucha: ¿qué quiere el huésped?', 'Hör zu: Was möchte der Gast?'], audio: 'Wo kann ich hier mein Auto laden?', o: [['arabayı şarj etmek', 'to charge the car', 'cargar el coche', 'das Auto laden'], ['arabayı yıkamak', 'to wash the car', 'lavar el coche', 'das Auto waschen'], ['araba kiralamak', 'to rent a car', 'alquilar un coche', 'ein Auto mieten']] },
    { k: 'tf', text: 'Im Frida sind nur zwei Hunde gleichzeitig erlaubt.', s: 'Es sind schon zwei Hunde im Frida. Ein dritter Hund ist kein Problem.', a: false },
    { k: 'say', s: ['Habt ihr noch einen Wunsch?', 'Başka bir isteğiniz var mı?', 'Is there anything else you would like?', '¿Desean algo más?'] },
  ],
  spot: [['Wenn das Zimmer frei sind, geht das.', 4, 'ist', ['das Zimmer (tekil) → ist', 'das Zimmer (singular) → ist', 'das Zimmer (singular) → ist', 'das Zimmer (Singular) → ist']]],
  speak: [
    ['Das geht leider nicht, aber ich frage gern nach.', 'Maalesef olmuyor ama memnuniyetle sorarım.', 'Unfortunately that is not possible, but I am happy to ask.', 'Lamentablemente no es posible, pero pregunto con gusto.'],
    ['Vor dem Frida gibt es Parkplätze.', 'Frida’nın önünde park yeri var.', 'There are parking spaces in front of the Frida.', 'Delante del Frida hay aparcamiento.'],
    ['Ich frage nach und rufe euch an.', 'Sorup sizi ararım.', 'I will ask and call you.', 'Pregunto y les llamo.'],
  ],
};

/** Kat hizmetleri: çamaşır, eksikler, oda kontrolü. */
export const housekeeping3: TeamLesson = {
  title: ['Çamaşır ve oda kontrolü', 'Laundry and room check', 'Ropa y control de la habitación', 'Wäsche und Zimmerkontrolle'],
  can: ['Eksikleri söyleyebilir ve odayı kontrol ettirebilirim.', 'I can say what is missing and have a room checked.', 'Puedo decir qué falta y pedir que revisen la habitación.', 'Ich kann sagen, was fehlt, und ein Zimmer kontrollieren lassen.'],
  min: 13,
  words: [
    { w: ['die Wäsche', 'çamaşır', 'laundry', 'la ropa (para lavar)'], ex: ['Die schmutzige Wäsche kommt in den Sack.', 'Kirli çamaşır torbaya girer.', 'The dirty laundry goes into the bag.', 'La ropa sucia va a la bolsa.'], d: 'Leintücher und Handtücher zum Waschen' },
    { w: ['der Fleck', 'leke', 'stain', 'la mancha'], pl: 'die Flecken', ex: ['Auf dem Leintuch ist ein Fleck.', 'Çarşafta bir leke var.', 'There is a stain on the sheet.', 'Hay una mancha en la sábana.'], d: 'schmutzige Stelle auf Stoff' },
    { w: ['schmutzig', 'kirli', 'dirty', 'sucio'], ex: ['Der Teppich ist schmutzig.', 'Halı kirli.', 'The carpet is dirty.', 'La alfombra está sucia.'], d: 'nicht sauber' },
    { w: ['die Seife', 'sabun', 'soap', 'el jabón'], pl: 'die Seifen', ex: ['Im Bad fehlt die Seife.', 'Banyoda sabun eksik.', 'There is no soap in the bathroom.', 'En el baño falta jabón.'], d: 'damit wäscht man sich die Hände' },
    { w: ['das Klopapier', 'tuvalet kâğıdı', 'toilet paper', 'el papel higiénico'], ex: ['Wir brauchen neues Klopapier.', 'Yeni tuvalet kâğıdı lazım.', 'We need new toilet paper.', 'Necesitamos papel higiénico nuevo.'], d: 'Rolle neben der Toilette' },
    { w: ['nachfüllen', 'doldurmak, tamamlamak', 'to refill', 'rellenar, reponer'], ex: ['Füllst du bitte die Seife nach?', 'Sabunu doldurur musun lütfen?', 'Could you refill the soap, please?', '¿Repones el jabón, por favor?'], d: 'wieder voll machen' },
    { w: ['wechseln', 'değiştirmek', 'to change', 'cambiar'], ex: ['Ich wechsle die Handtücher.', 'Havluları değiştiriyorum.', 'I am changing the towels.', 'Cambio las toallas.'], d: 'das Alte wegnehmen, Neues hinlegen' },
    { w: ['der Schrank', 'dolap', 'wardrobe', 'el armario'], pl: 'die Schränke', ex: ['Im Schrank fehlen zwei Bügel.', 'Dolapta iki askı eksik.', 'Two hangers are missing in the wardrobe.', 'En el armario faltan dos perchas.'], d: 'Möbel für Kleidung, hier auch Kasten' },
    { w: ['der Teppich', 'halı', 'carpet', 'la alfombra'], pl: 'die Teppiche', ex: ['Der Teppich im Gang ist nass.', 'Koridordaki halı ıslak.', 'The carpet in the corridor is wet.', 'La alfombra del pasillo está mojada.'], d: 'weicher Stoff auf dem Boden' },
    { w: ['fertig', 'hazır, bitmiş', 'ready, finished', 'listo, terminado'], ex: ['Im Eder sind zehn Zimmer fertig.', 'Eder’de on oda hazır.', 'Ten rooms are ready at the Eder.', 'En el Eder hay diez habitaciones listas.'], d: 'die Arbeit ist gemacht' },
  ],
  dialogue: {
    at: ['Frida, ikinci kat: Oda kontrolü', 'Frida, second floor: room check', 'Frida, segundo piso: control de la habitación', 'Frida, zweiter Stock: Zimmerkontrolle'],
    lines: [
      ['Petra', 'Bist du mit Zimmer 214 fertig?', '214 numaralı odayı bitirdin mi?', 'Have you finished room 214?', '¿Has terminado la habitación 214?'],
      ['Carmen', 'Fast. Auf dem Leintuch ist ein Fleck. Ich wechsle es.', 'Neredeyse. Çarşafta leke var. Değiştiriyorum.', 'Almost. There is a stain on the sheet. I am changing it.', 'Casi. Hay una mancha en la sábana. La cambio.'],
      ['Petra', 'Gut gesehen! Und das Bad?', 'İyi görmüşsün! Ya banyo?', 'Well spotted! And the bathroom?', '¡Buen ojo! ¿Y el baño?'],
      ['Carmen', 'Das Bad ist sauber. Aber es fehlt Seife.', 'Banyo temiz. Ama sabun eksik.', 'The bathroom is clean. But there is no soap.', 'El baño está limpio. Pero falta jabón.'],
      ['Petra', 'Im Wagen ist noch welche. Füllst du sie nach?', 'Arabada daha var. Doldurur musun?', 'There is some more on the trolley. Will you refill it?', 'En el carro queda. ¿La repones?'],
      ['Carmen', 'Ja, mache ich. In fünf Minuten ist alles fertig.', 'Evet, yaparım. Beş dakikaya her şey hazır.', 'Yes, I will. Everything will be ready in five minutes.', 'Sí, lo hago. En cinco minutos está todo listo.'],
    ],
  },
  grammar: {
    title: ['schon, noch, noch nicht', 'schon, noch, noch nicht', 'schon, noch, noch nicht', 'schon, noch, noch nicht'],
    md: [
      '**schon** = çoktan: *Das Bad ist **schon** fertig.* **noch nicht** = henüz değil: *Das Bett ist **noch nicht** gemacht.* **noch** = hâlâ, daha: *Ich brauche **noch** zehn Minuten.* **kein … mehr** = artık yok: *Wir haben **keine** Seife **mehr**.*',
      '**schon** = already: *Das Bad ist **schon** fertig.* **noch nicht** = not yet: *Das Bett ist **noch nicht** gemacht.* **noch** = still, more: *Ich brauche **noch** zehn Minuten.* **kein … mehr** = no more: *Wir haben **keine** Seife **mehr**.*',
      '**schon** = ya: *Das Bad ist **schon** fertig.* **noch nicht** = todavía no: *Das Bett ist **noch nicht** gemacht.* **noch** = todavía, más: *Ich brauche **noch** zehn Minuten.* **kein … mehr** = ya no queda: *Wir haben **keine** Seife **mehr**.*',
      '**schon**: Es ist passiert, vielleicht früher als gedacht: *Das Bad ist **schon** fertig.* **noch nicht**: Es kommt erst später: *Das Bett ist **noch nicht** gemacht.* **noch**: Es dauert weiter: *Ich brauche **noch** zehn Minuten.* **kein … mehr**: Es ist aus: *Wir haben **keine** Seife **mehr**.*',
    ],
    ex: [
      ['Zimmer 118 ist schon fertig.', '118 numaralı oda hazır bile.', 'Room 118 is already ready.', 'La habitación 118 ya está lista.'],
      ['Das Zimmer im Sepp ist noch nicht geputzt.', 'Sepp’teki oda henüz temizlenmedi.', 'The room at the Sepp has not been cleaned yet.', 'La habitación del Sepp todavía no está limpia.'],
      ['Wir haben keine frischen Handtücher mehr.', 'Temiz havlumuz kalmadı.', 'We have no fresh towels left.', 'Ya no nos quedan toallas limpias.'],
    ],
    pit: [['Hazır olmayan odaya "fertig" deme: Resepsiyon misafiri hemen yollar.', 'Never report "fertig" too early: reception will send the guests up at once.', 'No digas "fertig" antes de tiempo: recepción manda enseguida a los huéspedes.', 'Sag nicht zu früh "fertig": Die Rezeption schickt die Gäste sofort ins Zimmer.']],
  },
  reading: {
    title: ['Kontrol listesi', 'The checklist', 'La lista de control', 'Die Checkliste'],
    text: [
      'Bevor Carmen "fertig" sagt, schaut sie noch einmal. Ist das Bett glatt? Sind alle Handtücher da? Ist der Spiegel sauber? Fehlt Seife oder Klopapier? Liegt etwas unter dem Bett? Ist das Fenster zu und das Licht aus? Alles passt. Sie meldet: Zimmer 214 im Frida ist fertig. Um 15 Uhr kommen die neuen Gäste.',
      'Carmen “hazır” demeden önce bir kez daha bakıyor. Yatak düzgün mü? Bütün havlular var mı? Ayna temiz mi? Sabun ya da tuvalet kâğıdı eksik mi? Yatağın altında bir şey var mı? Pencere kapalı, ışık sönük mü? Her şey tamam. Bildiriyor: Frida’da 214 numara hazır. Yeni misafirler saat 15’te geliyor.',
      'Before Carmen says "ready", she looks again. Is the bed smooth? Are all the towels there? Is the mirror clean? Is soap or toilet paper missing? Is there anything under the bed? Is the window closed and the light off? Everything is fine. She reports: room 214 at the Frida is ready. The new guests arrive at 3 pm.',
      'Antes de decir "lista", Carmen mira otra vez. ¿Está lisa la cama? ¿Están todas las toallas? ¿Está limpio el espejo? ¿Falta jabón o papel higiénico? ¿Hay algo debajo de la cama? ¿Está cerrada la ventana y apagada la luz? Todo bien. Avisa: la habitación 214 del Frida está lista. A las 15 h llegan los huéspedes nuevos.',
    ],
    qa: [['Was macht Carmen, bevor sie "fertig" sagt?', 'Sie schaut noch einmal.'], ['Welches Zimmer ist fertig?', 'Zimmer 214 im Frida.'], ['Wann kommen die neuen Gäste?', 'Um 15 Uhr.']],
  },
  note: {
    title: ['Misafirin eşyası', 'The guests’ belongings', 'Las cosas de los huéspedes', 'Die Sachen der Gäste'],
    md: [
      'Misafir kalıyorsa eşyasını taşıma, çantasını açma, ilaca ve paraya dokunma. Yerdeki giysiyi sandalyeye koyabilirsin. Kırık bir şey bulduysan fotoğraf yerine **oda numarası + ne** yaz ve bildir: *"In Zimmer 214 ist die Lampe kaputt."*',
      'If the guests are staying, do not move their things, do not open bags, and never touch medicine or money. You may put clothes from the floor on a chair. If something is broken, note **room number + what** and report it: *"In Zimmer 214 ist die Lampe kaputt."*',
      'Si los huéspedes se quedan, no muevas sus cosas, no abras bolsas y no toques medicinas ni dinero. Puedes poner en una silla la ropa que esté en el suelo. Si algo está roto, apunta **número de habitación + qué** y avisa: *"In Zimmer 214 ist die Lampe kaputt."*',
      'Bleiben die Gäste noch, stell ihre Sachen nicht um, öffne keine Taschen und fass Medikamente und Geld nicht an. Kleidung vom Boden darfst du auf einen Sessel legen. Ist etwas kaputt, schreib **Zimmernummer + was** auf und melde es: *"In Zimmer 214 ist die Lampe kaputt."*',
    ],
  },
  ex: [
    { k: 'mc', q: ['Çarşafta küçük bir leke var. Ne yaparsın?', 'There is a small stain on the sheet. What do you do?', 'Hay una mancha pequeña en la sábana. ¿Qué haces?', 'Auf dem Leintuch ist ein kleiner Fleck. Was machst du?'], o: ['Ich wechsle das Leintuch.', 'Ich lege den Polster auf den Fleck.', 'Ich melde: Das Zimmer ist fertig.'] },
    { k: 'fill', q: 'Das Zimmer ist noch ___ fertig. Ich brauche zehn Minuten.', a: 'nicht' },
    { k: 'order', s: ['Ich wechsle das Leintuch und die Handtücher.', 'Çarşafı ve havluları değiştiriyorum.', 'I am changing the sheet and the towels.', 'Cambio la sábana y las toallas.'] },
    { k: 'mcb', q: ['Dinle: Ne eksik?', 'Listen: what is missing?', 'Escucha: ¿qué falta?', 'Hör zu: Was fehlt?'], audio: 'Im Bad fehlt das Klopapier.', o: [['tuvalet kâğıdı', 'toilet paper', 'papel higiénico', 'Klopapier'], ['sabun', 'soap', 'jabón', 'Seife'], ['ayna', 'the mirror', 'el espejo', 'der Spiegel']] },
    { k: 'tf', text: 'Die Gäste bleiben noch zwei Tage im Eder.', s: 'Ich räume ihre Taschen aus.', a: false },
    { k: 'dict', s: ['Auf dem Leintuch ist ein Fleck.', 'Çarşafta bir leke var.', 'There is a stain on the sheet.', 'Hay una mancha en la sábana.'] },
  ],
  spot: [['Wir haben kein Seife mehr.', 2, 'keine', ['die Seife → keine Seife', 'die Seife → keine Seife', 'die Seife → keine Seife', 'die Seife → keine Seife']]],
  speak: [
    ['Zimmer zweihundertvierzehn ist noch nicht fertig.', 'İki yüz on dört henüz hazır değil.', 'Room two hundred and fourteen is not ready yet.', 'La habitación doscientos catorce todavía no está lista.'],
    ['Wir brauchen neue Seife und Klopapier.', 'Yeni sabun ve tuvalet kâğıdı lazım.', 'We need new soap and toilet paper.', 'Necesitamos jabón nuevo y papel higiénico.'],
    ['Im Frida sind alle Zimmer fertig.', 'Frida’da bütün odalar hazır.', 'All the rooms at the Frida are ready.', 'En el Frida están listas todas las habitaciones.'],
  ],
};

/** Servis: içecekler ve hesap. */
export const service3: TeamLesson = {
  title: ['İçecekler ve hesap', 'Drinks and the bill', 'Bebidas y la cuenta', 'Getränke und Rechnung'],
  can: ['İçecek siparişi alabilir ve hesabı kapatabilirim.', 'I can take drinks orders and settle the bill.', 'Puedo tomar pedidos de bebidas y cobrar.', 'Ich kann Getränke aufnehmen und kassieren.'],
  min: 13,
  words: [
    { w: ['das Getränk', 'içecek', 'drink', 'la bebida'], pl: 'die Getränke', ex: ['Die Getränke kommen sofort.', 'İçecekler hemen geliyor.', 'The drinks are coming right away.', 'Las bebidas vienen enseguida.'], d: 'zum Beispiel Wasser, Saft oder Bier' },
    { w: ['das Mineralwasser', 'maden suyu', 'mineral water', 'el agua mineral'], ex: ['Mineralwasser mit oder ohne Kohlensäure?', 'Maden suyu gazlı mı, gazsız mı?', 'Sparkling or still mineral water?', '¿Agua mineral con gas o sin gas?'], d: 'aus der Flasche, prickelnd oder still' },
    { w: ['das Leitungswasser', 'musluk suyu', 'tap water', 'el agua del grifo'], ex: ['Ein Glas Leitungswasser, bitte.', 'Bir bardak musluk suyu lütfen.', 'A glass of tap water, please.', 'Un vaso de agua del grifo, por favor.'], d: 'kommt aus dem Hahn, in Österreich sehr gut' },
    { w: ['der Rotwein', 'kırmızı şarap', 'red wine', 'el vino tinto'], pl: 'die Rotweine', ex: ['Der Rotwein ist aus Österreich.', 'Kırmızı şarap Avusturya’dan.', 'The red wine is from Austria.', 'El vino tinto es de Austria.'], d: 'dunkel, aus blauen Trauben' },
    { w: ['der Weißwein', 'beyaz şarap', 'white wine', 'el vino blanco'], pl: 'die Weißweine', ex: ['Ein Achterl Weißwein, bitte.', 'Bir kadeh (1/8 l) beyaz şarap lütfen.', 'A small glass (1/8 l) of white wine, please.', 'Una copa (1/8 l) de vino blanco, por favor.'], d: 'hell, trinkt man kalt' },
    { w: ['das Bier vom Fass', 'fıçı bira', 'draught beer', 'la cerveza de barril'], ex: ['Haben wir heute Bier vom Fass?', 'Bugün fıçı biramız var mı?', 'Do we have draught beer today?', '¿Tenemos hoy cerveza de barril?'], d: 'frisch gezapft, nicht aus der Flasche' },
    { w: ['alkoholfrei', 'alkolsüz', 'alcohol-free', 'sin alcohol'], ex: ['Das Bier ist alkoholfrei.', 'Bira alkolsüz.', 'The beer is alcohol-free.', 'La cerveza es sin alcohol.'], d: 'auch für Kinder und Autofahrer' },
    { w: ['das Eis', 'buz; dondurma', 'ice; ice cream', 'el hielo; el helado'], ex: ['Mit Eis und Zitrone?', 'Buz ve limonla mı?', 'With ice and lemon?', '¿Con hielo y limón?'], d: 'gefrorenes Wasser; auch süß zum Essen' },
    { w: ['zusammen', 'birlikte', 'together', 'junto'], ex: ['Zahlt ihr zusammen oder getrennt?', 'Birlikte mi, ayrı mı ödüyorsunuz?', 'Are you paying together or separately?', '¿Pagan junto o por separado?'], d: 'alles auf einer Rechnung' },
    { w: ['getrennt', 'ayrı', 'separately', 'por separado'], ex: ['Wir zahlen getrennt, bitte.', 'Ayrı ödeyeceğiz lütfen.', 'We are paying separately, please.', 'Pagamos por separado, por favor.'], d: 'jeder bezahlt für sich' },
  ],
  dialogue: {
    at: ['Akşam, Hotel Eder barı', 'In the evening at the Hotel Eder bar', 'Por la noche en el bar del Hotel Eder', 'Am Abend an der Bar im Hotel Eder'],
    lines: [
      ['Mert', 'Guten Abend! Was darf ich euch bringen?', 'İyi akşamlar! Ne getireyim?', 'Good evening! What can I bring you?', '¡Buenas noches! ¿Qué les traigo?'],
      ['Frau Gruber', 'Ein Bier vom Fass und einen Weißwein, bitte.', 'Bir fıçı bira ve bir beyaz şarap lütfen.', 'A draught beer and a white wine, please.', 'Una cerveza de barril y un vino blanco, por favor.'],
      ['Mert', 'Ein großes oder ein kleines Bier?', 'Bira büyük mü, küçük mü?', 'A large or a small beer?', '¿Cerveza grande o pequeña?'],
      ['Frau Gruber', 'Ein kleines. Und für den Fahrer etwas ohne Alkohol.', 'Küçük. Sürücü için de alkolsüz bir şey.', 'A small one. And something without alcohol for the driver.', 'Pequeña. Y para el conductor, algo sin alcohol.'],
      ['Mert', 'Wir haben Almdudler, Apfelsaft gespritzt oder alkoholfreies Bier.', 'Almdudler, sodalı elma suyu ya da alkolsüz biramız var.', 'We have Almdudler, apple juice with soda or alcohol-free beer.', 'Tenemos Almdudler, zumo de manzana con soda o cerveza sin alcohol.'],
      ['Frau Gruber', 'Dann einen Almdudler. Schreib es bitte auf Zimmer 12.', 'O zaman bir Almdudler. Lütfen 12 numaralı odaya yaz.', 'Then an Almdudler. Please put it on room 12.', 'Entonces un Almdudler. Ponlo en la habitación 12, por favor.'],
      ['Mert', 'Sehr gern. Kommt sofort!', 'Memnuniyetle. Hemen geliyor!', 'With pleasure. Coming right up!', 'Con mucho gusto. ¡Enseguida!'],
    ],
  },
  grammar: {
    title: ['oder sorusu ve miktar', 'Questions with oder, and amounts', 'Preguntas con oder y cantidades', 'Fragen mit oder und Mengen'],
    md: [
      'Seçenek sorarken **oder** kullan: *Mit **oder** ohne Eis?* Miktarda "von" yok: *ein Glas Wasser, eine Flasche Wein, eine Tasse Tee*. Avusturya’da şarap **ein Achterl** (1/8 l), **ein Viertel** (1/4 l); bira **ein Seidel** (0,3 l), **ein Krügerl** (0,5 l).',
      'Offer a choice with **oder**: *Mit **oder** ohne Eis?* Amounts need no "of": *ein Glas Wasser, eine Flasche Wein, eine Tasse Tee*. In Austria wine is ordered as **ein Achterl** (1/8 l) or **ein Viertel** (1/4 l); beer as **ein Seidel** (0.3 l) or **ein Krügerl** (0.5 l).',
      'Para ofrecer opciones usa **oder**: *Mit **oder** ohne Eis?* En las cantidades no se dice "de": *ein Glas Wasser, eine Flasche Wein, eine Tasse Tee*. En Austria el vino se pide como **ein Achterl** (1/8 l) o **ein Viertel** (1/4 l); la cerveza como **ein Seidel** (0,3 l) o **ein Krügerl** (0,5 l).',
      'Mit **oder** gibst du dem Gast die Wahl: *Mit **oder** ohne Eis?* Bei Mengen braucht man kein "von": *ein Glas Wasser, eine Flasche Wein, eine Tasse Tee*. In Österreich bestellt man Wein als **ein Achterl** (1/8 l) oder **ein Viertel** (1/4 l), Bier als **ein Seidel** (0,3 l) oder **ein Krügerl** (0,5 l).',
    ],
    ex: [
      ['Möchtet ihr Wasser mit oder ohne Kohlensäure?', 'Suyu gazlı mı, gazsız mı istersiniz?', 'Would you like sparkling or still water?', '¿Quieren agua con gas o sin gas?'],
      ['Eine Flasche Rotwein und zwei Gläser, bitte.', 'Bir şişe kırmızı şarap ve iki bardak lütfen.', 'A bottle of red wine and two glasses, please.', 'Una botella de vino tinto y dos copas, por favor.'],
      ['Zahlt ihr bar oder mit Karte?', 'Nakit mi, kartla mı ödüyorsunuz?', 'Are you paying in cash or by card?', '¿Pagan en efectivo o con tarjeta?'],
    ],
    pit: [['"ein Glas von Wasser" yanlış: ein Glas Wasser.', 'Not "ein Glas von Wasser": ein Glas Wasser.', 'No "ein Glas von Wasser": ein Glas Wasser.', 'Nicht "ein Glas von Wasser": ein Glas Wasser.']],
  },
  reading: {
    title: ['Frida’da Tiki Bar', 'The Tiki Bar at the Frida', 'El Tiki Bar del Frida', 'Die Tiki Bar im Frida'],
    text: [
      'Im Frida gibt es für die Erwachsenen die Tiki Bar. Dort bekommen die Gäste zum Beispiel Bier, Wein und Prosecco. Mit dem All-inklusive-Paket sind Getränke täglich von 7 bis 22 Uhr dabei. Im Eder und im Sepp kommt alles auf die Rechnung. Der Kellner fragt immer nach der Zimmernummer. So stimmt die Rechnung bei der Abreise.',
      'Frida’da yetişkinler için Tiki Bar var. Misafirler orada örneğin bira, şarap ve prosecco alıyor. Her şey dâhil paketinde içecekler her gün 7’den 22’ye kadar dâhil. Eder ve Sepp’te her şey hesaba yazılıyor. Garson her zaman oda numarasını soruyor. Böylece çıkışta hesap doğru oluyor.',
      'The Frida has the Tiki Bar for the adults. There guests get beer, wine and prosecco, for example. With the all-inclusive package drinks are included every day from 7 am to 10 pm. At the Eder and the Sepp everything goes on the bill. The waiter always asks for the room number. That way the bill is right at check-out.',
      'En el Frida hay un Tiki Bar para los adultos. Allí los huéspedes toman, por ejemplo, cerveza, vino y prosecco. Con el paquete todo incluido las bebidas están incluidas cada día de 7 a 22 h. En el Eder y el Sepp todo va a la cuenta. El camarero pregunta siempre el número de habitación. Así la cuenta es correcta a la salida.',
    ],
    qa: [['Für wen ist die Tiki Bar?', 'Für die Erwachsenen.'], ['Bis wann sind Getränke im Paket dabei?', 'Bis 22 Uhr.'], ['Wonach fragt der Kellner immer?', 'Nach der Zimmernummer.']],
  },
  note: {
    title: ['Gençler ve alkol', 'Young people and alcohol', 'Jóvenes y alcohol', 'Jugendliche und Alkohol'],
    md: [
      'Salzburg’da 16 yaşından küçüklere alkol verilmez; sert içkiler (Schnaps, kokteyl) 18 yaşından itibaren. Emin değilsen kimlik iste: *"Kann ich bitte deinen Ausweis sehen?"* Misafir çok sarhoşsa servis etme, amirini çağır.',
      'In Salzburg nobody under 16 may be served alcohol; spirits (schnapps, cocktails) only from 18. If you are not sure, ask for ID: *"Kann ich bitte deinen Ausweis sehen?"* If a guest is very drunk, do not serve more; call your supervisor.',
      'En Salzburgo no se sirve alcohol a menores de 16 años; licores (Schnaps, cócteles) solo desde los 18. Si dudas, pide el documento: *"Kann ich bitte deinen Ausweis sehen?"* Si un huésped está muy borracho, no le sirvas más y llama a tu responsable.',
      'In Salzburg bekommt niemand unter 16 Jahren Alkohol; Schnaps und Cocktails gibt es erst ab 18. Bist du nicht sicher, frag nach dem Ausweis: *"Kann ich bitte deinen Ausweis sehen?"* Ist ein Gast sehr betrunken, bring nichts mehr und hol deine Chefin.',
    ],
  },
  ex: [
    { k: 'mc', q: ['Bir masada iki aile var, hesabı istiyorlar. Ne sorarsın?', 'Two families at one table ask for the bill. What do you ask?', 'En una mesa hay dos familias y piden la cuenta. ¿Qué preguntas?', 'Zwei Familien sitzen an einem Tisch und möchten zahlen. Was fragst du?'], o: ['Zahlt ihr zusammen oder getrennt?', 'Möchtet ihr schon bestellen?', 'Mit oder ohne Eis?'] },
    { k: 'fill', q: 'Mineralwasser mit ___ ohne Kohlensäure?', a: 'oder' },
    { k: 'order', s: ['Was darf ich euch bringen?', 'Size ne getireyim?', 'What can I bring you?', '¿Qué les traigo?'] },
    { k: 'mcb', q: ['Dinle: Misafir ne içiyor?', 'Listen: what is the guest drinking?', 'Escucha: ¿qué bebe el huésped?', 'Hör zu: Was trinkt der Gast?'], audio: 'Ich hätte gern ein alkoholfreies Bier.', o: [['alkolsüz bira', 'alcohol-free beer', 'cerveza sin alcohol', 'alkoholfreies Bier'], ['beyaz şarap', 'white wine', 'vino blanco', 'Weißwein'], ['elma suyu', 'apple juice', 'zumo de manzana', 'Apfelsaft']] },
    { k: 'tf', text: 'Im Frida sind Getränke mit dem Paket von 7 bis 22 Uhr dabei.', s: 'Um 23 Uhr sind die Getränke im Paket dabei.', a: false },
    { k: 'say', s: ['Die Getränke kommen sofort.', 'İçecekler hemen geliyor.', 'The drinks are coming right away.', 'Las bebidas vienen enseguida.'] },
  ],
  spot: [['Ich hätte gern eine Glas Wasser.', 3, 'ein', ['das Glas → ein Glas', 'das Glas → ein Glas', 'das Glas → ein Glas', 'das Glas → ein Glas']]],
  speak: [
    ['Was darf ich euch bringen?', 'Size ne getireyim?', 'What can I bring you?', '¿Qué les traigo?'],
    ['Zahlt ihr zusammen oder getrennt?', 'Birlikte mi, ayrı mı ödüyorsunuz?', 'Are you paying together or separately?', '¿Pagan junto o por separado?'],
    ['Welche Zimmernummer habt ihr im Hotel Eder?', 'Hotel Eder’de oda numaranız kaç?', 'What is your room number at Hotel Eder?', '¿Qué número de habitación tienen en el Hotel Eder?'],
  ],
};

/** Mutfak: bulaşık, hazırlık, miktar. */
export const kitchen3: TeamLesson = {
  title: ['Bulaşık ve hazırlık', 'Dishwashing and preparation', 'Lavar platos y preparar', 'Abwasch und Vorbereitung'],
  can: ['Miktarları anlayabilir ve işimin durumunu söyleyebilirim.', 'I can understand quantities and say how far I am.', 'Entiendo cantidades y puedo decir cómo voy con el trabajo.', 'Ich kann Mengen verstehen und sagen, wie weit ich bin.'],
  min: 13,
  words: [
    { w: ['die Spülmaschine', 'bulaşık makinesi', 'dishwasher', 'el lavavajillas'], pl: 'die Spülmaschinen', ex: ['Die Spülmaschine läuft gerade.', 'Bulaşık makinesi şu an çalışıyor.', 'The dishwasher is running.', 'El lavavajillas está funcionando.'], d: 'Gerät, das Geschirr reinigt' },
    { w: ['das Geschirr', 'tabak çanak', 'dishes', 'la vajilla'], ex: ['Das Geschirr ist noch schmutzig.', 'Bulaşıklar hâlâ kirli.', 'The dishes are still dirty.', 'La vajilla todavía está sucia.'], d: 'Teller, Tassen und Schüsseln' },
    { w: ['das Glas', 'bardak', 'glass', 'el vaso, la copa'], pl: 'die Gläser', ex: ['Vorsicht, das Glas ist zerbrochen.', 'Dikkat, bardak kırık.', 'Careful, the glass is broken.', 'Cuidado, el vaso está roto.'], d: 'durchsichtig, daraus trinkt man' },
    { w: ['der Löffel', 'kaşık', 'spoon', 'la cuchara'], pl: 'die Löffel', ex: ['Ein Löffel Salz reicht.', 'Bir kaşık tuz yeter.', 'One spoonful of salt is enough.', 'Con una cucharada de sal basta.'], d: 'damit isst man Suppe' },
    { w: ['die Gabel', 'çatal', 'fork', 'el tenedor'], pl: 'die Gabeln', ex: ['Es fehlen zehn Gabeln.', 'On çatal eksik.', 'Ten forks are missing.', 'Faltan diez tenedores.'], d: 'Besteck mit Spitzen, links vom Teller' },
    { w: ['das Gemüse', 'sebze', 'vegetables', 'la verdura'], ex: ['Wasch bitte das Gemüse.', 'Sebzeleri yıka lütfen.', 'Please wash the vegetables.', 'Lava la verdura, por favor.'], d: 'zum Beispiel Karotten und Salat' },
    { w: ['das Fleisch', 'et', 'meat', 'la carne'], ex: ['Das Fleisch bleibt im Kühlhaus.', 'Et soğuk odada kalır.', 'The meat stays in the cold store.', 'La carne se queda en la cámara fría.'], d: 'zum Beispiel vom Rind oder Huhn' },
    { w: ['vorbereiten', 'hazırlamak', 'to prepare', 'preparar'], ex: ['Wir bereiten das Frühstück für das Frida vor.', 'Frida’nın kahvaltısını hazırlıyoruz.', 'We are preparing breakfast for the Frida.', 'Preparamos el desayuno para el Frida.'], d: 'alles machen, bevor es losgeht' },
    { w: ['umrühren', 'karıştırmak', 'to stir', 'remover'], ex: ['Rühr bitte die Suppe um.', 'Çorbayı karıştır lütfen.', 'Please stir the soup.', 'Remueve la sopa, por favor.'], d: 'mit dem Löffel im Kreis bewegen' },
    { w: ['genug', 'yeterince', 'enough', 'suficiente'], ex: ['Haben wir genug Eier?', 'Yeterince yumurtamız var mı?', 'Do we have enough eggs?', '¿Tenemos suficientes huevos?'], d: 'so viel, wie man braucht' },
  ],
  dialogue: {
    at: ['Sabah 6.30, Frida mutfağı', '6:30 am, kitchen at the Frida', '6:30 de la mañana, cocina del Frida', '6:30 Uhr, Küche im Frida'],
    lines: [
      ['Diego', 'Guten Morgen! Was soll ich machen?', 'Günaydın! Ne yapayım?', 'Good morning! What shall I do?', '¡Buenos días! ¿Qué hago?'],
      ['Chef', 'Um sieben beginnt das Frühstück. Wasch zuerst das Gemüse, bitte.', 'Kahvaltı yedide başlıyor. Önce sebzeleri yıka lütfen.', 'Breakfast starts at seven. Please wash the vegetables first.', 'El desayuno empieza a las siete. Primero lava la verdura, por favor.'],
      ['Diego', 'Mache ich. Wie viele Eier brauchen wir?', 'Yaparım. Kaç yumurta lazım?', 'Will do. How many eggs do we need?', 'Lo hago. ¿Cuántos huevos necesitamos?'],
      ['Chef', 'Ungefähr zweihundert. Hol sie bitte aus dem Kühlhaus.', 'Yaklaşık iki yüz. Soğuk odadan getir lütfen.', 'About two hundred. Please get them from the cold store.', 'Unos doscientos. Tráelos de la cámara fría, por favor.'],
      ['Diego', 'Und das Geschirr von gestern?', 'Peki dünkü bulaşıklar?', 'And yesterday’s dishes?', '¿Y la vajilla de ayer?'],
      ['Chef', 'Die Spülmaschine läuft schon. Räum sie danach aus.', 'Makine çalışıyor bile. Sonra boşalt.', 'The dishwasher is already running. Empty it afterwards.', 'El lavavajillas ya está en marcha. Después vacíalo.'],
      ['Diego', 'Alles klar, Chef!', 'Tamamdır şef!', 'All right, chef!', '¡Entendido, chef!'],
    ],
  },
  grammar: {
    title: ['zuerst, dann, danach', 'zuerst, dann, danach', 'zuerst, dann, danach', 'zuerst, dann, danach'],
    md: [
      'İş sırası: **zuerst** (önce), **dann** (sonra), **danach** (ondan sonra), **zum Schluss** (en son). Bu kelime başa gelirse fiil hemen arkasından gelir: *Zuerst **wasche** ich das Gemüse. Dann **schneide** ich es.* Miktar sorusu: **wie viel** Mehl? (sayılamaz) **wie viele** Eier? (sayılır).',
      'The order of work: **zuerst** (first), **dann** (then), **danach** (after that), **zum Schluss** (finally). If one of these comes first, the verb follows at once: *Zuerst **wasche** ich das Gemüse. Dann **schneide** ich es.* Quantities: **wie viel** Mehl? (how much) **wie viele** Eier? (how many).',
      'El orden del trabajo: **zuerst** (primero), **dann** (luego), **danach** (después), **zum Schluss** (al final). Si la frase empieza con una de estas palabras, el verbo va justo después: *Zuerst **wasche** ich das Gemüse. Dann **schneide** ich es.* Cantidades: **wie viel** Mehl? (cuánta harina) **wie viele** Eier? (cuántos huevos).',
      'Die Reihenfolge: **zuerst**, **dann**, **danach**, **zum Schluss**. Steht so ein Wort am Anfang, kommt gleich danach das Verb: *Zuerst **wasche** ich das Gemüse. Dann **schneide** ich es.* Mengen: **wie viel** Mehl? (kann man nicht zählen) **wie viele** Eier? (kann man zählen).',
    ],
    ex: [
      ['Zuerst waschen wir das Gemüse, dann schneiden wir es.', 'Önce sebzeleri yıkarız, sonra keseriz.', 'First we wash the vegetables, then we cut them.', 'Primero lavamos la verdura y luego la cortamos.'],
      ['Wie viele Gäste essen heute im Sepp?', 'Bugün Sepp’te kaç misafir yemek yiyor?', 'How many guests are eating at the Sepp today?', '¿Cuántos huéspedes comen hoy en el Sepp?'],
      ['Wie viel Milch brauchen wir?', 'Ne kadar süt lazım?', 'How much milk do we need?', '¿Cuánta leche necesitamos?'],
    ],
    pit: [['"Zuerst ich wasche" yanlış: Zuerst wasche ich.', 'Not "Zuerst ich wasche": Zuerst wasche ich.', 'No "Zuerst ich wasche": Zuerst wasche ich.', 'Nicht "Zuerst ich wasche": Zuerst wasche ich.']],
  },
  reading: {
    title: ['Eder’de akşam bulaşığı', 'The evening dishes at the Eder', 'Los platos de la noche en el Eder', 'Der Abwasch am Abend im Eder'],
    text: [
      'Nach dem Abendessen im Eder gibt es viel Geschirr. Zuerst gibt Diego die Essensreste in den Biomüll. Dann stellt er die Teller in die Spülmaschine. Die großen Töpfe wäscht er mit der Hand. Scharfe Messer legt er nie ins Wasser, denn dort sieht man sie nicht. Zum Schluss putzt er den Boden. Der Boden ist nass, also stellt er das Schild auf.',
      'Eder’de akşam yemeğinden sonra çok bulaşık oluyor. Diego önce yemek artıklarını organik çöpe atıyor. Sonra tabakları makineye diziyor. Büyük tencereleri elde yıkıyor. Keskin bıçakları asla suya koymuyor, çünkü orada görünmezler. En son yeri siliyor. Yer ıslak, bu yüzden uyarı levhasını koyuyor.',
      'After dinner at the Eder there are a lot of dishes. First Diego puts the leftovers in the food waste. Then he puts the plates in the dishwasher. He washes the big pots by hand. He never puts sharp knives in the water, because nobody can see them there. Finally he cleans the floor. The floor is wet, so he puts up the sign.',
      'Después de la cena en el Eder hay mucha vajilla. Primero Diego tira los restos de comida al cubo orgánico. Luego mete los platos en el lavavajillas. Las ollas grandes las lava a mano. Nunca deja cuchillos afilados en el agua, porque allí no se ven. Al final friega el suelo. El suelo está mojado, por eso pone el cartel.',
    ],
    qa: [['Wohin kommen die Essensreste?', 'In den Biomüll.'], ['Was wäscht Diego mit der Hand?', 'Die großen Töpfe.'], ['Warum legt er Messer nicht ins Wasser?', 'Man sieht sie dort nicht.']],
  },
  note: {
    title: ['Kesik ve yanık', 'Cuts and burns', 'Cortes y quemaduras', 'Schnitt und Verbrennung'],
    md: [
      'Kendini kestin mi? İşi bırak ve söyle: *"Ich habe mich geschnitten."* Yandın mı? *"Ich habe mich verbrannt."* Yanığı hemen serin akan suyun altına tut. İlk yardım kutusunun yerini bugün sor: *"Wo ist der Verbandskasten?"* Ağır durumda **144**.',
      'Did you cut yourself? Stop and say so: *"Ich habe mich geschnitten."* Burnt yourself? *"Ich habe mich verbrannt."* Hold a burn under cool running water at once. Ask today where the first-aid kit is: *"Wo ist der Verbandskasten?"* In a serious case call **144**.',
      '¿Te has cortado? Para y dilo: *"Ich habe mich geschnitten."* ¿Te has quemado? *"Ich habe mich verbrannt."* Pon la quemadura enseguida bajo agua corriente fresca. Pregunta hoy dónde está el botiquín: *"Wo ist der Verbandskasten?"* Si es grave, llama al **144**.',
      'Hast du dich geschnitten? Hör auf zu arbeiten und sag es: *"Ich habe mich geschnitten."* Verbrannt? *"Ich habe mich verbrannt."* Halte die Stelle sofort unter kühles, fließendes Wasser. Frag heute, wo der Verbandskasten ist: *"Wo ist der Verbandskasten?"* Ist es schlimm, ruf **144**.',
    ],
  },
  ex: [
    { k: 'mc', q: ['Hangisi doğru?', 'Which one is correct?', '¿Cuál es correcta?', 'Welcher Satz ist richtig?'], o: ['Zuerst wasche ich das Gemüse.', 'Zuerst ich wasche das Gemüse.', 'Ich zuerst das Gemüse wasche.'] },
    { k: 'fill', q: 'Wie ___ Eier brauchen wir?', a: 'viele' },
    { k: 'order', s: ['Hol bitte die Eier aus dem Kühlhaus.', 'Yumurtaları soğuk odadan getir lütfen.', 'Please get the eggs from the cold store.', 'Trae los huevos de la cámara fría, por favor.'] },
    { k: 'mcb', q: ['Dinle: Ne olmuş?', 'Listen: what happened?', 'Escucha: ¿qué ha pasado?', 'Hör zu: Was ist passiert?'], audio: 'Au! Ich habe mich geschnitten.', o: [['Biri kendini kesti.', 'Somebody has cut themselves.', 'Alguien se ha cortado.', 'Jemand hat eine Wunde am Finger.'], ['Çorba bitti.', 'The soup is finished.', 'Se ha acabado la sopa.', 'Die Suppe ist aus.'], ['Bardak kirli.', 'The glass is dirty.', 'El vaso está sucio.', 'Das Glas ist schmutzig.']] },
    { k: 'tf', text: 'Scharfe Messer legt man nie ins Wasser.', s: 'Messer kommen mit den Tellern ins Wasser.', a: false },
    { k: 'say', s: ['Was soll ich machen?', 'Ne yapayım?', 'What shall I do?', '¿Qué hago?'] },
  ],
  spot: [['Wie viel Eier brauchen wir im Eder?', 1, 'viele', ['Sayılabilen şeylerde: wie viele.', 'With things you can count: wie viele.', 'Con cosas que se cuentan: wie viele.', 'Was man zählen kann: wie viele.']]],
  speak: [
    ['Haben wir genug Eier für das Frida?', 'Frida için yeterince yumurtamız var mı?', 'Do we have enough eggs for the Frida?', '¿Tenemos suficientes huevos para el Frida?'],
    ['Zuerst wasche ich das Gemüse.', 'Önce sebzeleri yıkıyorum.', 'First I wash the vegetables.', 'Primero lavo la verdura.'],
    ['Die Spülmaschine ist fertig.', 'Bulaşık makinesi bitti.', 'The dishwasher has finished.', 'El lavavajillas ha terminado.'],
  ],
};

/** Çocuk ve havuz: atölye, kaybolan çocuk, küçük yaralar. */
export const family3: TeamLesson = {
  title: ['Çocuklarla konuşmak', 'Talking to children', 'Hablar con los niños', 'Mit Kindern sprechen'],
  can: ['Çocuğu sakinleştirebilir, anne babaya bilgi verebilirim.', 'I can calm a child and inform the parents.', 'Puedo calmar a un niño e informar a sus padres.', 'Ich kann ein Kind beruhigen und die Eltern informieren.'],
  min: 13,
  words: [
    { w: ['malen', 'resim yapmak', 'to paint, draw', 'pintar, dibujar'], ex: ['Was möchtest du malen?', 'Ne çizmek istersin?', 'What would you like to paint?', '¿Qué quieres pintar?'], d: 'mit Farben ein Bild machen' },
    { w: ['spielen', 'oynamak', 'to play', 'jugar'], ex: ['Wollen wir zusammen spielen?', 'Birlikte oynayalım mı?', 'Shall we play together?', '¿Jugamos juntos?'], d: 'was Kinder am liebsten machen' },
    { w: ['weinen', 'ağlamak', 'to cry', 'llorar'], ex: ['Warum weinst du?', 'Neden ağlıyorsun?', 'Why are you crying?', '¿Por qué lloras?'], d: 'Tränen in den Augen haben' },
    { w: ['traurig', 'üzgün', 'sad', 'triste'], ex: ['Bist du traurig?', 'Üzgün müsün?', 'Are you sad?', '¿Estás triste?'], d: 'nicht froh' },
    { w: ['die Angst', 'korku', 'fear', 'el miedo'], ex: ['Hab keine Angst!', 'Korkma!', 'Don’t be afraid!', '¡No tengas miedo!'], d: 'Gefühl bei Gefahr' },
    { w: ['wehtun', 'acımak, ağrımak', 'to hurt', 'doler'], ex: ['Wo tut es weh?', 'Neren acıyor?', 'Where does it hurt?', '¿Dónde te duele?'], d: 'Schmerzen machen' },
    { w: ['das Pflaster', 'yara bandı', 'plaster', 'la tirita'], pl: 'die Pflaster', ex: ['Hier ist ein buntes Pflaster.', 'İşte renkli bir yara bandı.', 'Here is a colourful plaster.', 'Aquí tienes una tirita de colores.'], d: 'klebt man auf eine kleine Wunde' },
    { w: ['der Schwimmflügel', 'kolluk', 'armband (for swimming)', 'el manguito'], pl: 'die Schwimmflügel', ex: ['Dein Kind braucht Schwimmflügel.', 'Çocuğuna kolluk lazım.', 'Your child needs armbands.', 'Tu hijo necesita manguitos.'], d: 'hilft kleinen Kindern im Wasser, am Arm' },
    { w: ['abholen', 'gelip almak', 'to pick up', 'recoger'], ex: ['Bitte holt euer Kind um 17 Uhr ab.', 'Lütfen çocuğunuzu saat 17’de alın.', 'Please pick up your child at 5 pm.', 'Recojan a su hijo a las 17 h, por favor.'], d: 'zu jemandem kommen und ihn mitnehmen' },
    { w: ['erlaubt', 'izinli, serbest', 'allowed', 'permitido'], ex: ['Springen ist hier nicht erlaubt.', 'Burada atlamak yasak.', 'Jumping is not allowed here.', 'Aquí no está permitido saltar.'], d: 'man darf es' },
  ],
  dialogue: {
    at: ['Frida, su dünyası: Ağlayan çocuk', 'Frida, water world: a crying child', 'Frida, zona de agua: un niño llora', 'Frida, Wasserwelt: ein Kind weint'],
    lines: [
      ['Ana', 'Hallo, ich bin Ana. Warum weinst du?', 'Merhaba, ben Ana. Neden ağlıyorsun?', 'Hello, I am Ana. Why are you crying?', 'Hola, soy Ana. ¿Por qué lloras?'],
      ['Max', 'Ich finde meinen Papa nicht.', 'Babamı bulamıyorum.', 'I can’t find my dad.', 'No encuentro a mi papá.'],
      ['Ana', 'Hab keine Angst, ich bleibe bei dir. Wie heißt du?', 'Korkma, yanındayım. Adın ne?', 'Don’t be afraid, I will stay with you. What is your name?', 'No tengas miedo, me quedo contigo. ¿Cómo te llamas?'],
      ['Max', 'Max. Mein Knie tut auch weh.', 'Max. Dizim de acıyor.', 'Max. My knee hurts, too.', 'Max. También me duele la rodilla.'],
      ['Ana', 'Zeig mal. Das ist nicht schlimm. Du bekommst ein Pflaster.', 'Göster bakayım. Önemli değil. Sana bir yara bandı.', 'Let me see. It is not bad. You will get a plaster.', 'Enséñame. No es grave. Te pongo una tirita.'],
      ['Max', 'Ein blaues?', 'Mavi olabilir mi?', 'A blue one?', '¿Una azul?'],
      ['Ana', 'Ein blaues! Und jetzt rufen wir die Rezeption an.', 'Mavi! Şimdi de resepsiyonu arıyoruz.', 'A blue one! And now we call reception.', '¡Azul! Y ahora llamamos a recepción.'],
    ],
  },
  grammar: {
    title: ['mein, dein, euer', 'mein, dein, euer', 'mein, dein, euer', 'mein, dein, euer'],
    md: [
      '**mein** (benim), **dein** (senin), **euer** (sizin). **die** kelimelerinde ve çoğulda **-e** gelir: *dein Papa, dein**e** Mama, dein**e** Eltern.* **euer** → **eure**: *euer Kind, eur**e** Kinder.* Çocuğa: *Wo ist **deine** Mama?* Anne babaya: *Ist das **euer** Kind?*',
      '**mein** (my), **dein** (your, one person), **euer** (your, several people). With **die** words and plurals add **-e**: *dein Papa, dein**e** Mama, dein**e** Eltern.* **euer** → **eure**: *euer Kind, eur**e** Kinder.* To the child: *Wo ist **deine** Mama?* To the parents: *Ist das **euer** Kind?*',
      '**mein** (mi), **dein** (tu), **euer** (vuestro / su, a varias personas). Con palabras **die** y en plural se añade **-e**: *dein Papa, dein**e** Mama, dein**e** Eltern.* **euer** → **eure**: *euer Kind, eur**e** Kinder.* Al niño: *Wo ist **deine** Mama?* A los padres: *Ist das **euer** Kind?*',
      '**mein** (es gehört mir), **dein** (es gehört dir), **euer** (es gehört euch). Bei **die** und im Plural kommt **-e** dazu: *dein Papa, dein**e** Mama, dein**e** Eltern.* **euer** → **eure**: *euer Kind, eur**e** Kinder.* Zum Kind: *Wo ist **deine** Mama?* Zu den Eltern: *Ist das **euer** Kind?*',
    ],
    ex: [
      ['Wo ist deine Mama?', 'Annen nerede?', 'Where is your mum?', '¿Dónde está tu mamá?'],
      ['Euer Kind ist in der Malwerkstatt im Frida.', 'Çocuğunuz Frida’daki resim atölyesinde.', 'Your child is in the art workshop at the Frida.', 'Su hijo está en el taller de pintura del Frida.'],
      ['Sind das eure Schwimmflügel?', 'Bu kolluklar sizin mi?', 'Are these your armbands?', '¿Son suyos estos manguitos?'],
    ],
    pit: [['"dein Mama" yanlış: deine Mama.', 'Not "dein Mama": deine Mama.', 'No "dein Mama": deine Mama.', 'Nicht "dein Mama": deine Mama.']],
  },
  reading: {
    title: ['Resim atölyesinde', 'In the art workshop', 'En el taller de pintura', 'In der Malwerkstatt'],
    text: [
      'Jeden Tag von 14 bis 17 Uhr ist im Frida die Malwerkstatt offen. Die Kinder malen dort mit Betreuung, die Eltern müssen nicht dabei sein. Heute malen alle die Berge von Maria Alm. Max malt das Steinerne Meer mit Schnee. Um 17 Uhr holen die Eltern ihre Kinder ab. Ana fragt immer nach dem Namen, bevor ein Kind geht.',
      'Frida’da resim atölyesi her gün 14’ten 17’ye kadar açık. Çocuklar orada gözetimle resim yapıyor, anne babanın yanında olması gerekmiyor. Bugün herkes Maria Alm’in dağlarını çiziyor. Max karlı Steinernes Meer’i çiziyor. Saat 17’de anne babalar çocuklarını alıyor. Ana bir çocuk gitmeden önce hep isim soruyor.',
      'Every day from 2 to 5 pm the art workshop at the Frida is open. The children paint there under supervision, the parents do not have to be there. Today everybody is painting the mountains of Maria Alm. Max paints the Steinernes Meer with snow. At 5 pm the parents pick up their children. Ana always asks for the name before a child leaves.',
      'Cada día de 14 a 17 h está abierto el taller de pintura del Frida. Los niños pintan allí con supervisión y los padres no tienen que estar. Hoy todos pintan las montañas de Maria Alm. Max pinta el Steinernes Meer con nieve. A las 17 h los padres recogen a sus hijos. Ana siempre pregunta el nombre antes de que un niño se vaya.',
    ],
    qa: [['Müssen die Eltern dabei sein?', 'Nein.'], ['Was malt Max?', 'Das Steinerne Meer mit Schnee.'], ['Wonach fragt Ana immer?', 'Nach dem Namen.']],
  },
  note: {
    title: ['Kim alabilir?', 'Who may pick up a child?', '¿Quién puede recoger a un niño?', 'Wer darf ein Kind abholen?'],
    md: [
      'Çocuğu yalnızca tanıdığın anne babaya ya da onların bildirdiği kişiye ver. Emin değilsen: *"Einen Moment, ich rufe kurz die Eltern an."* Yaralanmada küçük şeyi bile anne babaya söyle. Sudaki çocuğu asla gözden kaçırma.',
      'Hand a child over only to parents you know or to a person they have named. If you are not sure: *"Einen Moment, ich rufe kurz die Eltern an."* Tell the parents about every injury, even a small one. Never take your eyes off a child in the water.',
      'Entrega a un niño solo a los padres que conoces o a la persona que ellos hayan dicho. Si dudas: *"Einen Moment, ich rufe kurz die Eltern an."* Cuenta a los padres cualquier herida, aunque sea pequeña. No pierdas nunca de vista a un niño en el agua.',
      'Gib ein Kind nur den Eltern, die du kennst, oder einer Person, die sie genannt haben. Bist du nicht sicher: *"Einen Moment, ich rufe kurz die Eltern an."* Sag den Eltern jede Verletzung, auch eine kleine. Lass ein Kind im Wasser nie aus den Augen.',
    ],
  },
  ex: [
    { k: 'mc', q: ['Tanımadığın biri çocuğu almak istiyor. Ne dersin?', 'Somebody you do not know wants to pick up a child. What do you say?', 'Alguien que no conoces quiere recoger a un niño. ¿Qué dices?', 'Eine fremde Person möchte ein Kind abholen. Was sagst du?'], o: ['Einen Moment, ich rufe kurz die Eltern an.', 'Gern, bis morgen!', 'Das Kind kann allein gehen.'] },
    { k: 'fill', q: 'Wo ist ___ Mama?', a: 'deine', hint: ['senin', 'your', 'tu', 'dein / deine?'] },
    { k: 'order', s: ['Hab keine Angst, ich bleibe bei dir.', 'Korkma, yanındayım.', 'Don’t be afraid, I will stay with you.', 'No tengas miedo, me quedo contigo.'] },
    { k: 'mcb', q: ['Dinle: Çocuğun nesi var?', 'Listen: what is wrong with the child?', 'Escucha: ¿qué le pasa al niño?', 'Hör zu: Was hat das Kind?'], audio: 'Mein Knie tut weh.', o: [['Dizi acıyor.', 'Its knee hurts.', 'Le duele la rodilla.', 'Schmerzen am Knie.'], ['Karnı aç.', 'It is hungry.', 'Tiene hambre.', 'Großen Hunger.'], ['Yorgun.', 'It is tired.', 'Está cansado.', 'Es möchte schlafen.']] },
    { k: 'tf', text: 'Die Malwerkstatt im Frida ist von 14 bis 17 Uhr offen.', s: 'Um 18 Uhr malen die Kinder dort noch.', a: false },
    { k: 'say', s: ['Warum weinst du?', 'Neden ağlıyorsun?', 'Why are you crying?', '¿Por qué lloras?'] },
  ],
  spot: [['Ist das eure Kind?', 2, 'euer', ['das Kind → euer Kind', 'das Kind → euer Kind', 'das Kind → euer Kind', 'das Kind → euer Kind']]],
  speak: [
    ['Hab keine Angst, ich bleibe bei dir.', 'Korkma, yanındayım.', 'Don’t be afraid, I will stay with you.', 'No tengas miedo, me quedo contigo.'],
    ['Wo tut es weh?', 'Neren acıyor?', 'Where does it hurt?', '¿Dónde te duele?'],
    ['Euer Kind ist in der Malwerkstatt.', 'Çocuğunuz resim atölyesinde.', 'Your child is in the art workshop.', 'Su hijo está en el taller de pintura.'],
  ],
};

/** Teknik: odada tamir, kar temizliği. */
export const tech4: TeamLesson = {
  title: ['Odada tamir ve kar', 'Repairs in the room, and snow', 'Reparar en la habitación y nieve', 'Reparatur im Zimmer und Schnee'],
  can: ['Misafire ne yaptığımı ve ne kadar süreceğini söyleyebilirim.', 'I can tell guests what I am doing and how long it takes.', 'Puedo decir al huésped qué hago y cuánto tardo.', 'Ich kann Gästen sagen, was ich mache und wie lange es dauert.'],
  min: 13,
  words: [
    { w: ['die Schraube', 'vida', 'screw', 'el tornillo'], pl: 'die Schrauben', ex: ['Eine Schraube ist locker.', 'Bir vida gevşek.', 'A screw is loose.', 'Un tornillo está flojo.'], d: 'kleines Metallteil, das man hineindreht' },
    { w: ['die Leiter', 'merdiven (el)', 'ladder', 'la escalera (de mano)'], pl: 'die Leitern', ex: ['Halt bitte die Leiter fest.', 'Merdiveni tut lütfen.', 'Please hold the ladder.', 'Sujeta la escalera, por favor.'], d: 'darauf steigt man nach oben' },
    { w: ['der Schalter', 'düğme, anahtar (elektrik)', 'switch', 'el interruptor'], pl: 'die Schalter', ex: ['Der Schalter geht nicht.', 'Düğme çalışmıyor.', 'The switch does not work.', 'El interruptor no funciona.'], d: 'damit macht man das Licht an und aus' },
    { w: ['die Sicherung', 'sigorta', 'fuse', 'el fusible'], pl: 'die Sicherungen', ex: ['Die Sicherung ist draußen.', 'Sigorta attı.', 'The fuse has blown.', 'Ha saltado el fusible.'], d: 'schaltet den Strom bei Gefahr ab' },
    { w: ['dauern', 'sürmek', 'to take (time)', 'tardar, durar'], ex: ['Das dauert zehn Minuten.', 'On dakika sürer.', 'It takes ten minutes.', 'Tarda diez minutos.'], d: 'so viel Zeit brauchen' },
    { w: ['das Ersatzteil', 'yedek parça', 'spare part', 'la pieza de recambio'], pl: 'die Ersatzteile', ex: ['Ich brauche ein Ersatzteil.', 'Yedek parça lazım.', 'I need a spare part.', 'Necesito una pieza de recambio.'], d: 'neues Stück für ein kaputtes Gerät' },
    { w: ['abdrehen', 'kapatmak (su, ısı)', 'to turn off', 'cerrar (agua, gas)'], ex: ['Ich drehe kurz das Wasser ab.', 'Suyu kısa süre kapatıyorum.', 'I am turning the water off for a moment.', 'Cierro el agua un momento.'], d: 'machen, dass kein Wasser mehr kommt' },
    { w: ['Schnee räumen', 'kar temizlemek', 'to clear snow', 'quitar la nieve'], ex: ['Um sechs Uhr räumen wir vor dem Eder Schnee.', 'Saat altıda Eder’in önünde kar temizliyoruz.', 'At six we clear the snow in front of the Eder.', 'A las seis quitamos la nieve delante del Eder.'], d: 'im Winter die Wege frei machen' },
    { w: ['streuen', 'serpmek (tuz, kum)', 'to grit', 'echar (sal, arena)'], ex: ['Hast du schon Salz gestreut?', 'Tuz serptin mi?', 'Have you gritted yet?', '¿Ya has echado sal?'], d: 'Salz oder Sand auf Eis werfen' },
    { w: ['der Rauchmelder', 'duman dedektörü', 'smoke detector', 'el detector de humo'], pl: 'die Rauchmelder', ex: ['Der Rauchmelder piepst.', 'Duman dedektörü ötüyor.', 'The smoke detector is beeping.', 'El detector de humo pita.'], d: 'hängt an der Decke und warnt vor Feuer' },
  ],
  dialogue: {
    at: ['Hotel Sepp, 21 numaralı oda', 'Hotel Sepp, room 21', 'Hotel Sepp, habitación 21', 'Hotel Sepp, Zimmer 21'],
    lines: [
      ['Murat', 'Hallo, Haustechnik! Darf ich hereinkommen?', 'Merhaba, teknik servis! Girebilir miyim?', 'Hello, maintenance! May I come in?', '¡Hola, mantenimiento! ¿Puedo pasar?'],
      ['Herr Maier', 'Ja, bitte. Die Heizung wird nicht warm.', 'Evet, buyurun. Kalorifer ısınmıyor.', 'Yes, please. The heating does not get warm.', 'Sí, pase. La calefacción no calienta.'],
      ['Murat', 'Ich schaue sie mir an. Seit wann ist das so?', 'Bir bakayım. Ne zamandan beri böyle?', 'I will have a look at it. Since when has it been like this?', 'Voy a mirarla. ¿Desde cuándo está así?'],
      ['Herr Maier', 'Seit gestern Abend. Dauert es lange?', 'Dün akşamdan beri. Uzun sürer mi?', 'Since yesterday evening. Will it take long?', 'Desde ayer por la noche. ¿Tarda mucho?'],
      ['Murat', 'Ungefähr zwanzig Minuten. Ich drehe kurz das Wasser ab.', 'Yaklaşık yirmi dakika. Suyu kısa süre kapatıyorum.', 'About twenty minutes. I will turn the water off for a moment.', 'Unos veinte minutos. Cierro el agua un momento.'],
      ['Herr Maier', 'Kein Problem. Wir gehen inzwischen frühstücken.', 'Sorun değil. Biz bu arada kahvaltıya gidelim.', 'No problem. We will go to breakfast in the meantime.', 'No hay problema. Mientras, vamos a desayunar.'],
      ['Murat', 'Perfekt. Danach ist es hier wieder warm.', 'Harika. Sonra burası yine sıcak olur.', 'Perfect. After that it will be warm in here again.', 'Perfecto. Después aquí estará otra vez caliente.'],
    ],
  },
  grammar: {
    title: ['seit, in, bis: süre', 'seit, in, bis: talking about time', 'seit, in, bis: hablar del tiempo', 'seit, in, bis: über die Zeit sprechen'],
    md: [
      '**seit** = -den beri, fiil **şimdiki zamanda**: *Die Heizung **ist** seit gestern kalt.* **in** = sonra: *Ich komme **in** zehn Minuten.* **bis** = -e kadar: *Das ist **bis** 15 Uhr fertig.* **ungefähr** = yaklaşık: *ungefähr zwanzig Minuten*.',
      '**seit** = since / for, with the **present tense**: *Die Heizung **ist** seit gestern kalt.* **in** = in (from now): *Ich komme **in** zehn Minuten.* **bis** = by, until: *Das ist **bis** 15 Uhr fertig.* **ungefähr** = about: *ungefähr zwanzig Minuten*.',
      '**seit** = desde / desde hace, con el verbo en **presente**: *Die Heizung **ist** seit gestern kalt.* **in** = dentro de: *Ich komme **in** zehn Minuten.* **bis** = hasta, para: *Das ist **bis** 15 Uhr fertig.* **ungefähr** = más o menos: *ungefähr zwanzig Minuten*.',
      '**seit**: Es hat früher begonnen und ist jetzt noch so, das Verb steht im **Präsens**: *Die Heizung **ist** seit gestern kalt.* **in**: von jetzt an: *Ich komme **in** zehn Minuten.* **bis**: nicht später: *Das ist **bis** 15 Uhr fertig.* **ungefähr**: nicht ganz genau: *ungefähr zwanzig Minuten*.',
    ],
    ex: [
      ['Der Lift im Eder steht seit einer Stunde.', 'Eder’deki asansör bir saattir duruyor.', 'The lift at the Eder has been standing still for an hour.', 'El ascensor del Eder está parado desde hace una hora.'],
      ['Ich bin in zehn Minuten im Frida.', 'On dakikaya Frida’dayım.', 'I will be at the Frida in ten minutes.', 'Estoy en el Frida en diez minutos.'],
      ['Bis morgen ist alles repariert.', 'Yarına kadar her şey tamir edilir.', 'Everything will be repaired by tomorrow.', 'Para mañana está todo reparado.'],
    ],
    pit: [['"seit" geçmiş zaman istemez: Die Heizung ist seit gestern kaputt.', 'No past tense with "seit": Die Heizung ist seit gestern kaputt.', 'Con "seit" no se usa el pasado: Die Heizung ist seit gestern kaputt.', 'Bei "seit" kein Perfekt: Die Heizung ist seit gestern kaputt.']],
  },
  reading: {
    title: ['Karlı sabah', 'A snowy morning', 'Una mañana con nieve', 'Ein Morgen mit viel Schnee'],
    text: [
      'In der Nacht hat es in Maria Alm viel geschneit. Murat beginnt schon um fünf Uhr. Zuerst räumt er den Eingang vom Eder. Dann streut er Salz, denn die Stiege ist glatt. Auch der Notausgang muss frei sein. Am Dach vom Sepp hängen große Eiszapfen. Das ist gefährlich. Murat sperrt den Weg ab und ruft seinen Chef an.',
      'Gece Maria Alm’de çok kar yağdı. Murat saat beşte başlıyor bile. Önce Eder’in girişini temizliyor. Sonra tuz serpiyor, çünkü merdiven kaygan. Acil çıkış da açık olmalı. Sepp’in çatısından büyük buz sarkıtları sarkıyor. Bu tehlikeli. Murat yolu kapatıyor ve şefini arıyor.',
      'It snowed a lot in Maria Alm during the night. Murat starts as early as five o’clock. First he clears the entrance of the Eder. Then he puts down salt, because the steps are slippery. The emergency exit has to be clear, too. Big icicles hang from the roof of the Sepp. That is dangerous. Murat closes off the path and calls his boss.',
      'Por la noche ha nevado mucho en Maria Alm. Murat empieza ya a las cinco. Primero limpia la entrada del Eder. Luego echa sal, porque la escalera resbala. La salida de emergencia también tiene que estar libre. Del tejado del Sepp cuelgan grandes carámbanos. Es peligroso. Murat cierra el paso y llama a su jefe.',
    ],
    qa: [['Wann beginnt Murat?', 'Um fünf Uhr.'], ['Warum streut er Salz?', 'Die Stiege ist glatt.'], ['Was macht er wegen der Eiszapfen?', 'Er sperrt den Weg ab und ruft den Chef an.']],
  },
  note: {
    title: ['Yapmaman gerekenler', 'What you must not do', 'Lo que no debes hacer', 'Was du nicht machen darfst'],
    md: [
      'Elektrik tesisatı, gaz ve asansör yalnızca **yetkili uzmanın** işidir. Asansörde kalan varsa: konuş, sakinleştir, asansörün acil numarasını ara, kapıyı zorlama. Duman dedektörünü asla kapatma ya da örtme.',
      'Electrical wiring, gas and lifts are for **qualified specialists** only. If somebody is stuck in the lift: talk to them, keep them calm, call the emergency number shown in the lift, and do not force the door. Never switch off or cover a smoke detector.',
      'La instalación eléctrica, el gas y los ascensores son solo para **especialistas autorizados**. Si alguien se queda en el ascensor: háblale, tranquilízalo, llama al número de emergencia del ascensor y no fuerces la puerta. No apagues ni tapes nunca un detector de humo.',
      'Elektrik, Gas und Lifte dürfen nur **Fachleute** reparieren. Steckt jemand im Lift fest: Sprich mit der Person, beruhige sie, ruf die Notrufnummer vom Lift an und öffne die Tür nicht mit Gewalt. Schalte einen Rauchmelder nie aus und deck ihn nie zu.',
    ],
  },
  ex: [
    { k: 'mc', q: ['Misafir "Dauert es lange?" diye soruyor. İyi bir cevap?', 'A guest asks "Dauert es lange?" What is a good answer?', 'Un huésped pregunta "Dauert es lange?" ¿Cuál es una buena respuesta?', 'Ein Gast fragt: "Dauert es lange?" Was ist eine gute Antwort?'], o: ['Ungefähr zwanzig Minuten.', 'Seit gestern Abend.', 'Die Leiter ist im Keller.'] },
    { k: 'fill', q: 'Die Heizung ist ___ gestern kalt.', a: 'seit' },
    { k: 'order', s: ['Ich drehe kurz das Wasser ab.', 'Suyu kısa süre kapatıyorum.', 'I am turning the water off for a moment.', 'Cierro el agua un momento.'] },
    { k: 'mcb', q: ['Dinle: Ne yapman gerekiyor?', 'Listen: what do you have to do?', 'Escucha: ¿qué tienes que hacer?', 'Hör zu: Was sollst du machen?'], audio: 'Kannst du bitte vor dem Eingang Schnee räumen?', o: [['kar temizlemek', 'clear snow', 'quitar la nieve', 'den Weg frei machen'], ['ışığı onarmak', 'repair the light', 'reparar la luz', 'das Licht reparieren'], ['suyu kapatmak', 'turn off the water', 'cerrar el agua', 'das Wasser abdrehen']] },
    { k: 'tf', text: 'Vom Dach hängen Eiszapfen. Murat sperrt den Weg ab.', s: 'Gäste dürfen jetzt dort gehen.', a: false },
    { k: 'say', s: ['Seit wann ist das so?', 'Ne zamandan beri böyle?', 'Since when has it been like this?', '¿Desde cuándo está así?'] },
  ],
  spot: [['Ich komme seit zehn Minuten, warte bitte.', 2, 'in', ['Gelecek: in zehn Minuten.', 'In the future: in zehn Minuten.', 'En el futuro: in zehn Minuten.', 'In der Zukunft: in zehn Minuten.']]],
  speak: [
    ['Haustechnik! Darf ich hereinkommen?', 'Teknik servis! Girebilir miyim?', 'Maintenance! May I come in?', '¡Mantenimiento! ¿Puedo pasar?'],
    ['Das dauert ungefähr zwanzig Minuten.', 'Yaklaşık yirmi dakika sürer.', 'It takes about twenty minutes.', 'Tarda unos veinte minutos.'],
    ['Vor dem Hotel Eder ist es glatt.', 'Hotel Eder’in önü kaygan.', 'It is slippery in front of Hotel Eder.', 'Delante del Hotel Eder resbala.'],
  ],
};

/** Ekip: temizlik ilaçları, kayma, iş kazası. Bütün bölümler için. */
export const safety3: TeamLesson = {
  title: ['Güvenli çalışmak: ilaçlar ve iş kazası', 'Working safely: cleaning agents and accidents', 'Trabajar seguro: productos y accidentes', 'Sicher arbeiten: Putzmittel und Unfälle'],
  can: ['Uyarıları anlar, emin değilsem sorar ve iş kazasını bildirebilirim.', 'I understand warnings, ask when unsure and can report an accident at work.', 'Entiendo las advertencias, pregunto si dudo y sé avisar de un accidente.', 'Ich verstehe Warnungen, frage nach und kann einen Arbeitsunfall melden.'],
  min: 12,
  words: [
    { w: ['das Putzmittel', 'temizlik ilacı', 'cleaning agent', 'el producto de limpieza'], pl: 'die Putzmittel', ex: ['Die Putzmittel stehen im Wagen.', 'Temizlik ilaçları arabada.', 'The cleaning agents are on the trolley.', 'Los productos están en el carro.'], d: 'damit macht man sauber' },
    { w: ['das Etikett', 'etiket', 'label', 'la etiqueta'], pl: 'die Etiketten', ex: ['Lies zuerst das Etikett.', 'Önce etiketi oku.', 'Read the label first.', 'Primero lee la etiqueta.'], d: 'Zettel auf der Flasche' },
    { w: ['mischen', 'karıştırmak', 'to mix', 'mezclar'], ex: ['Putzmittel darf man nicht mischen.', 'Temizlik ilaçları karıştırılmaz.', 'Cleaning agents must not be mixed.', 'Los productos no se mezclan.'], d: 'zwei Sachen zusammengeben' },
    { w: ['gefährlich', 'tehlikeli', 'dangerous', 'peligroso'], ex: ['Das ist gefährlich!', 'Bu tehlikeli!', 'That is dangerous!', '¡Eso es peligroso!'], d: 'man kann sich verletzen' },
    { w: ['die Schutzbrille', 'koruyucu gözlük', 'safety goggles', 'las gafas de protección'], pl: 'die Schutzbrillen', ex: ['Trag bitte eine Schutzbrille.', 'Lütfen koruyucu gözlük tak.', 'Please wear safety goggles.', 'Ponte gafas de protección, por favor.'], d: 'sie schützt die Augen' },
    { w: ['lüften', 'havalandırmak', 'to air a room', 'ventilar'], ex: ['Bitte das Bad gut lüften.', 'Banyoyu iyi havalandır lütfen.', 'Please air the bathroom well.', 'Ventila bien el baño, por favor.'], d: 'das Fenster aufmachen, damit frische Luft kommt' },
    { w: ['rutschig', 'kaygan', 'slippery', 'resbaladizo'], ex: ['Vorsicht, der Boden ist rutschig!', 'Dikkat, zemin kaygan!', 'Careful, the floor is slippery!', '¡Cuidado, el suelo resbala!'], d: 'man fällt leicht hin' },
    { w: ['heben', 'kaldırmak', 'to lift', 'levantar'], ex: ['Kannst du mir beim Heben helfen?', 'Kaldırmama yardım eder misin?', 'Can you help me lift this?', '¿Me ayudas a levantarlo?'], d: 'etwas nach oben bewegen' },
    { w: ['der Unfall', 'kaza', 'accident', 'el accidente'], pl: 'die Unfälle', ex: ['Ich hatte einen Unfall bei der Arbeit.', 'İş kazası geçirdim.', 'I had an accident at work.', 'He tenido un accidente en el trabajo.'], d: 'etwas Schlimmes passiert plötzlich' },
    { w: ['der Verbandskasten', 'ilk yardım kutusu', 'first-aid box', 'el botiquín'], pl: 'die Verbandskästen', ex: ['Wo ist der Verbandskasten?', 'İlk yardım kutusu nerede?', 'Where is the first-aid box?', '¿Dónde está el botiquín?'], d: 'dort sind Pflaster und Verband' },
  ],
  dialogue: {
    at: ['Banyo temizliğinden önce', 'Before cleaning a bathroom', 'Antes de limpiar un baño', 'Vor dem Badputzen'],
    lines: [
      ['Carmen', 'Petra, darf ich diese zwei Mittel mischen?', 'Petra, bu iki ilacı karıştırabilir miyim?', 'Petra, may I mix these two products?', 'Petra, ¿puedo mezclar estos dos productos?'],
      ['Petra', 'Nein, bitte nie! Dabei kann giftiges Gas entstehen.', 'Hayır, asla! Zehirli gaz çıkabilir.', 'No, never! That can create poisonous gas.', '¡No, nunca! Puede salir un gas tóxico.'],
      ['Carmen', 'Oh! Welches nehme ich für die Bäder im Frida?', 'Aa! Frida’daki banyolar için hangisini alayım?', 'Oh! Which one do I use for the bathrooms at the Frida?', '¡Ah! ¿Cuál uso para los baños del Frida?'],
      ['Petra', 'Lies das Etikett. Und trag Handschuhe.', 'Etiketi oku. Eldiven de tak.', 'Read the label. And wear gloves.', 'Lee la etiqueta. Y ponte guantes.'],
      ['Carmen', 'Soll ich das Fenster aufmachen?', 'Pencereyi açayım mı?', 'Should I open the window?', '¿Abro la ventana?'],
      ['Petra', 'Ja, immer gut lüften.', 'Evet, hep iyi havalandır.', 'Yes, always air it well.', 'Sí, ventila siempre bien.'],
    ],
  },
  grammar: {
    title: ['Uyarılar: nie, nicht dürfen, Vorsicht', 'Warnings: nie, nicht dürfen, Vorsicht', 'Advertencias: nie, nicht dürfen, Vorsicht', 'Warnungen: nie, nicht dürfen, Vorsicht'],
    md: [
      '**nie** = asla: *Bitte nie mischen!* **nicht dürfen** = yasak: *Du darfst das nicht mischen.* Tehlikeyi **Vorsicht** ile haber ver: *Vorsicht, rutschig!* İzin sor: **Darf ich …?**',
      '**nie** = never: *Bitte nie mischen!* **nicht dürfen** = not allowed: *Du darfst das nicht mischen.* Warn with **Vorsicht**: *Vorsicht, rutschig!* Ask for permission: **Darf ich …?**',
      '**nie** = nunca: *Bitte nie mischen!* **nicht dürfen** = prohibido: *Du darfst das nicht mischen.* Avisa con **Vorsicht**: *Vorsicht, rutschig!* Pide permiso: **Darf ich …?**',
      '**nie** bedeutet zu keiner Zeit: *Bitte nie mischen!* **nicht dürfen** bedeutet verboten: *Du darfst das nicht mischen.* Warne mit **Vorsicht**: *Vorsicht, rutschig!* Frag um Erlaubnis: **Darf ich …?**',
    ],
    ex: [
      ['Du darfst diese Mittel nicht mischen.', 'Bu ilaçları karıştıramazsın.', 'You must not mix these products.', 'No debes mezclar estos productos.'],
      ['Vorsicht, die Stiege ist rutschig!', 'Dikkat, merdiven kaygan!', 'Careful, the stairs are slippery!', '¡Cuidado, la escalera resbala!'],
      ['Darf ich dich etwas fragen?', 'Sana bir şey sorabilir miyim?', 'May I ask you something?', '¿Puedo preguntarte algo?'],
    ],
    pit: [['"nicht müssen" yasak demek değil: yasak için nicht dürfen.', '"nicht müssen" does not forbid anything: use nicht dürfen.', '"nicht müssen" no prohíbe: usa nicht dürfen.', '"nicht müssen" ist kein Verbot: Für Verbote sag nicht dürfen.']],
  },
  reading: {
    title: ['Küçük bir iş kazası', 'A small accident at work', 'Un pequeño accidente', 'Ein kleiner Unfall'],
    text: [
      'Carmen putzt ein Bad im Frida. Der Boden ist nass und sie rutscht aus. Ihre Hand tut weh. Sie arbeitet nicht einfach weiter, sondern sagt es sofort ihrer Chefin. Die Chefin schreibt den Unfall auf. Dann geht Carmen zur Ärztin und sagt: Das ist bei der Arbeit passiert.',
      'Carmen Frida’da bir banyo temizliyor. Zemin ıslak ve ayağı kayıyor. Eli acıyor. Öylece çalışmaya devam etmiyor, hemen şefine söylüyor. Şefi kazayı yazıyor. Sonra Carmen doktora gidip “Bu iş yerinde oldu” diyor.',
      'Carmen is cleaning a bathroom at the Frida. The floor is wet and she slips. Her hand hurts. She does not just carry on but tells her manager at once. The manager writes down the accident. Then Carmen goes to the doctor and says: this happened at work.',
      'Carmen limpia un baño en el Frida. El suelo está mojado y resbala. Le duele la mano. No sigue trabajando sin más, avisa enseguida a su jefa. La jefa anota el accidente. Luego Carmen va a la médica y dice: esto pasó en el trabajo.',
    ],
    qa: [['Was passiert im Bad?', 'Carmen rutscht aus.'], ['Wem sagt sie es sofort?', 'Ihrer Chefin.'], ['Was sagt sie bei der Ärztin?', 'Das ist bei der Arbeit passiert.']],
  },
  note: {
    title: ['İş kazası ve zehirlenme', 'Accidents at work and poisoning', 'Accidentes y envenenamientos', 'Arbeitsunfall und Vergiftung'],
    md: [
      'Küçük de olsa her kazayı **hemen** amirine söyle ve yazdır; doktorda işte olduğunu belirt. Zehirlenme şüphesinde Avusturya **Vergiftungsinformationszentrale: 01 406 43 43** (7/24); ağır durumda **144**. Gözüne ilaç kaçarsa hemen bol suyla uzun süre yıka. Bu ders dil dersidir; otelin kendi güvenlik talimatı geçerlidir.',
      'Report every accident to your manager **at once**, however small, and have it written down; tell the doctor it happened at work. If you suspect poisoning, call the Austrian **Vergiftungsinformationszentrale: 01 406 43 43** (day and night); in serious cases **144**. If a product gets into your eyes, rinse at once with plenty of water for a long time. This is a language lesson; your hotel’s own safety instructions apply.',
      'Avisa de cada accidente a tu responsable **enseguida**, aunque sea pequeño, y que quede anotado; di al médico que fue en el trabajo. Si sospechas un envenenamiento, llama a la **Vergiftungsinformationszentrale** de Austria: **01 406 43 43** (día y noche); en casos graves, **144**. Si un producto te entra en los ojos, enjuaga enseguida con mucha agua y durante un buen rato. Esto es una clase de idioma; valen las normas de seguridad de tu hotel.',
      'Sag jeden Unfall **sofort** deiner Führungskraft, auch einen kleinen, und lass ihn aufschreiben. Sag beim Arzt, dass es bei der Arbeit passiert ist. Bei Verdacht auf Vergiftung: **Vergiftungsinformationszentrale 01 406 43 43** (Tag und Nacht), in schweren Fällen **144**. Kommt ein Putzmittel in die Augen, spüle sofort lange mit viel Wasser. Das ist eine Sprachlektion: Es gelten die Sicherheitsregeln von deinem Hotel.',
    ],
  },
  ex: [
    { k: 'mcb', q: ['Etikette "Nicht mischen!" yazıyor. Ne demek?', 'The label says "Nicht mischen!". What does it mean?', 'La etiqueta dice "Nicht mischen!". ¿Qué significa?', 'Auf dem Etikett steht "Nicht mischen!". Was heißt das?'], o: [['Karıştırma!', 'Do not mix!', '¡No mezclar!', 'Nicht zusammengeben!'], ['Sallama!', 'Do not shake!', '¡No agitar!', 'Nicht schütteln!'], ['Dokunma!', 'Do not touch!', '¡No tocar!', 'Nicht angreifen!']] },
    { k: 'fill', q: 'Du ___ das nicht mischen.', a: 'darfst' },
    { k: 'order', s: ['Lies zuerst das Etikett.', 'Önce etiketi oku.', 'Read the label first.', 'Primero lee la etiqueta.'] },
    { k: 'mcb', q: ['Dinle: Uyarı ne?', 'Listen: what is the warning?', 'Escucha: ¿cuál es el aviso?', 'Hör zu: Wovor warnt die Person?'], audio: 'Vorsicht, der Boden ist rutschig!', o: [['zemin kaygan', 'the floor is slippery', 'el suelo resbala', 'vor dem Boden'], ['su sıcak', 'the water is hot', 'el agua quema', 'vor dem Wasser'], ['kapı açık', 'the door is open', 'la puerta está abierta', 'vor der Tür']] },
    { k: 'tf', text: 'Carmen sagt den Unfall sofort der Chefin.', s: 'Carmen arbeitet weiter und sagt nichts.', a: false },
    { k: 'say', s: ['Wo ist der Verbandskasten?', 'İlk yardım kutusu nerede?', 'Where is the first-aid box?', '¿Dónde está el botiquín?'] },
  ],
  spot: [['Du darf das nicht mischen.', 1, 'darfst', ['du → darfst.', 'du → darfst.', 'du → darfst.', 'du → darfst.']]],
  speak: [
    ['Darf ich diese zwei Mittel mischen?', 'Bu iki ilacı karıştırabilir miyim?', 'May I mix these two products?', '¿Puedo mezclar estos dos productos?'],
    ['Vorsicht, der Boden ist rutschig!', 'Dikkat, zemin kaygan!', 'Careful, the floor is slippery!', '¡Cuidado, el suelo resbala!'],
    ['Ich hatte einen Unfall bei der Arbeit.', 'İş kazası geçirdim.', 'I had an accident at work.', 'He tenido un accidente en el trabajo.'],
  ],
};
