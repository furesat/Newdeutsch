# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Sprechtrainer faz 1: kullanıcıya özel B2→C1 konuşma akıcılığı (Avusturya aile oteli resepsiyonu, akşam telefon oturumu) için araştırma temelli tasarım yazıldı; kod değişikliği yok."

chg:
- f: docs/SPEAKING_COACH_PLAN.md
  a: docs
  n: teşhis (Levelt/otomatiklik/chunk/kaygı), teknikler (4/3/2, görev tekrarı, planlama, sesli SRS, shadowing, blitz), alışkanlık tasarımı, oturum akışı, entegrasyon, fazlar 2–7

vfy:
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

seo: unchanged; planned /sprechen* routes are personal-progress → noindex, not sitemap
map: unchanged (no code/route change yet)
next:
- "devam" → faz 2: src/content/speaking/ tipli kalıp bankası (de,tr,register,situation zorunlu; resepsiyon çekirdeği ~60 elle yazılmış kalıp) + doğrulama testi
- sonra faz 3: /sprechen sayfası + sesli üretim SRS kartı + Blitz (mini oturum)
- faz 4–7: docs/SPEAKING_COACH_PLAN.md §8
- açık sorular (to verify): §9 (en zor 5 durum, Sie/du, mikrofon, AI geri bildirim maliyeti)

audit_first:
- AGENTS.md
- .ai/CONTINUATION.md
- docs/SPEAKING_COACH_PLAN.md
- src/lib/srs.ts, src/lib/cards.ts, src/lib/tts.ts, src/lib/pronunciation.ts, src/types/progress.ts

avoid:
- yeni SRS/TTS/DB sistemi kurma; mevcutları genişlet
- kalıpları düz yazıdan otomatik çıkarma; Türkçe açıklamayı kelime olarak kaydetme
- kayıtları buluta gönderme (yerel kalmalı)
- verbose final chat
