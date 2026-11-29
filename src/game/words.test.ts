import { describe, expect, it } from 'vitest';
import { DEFENSE_LINES, DEFENSE_LINES_HARD } from '../defense/words';
import { ALL_WORDS, LINES, LINES_HARD } from './words';

describe('typing content', () => {
  it('has varied, unique arcade words', () => {
    expect(ALL_WORDS.length).toBeGreaterThan(180);
    expect(new Set(ALL_WORDS).size).toBe(ALL_WORDS.length);
    expect(ALL_WORDS.every((word) => /^[a-z]+$/.test(word))).toBe(true);
  });

  it('keeps phrase content typeable', () => {
    const phrases = [...LINES, ...LINES_HARD, ...DEFENSE_LINES, ...DEFENSE_LINES_HARD];
    expect(phrases.length).toBeGreaterThan(40);
    expect(phrases.every((line) => /^[a-z ]+$/.test(line))).toBe(true);
  });
});
