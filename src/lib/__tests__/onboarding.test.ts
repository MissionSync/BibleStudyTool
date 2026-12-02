import { describe, expect, it } from 'vitest';
import {
  ONBOARDING_STORAGE_KEY,
  SELECTED_STUDY_PLAN_STORAGE_KEY,
  isOnboardingComplete,
  markOnboardingComplete,
  saveSelectedStudyPlanId,
  selectedStudyPlanId,
} from '../onboarding';

function memoryStorage(initial: Record<string, string> = {}) {
  const store = { ...initial };
  return {
    getItem: (key: string) => (key in store ? store[key] : null),
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    data: store,
  };
}

describe('onboarding storage', () => {
  it('treats missing or invalid storage as not complete', () => {
    expect(isOnboardingComplete(undefined)).toBe(false);
    expect(isOnboardingComplete(null)).toBe(false);
    expect(isOnboardingComplete(memoryStorage())).toBe(false);
    expect(isOnboardingComplete(memoryStorage({ [ONBOARDING_STORAGE_KEY]: 'yes' }))).toBe(false);
  });

  it('marks onboarding complete in storage', () => {
    const storage = memoryStorage();
    markOnboardingComplete(storage);
    expect(storage.data[ONBOARDING_STORAGE_KEY]).toBe('true');
    expect(isOnboardingComplete(storage)).toBe(true);
  });

  it('ignores write errors when marking complete', () => {
    expect(() =>
      markOnboardingComplete({
        setItem: () => {
          throw new Error('quota');
        },
      }),
    ).not.toThrow();
  });

  it('saves and reads a selected study plan id', () => {
    const storage = memoryStorage();
    saveSelectedStudyPlanId('  nt  ', storage);
    expect(storage.data[SELECTED_STUDY_PLAN_STORAGE_KEY]).toBe('nt');
    expect(selectedStudyPlanId(storage)).toBe('nt');
  });

  it('does not save a blank study plan id', () => {
    const storage = memoryStorage();
    saveSelectedStudyPlanId('   ', storage);
    expect(storage.data[SELECTED_STUDY_PLAN_STORAGE_KEY]).toBeUndefined();
  });
});
