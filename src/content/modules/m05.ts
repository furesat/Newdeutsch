import type { Module } from '@/types/content';

export const m05: Module = {
  id: 'm05',
  order: 5,
  title: 'Yemek-İçmek ve Restoran',
  titleDe: 'Essen & Restaurant',
  goal: 'Yiyecek/içecek adlarını bilmek, sipariş vermek, hesap istemek, beğeni belirtmek.',
  icon: 'UtensilsCrossed',
  lessons: [
    {
      id: 'm05-l1',
      order: 1,
      title: 'Yiyecek-İçecek ve Akkusativ',
      canDo: 'Yiyecek/içecek isteyebilir, Akkusativ artikellerini doğru kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Yiyecek & içecek',
          items: [
            { de: 'der Kaffee', tr: 'kahve', pron: 'kafe', article: 'der' },
            { de: 'das Wasser', tr: 'su', pron: 'vasa', article: 'das' },
            { de: 'der Tee', tr: 'çay', pron: 'tee', article: 'der' },
            { de: 'die Milch', tr: 'süt', pron: 'milh', article: 'die' },
            { de: 'das Brot', tr: 'ekmek', pron: 'brot', article: 'das' },
            { de: 'der Käse', tr: 'peynir', pron: 'keze', article: 'der' },
            { de: 'das Ei', tr: 'yumurta', pron: 'ay', article: 'das' },
            { de: 'die Suppe', tr: 'çorba', pron: 'zupe', article: 'die' },
            { de: 'der Salat', tr: 'salata', pron: 'zalat', article: 'der' },
            { de: 'das Fleisch', tr: 'et', pron: 'flayş', article: 'das' },
            { de: 'der Fisch', tr: 'balık', pron: 'fiş', article: 'der' },
            { de: 'der Apfel', tr: 'elma', pron: 'apfıl', article: 'der' },
            { de: 'der Saft', tr: 'meyve suyu', pron: 'zaft', article: 'der', plural: 'die Säfte' },
            { de: 'die Kartoffel', tr: 'patates (🇦🇹 der Erdapfel)', pron: 'kartofıl', article: 'die', plural: 'die Kartoffeln' },
            { de: 'der Reis', tr: 'pirinç', pron: 'rays', article: 'der' },
            { de: 'die Nudeln', tr: 'makarna', pron: 'nuudıln', article: 'die' },
            { de: 'die Butter', tr: 'tereyağı', pron: 'butır', article: 'die' },
            { de: 'der Zucker', tr: 'şeker', pron: 'tsukır', article: 'der' },
            { de: 'die Banane', tr: 'muz', pron: 'banaane', article: 'die', plural: 'die Bananen' },
            { de: 'die Tomate', tr: 'domates (🇦🇹 der Paradeiser)', pron: 'tomaate', article: 'die', plural: 'die Tomaten' },
            { de: 'das Hähnchen', tr: 'tavuk (yemek) (🇦🇹 das Hendl)', pron: 'heenhın', article: 'das' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Akkusativ (sadece eril değişir)',
          explanationMd:
            'eril → **einen**, dişil → **eine**, nötr → **ein**. *nehmen* (almak): *Ich nehme einen Salat.* *möchten* (kibar): *Ich möchte einen Tee.*',
          tables: [
            {
              headers: ['Cinsiyet', 'Akk.', 'Örnek'],
              rows: [
                ['eril', 'einen', 'Ich möchte einen Kaffee.'],
                ['dişil', 'eine', 'Ich möchte eine Suppe.'],
                ['nötr', 'ein', 'Ich möchte ein Wasser.'],
              ],
            },
          ],
          examples: [{ de: 'Ich trinke gern Kaffee.', tr: 'Kahve içmeyi severim. (genel → artikel düşer)' }],
          pitfalls: [
            'Eril Akkusativ: "Ich möchte ein Kaffee" YANLIŞ → einen Kaffee.',
            'Dişil/nötr değişmez: eine Suppe, ein Wasser.',
            'Genel/sayılamayan şeyde artikel düşebilir: Ich trinke gern Kaffee.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İçecek siparişi',
          register: 'informell',
          lines: [
            { speaker: 'Irmgard', de: 'Was möchtest du trinken?', tr: 'Ne içmek istersin?' },
            { speaker: 'Ferdl', de: 'Ich möchte einen Kaffee. Und du?', tr: 'Bir kahve istiyorum. Ya sen?' },
            { speaker: 'Irmgard', de: 'Ich nehme einen Tee und ein Wasser.', tr: 'Bir çay ve bir su alayım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Zum Frühstück isst Gülben ein Ei, Brot und Käse. Sie trinkt einen Kaffee. Sie isst kein Fleisch, aber sie isst gern Fisch.',
          textTr: 'Kahvaltıda Gülben bir yumurta, ekmek ve peynir yer. Bir kahve içer. Et yemez ama balık yemeyi sever.',
          questions: [
            { q: 'Was trinkt Gülben zum Frühstück?', a: 'einen Kaffee.' },
            { q: 'Isst sie Fleisch?', a: 'Nein, kein Fleisch.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Was möchtest du trinken?', answer: 'Was möchtest du trinken?', tr: 'Ne içmek istersin?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Ich ___ einen Kaffee. Und du?', blanks: [{ answer: 'möchte' }], audioText: 'Ich möchte einen Kaffee. Und du?', hint: 'Bir kahve istiyorum. Ya sen?' },
            { kind: 'fill', promptMd: 'Akkusativ: Ich möchte ___ Kaffee, ___ Suppe und ___ Wasser.', blanks: [{ answer: 'einen' }, { answer: 'eine' }, { answer: 'ein' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir salata alayım."', answer: 'Ich nehme einen Salat' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir çay istiyorum."', answer: 'Ich möchte einen Tee', alts: ['Ich moechte einen Tee'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich nehme ein Apfel.', answer: 'Ich nehme einen Apfel' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kahve içmeyi severim."', answer: 'Ich trinke gern Kaffee' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Et yemiyorum."', answer: 'Ich esse kein Fleisch' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Käse', right: 'peynir' }, { left: 'das Ei', right: 'yumurta' }, { left: 'die Suppe', right: 'çorba' }, { left: 'das Fleisch', right: 'et' }, { left: 'der Apfel', right: 'elma' }] },
            { kind: 'order', promptMd: '„Ne içmek istersin?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'möchtest', 'du', 'trinken?'], answer: 'Was möchtest du trinken?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Ne istiyor?', audioText: 'Ich möchte einen Tee und ein Brot mit Käse.', options: ['Çay ve peynirli ekmek', 'Kahve ve peynirli ekmek', 'Çay ve yumurta'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Mert nimmt einen Kaffee und ein Wasser.', statement: 'Mert trinkt Milch.', answer: false, explanation: 'Kaffee ve Wasser alıyor, süt değil → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir kahvaltı tabağı düşün; "Ich esse/trinke …" diye 5 şey söyle (doğru artikellerle).',
          modelPhrases: ['Ich esse ein Ei und Brot. = Bir yumurta ve ekmek yerim.', 'Ich trinke einen Kaffee. = Bir kahve içerim.', 'Ich esse kein Fleisch. = Et yemem.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bir kahve istiyorum', back: 'Ich möchte einen Kaffee.' },
            { front: 'Bir su alayım', back: 'Ich nehme ein Wasser.' },
            { front: 'Et yemiyorum', back: 'Ich esse kein Fleisch.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya yiyecek adları',
          bodyMd:
            '**Erdäpfel** (patates), **Paradeiser** (domates), **Marille** (kayısı), **Topfen** (lor), **Semmel** (sandviç ekmeği), **Palatschinke** (krep). Markette/menüde bunları görürsün.',
        },
        {
          type: 'task',
          instruction: '"Mein Frühstück" — kahvaltıda yiyip içtiklerini 4 cümleyle yaz (doğru Akkusativ).',
        },
      ],
    },
    {
      id: 'm05-l2',
      order: 2,
      title: 'Restoranda Sipariş ve Hesap',
      canDo: 'Garsonla konuşabilir, sipariş verebilir, hesabı isteyip ödeyebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Restoran',
          items: [
            { de: 'die Speisekarte', tr: 'menü', pron: 'iştpayze-karte', article: 'die' },
            { de: 'die Rechnung', tr: 'hesap', pron: 'rehnung', article: 'die' },
            { de: 'bestellen', tr: 'sipariş etmek', pron: 'beştelın' },
            { de: 'bezahlen / zahlen', tr: 'ödemek', pron: 'betsaalın' },
            { de: 'der Kellner / die Kellnerin', tr: 'garson', pron: 'kelna(in)' },
            { de: 'die Vorspeise / Hauptspeise / Nachspeise', tr: 'başlangıç / ana / tatlı', pron: 'for-/haupt-/nah-şpayze' },
            { de: 'das Trinkgeld', tr: 'bahşiş', pron: 'trink-gelt', article: 'das' },
            { de: 'Sonst noch etwas?', tr: 'başka bir şey?', pron: 'zonst noh etvas' },
            { de: 'Getrennt oder zusammen?', tr: 'ayrı mı birlikte mi?', pron: 'getrent oda tsuzamın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Sipariş kalıpları',
          explanationMd:
            'İstek: *Ich **möchte** bitte einen Salat.* / *Ich **nehme** die Suppe.* Tercih: *Ich esse **keinen** Fisch.* / *Ich trinke **gern** Wasser.* Hesap: *Die Rechnung, bitte!* / *Ich möchte **bezahlen**.* Bahşiş: *Stimmt so.* (üstü kalsın).',
          examples: [
            { de: 'Ich möchte eine Suppe und einen Salat, bitte.', tr: 'Bir çorba ve bir salata istiyorum, lütfen.' },
            { de: 'Die Rechnung, bitte! Stimmt so.', tr: 'Hesap, lütfen! Üstü kalsın.' },
          ],
          pitfalls: [
            'Kibar olmak için möchten kullan ("Ich will" biraz sert).',
            'Getrennt (ayrı) / Zusammen (birlikte).',
            '"Stimmt so" = üstü kalsın.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Restoranda',
          register: 'formell',
          lines: [
            { speaker: 'Garson', de: 'Guten Tag! Was möchten Sie bestellen?', tr: 'İyi günler! Ne sipariş etmek istersiniz?' },
            { speaker: 'Sen', de: 'Ich möchte eine Suppe und einen Salat, bitte.', tr: 'Bir çorba ve bir salata istiyorum, lütfen.' },
            { speaker: 'Garson', de: 'Und zu trinken?', tr: 'İçecek olarak?' },
            { speaker: 'Sen', de: 'Ein Wasser, bitte.', tr: 'Bir su, lütfen.' },
            { speaker: 'Garson', de: 'Gern. Sonst noch etwas?', tr: 'Memnuniyetle. Başka bir şey?' },
            { speaker: 'Sen', de: 'Nein, danke. Die Rechnung, bitte!', tr: 'Hayır, teşekkürler. Hesap, lütfen!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben geht ins Café. Sie bestellt einen Melange und ein Stück Kuchen. Der Kuchen ist sehr lecker. Sie bezahlt 6 Euro und sagt: „Stimmt so."',
          textTr: 'Gülben kafeye gider. Bir Melange ve bir dilim kek söyler. Kek çok lezzetli. 6 euro öder ve "Üstü kalsın" der.',
          questions: [
            { q: 'Was bestellt Gülben?', a: 'einen Melange und Kuchen.' },
            { q: 'Wie viel bezahlt sie?', a: '6 Euro.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir çorba istiyorum, lütfen."', answer: 'Ich möchte eine Suppe, bitte', alts: ['Ich moechte eine Suppe bitte', 'Ich möchte eine Suppe bitte'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Hesap, lütfen!"', answer: 'Die Rechnung, bitte', alts: ['Die Rechnung bitte'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Balık yemiyorum."', answer: 'Ich esse keinen Fisch' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Üstü kalsın."', answer: 'Stimmt so' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Garson sorusu: "Başka bir şey?"', answer: 'Sonst noch etwas', alts: ['Sonst noch etwas?'] },
            {
              kind: 'dialogue-complete',
              promptMd: 'Hesabı iste:',
              lines: [
                { speaker: 'Garson', de: 'Sonst noch etwas?', tr: 'Başka bir şey?' },
                { blank: true, answer: 'Die Rechnung, bitte', tr: 'Hesap, lütfen.', alts: ['Die Rechnung bitte', 'Ich möchte bezahlen'] },
              ],
            },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Speisekarte', right: 'menü' }, { left: 'die Rechnung', right: 'hesap' }, { left: 'das Trinkgeld', right: 'bahşiş' }, { left: 'bestellen', right: 'sipariş etmek' }, { left: 'bezahlen', right: 'ödemek' }] },
            { kind: 'order', promptMd: '„Ne sipariş etmek istersiniz?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'möchten', 'Sie', 'bestellen?'], answer: 'Was möchten Sie bestellen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Ne yapıyor?', audioText: 'Zusammen, bitte. Und das ist Trinkgeld.', options: ['Ayrı ayrı ödüyor', 'Birlikte ödüyor ve bahşiş bırakıyor', 'Menüyü istiyor'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Ich möchte eine Suppe als Vorspeise und dann Fisch.', statement: 'Die Person isst zuerst die Suppe.', answer: true, explanation: 'Vorspeise = başlangıç, önce çorba → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Garson + müşteri rolünü tek başına oynayarak 6 satırlık bir sipariş diyaloğu söyle.',
          modelPhrases: ['Was möchten Sie bestellen? = Ne sipariş etmek istersiniz?', 'Ich möchte eine Suppe, bitte. = Bir çorba istiyorum, lütfen.', 'Die Rechnung, bitte! Stimmt so. = Hesap, lütfen! Üstü kalsın.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Hesap, lütfen', back: 'Die Rechnung, bitte' },
            { front: 'Üstü kalsın', back: 'Stimmt so' },
            { front: 'Başka bir şey?', back: 'Sonst noch etwas?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Viyana kahve kültürü',
          bodyMd:
            '**Melange** (sütlü), **Verlängerter** (uzun), **Brauner** (az sütlü), **Einspänner** (kremalı). Bahşiş âdettir; toplamı yukarı yuvarlar, garsona **doğrudan** ödeyip "Stimmt so" dersin.',
        },
        {
          type: 'task',
          instruction: 'Bir Viyana kafesinde geçen 8 satırlık bir sipariş diyaloğu yaz (Melange + Kuchen + hesap + "Stimmt so").',
        },
      ],
    },
    {
      id: 'm05-l3',
      order: 3,
      title: 'Beğeni ve Öğünler',
      canDo: 'Bir şeyi sevip sevmediğimi, lezzetli bulup bulmadığımı söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Beğeni & öğünler',
          items: [
            { de: 'das Frühstück', tr: 'kahvaltı', pron: 'frü-iştük', article: 'das' },
            { de: 'das Mittagessen', tr: 'öğle yemeği', pron: 'mittak-esın', article: 'das' },
            { de: 'das Abendessen', tr: 'akşam yemeği', pron: 'abınt-esın', article: 'das' },
            { de: 'lecker', tr: 'lezzetli', pron: 'leka' },
            { de: 'schmecken', tr: 'tat vermek', pron: 'şmekın' },
            { de: 'süß / salzig / scharf', tr: 'tatlı / tuzlu / acı', pron: 'züs / zaltsih / şarf' },
            { de: 'Hunger haben', tr: 'acıkmak', pron: 'hunga haabın' },
            { de: 'Durst haben', tr: 'susamak', pron: 'durst haabın' },
            { de: 'satt', tr: 'tok', pron: 'zat' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Beğeni kalıpları',
          explanationMd:
            '*Ich mag Käse.* (mögen + Akkusativ) · *Ich esse gern Fisch.* / *Ich esse nicht gern Fleisch.* · *Der Kuchen **schmeckt** gut.* / *Schmeckt es dir?* → *Ja, sehr lecker!* Acıkma/susama: *Ich **habe Hunger**. / Ich **habe Durst**.*',
          examples: [
            { de: 'Ich mag Schokolade sehr.', tr: 'Çikolatayı çok severim.' },
            { de: 'Ich habe Hunger.', tr: 'Acıktım.' },
          ],
          pitfalls: [
            'Hunger/Durst için haben kullanılır: "Ich habe Hunger" ("ich bin Hunger" YANLIŞ).',
            'schmecken tat için; Es schmeckt (mir) = (bana) güzel.',
            'gern fiille (esse gern), lecker sıfattır (ist lecker).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Sofrada',
          register: 'informell',
          lines: [
            { speaker: 'Wiebke', de: 'Schmeckt es dir?', tr: 'Beğendin mi?' },
            { speaker: 'Rupert', de: 'Ja, sehr lecker! Magst du auch die Suppe?', tr: 'Evet, çok lezzetli! Çorbayı da sever misin?' },
            { speaker: 'Wiebke', de: 'Ja, aber sie ist ein bisschen salzig.', tr: 'Evet, ama biraz tuzlu.' },
            { speaker: 'Rupert', de: 'Ich habe noch Hunger.', tr: 'Hâlâ açım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben mag Schokolade sehr. Sie isst gern süß. Aber sie isst nicht gern scharf. Heute hat sie keinen Hunger, nur Durst.',
          textTr: 'Gülben çikolatayı çok sever. Tatlı yemeyi sever. Ama acılı yemeyi sevmez. Bugün acıkmamış, sadece susamış.',
          questions: [
            { q: 'Isst Gülben gern scharf?', a: 'Nein.' },
            { q: 'Was hat sie heute?', a: 'Durst (keinen Hunger).' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Peyniri severim."', answer: 'Ich mag Käse', alts: ['Ich mag Kaese'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Acıktım."', answer: 'Ich habe Hunger' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Susadım."', answer: 'Ich habe Durst' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kek güzel (tat)."', answer: 'Der Kuchen schmeckt gut' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Beğendin mi?"', answer: 'Schmeckt es dir', alts: ['Schmeckt es dir?'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich bin Hunger.', answer: 'Ich habe Hunger' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'lecker', right: 'lezzetli' }, { left: 'salzig', right: 'tuzlu' }, { left: 'scharf', right: 'acı' }, { left: 'satt', right: 'tok' }, { left: 'das Frühstück', right: 'kahvaltı' }] },
            { kind: 'order', promptMd: '„Çorbayı beğendin mi?“ — kelimeleri doğru sıraya diz.', words: ['Schmeckt', 'dir', 'die', 'Suppe?'], answer: 'Schmeckt dir die Suppe?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Çorba nasıl?', audioText: 'Die Suppe ist sehr scharf, aber lecker.', options: ['Tuzlu ve soğuk', 'Tatlı ama lezzetsiz', 'Acı ama lezzetli'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Ich habe Durst. Ich möchte ein Wasser.', statement: 'Die Person hat Hunger.', answer: false, explanation: 'Durst = susuzluk, Hunger = açlık → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sevdiğin/sevmediğin 3 yiyeceği "Ich esse gern/nicht gern …" ile söyle.',
          modelPhrases: ['Ich esse gern Fisch. = Balık yemeyi severim.', 'Ich esse nicht gern scharf. = Acı yemeyi sevmem.', 'Schokolade schmeckt mir sehr. = Çikolatayı çok severim.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Acıktım', back: 'Ich habe Hunger' },
            { front: 'Çok lezzetli', back: 'sehr lecker' },
            { front: 'Beğendin mi?', back: 'Schmeckt es dir?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Mahlzeit & tatlılar',
          bodyMd:
            'Sofrada **"Mahlzeit!"** veya **"Guten Appetit!"** (afiyet olsun) denir. Avusturya tatlıları: **Sachertorte, Apfelstrudel, Kaiserschmarrn** — menüde görürsün.',
        },
        {
          type: 'task',
          instruction: 'Sevdiğin bir yemeği anlatan 3 cümle yaz (ad + neden seversin + "schmeckt gut").',
        },
      ],
    },
  ],
  test: {
    id: 'm05-test',
    title: 'Modül 5 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Akkusativ: Ich möchte ___ Kaffee, ___ Suppe, ___ Wasser.', blanks: [{ answer: 'einen' }, { answer: 'eine' }, { answer: 'ein' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Hesap, lütfen!"', answer: 'Die Rechnung, bitte', alts: ['Die Rechnung bitte'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Üstü kalsın."', answer: 'Stimmt so' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Et yemiyorum."', answer: 'Ich esse kein Fleisch' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Acıktım."', answer: 'Ich habe Hunger' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Beğendin mi?"', answer: 'Schmeckt es dir', alts: ['Schmeckt es dir?'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich nehme ein Apfel.', answer: 'Ich nehme einen Apfel' },
      { kind: 'match', pairs: [
        { left: 'Erdäpfel', right: 'Kartoffeln' },
        { left: 'Paradeiser', right: 'Tomaten' },
        { left: 'Semmel', right: 'Brötchen' },
        { left: 'Marille', right: 'Aprikose' },
      ] },
      { kind: 'mc', promptMd: '🎧 Dinle: Nasıl ödüyorlar?', audioText: 'Getrennt, bitte. Ich zahle den Salat.', options: ['Birlikte', 'Ayrı ayrı', 'Hiç ödemiyorlar'], correctIndex: 1 },
      { kind: 'tf', textDe: 'Zum Frühstück esse ich ein Ei und Brot mit Butter.', statement: 'Die Person isst zum Frühstück Fisch.', answer: false, explanation: 'Ei und Brot mit Butter = yumurta ve tereyağlı ekmek → falsch.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Saft', right: 'meyve suyu' }, { left: 'die Butter', right: 'tereyağı' }, { left: 'lecker', right: 'lezzetli' }, { left: 'der Kellner', right: 'garson' }, { left: 'satt', right: 'tok' }] },
      { kind: 'order', promptMd: '„Ne yemek istersin?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'möchtest', 'du', 'essen?'], answer: 'Was möchtest du essen?' },
    ],
  },
};
