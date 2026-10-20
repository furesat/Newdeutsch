// İçerik hakları anahtarı (audit P0-04, docs/CONTENT_RIGHTS.md). VITE_SONGS_AUDIO="off" →
// şarkı sesi ve tam sözler gösterilmez; ilerleme korunur. Varsayılan açık (karar ürün sahibinin).
export function songsEnabled(env: Record<string, unknown> = import.meta.env): boolean {
  return String(env.VITE_SONGS_AUDIO ?? '').toLowerCase() !== 'off';
}
