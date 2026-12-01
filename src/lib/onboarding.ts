export const ONBOARDING_STORAGE_KEY = 'bnj:onboarding-complete';
export const SELECTED_STUDY_PLAN_STORAGE_KEY = 'bnj:selected-study-plan';

type ReadableStorage = Pick<Storage, 'getItem'>;
type WritableStorage = Pick<Storage, 'setItem'>;

function safeGet(storage: ReadableStorage | null | undefined, key: string): string {
  if (!storage) return '';
  try {
    return storage.getItem(key) ?? '';
  } catch {
    return '';
  }
}

function safeSet(storage: WritableStorage | null | undefined, key: string, value: string): void {
  if (!storage) return;
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore quota or private-mode errors. Onboarding is optional.
  }
}

export function isOnboardingComplete(storage: ReadableStorage | null | undefined): boolean {
  return safeGet(storage, ONBOARDING_STORAGE_KEY) === 'true';
}

export function markOnboardingComplete(storage: WritableStorage | null | undefined): void {
  safeSet(storage, ONBOARDING_STORAGE_KEY, 'true');
}

export function selectedStudyPlanId(storage: ReadableStorage | null | undefined): string {
  return safeGet(storage, SELECTED_STUDY_PLAN_STORAGE_KEY).trim();
}

export function saveSelectedStudyPlanId(
  planId: string,
  storage: WritableStorage | null | undefined,
): void {
  const trimmed = planId.trim();
  if (!trimmed) return;
  safeSet(storage, SELECTED_STUDY_PLAN_STORAGE_KEY, trimmed);
}
