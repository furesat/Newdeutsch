// Estate Wars — reduced-motion setting shared by the root (data-motion for CSS) and the settings sheet.
import { createContext, useContext } from 'react';

export const MOTION_PREF = 'estate-wars:motion';

export function readMotion(): boolean {
  try {
    return localStorage.getItem(MOTION_PREF) === 'reduce';
  } catch {
    return false;
  }
}

export const MotionContext = createContext<{ reduced: boolean; setReduced: (v: boolean) => void }>({ reduced: false, setReduced: () => undefined });
export const useReducedMotion = () => useContext(MotionContext);
