// Estate Wars — structured texts for the game log, debt reasons and rule/server errors.
// The engine stores a key + parameters next to the Turkish text, so every reader sees them in their own language.
// Turkish templates live here (the engine renders `text` from them); other languages translate the same keys in i18n.
import type { TradeSide } from './types.js';

export type MsgParam = string | number | Msg | TradeSide;
export interface Msg {
  k: MsgKey;
  p?: Record<string, MsgParam>;
}

export const MSG_TR = {
  // ——— log ———
  'ev.created': '{name} masayı kurdu. Hadi bakalım! 🎲',
  'ev.joined': '{name} de masada! Başlasın kapışma. 🤝',
  'ev.seats': 'Ev sahibi masa koltuklarını düzenledi.',
  'ev.paid': '{name} {to:dat} {amount} ödedi ({why}).',
  'ev.paidBank': '{name} bankaya {amount} ödedi ({why}).',
  'ev.cantPay': '{name} {amount} borcu ödeyemiyor: bina sat, ipotek et ya da takas yap.',
  'ev.jail': '{name} hapse girdi! 🚓',
  'ev.passGo': '{name} Başlangıç’tan geçti ve {amount} aldı.',
  'ev.move': '{name}, {tile} durağına ulaştı! 📍',
  'ev.moveTo': '{name}, {tile} noktasında! 📍',
  'ev.noRent': '{tile} ipotekli — kira yok.',
  'ev.rentDice': '{name} kira için zar attı: {d1} + {d2}.',
  'ev.card': '{name} {deck} kartı çekti: “{card}” — {cardText}',
  'ev.bankMoney': '{name} bankadan {amount} aldı.',
  'ev.back': '{name} biraz geri gitti. Durak: {tile}!',
  'ev.bankrupt': '{name} iflas etti ({why}).',
  'ev.win': '{name} oyunu kazandı! Tebrikler! 🏆',
  'ev.turn': 'Sıra {name:loc}! 🎲',
  'ev.trade': '{a} ile {b} takas yaptı: {give} ⇄ {get}.',
  'ev.interest': '{name} devralınan ipotekler için {amount} faiz ödedi.',
  'ev.buildHouse': '{name} {tile} üzerine {n}. evi kurdu ({price}).',
  'ev.buildHotel': '{name} {tile} üzerine otel kurdu ({price}).',
  'ev.ready': '{name} hazır.',
  'ev.notReady': '{name} hazır değil.',
  'ev.startDice': '{name} başlangıç zarı: {d1} + {d2}.',
  'ev.tie': 'Beraberlik — zarlar yeniden atılıyor.',
  'ev.started': 'Oyun başladı! İlk zar {name:loc}! 🎲',
  'ev.roll': '{name} zarları bıraktı: {d1} + {d2}',
  'ev.rollDouble': '{name} zarları bıraktı: {d1} + {d2} · Çift geldi! 🎉',
  'ev.jailDouble': '{name} çift atarak hapisten çıktı.',
  'ev.jailThird': '{name} üçüncü denemede de çift atamadı; {fine} ödeyip çıkmalı.',
  'ev.jailStay': '{name} çift atamadı, hapiste kalıyor ({n}/3).',
  'ev.jailFine': '{name} {fine} ödeyip hapisten çıktı.',
  'ev.jailCard': '{name} hapisten çıkış kartını kullandı.',
  'ev.buy': '{name}, {tile} tapusunu kaptı! {price} ödendi. 🏠',
  'ev.auction': '{tile} açık artırmaya çıktı.',
  'ev.bid': '{name} masaya {amount} koydu! Kim artırır? 🔨',
  'ev.pass': '{name} bu tur pas geçti. 👀',
  'ev.lastHouse': 'Bankada son ev: açık artırma başladı.',
  'ev.lastHotel': 'Bankada son otel: açık artırma başladı.',
  'ev.sell': '{name} {tile} üzerindeki bir binayı {amount} karşılığında bankaya sattı.',
  'ev.sellGroup': '{name} bir renk grubundaki tüm binaları {amount} karşılığında sattı.',
  'ev.mortgage': '{name} {tile} mülkünü {amount} karşılığında ipotek etti.',
  'ev.unmortgage': '{name} {tile} ipoteğini {amount} ödeyerek kaldırdı.',
  'ev.unmortgageTaken': '{name} devraldığı {tile} ipoteğini {amount} ödeyerek kaldırdı.',
  'ev.keepMortgage': '{name} {tile} mülkünü ipotekli tutmayı seçti.',
  'ev.resign': '{name} oyundan çekildi. Güzel maçtı! 🤝',
  'ev.offer': '{name} takas teklifi gönderdi: {give} ⇄ {get}.',
  'ev.counter': '{name} karşı teklif gönderdi: {give} ⇄ {get}.',
  'ev.reject': '{name} takas teklifini reddetti.',
  'ev.withdraw': '{name} takas teklifini geri çekti.',
  'ev.noBids': 'Teklif gelmedi; banka elinde tutuyor.',
  'ev.bidderBroke': '{name} teklifini karşılayamıyor; açık artırma iptal.',
  'ev.auctionWon': '{name} açık artırmayı {high} ile kazandı: {tile}.',
  'ev.auctionVoid': 'Bina artık kurulamıyor; açık artırma iptal.',
  'ev.timeUp': '⏱ Süre doldu!',
  'ev.hammer': '⏱ Süre doldu! Tokmak indi: {name}.',
  // ——— debt / bankruptcy reasons ———
  'why.tax': '{tile}',
  'why.rent': '{tile} kirası',
  'why.card': '{card}',
  'why.jailFine': 'hapis cezası',
  'why.resign': 'pes etti',
  /** Older saves: the stored Turkish reason as is. */
  'why.raw': '{text}',
  // ——— trade summary ———
  'side.jailCards': '{n} hapis kartı',
  'side.nothing': 'hiçbir şey',
  // ——— rule errors ———
  'rule.players': '2–4 oyuncu seç.',
  'rule.name': 'Bir isim yaz.',
  'rule.pawn': 'Geçersiz piyon.',
  'rule.started': 'Oyun zaten başladı.',
  'rule.full': 'Masa dolu.',
  'rule.pawnTaken': 'Bu piyon alınmış, başka birini seç.',
  'rule.hostSeats': 'Koltukları yalnızca ev sahibi düzenleyebilir.',
  'rule.seatsLocked': 'Oyun başladıktan sonra koltuklar değişmez.',
  'rule.slots': 'Ev sahibi dahil 2–4 oyuncu seç.',
  'rule.occupied': 'Katılmış insan oyuncu kaldırılamaz veya bot yapılamaz.',
  'rule.slot': 'Geçersiz koltuk.',
  'rule.difficulty': 'Bot zorluğunu seç.',
  'rule.pawnUnique': 'Her oyuncunun piyonu farklı olmalı.',
  'rule.colorUnique': 'Her oyuncunun rengi farklı olmalı.',
  'rule.cashAmount': 'Geçersiz para miktarı.',
  'rule.offer': 'Geçersiz teklif.',
  'rule.offerCash': '{name} teklif edilen parayı karşılayamıyor.',
  'rule.property': 'Geçersiz mülk.',
  'rule.notOwnedAnymore': '{tile} artık {name:dat} ait değil.',
  'rule.groupBuilt': '{tile}: renk grubunda bina varken mülk devredilemez. Önce binaları sat.',
  'rule.jailCardGone': 'Hapis kartı artık oyuncuda değil.',
  'rule.interest': '{name} ipotekli mülklerin %10 faizini ödeyemez.',
  'rule.seat': 'Geçersiz oyuncu.',
  'rule.over': 'Oyun bitti.',
  'rule.notStarted': 'Oyun henüz başlamadı.',
  'rule.bankrupt': 'İflas ettin.',
  'rule.turn': 'Sıra sende değil.',
  'rule.phase': 'Şu anda bu işlem yapılamaz.',
  'rule.inPlay': 'Oyun başladı.',
  'rule.hostStart': 'Oyunu yalnızca ev sahibi başlatabilir.',
  'rule.waitHumans': 'İnsan oyuncuların katılması bekleniyor.',
  'rule.allReady': 'Tüm insan oyuncular hazır olmalı.',
  'rule.choiceFirst': 'Önce devraldığın ipotekli mülkler için karar ver.',
  'rule.noRoll': 'Şu anda zar atamazsın.',
  'rule.noFine': 'Şu anda hapis cezası ödenemez.',
  'rule.cash': 'Yeterli paran yok.',
  'rule.noCardNow': 'Şu anda kart kullanılamaz.',
  'rule.noJailCard': 'Hapisten çıkış kartın yok.',
  'rule.nothingToBuy': 'Satın alınacak mülk yok.',
  'rule.buyCash': 'Yeterli paran yok. İpotek ederek nakit bulabilir ya da açık artırmaya bırakabilirsin.',
  'rule.noAuction': 'Açık artırma yok.',
  'rule.passed': 'Açık artırmadan çekildin.',
  'rule.minBid': 'En az {min} teklif etmelisin.',
  'rule.bidCash': 'Teklif nakdini aşıyor.',
  'rule.target': 'Binanın kurulacağı geçerli bir arsa seç.',
  'rule.alreadyPassed': 'Zaten çekildin.',
  'rule.highBidder': 'En yüksek teklif sende; çekilemezsin.',
  'rule.group': 'Geçersiz grup.',
  'rule.groupNotYours': 'Bu grup senin değil.',
  'rule.groupEmpty': 'Bu grupta bina yok.',
  'rule.noChoice': 'Bekleyen bir ipotek kararı yok.',
  'rule.unmortgageCash': 'İpoteği kaldırmak için yeterli paran yok.',
  'rule.reserveBid': 'Açık artırmadaki teklifin için bu parayı ayırman gerekiyor.',
  'rule.noDebt': 'Ödenecek borcun yok.',
  'rule.debtCash': 'Borcu ödemek için {need} daha gerekiyor.',
  'rule.noDebtBankrupt': 'Borç yokken iflas ilan edilemez. Oyundan çekilmek için “Pes et”i kullan.',
  'rule.canPay': 'Borcu ödeyebilirsin: bina sat veya mülk ipotek et.',
  'rule.pending': 'Önce bekleyen işlemi tamamla.',
  'rule.rollAgain': 'Çift attın — tekrar zar atmalısın.',
  'rule.partner': 'Geçersiz takas ortağı.',
  'rule.emptyOffer': 'Boş teklif gönderilemez.',
  'rule.answerFirst': 'Önce bekleyen teklifi yanıtla.',
  'rule.stale': 'Teklif değişti; güncel teklifi incele.',
  'rule.notYourOffer': 'Bu teklifi sen kabul edemezsin.',
  'rule.tradeLater': 'Takas, açık artırma veya satın alma kararı bitince tamamlanabilir.',
  'rule.noOffer': 'Reddedilecek teklif yok.',
  'rule.noOwnOffer': 'Geri çekilecek teklif yok.',
  'rule.unknown': 'Bilinmeyen işlem.',
  'rule.unexpected': 'Beklenmeyen bir hata oluştu.',
  // checks (buildings / mortgages)
  'rule.noBuildHere': 'Bu alana bina yapılamaz.',
  'rule.notYourLot': 'Bu arsa senin değil.',
  'rule.needGroup': 'Önce renk grubunun tamamına sahip olmalısın.',
  'rule.groupMortgaged': 'Grupta ipotekli arsa varken inşaat yapılamaz.',
  'rule.hasHotel': 'Bu arsada zaten otel var.',
  'rule.evenBuild': 'Dengeli inşaat: önce gruptaki diğer arsalara ev yap.',
  'rule.noHouses': 'Bankada ev kalmadı.',
  'rule.noHotels': 'Bankada otel kalmadı.',
  'rule.noBuildingsHere': 'Bu alanda bina yok.',
  'rule.noBuildingsLot': 'Bu arsada bina yok.',
  'rule.evenSell': 'Dengeli satış: önce en çok binası olan arsadan sat.',
  'rule.hotelBreak': 'Bankada oteli eve çevirecek 4 ev yok. Gruptaki tüm binaları birlikte satabilirsin.',
  'rule.noMortgageHere': 'Bu alan ipotek edilemez.',
  'rule.notYourProperty': 'Bu mülk senin değil.',
  'rule.alreadyMortgaged': 'Zaten ipotekli.',
  'rule.sellFirst': 'Önce bu renk grubundaki binaları satmalısın.',
  'rule.notMortgageable': 'Bu alan ipotekli olamaz.',
  'rule.notMortgaged': 'Bu mülk ipotekli değil.',
  // ——— server ———
  'srv.badRequest': 'Geçersiz istek.',
  'srv.noRoom': 'Oda bulunamadı.',
  'srv.noAccess': 'Bu odaya erişimin yok.',
  'srv.badInvite': 'Davet bağlantısı geçersiz.',
  'srv.inviteUsed': 'Bu davet kullanılmış ya da geçersiz. Ev sahibinden yeni bağlantı iste.',
  'srv.inviteFull': 'Bu davet kullanılmış ya da masa dolu.',
  'srv.busy': 'Masa şu an meşgul, tekrar dene.',
  'srv.veryBusy': 'Masa şu an çok meşgul, tekrar dene.',
  'srv.badCommand': 'Geçersiz komut.',
  'srv.stale': 'Oyun durumu güncellendi; ekranın yenilendi.',
  'srv.hammer': 'Süre doldu; tokmak indi.',
  'srv.hostInvite': 'Yeni davet bağlantısını yalnızca masayı kuran oluşturabilir.',
  'srv.fullOrStarted': 'Masa dolu ya da oyun başladı.',
  'srv.badReaction': 'Geçersiz tepki.',
  'srv.tooLarge': 'İstek çok büyük.',
  'srv.notConfigured': 'Oyun sunucusu henüz yapılandırılmadı.',
  'srv.rateLimit': 'Çok fazla deneme. Bir dakika sonra tekrar dene.',
  'srv.unreachable': 'Sunucuya ulaşılamadı, tekrar dene.',
} as const satisfies Record<string, string>;

export type MsgKey = keyof typeof MSG_TR;

export const msg = (k: MsgKey, p?: Record<string, MsgParam>): Msg => (p ? { k, p } : { k });

/** Parameters shown as money; `tile*` are board indexes; `card`/`cardText` card ids; `deck` a deck id. */
const MONEY = new Set(['amount', 'price', 'fine', 'min', 'need', 'high']);

export interface MsgResolvers {
  template(k: MsgKey): string;
  tile(index: number): string;
  money(n: number): string;
  card(id: string): string;
  cardText(id: string): string;
  deck(d: string): string;
  side(s: TradeSide): string;
  /** Name in a grammatical case (Turkish: Furkan'da / Furkan'a); other languages return the name. */
  loc(name: string): string;
  dat(name: string): string;
}

export function isMsg(v: unknown): v is Msg {
  return typeof v === 'object' && v !== null && typeof (v as Msg).k === 'string';
}

export function renderMsg(m: Msg, r: MsgResolvers): string {
  const p = m.p ?? {};
  return r.template(m.k).replace(/\{(\w+)(?::(loc|dat))?\}/g, (whole, key: string, mod?: 'loc' | 'dat') => {
    if (!(key in p)) return whole;
    const v = p[key];
    if (isMsg(v)) return renderMsg(v, r);
    if (typeof v === 'object') return r.side(v);
    if (mod) return r[mod](String(v));
    if (key === 'tile') return r.tile(Number(v));
    if (MONEY.has(key)) return r.money(Number(v));
    if (key === 'card') return r.card(String(v));
    if (key === 'cardText') return r.cardText(String(v));
    if (key === 'deck') return r.deck(String(v));
    return String(v);
  });
}
