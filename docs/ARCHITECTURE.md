# NewDeutsch Production Architecture

## Exact directory structure

```text
app/
  api/sync/route.ts
  layout.tsx
  page.tsx
components/
  Markdown.tsx
  Shell.tsx
  LessonNavigator.tsx
  LessonView.tsx
  ExerciseCard.tsx
lib/
  course.ts
  db.ts
  supabase.ts
public/
  content/a1-almanca-egitim-paketi.md
  manifest.webmanifest
  sw.js
scripts/
  ingest-course.ts
store/
  progress.ts
types/
  course.ts
supabase/migrations/0001_newdeutsch_schema.sql
.github/workflows/ci.yml
```

## Initialize from scratch

```bash
npx create-next-app@latest newdeutsch --ts --app --tailwind --eslint --src-dir false --import-alias '@/*'
cd newdeutsch
npm install @supabase/supabase-js @supabase/ssr framer-motion zustand idb lucide-react next-pwa
npm install -D @types/node typescript eslint
```

## Content guarantee

Markdown is treated as the source of truth. The parser stores every heading block with its original markdown unchanged, then UI components wrap that content with navigation, progress, exercises, flashcards, and offline sync without deleting lesson text.
