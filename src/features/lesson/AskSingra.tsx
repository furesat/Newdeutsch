// "Ask your teacher": the Singra chat. The answers come from a local model on the owner's own computer; when it is off the
// window says so and nothing else in the app changes. The script comes unchanged from the Singra repository
// (nous/src/site_widget). It never uses /api/tts: chat answers are read aloud by the browser's own voices.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import helper from './singra-helfer.js?url';
import { useStore } from '@/store/useStore';
import { isNativeApp } from '@/lib/pwa';

declare global {
  interface Window {
    singraHelfer?: { set(v: { lang?: string; bottom?: string; lesson?: (question: string) => Promise<string>; hidden?: boolean }): void; open(): void };
  }
}

/** No help while the learner is being tested, plays or has not started yet. */
const QUIET = [/^\/exam/, /^\/c1\/test\//, /^\/onboarding/, /^\/spiele\/.+/, /^\/akademie/, /^\/eder\/lehrer/, /^\/music\/.+/];
/** Only pages with teaching text give their text along: never the profile, the staff list or the learner's own writing. */
const TEACHES = [/^\/lesson\//, /^\/c1\/lesson\//, /^\/grammar/, /^\/c1\/reference/];

export function lessonText(pathname: string): string {
  if (!TEACHES.some((re) => re.test(pathname))) return '';
  return (document.querySelector('main') as HTMLElement | null)?.innerText.replace(/\n{2,}/g, '\n').slice(0, 2000) ?? '';
}

/** The open lesson and the pages of the Grammar Bank that fit the question; the bank is loaded only when someone asks. */
async function book(question: string): Promise<string> {
  const { grammarNotes } = await import('./askGrammar');
  return [grammarNotes(question), lessonText(window.location.pathname)].filter(Boolean).join('\n\nOPEN LESSON:\n');
}

export function AskSingra({ lifted }: { lifted: boolean }) {
  const { pathname } = useLocation();
  const lang = useStore((s) => s.settings.courseLang ?? 'tr');
  const hidden = QUIET.some((re) => re.test(pathname));
  const lesson = /^\/(c1\/)?lesson\//.test(pathname);

  useEffect(() => {
    if (isNativeApp()) return;
    const apply = () => {
      const phone = window.innerWidth < 1024;
      window.singraHelfer?.set({ lang, hidden, bottom: lesson ? (phone ? '116px' : '92px') : phone ? (lifted ? '164px' : '88px') : '20px', lesson: book });
    };
    window.addEventListener('resize', apply);
    if (window.singraHelfer) apply();
    const timer = setTimeout(() => {
      if (window.singraHelfer || document.getElementById('singra-helfer')) return;
      const s = document.createElement('script');
      s.id = 'singra-helfer';
      s.src = helper;
      s.dataset.role = 'teacher';
      s.onload = apply;
      document.head.append(s);
    }, 2000);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', apply);
      window.singraHelfer?.set({ hidden: true });
    };
  }, [lang, hidden, lesson, lifted]);
  return null;
}
