// Rozet adları ve açıklamaları (Türkçesi src/lib/gamification.ts'te). Sıra: [Deutsch, English, Español], her biri [ad, açıklama].
import type { Achievement } from '@/lib/gamification';
import type { AppLang } from '@/i18n';

type Text = readonly [string, string];
export const BADGES: Record<string, readonly [Text, Text, Text]> = {
  "first-lesson": [["Erster Schritt", "Du hast deine erste Lektion fertig."], ["First step", "You finished your first lesson."], ["Primer paso", "Has terminado tu primera lección."]],
  "lesson-5": [["Guter Start", "Du hast 5 Lektionen fertig."], ["Good start", "You finished 5 lessons."], ["Buen comienzo", "Has terminado 5 lecciones."]],
  "lesson-10": [["Dranbleiber", "Du hast 10 Lektionen fertig."], ["Determined", "You finished 10 lessons."], ["Constancia", "Has terminado 10 lecciones."]],
  "lesson-25": [["Lernprofi", "Du hast 25 Lektionen fertig."], ["Lesson lover", "You finished 25 lessons."], ["Amante de las lecciones", "Has terminado 25 lecciones."]],
  "c1-first": [["C1-Reise", "Du hast deine erste C1-Lektion fertig."], ["C1 traveller", "You finished your first C1 lesson."], ["Viaje al C1", "Has terminado tu primera lección C1."]],
  "c1-lesson-10": [["C1-Profi", "Du hast 10 C1-Lektionen fertig."], ["C1 master", "You finished 10 C1 lessons."], ["Maestro C1", "Has terminado 10 lecciones C1."]],
  "first-module": [["Modul geschafft", "Du hast deinen ersten Modultest bestanden."], ["Module master", "You passed your first module test."], ["Módulo superado", "Has aprobado tu primer test de módulo."]],
  "first-exam": [["Generalprobe", "Du hast deine erste Übungsprüfung gemacht."], ["Dress rehearsal", "You finished your first mock exam."], ["Ensayo general", "Has hecho tu primer examen de prueba."]],
  "perfect-quiz": [["Fehlerfrei! 💯", "Volle Punktzahl in einem Test."], ["Flawless! 💯", "Full marks in a test."], ["¡Sin fallos! 💯", "Puntuación máxima en un test."]],
  "perfect-quiz-5": [["Perfekt", "Volle Punktzahl in 5 Tests."], ["Perfectionist", "Full marks in 5 tests."], ["Perfeccionista", "Puntuación máxima en 5 tests."]],
  "exercises-50": [["Übung macht’s", "Du hast 50 Übungen gemacht."], ["Practice fan", "You did 50 exercises."], ["Práctica", "Has hecho 50 ejercicios."]],
  "exercises-200": [["Übungsprofi", "Du hast 200 Übungen gemacht."], ["Practice pro", "You did 200 exercises."], ["Gran práctica", "Has hecho 200 ejercicios."]],
  "accuracy-90": [["Scharfer Blick", "Über 90 % richtig."], ["Sharp mind", "Over 90% correct."], ["Buen ojo", "Más del 90 % correcto."]],
  "accuracy-95": [["Köpfchen", "Über 95 % richtig (ab 20 Übungen)."], ["Brilliant", "Over 95% correct (20+ exercises)."], ["Brillante", "Más del 95 % correcto (desde 20 ejercicios)."]],
  "word-first": [["Erstes Wort", "Du hast dein erstes Wort gespeichert."], ["First word", "You saved your first word."], ["Primera palabra", "Has guardado tu primera palabra."]],
  "word-10": [["Wortsammler", "Du hast 10 Wörter gespeichert."], ["Word collector", "You saved 10 words."], ["Coleccionista", "Has guardado 10 palabras."]],
  "word-50": [["Wortjäger", "Du hast 50 Wörter gespeichert."], ["Word hunter", "You saved 50 words."], ["Cazapalabras", "Has guardado 50 palabras."]],
  "word-100": [["100 Wörter", "Du hast 100 Wörter gelernt."], ["100 words", "You learned 100 words."], ["100 palabras", "Has aprendido 100 palabras."]],
  "word-250": [["Großer Wortschatz", "Du hast 250 Wörter gelernt."], ["Rich vocabulary", "You learned 250 words."], ["Gran vocabulario", "Has aprendido 250 palabras."]],
  "word-500": [["Wort-Champion", "Du hast 500 Wörter gelernt."], ["Word champion", "You learned 500 words."], ["Campeón de palabras", "Has aprendido 500 palabras."]],
  "streak-3": [["3 Tage dabei", "3 Tage hintereinander gelernt."], ["3 days on fire", "Studied 3 days in a row."], ["3 días seguidos", "Has estudiado 3 días seguidos."]],
  "streak-7": [["Eine Woche dabei", "7 Tage hintereinander gelernt."], ["A week on fire", "Studied 7 days in a row."], ["Una semana seguida", "Has estudiado 7 días seguidos."]],
  "streak-14": [["Zwei Wochen dabei", "14 Tage hintereinander gelernt."], ["Two dedicated weeks", "Studied 14 days in a row."], ["Dos semanas seguidas", "Has estudiado 14 días seguidos."]],
  "streak-30": [["Marathon", "30 Tage hintereinander gelernt."], ["Marathon", "Studied 30 days in a row."], ["Maratón", "Has estudiado 30 días seguidos."]],
  "active-7": [["Regelmäßig dabei", "An 7 Tagen gelernt."], ["Regular learner", "Studied on 7 different days."], ["Estudio regular", "Has estudiado 7 días distintos."]],
  "active-30": [["Einen Monat dabei", "An 30 Tagen gelernt."], ["Monthly learner", "Studied on 30 different days."], ["Un mes de estudio", "Has estudiado 30 días distintos."]],
  "xp-500": [["Im Aufstieg", "500 XP gesammelt."], ["On the rise", "Collected 500 XP."], ["En ascenso", "Has reunido 500 XP."]],
  "xp-1000": [["Tausender-Club", "1000 XP gesammelt."], ["1,000 XP club", "Collected 1,000 XP."], ["Club de los mil", "Has reunido 1000 XP."]],
  "xp-2000": [["XP-Jäger", "2000 XP gesammelt."], ["XP hunter", "Collected 2,000 XP."], ["Cazador de XP", "Has reunido 2000 XP."]],
  "xp-5000": [["XP-Legende", "5000 XP gesammelt."], ["XP legend", "Collected 5,000 XP."], ["Leyenda XP", "Has reunido 5000 XP."]],
  "xp-10000": [["Deutsch-Reise", "10.000 XP – meisterhaft!"], ["German traveller", "10,000 XP – a true master!"], ["Viajero del alemán", "10.000 XP: ¡nivel maestro!"]],
  "song-first": [["Erstes Lied 🎵", "Du hast dein erstes Lied fertig."], ["First song 🎵", "You finished your first song."], ["Primera canción 🎵", "Has terminado tu primera canción."]],
  "song-master": [["Liedprofi", "Du hast 3 Lieder mit Text geübt."], ["Song expert", "You studied 3 songs with lyrics."], ["Experto en canciones", "Has trabajado 3 canciones con letra."]],
  "song-5": [["Musikfan", "Du hast 5 Lieder fertig."], ["Music fan", "You finished 5 songs."], ["Fan de la música", "Has terminado 5 canciones."]],
  "song-all": [["Playlist geschafft", "Du hast alle 8 Lieder geübt."], ["Playlist complete", "You studied all 8 songs."], ["Lista completa", "Has trabajado las 8 canciones."]],
  "note-first": [["Notizbuch", "Du hast deine erste Notiz geschrieben."], ["Notebook", "You wrote your first lesson note."], ["Cuaderno", "Has escrito tu primera nota."]],
  "a1-complete": [["A1 geschafft! 🇦🇹", "Du hast alle Can-Do-Ziele abgehakt."], ["A1 complete! 🇦🇹", "You ticked every can-do goal."], ["¡A1 completo! 🇦🇹", "Has marcado todos los objetivos."]],
  "gramer-ustasi": [["Grammatikprofi", "Grammatik besucht und 10 Lektionen fertig."], ["Grammar master", "Visited grammar and finished 10 lessons."], ["Maestro de gramática", "Has visto la gramática y terminado 10 lecciones."]],
  "dinleme-kahramani": [["Hörheld", "Ein Lied fertig und 10 Übungen gemacht."], ["Listening hero", "Finished a song and did 10 exercises."], ["Héroe de la escucha", "Una canción terminada y 10 ejercicios."]],
  "cumle-sampiyonu": [["Satz-Champion", "Du hast 100 Übungen gemacht."], ["Sentence champion", "You did 100 exercises."], ["Campeón de frases", "Has hecho 100 ejercicios."]],
  "sabah-calisan": [["Lernkalender voll", "An 30 Tagen aktiv."], ["Full calendar", "30 active days."], ["Calendario lleno", "30 días activos."]],
};

export function badgeText(a: Achievement, lang: AppLang): { title: string; desc: string } {
  const row = lang === 'tr' ? undefined : BADGES[a.id]?.[(['de', 'en', 'es'] as const).indexOf(lang)];
  return row ? { title: row[0], desc: row[1] } : { title: a.title, desc: a.desc };
}
