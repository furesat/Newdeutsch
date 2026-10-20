/** Kart arkası → kabul edilen cevaplar: köşeli parantez/parantez atılır, artikel isteğe bağlı. */
export function recallAnswers(back: string): { answer: string; alts: string[] } {
  const clean = back.replace(/\[[^\]]*\]/g, '').replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  const bare = clean.replace(/^(der|die|das)\s+/i, '');
  return { answer: clean, alts: bare !== clean ? [bare] : [] };
}
