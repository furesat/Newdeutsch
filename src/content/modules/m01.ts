import type { Module } from '@/types/content';

export const m01: Module = {
  id: 'm01',
  order: 1,
  title: 'Selamlaşma ve Tanışma',
  titleDe: 'Begrüßung & Vorstellung',
  goal: 'Selamlaşıp vedalaşmak, kendini tam tanıtmak, nereli olduğunu ve hangi dilleri konuştuğunu söylemek.',
  icon: 'Hand',
  lessons: [
    {
      id: 'm01-l1',
      order: 1,
      title: 'Selamlaşma ve Vedalaşma',
      canDo: 'Günün saatine ve duruma göre doğru selam verir, vedalaşır, "nasılsın?" sorusuna cevap veririm.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Selamlar',
          items: [
            { de: 'Hallo', tr: 'merhaba (her zaman, nötr)', pron: 'halo' },
            { de: 'Hi', tr: 'selam (çok samimi, gençler)', pron: 'hay' },
            { de: 'Grüß Gott', tr: 'merhaba (🇦🇹 resmî/nötr, gündüz)', pron: 'grüs got' },
            { de: 'Grüß dich', tr: 'merhaba (🇦🇹 samimi)', pron: 'grüs dihş' },
            { de: 'Servus', tr: 'selam / hoşça kal (🇦🇹 samimi)', pron: 'zervus' },
            { de: 'Guten Morgen', tr: 'günaydın (~10:00’a kadar)', pron: 'gutın morgın' },
            { de: 'Guten Tag', tr: 'iyi günler (gündüz)', pron: 'gutın tak' },
            { de: 'Guten Abend', tr: 'iyi akşamlar (~18:00’dan sonra)', pron: 'gutın abınt' },
            { de: 'Gute Nacht', tr: 'iyi geceler (yatmadan önce)', pron: 'gute naht' },
          ],
        },
        {
          type: 'vocab',
          title: 'Vedalar & nezaket',
          items: [
            { de: 'Auf Wiedersehen', tr: 'görüşmek üzere (resmî)', pron: 'auf viderzeen' },
            { de: 'Tschüss', tr: 'hoşça kal (samimi)', pron: 'çüs' },
            { de: 'Bis bald', tr: 'yakında görüşürüz', pron: 'bis balt' },
            { de: 'Bis morgen', tr: 'yarın görüşürüz', pron: 'bis morgın' },
            { de: 'Schönen Tag noch!', tr: 'iyi günler dilerim!', pron: 'şönın tak noh' },
            { de: 'Pfiat di', tr: 'hoşça kal (🇦🇹 samimi)', pron: 'pfiat di' },
            { de: 'Danke', tr: 'teşekkürler', pron: 'danke' },
            { de: 'Bitte', tr: 'rica ederim & buyurun', pron: 'bitte' },
            { de: 'Entschuldigung', tr: 'affedersiniz / pardon', pron: 'entşuldigung' },
            { de: 'Kein Problem', tr: 'sorun değil', pron: 'kayn problem' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "Nasılsın?" sorusu ve cevabı',
          explanationMd:
            'Samimi: **Wie geht’s? / Wie geht es dir?** = Nasılsın? Resmî: **Wie geht es Ihnen?** = Nasılsınız? Topu çevir: **Und dir?** (samimi) / **Und Ihnen?** (resmî).',
          tables: [
            {
              headers: ['Cevap', 'Türkçe'],
              rows: [
                ['Sehr gut!', 'çok iyi'],
                ['Gut, danke.', 'iyiyim, teşekkürler'],
                ['Es geht.', 'idare eder'],
                ['Nicht so gut.', 'pek iyi değil'],
              ],
            },
          ],
          examples: [
            { de: 'Wie geht es Ihnen? – Sehr gut, danke. Und Ihnen?', tr: 'Nasılsınız? – Çok iyiyim, teşekkürler. Ya siz?' },
          ],
          pitfalls: [
            '"Guten Morgen" sadece sabah; akşam "Guten Abend" de.',
            'Gute Nacht ≠ Guten Abend. "Gute Nacht" uyumaya giderken; akşam karşılaşınca "Guten Abend".',
            'Resmî ortamda (memur, hoca, müşteri) "Hi/Servus" deme → "Grüß Gott / Guten Tag".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Arkadaşça selamlaşma',
          register: 'informell',
          lines: [
            { speaker: 'Resi', de: 'Hallo Mert! Wie geht’s?', tr: 'Merhaba Mert! Nasılsın?' },
            { speaker: 'Mert', de: 'Hi! Gut, danke. Und dir?', tr: 'Selam! İyiyim, teşekkürler. Ya sen?' },
            { speaker: 'Resi', de: 'Auch gut. Bis später!', tr: 'Ben de iyiyim. Sonra görüşürüz!' },
            { speaker: 'Mert', de: 'Tschüss!', tr: 'Hoşça kal!' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Resmî selamlaşma',
          register: 'formell',
          lines: [
            { speaker: 'Herr Pichler', de: 'Grüß Gott, Frau Yılmaz! Wie geht es Ihnen?', tr: 'Merhaba Bayan Yılmaz! Nasılsınız?' },
            { speaker: 'Frau Yılmaz', de: 'Guten Tag! Sehr gut, danke. Und Ihnen?', tr: 'İyi günler! Çok iyiyim, teşekkürler. Ya siz?' },
            { speaker: 'Herr Pichler', de: 'Danke, auch gut. Schönen Tag noch!', tr: 'Teşekkürler, ben de iyiyim. İyi günler!' },
            { speaker: 'Frau Yılmaz', de: 'Auf Wiedersehen!', tr: 'Görüşmek üzere!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Es ist 8 Uhr. Lena trifft ihre Nachbarin. „Guten Morgen!", sagt Lena. „Guten Morgen! Wie geht es Ihnen?", fragt die Nachbarin. „Danke, sehr gut!"',
          textTr:
            'Saat 8. Lena komşusuyla karşılaşıyor. "Günaydın!" diyor Lena. "Günaydın! Nasılsınız?" diye soruyor komşu. "Teşekkürler, çok iyiyim!"',
          questions: [
            { q: 'Es ist Abend. (richtig/falsch)', a: 'falsch — sabah, saat 8.' },
            { q: 'Lena sagt „Guten Morgen". (richtig/falsch)', a: 'richtig.' },
            { q: 'Lena sagt „Nicht so gut". (richtig/falsch)', a: 'falsch — sehr gut.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Hallo Mert! Wie geht’s?', answer: 'Hallo Mert! Wie geht’s?', tr: 'Merhaba Mert! Nasılsın?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Hi! Gut, ___. Und dir?', blanks: [{ answer: 'danke' }], audioText: 'Hi! Gut, danke. Und dir?', hint: 'Selam! İyiyim, teşekkürler. Ya sen?' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Saat 9’da ne dersin?', answer: 'Guten Morgen', hint: 'sabah selamı' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Yatmadan önce ne dersin?', answer: 'Gute Nacht' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Resmî "nasılsınız?"', answer: 'Wie geht es Ihnen', alts: ['Wie geht es Ihnen?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"İyiyim, teşekkürler"', answer: 'Gut, danke', alts: ['Gut danke', 'Danke, gut'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Samimi bir vedalaşma yaz', answer: 'Tschüss', alts: ['Bis bald', 'Servus', 'Bis später', 'Bis morgen'] },
            {
              kind: 'mc',
              promptMd: '🇦🇹 Hem "merhaba" hem "hoşça kal" olarak kullanılan samimi kelime?',
              options: ['Servus', 'Grüß Gott', 'Auf Wiedersehen'],
              correctIndex: 0,
              explanation: 'Servus hem giriş hem çıkış selamıdır.',
            },
            { kind: 'tf', textDe: 'Es ist 8 Uhr. Lena sagt „Guten Morgen".', statement: 'Es ist Abend.', answer: false, explanation: 'Saat 8, sabah → falsch.' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'Guten Morgen', right: 'günaydın' }, { left: 'Gute Nacht', right: 'iyi geceler' }, { left: 'Tschüss', right: 'hoşça kal' }, { left: 'Bis morgen', right: 'yarın görüşürüz' }, { left: 'Entschuldigung', right: 'affedersiniz' }] },
            { kind: 'order', promptMd: '„Nasılsınız? (resmî)“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'geht', 'es', 'Ihnen?'], answer: 'Wie geht es Ihnen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Günün hangi saatinde selamlaşıyorlar?', audioText: 'Guten Abend, Frau Yılmaz!', options: ['Akşam', 'Sabah', 'Gece yatarken'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Mert sagt: „Tschüss, bis morgen!“', statement: 'Mert sieht die Person morgen wieder.', answer: true, explanation: 'bis morgen = yarın görüşürüz → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Şablonu farklı kişilerle yüksek sesle tekrarla; isim ve selamı değiştir (Hallo/Servus/Grüß dich).',
          modelPhrases: ['Hallo, Mert! Wie geht’s? = Merhaba Mert! Nasılsın?', 'Gut, danke. Und dir? = İyiyim, teşekkürler. Ya sen?', 'Servus! Bis später! = Selam! Sonra görüşürüz!'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Nasılsınız? (resmî)', back: 'Wie geht es Ihnen?' },
            { front: 'İyi günler dilerim', back: 'Schönen Tag noch!' },
            { front: '🇦🇹 selam = hoşça kal', back: 'Servus' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Grüß Gott & Servus',
          bodyMd:
            'Avusturya’da gündüz selam neredeyse her yerde **"Grüß Gott"**tur (dinî değil, kalıplaşmış bir nezakettir). Gençler arası **"Servus"** çok yaygın. Vedada **"Pfiat di"** (≈ Tanrı’ya emanet ol) tipik Avusturya’dır.',
        },
        {
          type: 'task',
          instruction: 'Sabah/öğlen/akşam için 3 ayrı selam içeren 3 kısa story metni yaz (örn. "Guten Morgen! Heute lerne ich Deutsch.").',
        },
      ],
    },
    {
      id: 'm01-l2',
      order: 2,
      title: 'Kendini Tanıtma',
      canDo: 'Adımı 3 farklı şekilde söyleyebilir, birinin adını sorabilir, "memnun oldum" diyebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Tanışma',
          items: [
            { de: 'heißen', tr: 'adı … olmak', pron: 'haysın' },
            { de: 'der Name', tr: 'isim', pron: 'name', article: 'der' },
            { de: 'der Vorname', tr: 'ad', pron: 'for-name', article: 'der' },
            { de: 'der Nachname', tr: 'soyad', pron: 'nah-name', article: 'der' },
            { de: 'Freut mich', tr: 'memnun oldum', pron: 'froyt mihş' },
            { de: 'Angenehm', tr: 'memnun oldum (resmî)', pron: 'angeneem' },
            { de: 'das ist …', tr: 'bu …', pron: 'das ist' },
            { de: 'mein / dein', tr: 'benim / senin', pron: 'mayn / dayn' },
            { de: 'buchstabieren', tr: 'hecelemek', pron: 'buhştabiirın' },
            { de: 'wer', tr: 'kim', pron: 'veer' },
            { de: 'was', tr: 'ne', pron: 'vas' },
            { de: 'wo', tr: 'nerede', pron: 'voo' },
            { de: 'woher', tr: 'nereden', pron: 'voo-heer' },
            { de: 'wie', tr: 'nasıl', pron: 'vii' },
            { de: 'ja / nein', tr: 'evet / hayır', pron: 'yaa / nayn' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Kendini tanıtmanın 3 yolu + isim sorma',
          explanationMd:
            '1) **Ich heiße Gülben.** (en yaygın) 2) **Ich bin Gülben.** 3) **Mein Name ist Gülben.** (resmî)\n\nİsim sorma — samimi: **Wie heißt du? / Wie ist dein Name?** Resmî: **Wie heißen Sie? / Wie ist Ihr Name?** Başkasını tanıtma: **Das ist Mert.** → cevaben *Freut mich!*',
          tables: [
            {
              headers: ['heißen', 'çekim'],
              rows: [
                ['ich', 'heiße'],
                ['du', 'heißt'],
                ['er/sie/es', 'heißt'],
                ['wir', 'heißen'],
                ['ihr', 'heißt'],
                ['sie/Sie', 'heißen'],
              ],
            },
          ],
          examples: [
            { de: 'Wie heißt du? – Ich heiße Gülben.', tr: 'Adın ne? – Adım Gülben.' },
            { de: 'Mein Name ist Sara Klein.', tr: 'Benim adım Sara Klein.' },
          ],
          pitfalls: [
            '"Ich heiße ist Gülben" YANLIŞ → ya *Ich heiße Gülben* ya *Mein Name ist Gülben*.',
            '"Wie heißt du?" (samimi) ile "Wie heißen Sie?" (resmî) karıştırma.',
            'du → heißt (sadece -t; kök -ß ile bitiyor). "heißst" YANLIŞ.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Tanışma',
          register: 'informell',
          lines: [
            { speaker: 'Gülben', de: 'Hallo! Ich heiße Gülben. Wie heißt du?', tr: 'Merhaba! Adım Gülben. Senin adın ne?' },
            { speaker: 'Jonas', de: 'Hi Gülben! Ich bin Jonas. Freut mich!', tr: 'Selam Gülben! Ben Jonas. Memnun oldum!' },
            { speaker: 'Gülben', de: 'Freut mich auch. Das ist meine Freundin Aylin.', tr: 'Ben de memnun oldum. Bu arkadaşım Aylin.' },
            { speaker: 'Jonas', de: 'Hallo Aylin! Schön, dich kennenzulernen.', tr: 'Merhaba Aylin! Tanıştığımıza memnun oldum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            '„Guten Tag! Mein Name ist Sara Klein. Ich bin neu hier. Und das ist mein Kollege, Herr Bauer." – „Freut mich, Frau Klein! Willkommen!"',
          textTr:
            '"İyi günler! Benim adım Sara Klein. Burada yeniyim. Bu da iş arkadaşım, Bay Bauer." – "Memnun oldum, Bayan Klein! Hoş geldiniz!"',
          questions: [
            { q: 'Wie heißt die Frau?', a: 'Sara Klein.' },
            { q: 'Wer ist Herr Bauer?', a: 'ihr Kollege (iş arkadaşı).' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ Gülben. (heißen)', blanks: [{ answer: 'heiße' }] },
            { kind: 'fill', promptMd: 'Du ___ Jonas. (heißen)', blanks: [{ answer: 'heißt', alts: ['heisst'] }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Resmî isim sorusu yaz', answer: 'Wie heißen Sie', alts: ['Wie heißen Sie?', 'Wie ist Ihr Name', 'Wie ist Ihr Name?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu benim (kız) arkadaşım."', answer: 'Das ist meine Freundin' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Memnun oldum!"', answer: 'Freut mich', alts: ['Freut mich!', 'Angenehm', 'Angenehm!'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Wie heißt Sie? (resmî kastediliyor)', answer: 'Wie heißen Sie', alts: ['Wie heißen Sie?'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Vorname', right: 'ad' }, { left: 'der Nachname', right: 'soyad' }, { left: 'Freut mich', right: 'memnun oldum' }, { left: 'buchstabieren', right: 'hecelemek' }, { left: 'heißen', right: 'adı … olmak' }] },
            { kind: 'order', promptMd: '„Adın ne?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'ist', 'dein', 'Name?'], answer: 'Wie ist dein Name?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Konuşan kişinin adı ne?', audioText: 'Hallo! Ich heiße Aylin. Und wie heißt du?', options: ['Gülben', 'Aylin', 'Jonas'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Ich bin Jonas. Das ist meine Freundin Aylin.', statement: 'Aylin ist die Freundin von Jonas.', answer: true, explanation: 'meine Freundin Aylin = (kız) arkadaşım Aylin → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Aynanın karşısında kendini tanıt, sonra adını harf harf hecele (buchstabieren).',
          modelPhrases: ['Ich heiße Gülben. = Benim adım Gülben.', 'Ich bin Content Creatorin. = İçerik üreticisiyim.', 'G – Ü – L – B – E – N. = G – Ü – L – B – E – N (harf harf).'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Adın ne? (samimi)', back: 'Wie heißt du?' },
            { front: 'Benim adım …', back: 'Mein Name ist …' },
            { front: 'Tanıştığımıza memnun oldum', back: 'Schön, dich kennenzulernen.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Unvanlar',
          bodyMd:
            'Resmî tanışmada **unvan + soyadı** önemlidir (Herr/Frau + Nachname). Avusturya’da akademik unvanlar (Mag., Dr., DI) günlük hitapta bile kullanılabilir; emin değilsen Herr/Frau + soyadı güvenlidir.',
        },
        {
          type: 'task',
          instruction: 'Sınavdaki gibi 4 cümlelik bir kendini tanıtma metni yaz: ad + bir cümle daha (yaş/şehir).',
        },
      ],
    },
    {
      id: 'm01-l3',
      order: 3,
      title: 'Nereli Olduğun ve Diller',
      canDo: 'Nereli olduğumu, nerede oturduğumu ve hangi dilleri konuştuğumu söyleyebilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Ülkeler & diller',
          items: [
            { de: 'die Türkei', tr: 'Türkiye (dil: Türkisch)', pron: 'türkay', article: 'die' },
            { de: 'Österreich', tr: 'Avusturya (dil: Deutsch)', pron: 'österayh' },
            { de: 'Deutschland', tr: 'Almanya (dil: Deutsch)', pron: 'doyçlant' },
            { de: 'die Schweiz', tr: 'İsviçre (Deutsch/Französisch)', pron: 'şvayts', article: 'die' },
            { de: 'England', tr: 'İngiltere (dil: Englisch)', pron: 'englant' },
            { de: 'Türkisch', tr: 'Türkçe', pron: 'türkiş' },
            { de: 'Deutsch', tr: 'Almanca', pron: 'doyç' },
            { de: 'Englisch', tr: 'İngilizce', pron: 'engliş' },
            { de: 'wohnen', tr: 'oturmak, ikamet etmek', pron: 'voonın' },
            { de: 'kommen', tr: 'gelmek', pron: 'komın' },
            { de: 'sprechen', tr: 'konuşmak', pron: 'şprehın' },
            { de: 'lernen', tr: 'öğrenmek', pron: 'lernın' },
            { de: 'verstehen', tr: 'anlamak', pron: 'fer-şteen' },
            { de: 'die Sprache', tr: 'dil', pron: 'şpraahe', article: 'die', plural: 'die Sprachen' },
            { de: 'das Land', tr: 'ülke', pron: 'lant', article: 'das', plural: 'die Länder' },
            { de: 'die Stadt', tr: 'şehir', pron: 'ştat', article: 'die', plural: 'die Städte' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 kommen aus & wohnen in + diller',
          explanationMd:
            '**Ich komme aus + ülke** (köken). Çoğu ülke artikelsiz: *aus Österreich.* AMA artikelli ülkelerde edat Dativ’e girer: *aus **der** Türkei, aus **der** Schweiz.*\n\n**Ich wohne in + şehir/ülke.** Diller: **Ich spreche + dil** (büyük harf, artikelsiz): *Ich spreche Türkisch und ein bisschen Deutsch.* Soru: **Welche Sprachen sprichst du?**',
          examples: [
            { de: 'Ich komme aus der Türkei, aus Izmir.', tr: 'Türkiye’denim, İzmir’den.' },
            { de: 'Ich wohne in Wien.', tr: 'Viyana’da oturuyorum.' },
            { de: 'Ich spreche kein Französisch.', tr: 'Hiç Fransızca konuşmuyorum.' },
          ],
          pitfalls: [
            'Türkiye için "aus der Türkei" — "aus Türkei" YANLIŞ (artikelli ülke!).',
            'kommen aus (köken) ≠ fahren nach (gitmek): Ich komme aus Wien ≠ Ich fahre nach Wien.',
            'Diller büyük harfle ve artikelsiz: Ich spreche Deutsch (das Deutsch değil).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Köken ve diller',
          register: 'informell',
          lines: [
            { speaker: 'Vinzenz', de: 'Woher kommst du, Gülben?', tr: 'Nerelisin, Gülben?' },
            { speaker: 'Gülben', de: 'Ich komme aus der Türkei, aus Izmir. Und du?', tr: 'Türkiye’denim, İzmir’den. Ya sen?' },
            { speaker: 'Vinzenz', de: 'Ich komme aus Österreich. Wo wohnst du jetzt?', tr: 'Avusturyalıyım. Şimdi nerede oturuyorsun?' },
            { speaker: 'Gülben', de: 'Ich wohne in Wien.', tr: 'Viyana’da oturuyorum.' },
            { speaker: 'Vinzenz', de: 'Und welche Sprachen sprichst du?', tr: 'Hangi dilleri konuşuyorsun?' },
            { speaker: 'Gülben', de: 'Türkisch, ein bisschen Englisch und ein bisschen Deutsch.', tr: 'Türkçe, biraz İngilizce ve biraz Almanca.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Hallo! Ich heiße Gülben. Ich komme aus der Türkei, aber ich wohne jetzt in Wien. Ich spreche Türkisch und ein bisschen Deutsch. Ich lerne jeden Tag Deutsch, denn ich möchte in Österreich studieren.',
          textTr:
            'Merhaba! Adım Gülben. Türkiye’denim ama şimdi Viyana’da oturuyorum. Türkçe ve biraz Almanca konuşuyorum. Her gün Almanca öğreniyorum, çünkü Avusturya’da okumak istiyorum.',
          questions: [
            { q: 'Woher kommt Gülben?', a: 'aus der Türkei.' },
            { q: 'Wo wohnt sie jetzt?', a: 'in Wien.' },
            { q: 'Warum lernt sie Deutsch?', a: 'Sie möchte in Österreich studieren.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Ich komme ___ ___ Türkei. (Türkiye’den)', blanks: [{ answer: 'aus' }, { answer: 'der' }] },
            { kind: 'fill', promptMd: 'Ich komme aus ___ . (Avusturya — artikelsiz)', blanks: [{ answer: 'Österreich', alts: ['Oesterreich'] }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Soru kur (cevap: "Ich wohne in Graz.")', answer: 'Wo wohnst du', alts: ['Wo wohnst du?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Hangi dilleri konuşuyorsun?"', answer: 'Welche Sprachen sprichst du', alts: ['Welche Sprachen sprichst du?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Biraz Almanca konuşuyorum."', answer: 'Ich spreche ein bisschen Deutsch' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich komme aus Türkei.', answer: 'Ich komme aus der Türkei', alts: ['Ich komme aus der Tuerkei'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'Österreich', right: 'Avusturya' }, { left: 'die Türkei', right: 'Türkiye' }, { left: 'die Schweiz', right: 'İsviçre' }, { left: 'Türkisch', right: 'Türkçe' }, { left: 'Englisch', right: 'İngilizce' }] },
            { kind: 'order', promptMd: '„Hangi dilleri konuşuyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Welche', 'Sprachen', 'sprichst', 'du?'], answer: 'Welche Sprachen sprichst du?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi şu an nerede oturuyor?', audioText: 'Ich komme aus Österreich, aber ich wohne in Berlin.', options: ['Avusturya', 'İzmir', 'Berlin'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Gülben kommt aus der Türkei. Sie spricht Türkisch und ein bisschen Deutsch.', statement: 'Gülben spricht sehr gut Deutsch.', answer: false, explanation: 'ein bisschen = biraz → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Şu 4 soruyu kendine sorup yüksek sesle cevapla.',
          modelPhrases: ['Wie heißt du? = Adın ne?', 'Woher kommst du? = Nerelisin?', 'Wo wohnst du? = Nerede oturuyorsun?', 'Welche Sprachen sprichst du? = Hangi dilleri konuşuyorsun?'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Türkiye’denim', back: 'Ich komme aus der Türkei.' },
            { front: 'Viyana’da oturuyorum', back: 'Ich wohne in Wien.' },
            { front: 'Hangi dilleri konuşuyorsun?', back: 'Welche Sprachen sprichst du?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Sohbet başlatıcı',
          bodyMd:
            'Avusturya’da "Woher kommst du?" çok sorulur ve nazik bir sohbet başlatıcıdır. Türkiye’den geldiğini söylemek genelde sıcak karşılanır; İzmir/İstanbul gibi şehir adı eklemek sohbeti kolaylaştırır.',
        },
        {
          type: 'task',
          instruction: 'Okuma metnini örnek alarak KENDİ tanıtım paragrafını yaz (ad + köken + şehir + diller + hedef).',
        },
      ],
    },
  ],
  test: {
    id: 'm01-test',
    title: 'Modül 1 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: 'Saat 19’da selam', answer: 'Guten Abend' },
      { kind: 'translate', direction: 'tr-de', prompt: 'Resmî "nasılsınız?"', answer: 'Wie geht es Ihnen', alts: ['Wie geht es Ihnen?'] },
      { kind: 'fill', promptMd: 'heißen: ich ___ , du ___ , Sie ___', blanks: [{ answer: 'heiße' }, { answer: 'heißt', alts: ['heisst'] }, { answer: 'heißen', alts: ['heissen'] }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Türkiye’denim, Viyana’da oturuyorum."', answer: 'Ich komme aus der Türkei und ich wohne in Wien', alts: ['Ich komme aus der Tuerkei und ich wohne in Wien'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Soru kur (cevap: "Ich heiße Mert.")', answer: 'Wie heißt du', alts: ['Wie heißt du?', 'Wie heißen Sie', 'Wie heißen Sie?'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Hangi dilleri konuşuyorsun?"', answer: 'Welche Sprachen sprichst du', alts: ['Welche Sprachen sprichst du?'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich komme aus Türkei.', answer: 'Ich komme aus der Türkei', alts: ['Ich komme aus der Tuerkei'] },
      { kind: 'mc', promptMd: '🇦🇹 Hem merhaba hem hoşça kal olan samimi kelime:', options: ['Servus', 'Tschüss', 'Guten Tag'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Jonas nereli?', audioText: 'Grüß Gott! Ich heiße Jonas und komme aus Österreich.', options: ['Avusturya', 'Almanya', 'İsviçre'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Aylin wohnt in Wien. Sie spricht Türkisch und Englisch.', statement: 'Aylin spricht Deutsch und Englisch.', answer: false, explanation: 'Türkisch und Englisch = Türkçe ve İngilizce → falsch.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'Guten Tag', right: 'iyi günler' }, { left: 'Auf Wiedersehen', right: 'görüşmek üzere (resmî)' }, { left: 'Bitte', right: 'rica ederim' }, { left: 'Deutschland', right: 'Almanya' }, { left: 'Deutsch', right: 'Almanca' }] },
      { kind: 'order', promptMd: '„Şimdi nerede oturuyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Wo', 'wohnst', 'du', 'jetzt?'], answer: 'Wo wohnst du jetzt?' },
    ],
  },
};
