export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type CourseSection = { id: string; slug: string; title: string; level: number; content: string; order: number; kind: 'reading' | 'grammar' | 'vocabulary' | 'dialogue' | 'exercise' | 'pronunciation' | 'austria' | 'flashcard' | 'task' };
export type CourseModule = { id: string; slug: string; title: string; levelId: CefrLevel; order: number; sections: CourseSection[] };
export type ProgressPayload = { completedSectionIds: string[]; notes: Record<string, string>; scores: Record<string, number>; streak: number; updatedAt: string };
export type SyncEvent = { id: string; entityType: 'progress' | 'note' | 'score'; entityId: string; operation: 'upsert'; payload: unknown; createdAt: string };
