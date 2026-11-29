import { describe, expect, it } from 'vitest';
import {
  heatAfterKey,
  isDifficultySpikeWave,
  isMilestoneWave,
  precisionMultiplier,
  waveForKills,
} from './progression';

describe('progression', () => {
  it('advances every eight kills', () => {
    expect(waveForKills(0)).toBe(1);
    expect(waveForKills(7)).toBe(1);
    expect(waveForKills(8)).toBe(2);
    expect(waveForKills(40)).toBe(6);
  });

  it('identifies challenge and boss cadence', () => {
    expect(isDifficultySpikeWave(3)).toBe(true);
    expect(isDifficultySpikeWave(4)).toBe(false);
    expect(isMilestoneWave(5)).toBe(true);
    expect(isMilestoneWave(6)).toBe(false);
  });

  it('rewards sustained accuracy and punishes mistakes', () => {
    expect(precisionMultiplier(0, 0)).toBe(1);
    expect(precisionMultiplier(24, 65)).toBe(3.5);
    expect(precisionMultiplier(40, 100)).toBe(4);
    expect(heatAfterKey(88, true, true)).toBe(100);
    expect(heatAfterKey(30, false)).toBe(0);
  });
});
