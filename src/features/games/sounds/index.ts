// Sound library: every game's sound set with TR/DE/EN labels (used by the hub's sound board).
import type { UiLang } from '@/i18n';
import type { GameId } from '../catalog';
import * as common from './common';
import * as gr from '../gluecksrad/sounds';
import * as gm from './galgenmaennchen';
import * as ws from './wortsuche';
import * as kr from './kreuzwortraetsel';
import * as mi from './millionaer';
import * as st from './sprachstadt';
import * as wj from './wortjaeger';

type L = Record<UiLang, string>;
export interface SoundEntry {
  id: string;
  label: L;
  /** Plays the sound; loops return a stop function. */
  play: () => void | (() => void);
}
export type SoundGroupId = 'common' | GameId;

const s = (id: string, tr: string, de: string, en: string, play: SoundEntry['play']): SoundEntry => ({ id, label: { tr, de, en }, play });

export const SOUND_LIBRARY: Record<SoundGroupId, SoundEntry[]> = {
  common: [
    s('click', 'Tık', 'Klick', 'Click', common.click),
    s('select', 'Seçim', 'Auswahl', 'Select', common.select),
    s('correct', 'Doğru', 'Richtig', 'Correct', common.correct),
    s('wrong', 'Yanlış', 'Falsch', 'Wrong', common.wrong),
    s('coin', 'Para', 'Münze', 'Coin', common.coin),
    s('sparkle', 'Parıltı', 'Glitzer', 'Sparkle', common.sparkle),
    s('whoosh', 'Vuuş', 'Wusch', 'Whoosh', common.whoosh),
    s('pop', 'Pop', 'Plopp', 'Pop', common.pop),
    s('levelUp', 'Seviye atlama', 'Level-up', 'Level up', common.levelUp),
    s('countdown', 'Geri sayım', 'Countdown', 'Countdown', common.countdownTick),
    s('timeUp', 'Süre bitti', 'Zeit um', 'Time up', common.timeUp),
    s('drumroll', 'Davul', 'Trommelwirbel', 'Drum roll', () => common.drumroll()),
    s('fanfare', 'Fanfar', 'Fanfare', 'Fanfare', common.fanfare),
    s('applause', 'Alkış', 'Applaus', 'Applause', () => common.applause()),
    s('newRecord', 'Yeni rekor', 'Neuer Rekord', 'New record', common.newRecord),
    s('gameOver', 'Oyun bitti', 'Spiel vorbei', 'Game over', common.gameOver),
  ],
  gluecksrad: [
    s('spin', 'Çark dönüşü', 'Raddrehung', 'Wheel spin', () => gr.playSpin(0, 1800, 4.2)),
    s('land', 'Puanda durma', 'Punktefeld', 'Points landing', () => gr.playLandPoints(800)),
    s('letter', 'Harf açılması', 'Buchstabe aufgedeckt', 'Letter revealed', () => gr.playLetterHit(3)),
    s('miss', 'Harf yok', 'Kein Buchstabe', 'No letter', gr.playMiss),
    s('bankrupt', 'İflas', 'Bankrott', 'Bankrupt', gr.playBankrupt),
    s('loseTurn', 'Pas', 'Aussetzen', 'Lose a turn', gr.playLoseTurn),
    s('joker', 'Joker', 'Joker', 'Joker', gr.playJoker),
    s('jokerUsed', 'Joker kullanıldı', 'Joker eingesetzt', 'Joker used', gr.playJokerUsed),
    s('vowel', 'Ünlü satın alma', 'Vokal kaufen', 'Buy a vowel', gr.playCoin),
    s('hint', 'İpucu', 'Hinweis', 'Hint', gr.playHint),
    s('wrongSolve', 'Yanlış çözüm', 'Falsche Lösung', 'Wrong solution', gr.playWrongSolve),
    s('win', 'Tur kazanıldı', 'Runde gewonnen', 'Round won', gr.playWin),
    s('lose', 'Tur kaybedildi', 'Runde verloren', 'Round lost', gr.playLose),
    s('bonus', 'Bonus', 'Bonus', 'Bonus', gr.playBonus),
    s('newRound', 'Yeni tur', 'Neue Runde', 'New round', gr.playNewRound),
  ],
  galgenmaennchen: [
    s('chalk', 'Tebeşir çizgisi', 'Kreidestrich', 'Chalk stroke', gm.chalkStroke),
    s('write', 'Harf yazma', 'Buchstabe schreiben', 'Letter written', gm.letterWrite),
    s('wrong', 'Yanlış harf', 'Falscher Buchstabe', 'Wrong letter', gm.wrongLetter),
    s('hint', 'İpucu kartı', 'Hinweiskarte', 'Hint card', gm.hintFlip),
    s('article', 'Artikel damgası', 'Artikel-Stempel', 'Article stamp', gm.articleStamp),
    s('saved', 'Kurtarıldı', 'Gerettet', 'Saved', gm.saved),
    s('lost', 'Kaybedildi', 'Verloren', 'Lost', gm.lost),
  ],
  wortsuche: [
    s('select', 'Harf seçme', 'Buchstabe wählen', 'Letter select', () => [0, 1, 2, 3, 4].forEach((n) => setTimeout(() => ws.letterSelect(n), n * 90))),
    s('found', 'Kelime bulundu', 'Wort gefunden', 'Word found', ws.wordFound),
    s('invalid', 'Geçersiz', 'Ungültig', 'Invalid', ws.invalid),
    s('tick', 'Süre tıkı', 'Zeit-Tick', 'Timer tick', () => ws.timerTick(true)),
    s('allFound', 'Hepsi bulundu', 'Alle gefunden', 'All found', ws.allFound),
  ],
  kreuzwortraetsel: [
    s('type', 'Daktilo tuşu', 'Schreibmaschinentaste', 'Typewriter key', () => [0, 1, 2, 3].forEach((n) => setTimeout(kr.typeKey, n * 110))),
    s('word', 'Kelime tamam', 'Wort fertig', 'Word complete', kr.wordComplete),
    s('return', 'Satır başı', 'Wagenrücklauf', 'Carriage return', kr.carriageReturn),
    s('wrong', 'Yanlış kare', 'Falsches Feld', 'Wrong cell', kr.wrongCell),
    s('reveal', 'Harf göster', 'Buchstabe zeigen', 'Reveal letter', kr.revealLetter),
    s('solved', 'Bulmaca çözüldü', 'Rätsel gelöst', 'Puzzle solved', kr.puzzleSolved),
  ],
  millionaer: [
    s('question', 'Yeni soru', 'Neue Frage', 'New question', mi.questionIntro),
    s('thinking', 'Düşünme müziği', 'Denkmusik', 'Thinking music', mi.thinking),
    s('lockIn', 'Cevap kilitlendi', 'Antwort eingeloggt', 'Answer locked', mi.lockIn),
    s('correct', 'Doğru cevap', 'Richtige Antwort', 'Correct answer', mi.correctAnswer),
    s('wrong', 'Yanlış cevap', 'Falsche Antwort', 'Wrong answer', mi.wrongAnswer),
    s('5050', '50:50 joker', '50:50-Joker', '50:50 lifeline', mi.lifeline5050),
    s('phone', 'Telefon jokeri', 'Telefonjoker', 'Phone a friend', mi.lifelinePhone),
    s('audience', 'Seyirci jokeri', 'Publikumsjoker', 'Ask the audience', mi.lifelineAudience),
    s('milestone', 'Baraj', 'Sicherheitsstufe', 'Milestone', mi.milestone),
    s('walkAway', 'Çekilme', 'Aussteigen', 'Walk away', mi.walkAway),
    s('topPrize', 'Büyük ödül', 'Hauptgewinn', 'Top prize', mi.topPrize),
  ],
  sprachstadt: [
    s('door', 'Dükkan zili', 'Ladenglocke', 'Shop bell', st.doorBell),
    s('steps', 'Ayak sesleri', 'Schritte', 'Footsteps', () => st.footsteps()),
    s('talk', 'Konuşma balonu', 'Sprechblase', 'Speech bubble', () => st.npcBlip()),
    s('cash', 'Kasa', 'Kasse', 'Cash register', st.cashRegister),
    s('pin', 'Harita iğnesi', 'Kartennadel', 'Map pin', st.mapPin),
    s('quest', 'Görev tamam', 'Aufgabe erledigt', 'Quest complete', st.questComplete),
    s('ambience', 'Şehir sesi', 'Stadtgeräusche', 'City ambience', st.cityAmbience),
  ],
  wortjaeger: [
    s('spawn', 'Kelime düşüyor', 'Wort fällt', 'Word spawns', wj.spawn),
    s('catch', 'Yakalama', 'Fangen', 'Catch', wj.catchWord),
    s('combo', 'Kombo', 'Combo', 'Combo', () => wj.combo(5)),
    s('miss', 'Iskalama', 'Daneben', 'Miss', wj.miss),
    s('life', 'Can kaybı', 'Leben verloren', 'Life lost', wj.loseLife),
    s('powerUp', 'Güçlendirme', 'Power-up', 'Power-up', wj.powerUp),
    s('levelUp', 'Seviye atlama', 'Level-up', 'Level up', wj.levelUp),
    s('gameOver', 'Oyun bitti', 'Game over', 'Game over', wj.gameOver),
  ],
};
