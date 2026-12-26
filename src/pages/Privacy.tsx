// Datenschutz / privacy notice, TR/DE/EN (audit P1-08). Lists only data flows verified in the
// code (2026-10-20). DRAFT: legal bases, retention periods and processor details must be checked
// by a lawyer before public sign-ups grow; nothing here is legal advice.
import { Mail } from 'lucide-react';
import { LegalPage } from '@/components/LegalPage';
import { IMPRESSUM } from '@/pages/Impressum';
import { useLang, type UiLang } from '@/i18n';

type Section = { h: string; p: string[] };
type Copy = { title: string; draft: string; back: string; langLabel: string; controller: string; sections: Section[] };

const COPY: Record<UiLang, Copy> = {
  tr: {
    title: 'Gizlilik bildirimi',
    draft: 'Taslak: Bu metin uygulamanın koddaki veri akışlarına göre hazırlandı. Hukuki dayanaklar ve saklama süreleri hukuki inceleme sonrası tamamlanacak.',
    back: 'Ana sayfaya dön',
    langLabel: 'Dil',
    controller: 'Veri sorumlusu',
    sections: [
      { h: 'Cihazında kalan veriler', p: ['İlerlemen, tekrar kartların, Hata Defteri, ders notların, yazdığın metinler, öğrenme kanıtların ve ayarların tarayıcının yerel deposunda (IndexedDB / localStorage) tutulur.', 'Ses kayıtların yalnızca cihazında kalır; 30 gün veya 200 MB sonra kendiliğinden silinir. Ders içindeki “kendi cevabın” kayıtları sayfa kapanınca kaybolur. İş arkadaşlarının sesi yalnızca açık onayla ve yalnızca cihazda saklanır.', 'Ayarlar’dan yedeğini dışa aktarabilir, profilini veya bütün verileri silebilirsin.'] },
      { h: 'Hesap ve bulut yedeği (isteğe bağlı) — Supabase', p: ['Giriş yaparsan e-posta adresin ve (Google, Microsoft veya Apple ile girersen) adın Supabase Auth’ta işlenir.', 'Giriş yaptığında profilinin öğrenme verileri (ilerleme, kartlar, yolculuk bilgisi, konuşma laboratuvarı modeli, Hata Defteri, artikel kutuları, öğrenme kanıtları) yalnızca senin erişebildiğin bir satırda saklanır (istisna: otel personel bölümü, aşağıda). Ses kayıtları ve yazdığın metinler buluta gönderilmez.', 'Bulut yedeğini Ayarlar → Hesap’tan silebilirsin. Hesabının tamamen silinmesi için e-posta yaz. Sunucu konumu: Avrupa Birliği (İrlanda, Supabase bölgesi eu-west-1).'] },
      { h: 'Otel personel bölümü: öğretmen paneli', p: ['Personel bağlantısıyla katıldıysan ve bilgilendirmeyi onayladıysan, otelinin yetkili öğretmeni ve Eder Collection yöneticisi (bütün oteller) şunları görür: adın, otelin, bölümün, anlatım dilin, bitirdiğin personel dersleri, personel testlerinin sonuçları, denemeleri ve tarihi, çalıştığın günler ve son kayıt zamanı.', 'Öğretmen e-posta adresini, notlarını, kelimelerini, hatalarını, cevaplarını ve ses kayıtlarını bu panelde görmez. Onayını ekip sayfasının sonunda geri alabilirsin. Onaylamayanlar yalnızca sayı olarak görünür. Diğer kullanıcılar panelde yer almaz.', 'Öğretmen yetkisi verilen kişinin e-posta adresi ve oteli, yetki kaldırılana kadar saklanır; bunu yalnız Eder Collection yöneticisi görür.'] },
      { h: 'Ses ve telaffuz — Microsoft Azure', p: ['Okunacak Almanca/Türkçe cümleler sunucumuz üzerinden Microsoft Azure Speech’e gönderilir; oluşan ses dosyası Vercel Blob’da saklanır (yalnızca metnin sesi).', 'Telaffuz kontrolünü kullandığında o cümlenin kaydı analiz için Azure’a gönderilir; biz saklamayız. Tarayıcının kendi konuşma tanıması kullanılırsa ses, tarayıcı üreticisi tarafından işlenebilir.'] },
      { h: 'Yapay zekâ geri bildirimi (isteğe bağlı) — Google Gemini', p: ['Geri bildirim, “Bugün takıldım” veya canlı konuşma istediğinde kaydın ya da metnin Google Gemini’ye gönderilir. Konuşma laboratuvarında yapay zekâyı tamamen kapatabilirsin.'] },
      { h: 'Singra’ya sor (isteğe bağlı) — yapay zekâ öğretmen', p: ['Singra’ya yazdığın mesaj ve açık dersin metni, Cloudflare üzerinden Fures Tech’in kendi bilgisayarına gider; cevabı orada yerel bir yapay zekâ modeli yazar ve başka bir yapay zekâ şirketine verilmez.', 'Sohbet orada saklanır, Fures Tech okuyabilir; son mesajdan 90 gün sonra ya da sen “Sohbeti sil”e basınca silinir. Adın, hesabın ve ilerlemen gönderilmez, IP adresin saklanmaz.', 'Mesajı konuşarak yazarsan sesini yazıya tarayıcının sağlayıcısı (örneğin Google ya da Apple) çevirir.'] },
      { h: 'Barındırma — Vercel', p: ['Uygulama Vercel üzerinde çalışır; isteklerde IP adresi ve zaman gibi teknik bilgiler işlenir.'] },
      { h: 'Oyunların yazı tipleri — Google Fonts', p: ['Uygulamanın yazı tipleri kendi sunucumuzdan gelir. Yalnızca bir oyunu açtığında o oyunun yazı tipi Google sunucularından yüklenir; bu sırada IP adresin Google’a iletilir.'] },
      { h: 'Şarkı sözü zamanlaması — lrclib.net', p: ['Şarkı sözlerini senkronlamak için sunucumuz lrclib.net’e yalnızca sanatçı ve şarkı adını gönderir.'] },
      { h: 'Hakların', p: ['Verilerine erişme, düzeltme, silme, dışa aktarma ve itiraz hakkın var. Avusturya’da şikâyet için yetkili makam Datenschutzbehörde’dir (dsb.gv.at).'] },
    ],
  },
  de: {
    title: 'Datenschutzerklärung',
    draft: 'Entwurf: Dieser Text beschreibt die Datenflüsse, wie sie im Code der App umgesetzt sind. Rechtsgrundlagen und Speicherfristen werden nach rechtlicher Prüfung ergänzt.',
    back: 'Zur Startseite',
    langLabel: 'Sprache',
    controller: 'Verantwortlich',
    sections: [
      { h: 'Daten auf deinem Gerät', p: ['Fortschritt, Wiederholungskarten, Fehlerheft, Notizen, deine geschriebenen Texte, Lernnachweise und Einstellungen liegen im lokalen Speicher des Browsers (IndexedDB / localStorage).', 'Sprachaufnahmen bleiben nur auf deinem Gerät und werden nach 30 Tagen bzw. 200 MB automatisch gelöscht. Aufnahmen „deiner eigenen Antwort“ in Lektionen verschwinden beim Schließen der Seite. Stimmen von Kolleginnen und Kollegen werden nur mit ausdrücklicher Zustimmung und nur auf dem Gerät gespeichert.', 'In den Einstellungen kannst du eine Sicherung exportieren, ein Profil oder alle Daten löschen.'] },
      { h: 'Konto und Cloud-Sicherung (freiwillig) — Supabase', p: ['Wenn du dich anmeldest, verarbeitet Supabase Auth deine E-Mail-Adresse und (bei Anmeldung mit Google, Microsoft oder Apple) deinen Namen.', 'Angemeldet werden die Lerndaten deines Profils (Fortschritt, Karten, Lernweg, Modell des Sprechlabors, Fehlerheft, Artikel-Boxen, Lernnachweise) in einer Zeile gespeichert, auf die nur du zugreifen kannst (Ausnahme: Teambereich der Hotels, siehe unten). Sprachaufnahmen und deine geschriebenen Texte werden nicht in die Cloud übertragen.', 'Die Cloud-Sicherung kannst du unter Einstellungen → Konto löschen. Für die vollständige Löschung des Kontos schreib uns eine E-Mail. Serverstandort: Europäische Union (Irland, Supabase-Region eu-west-1).'] },
      { h: 'Teambereich der Hotels: Lehrerbereich', p: ['Wenn du über den Teamlink beigetreten bist und den Hinweis bestätigt hast, sehen die berechtigte Lehrkraft deines Hotels und die Leitung der Eder Collection (alle Hotels): deinen Namen, dein Hotel, deine Abteilung, deine Erklärsprache, deine fertigen Team-Lektionen, Ergebnisse, Versuche und Datum der Team-Tests, die Tage, an denen du gelernt hast, und den Zeitpunkt der letzten Speicherung.', 'E-Mail-Adresse, Notizen, Wörter, Fehler, Antworten und Sprachaufnahmen sieht die Lehrkraft dort nicht. Die Bestätigung kannst du unten auf der Teamseite zurücknehmen. Wer nicht bestätigt hat, erscheint nur als Zahl. Andere Nutzerinnen und Nutzer kommen in diesem Bereich nicht vor.', 'Von Lehrkräften speichern wir die E-Mail-Adresse und das Hotel, bis der Zugang entfernt wird. Das sieht nur die Leitung der Eder Collection.'] },
      { h: 'Sprachausgabe und Aussprache — Microsoft Azure', p: ['Vorzulesende Sätze werden über unseren Server an Microsoft Azure Speech gesendet; die erzeugte Audiodatei wird in Vercel Blob gespeichert (nur der Klang des Textes).', 'Bei der Aussprachekontrolle wird die Aufnahme dieses Satzes zur Analyse an Azure gesendet; wir speichern sie nicht. Nutzt die App die Spracherkennung des Browsers, kann der Browseranbieter die Audiodaten verarbeiten.'] },
      { h: 'KI-Feedback (freiwillig) — Google Gemini', p: ['Nur wenn du Feedback, „Heute hängen geblieben“ oder ein Live-Gespräch anforderst, werden deine Aufnahme oder dein Text an Google Gemini gesendet. Im Sprechlabor kannst du die KI vollständig ausschalten.'] },
      { h: 'Singra fragen (freiwillig) — KI-Lehrer', p: ['Deine Nachricht an Singra und der Text der geöffneten Lektion gehen über Cloudflare an den eigenen Rechner von Fures Tech; dort schreibt ein lokales KI-Modell die Antwort, kein anderer KI-Anbieter bekommt sie.', 'Der Chat wird dort gespeichert, Fures Tech kann ihn lesen; er wird 90 Tage nach der letzten Nachricht gelöscht oder sofort mit „Chat löschen“. Name, Konto und Fortschritt werden nicht gesendet, die IP-Adresse wird nicht gespeichert.', 'Wenn du die Nachricht sprichst, wandelt der Anbieter deines Browsers (zum Beispiel Google oder Apple) die Stimme in Text um.'] },
      { h: 'Hosting — Vercel', p: ['Die App läuft bei Vercel; bei Anfragen werden technische Daten wie IP-Adresse und Zeitpunkt verarbeitet.'] },
      { h: 'Schriftarten der Spiele — Google Fonts', p: ['Die Schriftarten der App kommen von unserem eigenen Server. Nur wenn du ein Spiel öffnest, wird dessen Schriftart von Servern von Google geladen; dabei wird deine IP-Adresse an Google übermittelt.'] },
      { h: 'Liedtext-Timing — lrclib.net', p: ['Zur Synchronisierung von Liedtexten sendet unser Server nur Interpret und Titel an lrclib.net.'] },
      { h: 'Deine Rechte', p: ['Du hast das Recht auf Auskunft, Berichtigung, Löschung, Datenübertragbarkeit und Widerspruch. Zuständige Aufsichtsbehörde in Österreich ist die Datenschutzbehörde (dsb.gv.at).'] },
    ],
  },
  en: {
    title: 'Privacy notice',
    draft: 'Draft: this text describes the data flows as implemented in the app’s code. Legal bases and retention periods will be added after legal review.',
    back: 'Back to the home page',
    langLabel: 'Language',
    controller: 'Controller',
    sections: [
      { h: 'Data that stays on your device', p: ['Your progress, review cards, mistake notebook, notes, the texts you write, learning evidence and settings are kept in the browser’s local storage (IndexedDB / localStorage).', 'Voice recordings stay on your device only and are deleted automatically after 30 days or 200 MB. Recordings of “your own answer” in lessons disappear when the page closes. Colleagues’ voices are stored only with explicit consent and only on the device.', 'In Settings you can export a backup and delete a profile or all data.'] },
      { h: 'Account and cloud backup (optional) — Supabase', p: ['If you sign in, Supabase Auth processes your e-mail address and (when you sign in with Google, Microsoft or Apple) your name.', 'When signed in, your profile’s learning data (progress, cards, journey, speaking-lab model, mistake notebook, article boxes, learning evidence) is stored in a row only you can access (exception: the hotel staff area, see below). Voice recordings and the texts you write are not sent to the cloud.', 'You can delete the cloud backup in Settings → Account. To delete the account completely, send us an e-mail. Server location: European Union (Ireland, Supabase region eu-west-1).'] },
      { h: 'Hotel staff area: teacher panel', p: ['If you joined with the staff link and confirmed the notice, the authorised teacher of your hotel and the Eder Collection administrator (all hotels) see: your name, hotel, department, explanation language, the staff lessons you finished, results, attempts and dates of the staff tests, the days you studied and the time of the last save.', 'The teacher does not see your e-mail address, notes, words, mistakes, answers or voice recordings there. You can withdraw the confirmation at the bottom of the team page. People who have not confirmed appear only as a number. Other users are not part of this panel.', 'For teachers we store the e-mail address and the hotel until access is removed. Only the Eder Collection administrator can see this.'] },
      { h: 'Speech and pronunciation — Microsoft Azure', p: ['Sentences to be read aloud are sent via our server to Microsoft Azure Speech; the resulting audio is stored in Vercel Blob (only the sound of the text).', 'When you use the pronunciation check, the recording of that sentence is sent to Azure for analysis; we do not store it. If the browser’s own speech recognition is used, the browser vendor may process the audio.'] },
      { h: 'AI feedback (optional) — Google Gemini', p: ['Only when you request feedback, “stuck today” or a live conversation are your recording or text sent to Google Gemini. You can switch AI off completely in the speaking lab.'] },
      { h: 'Ask Singra (optional) — AI teacher', p: ['Your message to Singra and the text of the open lesson go through Cloudflare to Fures Tech’s own computer, where a local AI model writes the answer; no other AI provider receives them.', 'The chat is stored there and Fures Tech can read it; it is deleted 90 days after the last message, or at once with “Delete chat”. Your name, account and progress are not sent and your IP address is not stored.', 'If you speak the message, your browser’s provider (for example Google or Apple) turns the voice into text.'] },
      { h: 'Hosting — Vercel', p: ['The app runs on Vercel; requests involve technical data such as IP address and time.'] },
      { h: 'Fonts in games — Google Fonts', p: ['The app’s fonts come from our own server. Only when you open a game is that game’s font loaded from Google’s servers; this transmits your IP address to Google.'] },
      { h: 'Lyrics timing — lrclib.net', p: ['To sync song lyrics our server sends only the artist and title to lrclib.net.'] },
      { h: 'Your rights', p: ['You have the right to access, rectification, erasure, data portability and objection. The supervisory authority in Austria is the Datenschutzbehörde (dsb.gv.at).'] },
    ],
  },
};

export default function Privacy() {
  const c = COPY[useLang()];
  return (
    <LegalPage title={c.title} back={c.back} langLabel={c.langLabel}>
      <p className="mt-6 rounded-2xl border border-warn/40 bg-warn/10 p-4 text-sm">{c.draft}</p>
      <section className="mt-8 rounded-3xl border border-border bg-surface p-6">
        <h2 className="text-sm font-bold uppercase tracking-widest text-muted">{c.controller}</h2>
        <p className="mt-2 text-xl font-bold">{IMPRESSUM.name}</p>
        <a href={`mailto:${IMPRESSUM.email}`} className="mt-2 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">
          <Mail size={16} aria-hidden /> {IMPRESSUM.email}
        </a>
      </section>
      {c.sections.map((s) => (
        <section key={s.h} className="mt-8">
          <h2 className="text-xl font-bold">{s.h}</h2>
          {s.p.map((p, i) => (
            <p key={i} className="mt-2 leading-relaxed text-muted">{p}</p>
          ))}
        </section>
      ))}
    </LegalPage>
  );
}
