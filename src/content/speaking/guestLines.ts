// Lobby Noise dinleme cümleleri: misafirin resepsiyona söyledikleri (du/ihr kültürü).
// Anlama kontrolü için doğru anlam + iki makul çeldirici (TR), İngilizce karşılık.
// Oda/saat bilgileri yalnızca dil örneğidir.
export interface GuestLine {
  id: string;
  de: string;
  /** Doğru anlam (TR). */
  tr: string;
  en: string;
  /** Yanlış ama makul anlamlar (TR). */
  distractors: [string, string];
}

export const GUEST_LINES: GuestLine[] = [
  { id: 'gl-01', de: 'Kannst du mir sagen, wann das Hallenbad heute zumacht?', tr: 'Kapalı havuzun bugün ne zaman kapandığını soruyor.', en: 'Asks when the indoor pool closes today.', distractors: ['Havuzda havlu olup olmadığını soruyor.', 'Havuzun yarın açık olup olmadığını soruyor.'] },
  { id: 'gl-02', de: 'Bei uns im Zimmer funktioniert der Fernseher nicht.', tr: 'Odalarındaki televizyon çalışmıyor.', en: 'The TV in their room isn’t working.', distractors: ['Odada internet çalışmıyor.', 'Televizyonun kumandasını istiyor.'] },
  { id: 'gl-03', de: 'Wir bräuchten morgen um sieben ein Taxi zum Bahnhof.', tr: 'Yarın saat yedide istasyona taksi istiyorlar.', en: 'They need a taxi to the station tomorrow at seven.', distractors: ['Bu akşam yedide taksi istiyorlar.', 'Havalimanına giden otobüsü soruyorlar.'] },
  { id: 'gl-04', de: 'Unser Sohn hat eine Nussallergie, ist das Kuchenbuffet sicher?', tr: 'Oğullarının fındık alerjisi var; pasta büfesinin güvenli olup olmadığını soruyor.', en: 'Their son has a nut allergy; is the cake buffet safe?', distractors: ['Oğulları için doğum günü pastası istiyor.', 'Kızlarının laktoz intoleransı olduğunu söylüyor.'] },
  { id: 'gl-05', de: 'Können wir unsere Koffer bis zum Nachmittag hier lassen?', tr: 'Bavullarını öğleden sonraya kadar burada bırakıp bırakamayacaklarını soruyor.', en: 'Asks if they can leave their suitcases here until the afternoon.', distractors: ['Bavullarının odaya taşınmasını istiyorlar.', 'Kayıp bir bavulu soruyorlar.'] },
  { id: 'gl-06', de: 'Ich glaube, auf der Rechnung ist das Abendessen doppelt.', tr: 'Faturada akşam yemeğinin iki kez yazıldığını düşünüyor.', en: 'Thinks dinner is on the bill twice.', distractors: ['Akşam yemeğinin faturaya eklenmesini istiyor.', 'Kahvaltının dahil olup olmadığını soruyor.'] },
  { id: 'gl-07', de: 'Gibt es noch Plätze im Kinderclub für morgen Vormittag?', tr: 'Yarın sabah için çocuk kulübünde yer olup olmadığını soruyor.', en: 'Asks if there are still places in the kids’ club tomorrow morning.', distractors: ['Çocuk kulübünün bugün kaçta kapandığını soruyor.', 'Yarın öğleden sonra için bebek bakıcısı istiyor.'] },
  { id: 'gl-08', de: 'Die Nachbarn sind seit einer Stunde total laut.', tr: 'Komşular bir saattir çok gürültü yapıyor.', en: 'The neighbours have been really loud for an hour.', distractors: ['Oda bir saattir çok sıcak.', 'Komşularla tanışmak istiyor.'] },
  { id: 'gl-09', de: 'Könnten wir vielleicht eine Nacht länger bleiben?', tr: 'Bir gece daha kalıp kalamayacaklarını soruyor.', en: 'Asks if they could stay one more night.', distractors: ['Bir gün erken ayrılmak istiyorlar.', 'Başka bir odaya geçmek istiyorlar.'] },
  { id: 'gl-10', de: 'Wo kann ich hier in der Nähe Windeln kaufen?', tr: 'Yakınlarda nereden bebek bezi alabileceğini soruyor.', en: 'Asks where they can buy nappies nearby.', distractors: ['Otelde bebek karyolası olup olmadığını soruyor.', 'Eczanenin açılış saatini soruyor.'] },
  { id: 'gl-11', de: 'Das Wasser in der Dusche wird einfach nicht warm.', tr: 'Duştaki su bir türlü ısınmıyor.', en: 'The water in the shower just won’t get warm.', distractors: ['Duşun gideri tıkalı.', 'Banyoda havlu eksik.'] },
  { id: 'gl-12', de: 'Habt ihr einen Föhn, den ich ausleihen kann?', tr: 'Ödünç alabileceği bir saç kurutma makinesi olup olmadığını soruyor.', en: 'Asks if you have a hairdryer they can borrow.', distractors: ['Ütü istiyor.', 'Priz adaptörü istiyor.'] },
  { id: 'gl-13', de: 'Wir kommen heute erst gegen Mitternacht an.', tr: 'Bugün ancak gece yarısına doğru varacaklar.', en: 'They’ll only arrive around midnight today.', distractors: ['Bugün öğlen varacaklar.', 'Yarın gece yarısı ayrılacaklar.'] },
  { id: 'gl-14', de: 'Ist das Frühstück im Preis inbegriffen?', tr: 'Kahvaltının fiyata dahil olup olmadığını soruyor.', en: 'Asks whether breakfast is included in the price.', distractors: ['Kahvaltının saatini soruyor.', 'Odaya kahvaltı istiyor.'] },
  { id: 'gl-15', de: 'Mein Schlüssel funktioniert nicht mehr, ich komme nicht ins Zimmer.', tr: 'Anahtarı artık çalışmıyor, odaya giremiyor.', en: 'Their key no longer works; they can’t get into the room.', distractors: ['Anahtarını kaybetti.', 'İkinci bir anahtar istiyor.'] },
  { id: 'gl-16', de: 'Kann man hier irgendwo in der Nähe Skier ausleihen?', tr: 'Yakınlarda kayak kiralanabilecek bir yer olup olmadığını soruyor.', en: 'Asks if you can rent skis somewhere nearby.', distractors: ['Kayak dersinin fiyatını soruyor.', 'Teleferiğin saatini soruyor.'] },
];
