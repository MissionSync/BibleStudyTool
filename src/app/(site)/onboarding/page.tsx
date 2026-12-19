'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { SiteFooter } from '@/components/ui/SiteFooter';
import { Ornament } from '@/components/ui/Ornament';
import { getAllStudyPlans } from '@/data/studyPlans';
import {
  markOnboardingComplete,
  saveSelectedStudyPlanId,
  selectedStudyPlanId,
} from '@/lib/onboarding';

const STEPS = ['Study plan', 'First note', 'Install app'] as const;

export default function OnboardingPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const plans = useMemo(() => getAllStudyPlans(), []);
  const [step, setStep] = useState(0);
  const [planId, setPlanId] = useState(plans[0]?.id ?? 'nt');
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const stored = selectedStudyPlanId(window.localStorage);
    if (stored && plans.some((plan) => plan.id === stored)) {
      setPlanId(stored);
    }
    try {
      sessionStorage.removeItem('bnj:just-signed-up');
    } catch {
      // Ignore storage errors.
    }
    setStorageReady(true);
  }, [plans]);

  const finish = () => {
    saveSelectedStudyPlanId(planId, window.localStorage);
    markOnboardingComplete(window.localStorage);
    router.push('/dashboard');
  };

  if (authLoading || !user || !storageReady) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="spinner" />
      </div>
    );
  }

  const selectedPlan = plans.find((plan) => plan.id === planId) ?? plans[0];

  return (
    <div className="min-h-screen animate-fade-in" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <header className="mast">
        <div className="wrap mast-inner" style={{ gridTemplateColumns: '1fr auto' }}>
          <Link href="/dashboard" className="brand-mark">Bible Notes Journal</Link>
          <button type="button" className="mast-link caps" onClick={finish}>
            Skip for now
          </button>
        </div>
      </header>

      <main className="content-narrow py-12">
        <Ornament>Welcome</Ornament>
        <div className="mb-10 text-center">
          <h1 className="mb-2">Let&apos;s get you started</h1>
          <p className="italic" style={{ color: 'var(--text-secondary)' }}>
            Three short steps. You can skip any of them.
          </p>
        </div>

        <ol
          className="mb-10 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs uppercase tracking-wider"
          style={{ color: 'var(--text-tertiary)' }}
        >
          {STEPS.map((label, index) => (
            <li
              key={label}
              className="whitespace-nowrap"
              style={{ color: index === step ? 'var(--accent)' : 'var(--text-tertiary)', fontWeight: index === step ? 600 : 400 }}
            >
              {index + 1}. {label}
            </li>
          ))}
        </ol>

        {step === 0 && (
          <section>
            <h2 className="text-xl mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
              Choose a study plan
            </h2>
            <p className="mb-6" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Start with a guided weekly reading. You can switch plans later from Study.
            </p>
            <div className="space-y-4 mb-8">
              {plans.map((plan) => {
                const selected = plan.id === planId;
                return (
                  <label
                    key={plan.id}
                    className="block p-5 cursor-pointer"
                    style={{
                      border: selected ? '2px solid var(--accent)' : '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-lg)',
                      backgroundColor: 'var(--bg-secondary)',
                    }}
                  >
                    <input
                      type="radio"
                      name="study-plan"
                      value={plan.id}
                      checked={selected}
                      onChange={() => setPlanId(plan.id)}
                      className="sr-only"
                    />
                    <span className="block text-lg mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
                      {plan.title}
                    </span>
                    <span className="block text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {plan.description} ({plan.totalWeeks} weeks)
                    </span>
                  </label>
                );
              })}
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                saveSelectedStudyPlanId(planId, window.localStorage);
                setStep(1);
              }}
            >
              Continue
            </button>
          </section>
        )}

        {step === 1 && (
          <section>
            <h2 className="text-xl mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
              Write your first note
            </h2>
            <p className="mb-6" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Notes are where your reflections live. Nothing is created until you write one.
              Open Notes to start a blank note when you are ready.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/notes" className="btn-primary">
                Open notes
              </Link>
              <button type="button" className="btn-secondary" onClick={() => setStep(2)}>
                Continue
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section>
            <h2 className="text-xl mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
              Install the app
            </h2>
            <p className="mb-6" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Bible Notes Journal can be installed like an app. In your browser, use
              &quot;Install app&quot;, or on a phone use &quot;Add to Home Screen.&quot; After that,
              the app opens to your dashboard.
            </p>
            {selectedPlan && (
              <p className="mb-6 text-sm" style={{ color: 'var(--text-tertiary)' }}>
                Your selected plan is {selectedPlan.title}.
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn-primary" onClick={finish}>
                Finish and go to dashboard
              </button>
              <button type="button" className="btn-secondary" onClick={() => setStep(1)}>
                Back
              </button>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
