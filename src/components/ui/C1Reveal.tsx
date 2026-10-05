// Soru + gizli cevap anahtarı ("Cevapları göster"). C1 ders alıştırmaları ve modül testleri ortak kullanır.
import { useMemo, useState } from 'react';
import { Eye } from 'lucide-react';
import { splitAnswers } from '@/content/c1sections';
import { C1Markdown } from '@/components/ui/C1Markdown';
import { Button, Card } from '@/components/ui/primitives';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey) => translate(getLang(), key);

export function RevealSection({ md, source }: { md: string; source?: string }) {
  const { question, answer } = useMemo(() => splitAnswers(md), [md]);
  const [show, setShow] = useState(false);
  return (
    <Card className="space-y-3">
      <C1Markdown text={question} source={source} />
      {answer && (
        show ? (
          <div className="rounded-2xl border border-success/30 bg-success/10 p-3">
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-success">{tt('c1.key')}</p>
            <C1Markdown text={answer} source={source} />
          </div>
        ) : (
          <Button variant="secondary" full onClick={() => setShow(true)}>
            <Eye size={16} /> {tt('c1.showAnswers')}
          </Button>
        )
      )}
    </Card>
  );
}
