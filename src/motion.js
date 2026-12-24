import { useEffect, useSyncExternalStore } from 'react';

// One pause switch for everything that moves, how many things are moving, and whether he is at his desk.
let state = { paused: false, moving: 0, seated: true };
const listeners = new Set();
const set = (next) => { state = { ...state, ...next }; listeners.forEach((l) => l()); };
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
const still = state;

export const useMotion = () => useSyncExternalStore(subscribe, () => state, () => still);
export const setSeated = (seated) => { if (seated !== state.seated) set({ seated }); };
export const togglePause = () => set({ paused: !state.paused });

export function useMoving(on) {
  useEffect(() => {
    if (!on) return;
    set({ moving: state.moving + 1 });
    return () => set({ moving: state.moving - 1 });
  }, [on]);
}

export function wantsStill() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData);
}
