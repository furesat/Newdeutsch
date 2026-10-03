import { RECEPTION_CHUNKS } from './reception';
import { FUNCTION_CHUNKS } from './functions';
import type { SpeakingChunk } from './types';

export * from './types';
export { RECEPTION_CHUNKS, CHUNK_CATEGORY_LABELS } from './reception';
export { FUNCTION_CHUNKS, FUNCTION_LABELS } from './functions';
export { DIALECT_ITEMS } from './dialect';
export { GUEST_LINES, type GuestLine } from './guestLines';
export { EAR_LINES, type EarLine, type EarContext } from './earLines';
export { INTERRUPTIONS, type Interruption } from './interruptions';
export { SHADOW_TEXTS, type ShadowText } from './shadowTexts';
export { LIVE_ROLE_LABELS, LIVE_SCENARIOS, buildLiveInstruction, type LiveRole, type LiveScenario } from './liveScenarios';
export { AUDIENCE_LABELS, EXPLAIN_TASKS, type ExplainAudience, type ExplainTask } from './explainTasks';

/** Tüm konuşma kalıpları (resepsiyon senaryoları + işlev bankası). */
export const SPEAKING_CHUNKS: SpeakingChunk[] = [...RECEPTION_CHUNKS, ...FUNCTION_CHUNKS];
