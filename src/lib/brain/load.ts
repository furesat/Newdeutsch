// Aktif profilin kayıtlarından tek beyni kurar (salt okuma). Kayıtlar kendi yerinde kalır.
import type { Course } from '@/types/content';
import { db, getActiveProfileId, loadArticles, loadEvidence, loadLabModel, loadMistakes, loadPractice } from '../db';
import { buildBrain, type Brain } from './model';

export async function loadBrain(course?: Course, now: number = Date.now(), profileId: string = getActiveProfileId()): Promise<Brain> {
  const [cards, practice, articles, mistakes, evidence, lab] = await Promise.all([
    db.cards.where('profileId').equals(profileId).toArray(),
    loadPractice(profileId),
    loadArticles(profileId),
    loadMistakes(profileId),
    loadEvidence(profileId),
    loadLabModel(profileId),
  ]);
  return buildBrain({ now, course, cards, practice, articles, mistakes, evidence, lab });
}
