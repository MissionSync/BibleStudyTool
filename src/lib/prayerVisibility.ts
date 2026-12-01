/** New prayers are private unless the user opts in. Existing documents are not changed. */
export const DEFAULT_PRAYER_IS_PUBLIC = false;

export function prayerIsPublicFromInput(value: boolean | undefined): boolean {
  return value ?? DEFAULT_PRAYER_IS_PUBLIC;
}
