/**
 * Shared, deterministic progression helpers. Keeping these pure lets both game
 * modes present the same escalating pressure without hiding rules in a render
 * loop.
 */
export const KILLS_PER_WAVE = 8;

export function waveForKills(kills: number): number {
  return Math.max(1, Math.floor(Math.max(0, kills) / KILLS_PER_WAVE) + 1);
}

export function isMilestoneWave(wave: number): boolean {
  return wave > 1 && wave % 5 === 0;
}

export function isDifficultySpikeWave(wave: number): boolean {
  return wave >= 3 && wave % 3 === 0;
}

export function precisionMultiplier(streak: number, heat: number): number {
  const streakTier = Math.min(3, Math.floor(Math.max(0, streak) / 12));
  const heatTier = heat >= 90 ? 1 : heat >= 60 ? 0.5 : 0;
  return Math.min(4, 1 + streakTier + heatTier);
}

export function heatAfterKey(heat: number, correct: boolean, finalCleanWord = false): number {
  if (!correct) return Math.max(0, heat - 38);
  return Math.min(100, heat + (finalCleanWord ? 12 : 4));
}

export function heatDecayPerSecond(wave: number): number {
  return Math.max(1.75, 4.8 - Math.min(2.4, wave * 0.16));
}
