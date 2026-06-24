import type { CourseModule, CourseSection } from '@/types/course';
export type Section = CourseSection;
const kindRules: Array<[CourseSection['kind'], RegExp]> = [['grammar', /🟦|dil bilgisi/i], ['vocabulary', /🟩|kelime/i], ['dialogue', /💬|diyalog/i], ['exercise', /✍️|alıştırma|cevap anahtarı/i], ['pronunciation', /🔊|telaffuz/i], ['austria', /🇦🇹|avusturya/i], ['flashcard', /🧠|hatırlatma kartı/i], ['task', /🎯|mini görev|can-do|⭐/i]];
export function slugify(s:string){return s.toLowerCase().replace(/[ğ]/g,'g').replace(/[ü]/g,'u').replace(/[ş]/g,'s').replace(/[ı]/g,'i').replace(/[ö]/g,'o').replace(/[ç]/g,'c').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'') || 'section'}
function kindFor(title:string, content:string): CourseSection['kind'] { return kindRules.find(([,r])=>r.test(`${title}\n${content}`))?.[0] ?? 'reading'; }
export function parseSections(md:string): CourseSection[]{
  const lines=md.split('\n'); const out:CourseSection[]=[]; let title='Başlangıç'; let level=1; let content=''; let order=0;
  const push=()=>{ if(!content.trim()) return; const clean=title.replace(/[#*`]/g,'').trim(); out.push({id:`a1-${order}-${slugify(clean)}`,slug:slugify(clean),title:clean,level,content:content.trimEnd(),order:order++,kind:kindFor(clean, content)}); };
  for(const line of lines){const m=line.match(/^(#{1,6})\s+(.+)/); if(m){push(); title=m[2]; level=m[1].length; content=line+'\n';} else content+=line+'\n';}
  push(); return out;
}
export function extractModules(md:string): CourseModule[]{
  const sections=parseSections(md); const moduleHeads=sections.filter(s=>/^\d+(\.\d+)?\s|BÖLÜM|MODÜL/i.test(s.title));
  const heads=moduleHeads.length ? moduleHeads : sections.filter(s=>s.level<=2);
  return heads.map((head,index)=>({id:`a1-module-${index+1}`,slug:head.slug,title:head.title,levelId:'A1',order:index+1,sections:sections.filter(s=>s.order>=head.order && s.order<(heads[index+1]?.order ?? Infinity))}));
}
export function extractFlashcards(md:string){
  const rows = Array.from(md.matchAll(/^\|\s*([^|]+)\s*\|\s*([^|]+)\s*\|\s*([^|]+)\s*\|$/gm));
  return rows.map((m,i)=>({id:`card-${i}`,front:m[1].trim(),pronunciation:m[2].trim(),back:m[3].trim()})).filter(c=>!/(almanca|okunuş|türkçe|harf|adı|açıklama|---)/i.test(`${c.front}${c.pronunciation}${c.back}`));
}
