// Hata kaynağı bağlamı: ders/test/sınav alıştırmaları bu sağlayıcıyla sarılır; yanlış cevap
// Hata Defteri'ne yazılır. Sağlayıcı yoksa (ör. defterin kendi tekrar oturumu) hiçbir şey kaydedilmez.
import { createContext, useContext, type ReactNode } from 'react';
import { addMistake, type MistakeInput, type MistakeSource } from '@/lib/mistakes';
import { updateMistakes } from '@/lib/db';

export interface MistakeContextValue {
  source: MistakeSource;
  ref?: string;
  label?: string;
  audioText?: string;
}

const MistakeContext = createContext<MistakeContextValue | null>(null);

export function MistakeSourceProvider({ value, children }: { value: MistakeContextValue; children: ReactNode }) {
  return <MistakeContext.Provider value={value}>{children}</MistakeContext.Provider>;
}

export function useMistakeSource(): MistakeContextValue | null {
  return useContext(MistakeContext);
}

/** Arka planda kaydet; hata olursa öğrenme akışını bozma. */
export function recordMistake(input: MistakeInput): void {
  void updateMistakes((store) => addMistake(store, input)).catch(() => {});
}
