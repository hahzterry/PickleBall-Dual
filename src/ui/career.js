const KEY = 'pickleball.mobile.career.v1';
export function readCareer(storage = globalThis.localStorage) {
  try { const r = JSON.parse(storage.getItem(KEY)); return { played: Math.max(0, Number(r?.played)||0), wins: Math.max(0, Number(r?.wins)||0), xp: Math.max(0, Number(r?.xp)||0) }; } catch { return {played:0,wins:0,xp:0}; }
}
export function recordMatch(won, storage = globalThis.localStorage) {
  const r = readCareer(storage); r.played++; r.wins += Number(won); r.xp += won ? 100 : 25;
  try { storage.setItem(KEY, JSON.stringify(r)); } catch {} return r;
}
