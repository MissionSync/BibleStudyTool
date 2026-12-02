import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PRAYER_IS_PUBLIC,
  prayerIsPublicFromInput,
} from '../prayerVisibility';

describe('new prayer visibility', () => {
  it('defaults new prayers to private', () => {
    expect(DEFAULT_PRAYER_IS_PUBLIC).toBe(false);
    expect(prayerIsPublicFromInput(undefined)).toBe(false);
  });

  it('preserves an explicit public or private choice', () => {
    expect(prayerIsPublicFromInput(true)).toBe(true);
    expect(prayerIsPublicFromInput(false)).toBe(false);
  });
});
