// Maria Alm rehberi (/eder/ort): yeni gelen çalışan için yol, lift, adres ve ilk işler. Kaynaklar: docs/EDER_TEAM.md.
// Yalnız herkese açık bilgi. Değişen şeyler (sefer, lift ve açılış saatleri) yazılmaz; güncel sayfaya bağlanır.
import type { TeamLang } from './build';

/** [Türkçe, English, Español, Deutsch] */
export type G = readonly [string, string, string, string];
export const g = (t: G, lang: TeamLang): string => t[(['tr', 'en', 'es', 'de'] as const).indexOf(lang)];

export const GUIDE_DATE: G = ['23 Aralık 2026', '23 December 2026', '23 de diciembre de 2026', '23. Dezember 2026'];
export const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export interface Say { de: string; t: readonly [string, string, string] }
/** Almanca anlatımda çeviri yoktur. */
export const sayText = (s: Say, lang: TeamLang): string => (lang === 'de' ? '' : s.t[(['tr', 'en', 'es'] as const).indexOf(lang)]);

/** 620 hattı, vadiden yukarı. `name` tabelada yazdığı gibidir. */
export const STOPS: { name: string; text: G; lift?: boolean }[] = [
  { name: 'Saalfelden Bahnhof', text: ['Tren istasyonu. Başka şehirlere buradan gidilir.', 'Railway station. Trains to other towns leave from here.', 'Estación de tren. De aquí salen los trenes a otras ciudades.', 'Bahnhof. Von hier fahren Züge in andere Städte.'] },
  { name: 'Saalfelden Hinterreitlift', lift: true, text: ['Köye gelmeden küçük bir kayak alanı.', 'A small ski area before the village.', 'Una pequeña zona de esquí antes del pueblo.', 'Ein kleines Skigebiet vor dem Dorf.'] },
  { name: 'Maria Alm Zentrum', lift: true, text: ['Köyün merkezi: kilise, köy meydanı, Natrunbahn.', 'The centre: church, village square and the Natrunbahn.', 'El centro: iglesia, plaza del pueblo y el Natrunbahn.', 'Das Zentrum: Kirche, Dorfplatz und Natrunbahn.'] },
  { name: 'Maria Alm Abergbahn/Sonnbergbahn', lift: true, text: ['İki gondol yan yana: Abergbahn ve Sonnbergbahn.', 'Two gondolas at one stop: Abergbahn and Sonnbergbahn.', 'Dos telecabinas en una parada: Abergbahn y Sonnbergbahn.', 'Zwei Gondeln an einer Haltestelle: Abergbahn und Sonnbergbahn.'] },
  { name: 'Maria Alm Hintermoos', lift: true, text: ['Hintermoos kayak merkezi, yeni başlayanlar için alıştırma lifti var.', 'Hintermoos ski centre, with a practice lift for beginners.', 'Centro de esquí Hintermoos, con un telesquí para principiantes.', 'Skizentrum Hintermoos, mit Übungslift für Anfänger.'] },
  { name: 'Hinterthal', lift: true, text: ['Vadinin yukarısındaki köy. Hochmaisbahn için “Hinterthal Hochmaisbahn” durağında in.', 'The village further up the valley. For the Hochmaisbahn get off at "Hinterthal Hochmaisbahn".', 'El pueblo más arriba en el valle. Para el Hochmaisbahn baja en «Hinterthal Hochmaisbahn».', 'Das Dorf weiter oben im Tal. Zur Hochmaisbahn steigst du bei „Hinterthal Hochmaisbahn“ aus.'] },
];

export const BUSES: { line: string; name: G; text: G }[] = [
  { line: '620', name: ['Normal otobüs, bütün yıl', 'Public bus, all year', 'Autobús público, todo el año', 'Linienbus, das ganze Jahr'], text: ['Saalfelden, Maria Alm, Hinterthal, Dienten. Bilet gerekir. 8–18 arası geçerli kayak biletiyle ücretsiz.', 'Saalfelden, Maria Alm, Hinterthal, Dienten. You need a ticket. Free with a valid ski pass from 8 to 18.', 'Saalfelden, Maria Alm, Hinterthal, Dienten. Necesitas billete. Gratis con forfait válido de 8 a 18 h.', 'Saalfelden, Maria Alm, Hinterthal, Dienten. Du brauchst ein Ticket. Mit gültigem Skipass von 8 bis 18 Uhr gratis.'] },
  { line: '621', name: ['Kayak otobüsü, yalnız kışın', 'Ski bus, winter only', 'Autobús de esquí, solo en invierno', 'Skibus, nur im Winter'], text: ['Saalfelden, Maria Alm, Hintermoos, Hinterthal. 8–18 arası geçerli kayak biletiyle ücretsiz.', 'Saalfelden, Maria Alm, Hintermoos, Hinterthal. Free with a valid ski pass from 8 to 18.', 'Saalfelden, Maria Alm, Hintermoos, Hinterthal. Gratis con forfait válido de 8 a 18 h.', 'Saalfelden, Maria Alm, Hintermoos, Hinterthal. Mit gültigem Skipass von 8 bis 18 Uhr gratis.'] },
  { line: 'Shuttle', name: ['Köy içi servis, yalnız kışın', 'Village shuttle, winter only', 'Lanzadera del pueblo, solo en invierno', 'Shuttle im Dorf, nur im Winter'], text: ['Abergbahn, köy merkezi ve Natrunbahn arasında.', 'Between the Abergbahn, the village centre and the Natrunbahn.', 'Entre el Abergbahn, el centro del pueblo y el Natrunbahn.', 'Zwischen Abergbahn, Dorfzentrum und Natrunbahn.'] },
];
export const BUS_TIP: G = [
  'Geç vardiyadan önce son otobüse bak. Misafir kartı ve Hochkönig Card 620 ve 621’de geçmez; misafire de böyle söyle.',
  'Before a late shift, check the last bus. The guest card and the Hochkönig Card are not valid on the 620 and 621; tell guests too.',
  'Antes de un turno de noche, mira cuál es el último autobús. La tarjeta de huésped y la Hochkönig Card no valen en el 620 ni en el 621; díselo también a los huéspedes.',
  'Schau vor dem Spätdienst, wann der letzte Bus fährt. Gästekarte und Hochkönig Card gelten im 620er und 621er nicht. Sag das auch den Gästen.',
];
export const BUS_SAY: Say[] = [
  { de: 'Fährt dieser Bus nach Saalfelden?', t: ['Bu otobüs Saalfelden’e gidiyor mu?', 'Does this bus go to Saalfelden?', '¿Este autobús va a Saalfelden?'] },
  { de: 'Wann fährt der letzte Bus nach Maria Alm?', t: ['Maria Alm’e son otobüs ne zaman?', 'When is the last bus to Maria Alm?', '¿A qué hora sale el último autobús a Maria Alm?'] },
];

export const LIFTS: { name: string; from: number; to: number; seats: number; where: G; text: G; map: string }[] = [
  { name: 'Natrunbahn', from: 806, to: 1163, seats: 10, map: 'Natrunbahn Talstation, Am Kirchplatz 3, 5761 Maria Alm', where: ['Köyün içinde, kilisenin yakınında', 'In the village, near the church', 'En el pueblo, cerca de la iglesia', 'Im Dorf, bei der Kirche'], text: ['Köy merkezindeki gondol. Yazın yürüyüş ve çocuk parkı, kışın kayak için.', 'The gondola in the village centre. Walks and a playground in summer, skiing in winter.', 'La telecabina del centro del pueblo. En verano, paseos y parque infantil; en invierno, esquí.', 'Die Gondel im Dorfzentrum. Im Sommer Wandern und Spielplatz, im Winter Skifahren.'] },
  { name: 'Sonnbergbahn', from: 832, to: 1163, seats: 10, map: 'Sonnbergbahn, 5761 Maria Alm', where: ['Durak: Abergbahn/Sonnbergbahn', 'Stop: Abergbahn/Sonnbergbahn', 'Parada: Abergbahn/Sonnbergbahn', 'Haltestelle: Abergbahn/Sonnbergbahn'], text: ['Diğer taraftan yine Natrun’a çıkar.', 'Goes up to the Natrun from the other side.', 'Sube al Natrun desde el otro lado.', 'Fährt von der anderen Seite auf den Natrun.'] },
  { name: 'Abergbahn', from: 827, to: 1284, seats: 8, map: 'Abergbahn Talstation, 5761 Maria Alm', where: ['Durak: Abergbahn/Sonnbergbahn', 'Stop: Abergbahn/Sonnbergbahn', 'Parada: Abergbahn/Sonnbergbahn', 'Haltestelle: Abergbahn/Sonnbergbahn'], text: ['Büyük kayak bölgesine giriş. Vadi istasyonunda ücretsiz ama sınırlı park yeri var.', 'The way into the big ski area. Parking at the valley station is free but limited.', 'La entrada a la gran zona de esquí. Aparcar en la estación del valle es gratis, pero hay pocas plazas.', 'Der Einstieg ins große Skigebiet. Parken an der Talstation ist gratis, aber die Plätze sind begrenzt.'] },
  { name: 'Hochmaisbahn', from: 985, to: 1630, seats: 6, map: 'Hochmaisbahn, Hinterthal, 5761 Maria Alm', where: ['Hinterthal’da', 'In Hinterthal', 'En Hinterthal', 'In Hinterthal'], text: ['Gondol değil, koltuklu lift. Hinterthal’dan kayak bölgesine çıkar.', 'A chairlift, not a gondola. Takes you from Hinterthal into the ski area.', 'Es un telesilla, no una telecabina. Sube de Hinterthal a la zona de esquí.', 'Ein Sessellift, keine Gondel. Bringt dich von Hinterthal ins Skigebiet.'] },
];
export const LIFT_FACT: G = ['{a} m’den {b} m’ye · {n} kişilik', '{a} m to {b} m · {n} people', 'de {a} m a {b} m · {n} personas', 'von {a} m auf {b} m · {n} Personen'];
export const LIFT_SAY: Say[] = [
  { de: 'Wo ist die nächste Gondel?', t: ['En yakın gondol nerede?', 'Where is the nearest gondola?', '¿Dónde está la telecabina más cercana?'] },
  { de: 'Wann ist die letzte Talfahrt?', t: ['Aşağıya son sefer ne zaman?', 'When is the last ride down?', '¿A qué hora es la última bajada?'] },
];

export interface Place { name: string; what: G; addr: string; text?: G; tel?: string; web?: string }
export const PLACES: Place[] = [
  { name: 'Billa', what: ['Market', 'Supermarket', 'Supermercado', 'Supermarkt'], addr: 'Kirchenvorfeld 2, 5761 Maria Alm', text: ['Pazar ve resmî tatilde marketler çoğunlukla kapalıdır. Bir gün önceden al.', 'Most supermarkets are closed on Sundays and public holidays. Shop the day before.', 'Los domingos y festivos casi todos los supermercados cierran. Compra el día antes.', 'An Sonn- und Feiertagen haben Supermärkte meistens zu. Kauf am Tag davor ein.'] },
  { name: 'Gemeindeamt', what: ['Belediye', 'Town office', 'Ayuntamiento', 'Gemeinde'], addr: 'Am Gemeindeplatz 3, 5761 Maria Alm', tel: '+43 6584 7705', web: 'https://www.maria-alm.at', text: ['Adres kaydı burada yapılır. Pazartesi–cuma 8–12.', 'You register your address here. Monday to Friday, 8 to 12.', 'Aquí registras tu domicilio. De lunes a viernes, de 8 a 12 h.', 'Hier meldest du deinen Wohnsitz an. Montag bis Freitag, 8 bis 12 Uhr.'] },
  { name: 'Raiffeisenbank', what: ['Banka ve para çekme', 'Bank and cash machine', 'Banco y cajero', 'Bank und Geldautomat'], addr: 'Am Gemeindeplatz 3, 5761 Maria Alm', web: 'https://www.raiffeisen.at/sbg/pinzgau/de/meine-bank/bankstellen/maria-alm.html' },
  { name: 'Hochkönig Apotheke', what: ['Eczane', 'Pharmacy', 'Farmacia', 'Apotheke'], addr: 'Am Gemeindeplatz 4, 5761 Maria Alm', tel: '+43 6584 84888', web: 'https://hochkoenig-apotheke.at/kontakt/' },
  { name: 'Dr. Gregor Gems', what: ['Aile hekimi', 'Family doctor', 'Médico de cabecera', 'Hausarzt'], addr: 'Krallerwinkl 7, 5761 Maria Alm', tel: '+43 6584 22914', web: 'https://www.doktor-gems.at/', text: ['Gitmeden önce ara. e-card’ını yanına al.', 'Call before you go. Bring your e-card.', 'Llama antes de ir. Lleva tu e-card.', 'Ruf vorher an. Nimm deine e-card mit.'] },
  { name: 'Tauernklinikum', what: ['Hastane', 'Hospital', 'Hospital', 'Krankenhaus'], addr: 'Tauernklinikum, Zell am See' },
];
export const HEALTH: { tel: string; text: G }[] = [
  { tel: '144', text: ['Hayati tehlike: ambulans', 'Danger to life: ambulance', 'Peligro de vida: ambulancia', 'Lebensgefahr: Rettung'] },
  { tel: '141', text: ['Akşam ve hafta sonu doktor', 'Doctor in the evening and at weekends', 'Médico por la noche y el fin de semana', 'Arzt am Abend und am Wochenende'] },
  { tel: '1450', text: ['Sağlık danışma, ne yapacağını bilmiyorsan', 'Health advice, if you are not sure what to do', 'Consejo médico, si no sabes qué hacer', 'Gesundheitsberatung, wenn du unsicher bist'] },
];
export const PLACE_SAY: Say[] = [
  { de: 'Ich bin krank. Ich brauche bitte einen Termin.', t: ['Hastayım. Randevu istiyorum lütfen.', 'I am ill. I need an appointment, please.', 'Estoy enfermo. Necesito una cita, por favor.'] },
  { de: 'Ich möchte ein Konto eröffnen.', t: ['Hesap açmak istiyorum.', 'I would like to open an account.', 'Quiero abrir una cuenta.'] },
];

export const FIRST: { title: G; text: G }[] = [
  { title: ['3 gün içinde: adresini kaydet', 'Within 3 days: register your address', 'En 3 días: registra tu domicilio', 'In 3 Tagen: Wohnsitz anmelden'], text: ['Taşındıktan sonra Gemeindeamt’a git. Pasaportunu ve “Meldezettel” formunu götür. Formu ev sahibin de imzalamalı; personel odasında kalıyorsan otele sor. Geç kalırsan ceza çıkabilir.', 'After you move in, go to the Gemeindeamt. Bring your passport and the "Meldezettel" form. Your landlord must sign it too; if you live in staff housing, ask the hotel. If you are late, you can be fined.', 'Cuando te instales, ve al Gemeindeamt. Lleva tu pasaporte y el formulario «Meldezettel». También lo tiene que firmar quien te da el alojamiento; si vives en una habitación del personal, pregunta en el hotel. Si te retrasas, te pueden multar.', 'Geh nach dem Einzug zum Gemeindeamt. Nimm deinen Reisepass und den „Meldezettel“ mit. Auch der Vermieter muss unterschreiben. Wohnst du im Personalzimmer, frag im Hotel. Bist du zu spät, kann es eine Strafe geben.'] },
  { title: ['4 ay içinde: AB vatandaşıysan', 'Within 4 months: if you are an EU citizen', 'En 4 meses: si eres ciudadano de la UE', 'In 4 Monaten: wenn du EU-Bürger bist'], text: ['3 aydan uzun kalacaksan Zell am See’deki Bezirkshauptmannschaft’tan “Anmeldebescheinigung” al. AB dışından geliyorsan kurallar farklıdır; otele sor.', 'If you stay longer than 3 months, get the "Anmeldebescheinigung" at the Bezirkshauptmannschaft in Zell am See. If you are from outside the EU, the rules are different; ask the hotel.', 'Si te quedas más de 3 meses, pide la «Anmeldebescheinigung» en la Bezirkshauptmannschaft de Zell am See. Si vienes de fuera de la UE, las reglas son otras; pregunta en el hotel.', 'Bleibst du länger als 3 Monate, hol dir die „Anmeldebescheinigung“ bei der Bezirkshauptmannschaft in Zell am See. Kommst du nicht aus der EU, gelten andere Regeln. Frag im Hotel.'] },
  { title: ['İlk hafta: hesap ve e-card', 'First week: bank account and e-card', 'Primera semana: cuenta y e-card', 'Erste Woche: Konto und e-card'], text: ['Maaş için bir banka hesabı aç. Otel seni sağlık sigortasına kaydeder; e-card’ını ne zaman alacağını sor. Doktorda bu kart gerekir.', 'Open a bank account for your wages. The hotel registers you for health insurance; ask when you will get your e-card. You need it at the doctor’s.', 'Abre una cuenta para tu sueldo. El hotel te da de alta en el seguro médico; pregunta cuándo recibirás tu e-card. La necesitas en el médico.', 'Eröffne ein Konto für deinen Lohn. Das Hotel meldet dich bei der Krankenversicherung an. Frag, wann du deine e-card bekommst. Du brauchst sie beim Arzt.'] },
];
export const FIRST_SAY: Say[] = [{ de: 'Ich möchte meinen Wohnsitz anmelden.', t: ['Adresimi kaydettirmek istiyorum.', 'I would like to register my address.', 'Quiero registrar mi domicilio.'] }];

export const LINKS = {
  timetable: 'https://salzburg-verkehr.at',
  lifts: 'https://www.hochkoenig.at',
  register: 'https://www.oesterreich.gv.at/de/lebenslagen/Ich-wohne-bald-in-einem-neuen-Zuhause/Melden.html',
} as const;
