// Estate Wars — two 3D dice; the server decides the faces, this only shows them.
import { useT } from '../i18n';
const PIPS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};
// Rotation that brings face n to the front.
const SHOW: Record<number, string> = {
  1: 'rotateX(0deg) rotateY(0deg)',
  2: 'rotateX(-90deg) rotateY(0deg)',
  3: 'rotateY(-90deg)',
  4: 'rotateY(90deg)',
  5: 'rotateX(90deg)',
  6: 'rotateY(180deg)',
};
const FACE: Record<number, string> = {
  1: 'translateZ(var(--h))',
  2: 'rotateX(90deg) translateZ(var(--h))',
  3: 'rotateY(90deg) translateZ(var(--h))',
  4: 'rotateY(-90deg) translateZ(var(--h))',
  5: 'rotateX(-90deg) translateZ(var(--h))',
  6: 'rotateY(180deg) translateZ(var(--h))',
};

function Die({ value, rolling, spin }: { value: number; rolling: boolean; spin: number }) {
  return (
    <div
      className="ew-die"
      data-rolling={rolling}
      style={{ ['--h' as string]: 'calc(var(--ew-u) * 0.625)', transform: `rotateX(${spin * 360}deg) rotateY(${spin * 720}deg) ${SHOW[value]}` }}
    >
      {[1, 2, 3, 4, 5, 6].map((f) => (
        <div key={f} className="ew-die-face" style={{ transform: FACE[f] }}>
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={PIPS[f].includes(i) ? 'ew-pip' : ''} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function Dice({ dice, rolling, spin = 0 }: { dice: [number, number] | null; rolling: boolean; spin?: number }) {
  const t = useT();
  const [a, b] = dice ?? [5, 2];
  return (
    <div className="ew-dice" role="img" aria-label={dice ? t('dice.values', { a, b }) : t('dice.label')} style={{ opacity: dice ? 1 : 0.45 }}>
      <Die value={a} rolling={rolling} spin={spin} />
      <Die value={b} rolling={rolling} spin={spin + 1} />
    </div>
  );
}
