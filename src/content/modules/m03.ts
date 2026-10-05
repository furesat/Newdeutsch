import type { Module } from '@/types/content';

export const m03: Module = {
  id: 'm03',
  order: 3,
  title: 'Aile ve İnsanlar',
  titleDe: 'Familie & Menschen',
  goal: 'Aileyi tanıtmak, sahiplik bildirmek (iyelik), insanları kısaca betimlemek.',
  icon: 'Users',
  lessons: [
    {
      id: 'm03-l1',
      order: 1,
      title: 'Aile Üyeleri ve İyelik',
      canDo: 'Aile üyelerini sayabilir, "benim/senin/onun …" diyebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Aile',
          items: [
            { de: 'die Mutter', tr: 'anne', pron: 'muta', article: 'die' },
            { de: 'der Vater', tr: 'baba', pron: 'fata', article: 'der' },
            { de: 'die Eltern', tr: 'ebeveynler', pron: 'eltırn', article: 'die' },
            { de: 'das Kind', tr: 'çocuk', pron: 'kint', article: 'das', plural: 'die Kinder' },
            { de: 'die Schwester', tr: 'kız kardeş', pron: 'şvesta', article: 'die', plural: 'die Schwestern' },
            { de: 'der Bruder', tr: 'erkek kardeş', pron: 'bruda', article: 'der', plural: 'die Brüder' },
            { de: 'die Oma', tr: 'anneanne/babaanne', pron: 'oma', article: 'die' },
            { de: 'der Opa', tr: 'dede', pron: 'opa', article: 'der' },
            { de: 'die Tochter', tr: 'kız evlat', pron: 'tohta', article: 'die' },
            { de: 'der Sohn', tr: 'oğul', pron: 'zon', article: 'der' },
            { de: 'die Tante', tr: 'teyze/hala', pron: 'tante', article: 'die' },
            { de: 'der Onkel', tr: 'dayı/amca', pron: 'onkıl', article: 'der' },
            { de: 'die Familie', tr: 'aile', pron: 'familiye', article: 'die', plural: 'die Familien' },
            { de: 'der Mann', tr: 'koca; adam', pron: 'man', article: 'der', plural: 'die Männer' },
            { de: 'die Frau', tr: 'eş (karı); kadın', pron: 'frau', article: 'die', plural: 'die Frauen' },
            { de: 'die Großeltern', tr: 'büyükanne ve büyükbaba', pron: 'groos-eltırn', article: 'die' },
            { de: 'das Baby', tr: 'bebek', pron: 'beebi', article: 'das', plural: 'die Babys' },
            { de: 'der Cousin / die Cousine', tr: 'kuzen (erkek / kız)', pron: 'kuzeŋ / kuziine' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 İyelik artikelleri (Nominativ)',
          explanationMd:
            'İyelik, ismin **cinsiyetine** göre ek alır: eril/nötr → kısa biçim, dişil/çoğul → **-e**li biçim.',
          tables: [
            {
              headers: ['Kişi', 'Eril/Nötr', 'Dişil/Çoğul'],
              rows: [
                ['ich', 'mein', 'meine'],
                ['du', 'dein', 'deine'],
                ['er/es', 'sein', 'seine'],
                ['sie', 'ihr', 'ihre'],
                ['wir', 'unser', 'unsere'],
                ['Sie', 'Ihr', 'Ihre'],
              ],
            },
          ],
          examples: [
            { de: 'Das ist mein Vater.', tr: 'Bu babam. (eril → mein)' },
            { de: 'Das ist meine Mutter.', tr: 'Bu annem. (dişil → meine)' },
            { de: 'Das sind meine Eltern.', tr: 'Bunlar ebeveynlerim. (çoğul → meine)' },
          ],
          pitfalls: [
            'mein Vater (eril), meine Mutter (dişil). "mein Mutter" YANLIŞ.',
            '"ihr" iki anlamlı: onun (kadın) babası VEYA onların babası — bağlamdan anlaşılır.',
            'Aile üyesi tekken artikel iyelikle değişir: die Mutter → meine Mutter.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Aile fotoğrafı',
          register: 'informell',
          lines: [
            { speaker: 'Quirin', de: 'Ist das deine Familie?', tr: 'Bu senin ailen mi?' },
            { speaker: 'Liesl', de: 'Ja. Das ist meine Mutter und das ist mein Vater.', tr: 'Evet. Bu annem, bu da babam.' },
            { speaker: 'Quirin', de: 'Und das Mädchen?', tr: 'Ya kız?' },
            { speaker: 'Liesl', de: 'Das ist meine Schwester.', tr: 'O benim kız kardeşim.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Meine Familie ist klein. Ich habe eine Mutter, einen Vater und einen Bruder. Mein Bruder heißt Can. Meine Oma wohnt auch in Izmir.',
          textTr: 'Ailem küçük. Bir annem, bir babam ve bir erkek kardeşim var. Erkek kardeşimin adı Can. Anneannem de İzmir’de oturuyor.',
          questions: [
            { q: 'Wie heißt der Bruder?', a: 'Can.' },
            { q: 'Wo wohnt die Oma?', a: 'in Izmir.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ist das deine Familie?', answer: 'Ist das deine Familie?', tr: 'Bu senin ailen mi?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Ja. Das ist meine ___ und das ist mein Vater.', blanks: [{ answer: 'Mutter' }], audioText: 'Ja. Das ist meine Mutter und das ist mein Vater.', hint: 'Evet. Bu annem, bu da babam.' },
            { kind: 'fill', promptMd: 'Das ist ___ Mutter. (benim)', blanks: [{ answer: 'meine' }] },
            { kind: 'fill', promptMd: 'Das ist ___ Vater. (benim)', blanks: [{ answer: 'mein' }] },
            { kind: 'fill', promptMd: 'Das sind ___ Eltern. (benim)', blanks: [{ answer: 'meine' }] },
            { kind: 'fill', promptMd: '___ Bruder heißt Can. (benim)', blanks: [{ answer: 'Mein' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu senin ailen mi?"', answer: 'Ist das deine Familie', alts: ['Ist das deine Familie?'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → mein Schwester', answer: 'meine Schwester' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Sohn', right: 'oğul' }, { left: 'die Tochter', right: 'kız evlat' }, { left: 'die Tante', right: 'teyze/hala' }, { left: 'der Onkel', right: 'dayı/amca' }, { left: 'die Eltern', right: 'ebeveynler' }] },
            { kind: 'order', promptMd: '„Bu senin ailen mi?“ — kelimeleri doğru sıraya diz.', words: ['Ist', 'das', 'deine', 'Familie?'], answer: 'Ist das deine Familie?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kimleri tanıtıyor?', audioText: 'Das ist mein Vater und das ist meine Oma.', options: ['Babasını ve büyükannesini', 'Annesini ve dedesini', 'Erkek kardeşini ve teyzesini'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Das ist meine Mutter. Sie heißt Hatice.', statement: 'Hatice ist die Oma.', answer: false, explanation: 'Mutter = anne, Oma = büyükanne → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Aile fotoğrafına bakıp "Das ist mein/meine …" diye 5 kişiyi tanıt.',
          modelPhrases: ['Das ist meine Mutter. = Bu benim annem.', 'Das ist mein Vater. = Bu benim babam.', 'Das ist mein Bruder. = Bu benim erkek kardeşim.', 'Das ist meine Schwester. = Bu benim kız kardeşim.', 'Das ist meine Oma. = Bu benim anneannem.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'annem', back: 'meine Mutter' },
            { front: 'babam', back: 'mein Vater' },
            { front: 'Bu benim ailem', back: 'Das ist meine Familie.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Oma/Opa, Mama/Papa',
          bodyMd:
            'Günlük dilde **Oma/Opa** (Großmutter/Großvater yerine), **Mama/Papa** (Mutter/Vater yerine) çok yaygındır.',
        },
        {
          type: 'task',
          instruction: 'Ailenden 4 kişiyi tanıtan kısa bir metin yaz (iyelik + isim + bir bilgi).',
        },
      ],
    },
    {
      id: 'm03-l2',
      order: 2,
      title: 'Kardeşler, Çoğul, Var/Yok',
      canDo: 'Kaç kardeşim/çocuğum olduğunu söyleyebilir, "yok" diyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Çoğul biçimler',
          items: [
            { de: 'das Kind → die Kinder', tr: 'çocuk → çocuklar', pron: 'kinda' },
            { de: 'die Schwester → die Schwestern', tr: 'kız kardeş → kız kardeşler', pron: 'şvestırn' },
            { de: 'der Bruder → die Brüder', tr: 'erkek kardeş → erkek kardeşler', pron: 'brüda' },
            { de: 'die Geschwister', tr: 'kardeşler (zaten çoğul)', pron: 'geşvista', article: 'die' },
            { de: 'der Sohn → die Söhne', tr: 'oğul → oğullar', pron: 'zöne' },
            { de: 'die Tochter → die Töchter', tr: 'kız evlat → kız evlatlar', pron: 'töhta' },
            { de: 'das Einzelkind', tr: 'tek çocuk', pron: 'aynsıl-kint', article: 'das' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 haben + Akkusativ + kein',
          explanationMd:
            'Var: **Ich habe + Akkusativ.** *einen Bruder* (eril → einen), *eine Schwester* (dişil), *zwei Kinder* (sayı varsa ein/eine yok). Yok: **kein** → *keinen Bruder / keine Schwester / keine Kinder.* Soru: **Hast du Geschwister? / Hast du Kinder?**',
          examples: [
            { de: 'Ich habe einen Bruder und eine Schwester.', tr: 'Bir erkek ve bir kız kardeşim var.' },
            { de: 'Ich habe keine Kinder.', tr: 'Çocuğum yok.' },
          ],
          pitfalls: [
            '"Ich habe ein Bruder" → eril Akkusativ einen: einen Bruder.',
            'Sayı varsa "ein/eine" yok: Ich habe zwei Brüder.',
            'Yok = kein ("nicht" değil): Ich habe keine Kinder.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kardeşler',
          register: 'informell',
          lines: [
            { speaker: 'Burgi', de: 'Hast du Geschwister?', tr: 'Kardeşin var mı?' },
            { speaker: 'Anselm', de: 'Ja, ich habe einen Bruder und eine Schwester. Und du?', tr: 'Evet, bir erkek bir kız kardeşim var. Ya sen?' },
            { speaker: 'Burgi', de: 'Ich habe keine Geschwister. Ich bin Einzelkind.', tr: 'Kardeşim yok. Tek çocuğum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe: 'Aylin hat zwei Brüder, aber keine Schwester. Sie hat auch keine Kinder. Ihre Brüder wohnen in Ankara.',
          textTr: 'Aylin’in iki erkek kardeşi var ama kız kardeşi yok. Çocuğu da yok. Kardeşleri Ankara’da oturuyor.',
          questions: [
            { q: 'Hat Aylin eine Schwester?', a: 'Nein, keine.' },
            { q: 'Wo wohnen die Brüder?', a: 'in Ankara.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Ich habe ___ Bruder (eril) und ___ Schwester (dişil).', blanks: [{ answer: 'einen' }, { answer: 'eine' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'das Kind → çoğul', answer: 'die Kinder' },
            { kind: 'translate', direction: 'tr-de', prompt: 'der Bruder → çoğul', answer: 'die Brüder', alts: ['die Brueder'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Çocuğum yok."', answer: 'Ich habe keine Kinder' },
            { kind: 'translate', direction: 'tr-de', prompt: '"İki erkek kardeşim var."', answer: 'Ich habe zwei Brüder', alts: ['Ich habe zwei Brueder'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich habe ein Schwester.', answer: 'Ich habe eine Schwester' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Geschwister', right: 'kardeşler' }, { left: 'das Einzelkind', right: 'tek çocuk' }, { left: 'die Brüder', right: 'erkek kardeşler' }, { left: 'die Töchter', right: 'kız evlatlar' }, { left: 'die Söhne', right: 'oğullar' }] },
            { kind: 'order', promptMd: '„Kaç kardeşin var?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'viele', 'Geschwister', 'hast', 'du?'], answer: 'Wie viele Geschwister hast du?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kaç erkek kardeşi var?', audioText: 'Ich habe zwei Brüder und eine Schwester.', options: ['Bir', 'İki', 'Üç'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Ich habe keine Geschwister. Ich bin Einzelkind.', statement: 'Die Person hat einen Bruder.', answer: false, explanation: 'keine Geschwister = hiç kardeşi yok → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '"Ich habe …" diye kendi kardeş/çocuk durumunu söyle, sonra "keine" ile bir olumsuz cümle kur.',
          modelPhrases: ['Ich habe einen Bruder. = Bir erkek kardeşim var.', 'Ich habe keine Kinder. = Hiç çocuğum yok.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Kardeşin var mı?', back: 'Hast du Geschwister?' },
            { front: 'Çocuğum yok', back: 'Ich habe keine Kinder.' },
            { front: 'tek çocuk', back: 'das Einzelkind' },
          ],
        },
        {
          type: 'task',
          instruction: 'Kendi ailen hakkında 3 cümle: kaç kardeş (var), bir "yok" cümlesi, biri nerede oturuyor.',
        },
      ],
    },
    {
      id: 'm03-l3',
      order: 3,
      title: 'İnsanları Tanıtma ve Betimleme',
      canDo: 'Birini tanıtıp kısaca betimleyebilirim (yaş, meslek, basit özellik).',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Basit sıfatlar',
          items: [
            { de: 'nett', tr: 'kibar', pron: 'net' },
            { de: 'freundlich', tr: 'cana yakın', pron: 'froyntlih' },
            { de: 'jung', tr: 'genç', pron: 'yung' },
            { de: 'alt', tr: 'yaşlı', pron: 'alt' },
            { de: 'groß', tr: 'uzun / büyük', pron: 'gros' },
            { de: 'klein', tr: 'kısa / küçük', pron: 'klayn' },
            { de: 'lustig', tr: 'komik', pron: 'lustih' },
            { de: 'ruhig', tr: 'sakin', pron: 'ruih' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 er/sie + sein + sıfat',
          explanationMd:
            'Birini tanıt: **Das ist …** → sonra **Er/Sie ist …** Yüklem sıfatı çekilmez. "und/aber" ile bağla.',
          examples: [
            { de: 'Das ist mein Bruder. Er ist 29 und er ist sehr nett.', tr: 'Bu kardeşim. 29 yaşında ve çok kibar.' },
            { de: 'Sie ist jung und freundlich.', tr: 'O genç ve cana yakın.' },
          ],
          pitfalls: [
            'Erkek için er, kadın için sie zamiri.',
            'Yüklem sıfatı çekilmez: Er ist nett.',
            'groß hem "uzun (boy)" hem "büyük"; bağlamdan anlaşılır.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Birini tanıtma',
          register: 'informell',
          lines: [
            { speaker: 'Ottilie', de: 'Wer ist das?', tr: 'Bu kim?' },
            { speaker: 'Mert', de: 'Das ist meine Schwester, Aylin.', tr: 'Bu kız kardeşim Aylin.' },
            { speaker: 'Ottilie', de: 'Was macht sie?', tr: 'O ne iş yapıyor?' },
            { speaker: 'Mert', de: 'Sie ist Studentin. Sie ist sehr lustig und freundlich.', tr: 'O öğrenci. Çok komik ve cana yakın.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe: 'Das ist mein Opa. Er ist 70 Jahre alt, aber er ist sehr aktiv. Er ist ruhig und nett. Wir lieben ihn.',
          textTr: 'Bu dedem. 70 yaşında ama çok aktif. Sakin ve kibar. Onu seviyoruz.',
          questions: [
            { q: 'Wie alt ist der Opa?', a: '70.' },
            { q: 'Wie ist er?', a: 'ruhig und nett (aktiv).' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Das ist mein Vater. ___ ist nett. (zamir)', blanks: [{ answer: 'Er' }] },
            { kind: 'fill', promptMd: 'Das ist meine Mutter. ___ ist freundlich. (zamir)', blanks: [{ answer: 'Sie' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu kardeşim. O 29 yaşında ve çok kibar."', answer: 'Das ist mein Bruder. Er ist 29 und sehr nett', alts: ['Das ist mein Bruder. Er ist 29 Jahre alt und er ist sehr nett'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'und ile birleştir → "Sie ist jung." + "Sie ist lustig."', answer: 'Sie ist jung und lustig' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu kim?"', answer: 'Wer ist das', alts: ['Wer ist das?'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Onu seviyoruz." (erkek)', answer: 'Wir lieben ihn' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'nett', right: 'kibar' }, { left: 'lustig', right: 'komik' }, { left: 'ruhig', right: 'sakin' }, { left: 'jung', right: 'genç' }, { left: 'alt', right: 'yaşlı' }] },
            { kind: 'order', promptMd: '„Fotoğraftaki kim?“ — kelimeleri doğru sıraya diz.', words: ['Wer', 'ist', 'das', 'auf', 'dem', 'Foto?'], answer: 'Wer ist das auf dem Foto?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Dedesi nasıl biri?', audioText: 'Mein Opa ist alt, aber sehr lustig.', options: ['Genç ve sakin', 'Uzun ve kibar', 'Yaşlı ve komik'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Jonas ist groß und sehr ruhig.', statement: 'Jonas ist klein.', answer: false, explanation: 'groß = uzun → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir aile üyeni 3 cümleyle tanıt: ad → yaş/meslek → bir özellik (sıfat).',
          modelPhrases: ['Das ist meine Schwester. = Bu benim kız kardeşim.', 'Sie ist Studentin. = O (kız) üniversite öğrencisi.', 'Sie ist sehr lustig. = O çok neşeli.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bu kim?', back: 'Wer ist das?' },
            { front: 'O çok kibar', back: 'Er/Sie ist sehr nett.' },
            { front: 'komik', back: 'lustig' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Darf ich vorstellen?',
          bodyMd:
            'Tanıştırırken Avusturya’da sıkça **"Darf ich vorstellen? Das ist …"** (Tanıştırabilir miyim? Bu …) kalıbı kullanılır — kibar ve yaygındır.',
        },
        {
          type: 'task',
          instruction: 'Bir arkadaşını/aile üyeni tanıtan 4 cümlelik bir "tanışma postu" yaz (ad + ilişki + meslek + özellik).',
        },
      ],
    },
  ],
  test: {
    id: 'm03-test',
    title: 'Modül 3 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'İyelik (hepsi "benim"): ___ Mutter, ___ Vater, ___ Eltern', blanks: [{ answer: 'meine' }, { answer: 'mein' }, { answer: 'meine' }] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → mein Schwester', answer: 'meine Schwester' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bir erkek ve bir kız kardeşim var."', answer: 'Ich habe einen Bruder und eine Schwester' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Çocuğum yok."', answer: 'Ich habe keine Kinder' },
      { kind: 'translate', direction: 'tr-de', prompt: 'das Kind → çoğul', answer: 'die Kinder' },
      { kind: 'fill', promptMd: 'Das ist mein Opa. ___ ist nett. (zamir)', blanks: [{ answer: 'Er' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bu kim?"', answer: 'Wer ist das', alts: ['Wer ist das?'] },
      { kind: 'mc', promptMd: '🇦🇹 "Tanıştırabilir miyim?" kalıbı:', options: ['Darf ich vorstellen?', 'Wie geht es Ihnen?', 'Schönen Tag noch!'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Kız kardeşi nasıl biri?', audioText: 'Meine Schwester ist jung und sehr freundlich.', options: ['Yaşlı ve sakin', 'Küçük ve komik', 'Genç ve cana yakın'], correctIndex: 2 },
      { kind: 'tf', textDe: 'Ich habe zwei Kinder: einen Sohn und eine Tochter.', statement: 'Die Person hat zwei Töchter.', answer: false, explanation: 'einen Sohn und eine Tochter = bir oğul ve bir kız → falsch.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Mutter', right: 'anne' }, { left: 'der Vater', right: 'baba' }, { left: 'die Familie', right: 'aile' }, { left: 'freundlich', right: 'cana yakın' }, { left: 'groß', right: 'uzun, büyük' }] },
      { kind: 'order', promptMd: '„Kardeşin var mı?“ — kelimeleri doğru sıraya diz.', words: ['Hast', 'du', 'Geschwister?'], answer: 'Hast du Geschwister?' },
    ],
  },
};
