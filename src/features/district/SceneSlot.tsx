// Mahalle görünümü seçiliyse modül/ders sayfasının başında binanın sahnesi (tembel yüklenir; liste görünümünde hiçbir şey).
import { lazy, Suspense, useState } from 'react';
import type { Module } from '@/types/content';
import { readCurriculumView } from '@/lib/curriculumView';

const LessonScene = lazy(() => import('./LessonScene'));

export function SceneSlot({ module }: { module: Module }) {
  const [map] = useState(() => readCurriculumView() === 'map');
  if (!map) return null;
  return (
    <Suspense fallback={null}>
      <LessonScene module={module} />
    </Suspense>
  );
}
