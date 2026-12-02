'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signUp } from '@/lib/auth';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { validateName, validateEmail, validatePassword, validatePasswordMatch, getPasswordStrength } from '@/lib/validation';
import { FieldError } from '@/components/ui/FieldError';
import { Ornament } from '@/components/ui/Ornament';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export default function SignupPage() {
  const { user, loading: authLoading, refreshUser } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ form?: string; name?: string; email?: string; password?: string; confirmPassword?: string }>({});
  const [loading, setLoading] = useState(false);
  const passwordStrength = getPasswordStrength(password);

  useEffect(() => {
    if (!authLoading && user) {
      // A just-completed signup sets this flag and routes to /onboarding.
      // Existing sessions should still go to the dashboard.
      try {
        if (sessionStorage.getItem('bnj:just-signed-up') === 'true') {
          return;
        }
      } catch {
        // If sessionStorage is unavailable, keep the previous dashboard redirect.
      }
      router.push('/dashboard');
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="spinner" />
      </div>
    );
  }

  if (user) {
    return null;
  }

  const validateField = (field: string) => {
    switch (field) {
      case 'name': {
        const result = validateName(name);
        setErrors(prev => ({ ...prev, name: result.valid ? undefined : result.message }));
        break;
      }
      case 'email': {
        const result = validateEmail(email);
        setErrors(prev => ({ ...prev, email: result.valid ? undefined : result.message }));
        break;
      }
      case 'password': {
        const result = validatePassword(password);
        setErrors(prev => ({ ...prev, password: result.valid ? undefined : result.message }));
        break;
      }
      case 'confirmPassword': {
        const result = validatePasswordMatch(password, confirmPassword);
        setErrors(prev => ({ ...prev, confirmPassword: result.valid ? undefined : result.message }));
        break;
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const nameResult = validateName(name);
    const emailResult = validateEmail(email);
    const passwordResult = validatePassword(password);
    const matchResult = validatePasswordMatch(password, confirmPassword);

    if (!nameResult.valid || !emailResult.valid || !passwordResult.valid || !matchResult.valid) {
      setErrors({
        name: nameResult.valid ? undefined : nameResult.message,
        email: emailResult.valid ? undefined : emailResult.message,
        password: passwordResult.valid ? undefined : passwordResult.message,
        confirmPassword: matchResult.valid ? undefined : matchResult.message,
      });
      return;
    }

    setLoading(true);

    try {
      try {
        sessionStorage.setItem('bnj:just-signed-up', 'true');
      } catch {
        // Onboarding is still reachable if the user visits /onboarding.
      }
      await signUp(email, password, name);
      await refreshUser();
      showToast('Welcome to Bible Notes Journal.', 'success');
      router.push('/onboarding');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create account. Please try again.';
      setErrors({ form: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-card">
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="text-link caps" style={{ fontSize: '0.72rem' }}>
            &larr; Back
          </Link>
          <ThemeToggle />
        </div>

        <Ornament>Bible Notes Journal</Ornament>

        <div className="mb-10 text-center">
          <h1 className="mb-2">Create account</h1>
          <p className="italic" style={{ color: 'var(--text-secondary)' }}>
            Begin your study journey
          </p>
        </div>

        {/* Error */}
        {errors.form && (
          <div
            className="mb-6 p-4"
            style={{
              backgroundColor: 'var(--highlight-peach)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <p className="text-sm" style={{ color: 'var(--error)' }}>{errors.form}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label
              htmlFor="name"
              className="block text-sm mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => validateField('name')}
              required
              autoComplete="name"
              className="w-full"
              style={{ height: '3rem' }}
            />
            <FieldError message={errors.name} />
          </div>

          <div className="mb-5">
            <label
              htmlFor="email"
              className="block text-sm mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => validateField('email')}
              required
              autoComplete="email"
              className="w-full"
              style={{ height: '3rem' }}
            />
            <FieldError message={errors.email} />
          </div>

          <div className="mb-5">
            <label
              htmlFor="password"
              className="block text-sm mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => validateField('password')}
              required
              autoComplete="new-password"
              className="w-full"
              style={{ height: '3rem' }}
            />
            <FieldError message={errors.password} />
            <div className="mt-2 space-y-1">
              {[
                { met: passwordStrength.hasMinLength, label: 'At least 8 characters' },
                { met: passwordStrength.hasUppercase, label: 'Uppercase letter' },
                { met: passwordStrength.hasLowercase, label: 'Lowercase letter' },
                { met: passwordStrength.hasNumber, label: 'Number' },
              ].map(({ met, label }) => (
                <p
                  key={label}
                  className="text-xs"
                  style={{ color: met ? 'var(--accent)' : 'var(--text-tertiary)' }}
                >
                  {met ? '\u2713' : '\u2022'} {label}
                </p>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <label
              htmlFor="confirmPassword"
              className="block text-sm mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Confirm password
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onBlur={() => validateField('confirmPassword')}
              required
              autoComplete="new-password"
              className="w-full"
              style={{ height: '3rem' }}
            />
            <FieldError message={errors.confirmPassword} />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center"
          >
            {loading ? (
              <span className="spinner" style={{ width: '18px', height: '18px', borderColor: 'var(--bg-primary)', borderTopColor: 'var(--accent)' }} />
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <p className="mt-8 text-xs text-center" style={{ color: 'var(--text-tertiary)', lineHeight: 1.6 }}>
          See the{' '}
          <Link href="/privacy" style={{ color: 'var(--accent)' }}>
            privacy
          </Link>
          {' '}page.
        </p>

        {/* Footer */}
        <p className="mt-6 text-sm text-center" style={{ color: 'var(--text-secondary)' }}>
          Have an account?{' '}
          <Link href="/auth/login" style={{ color: 'var(--accent)' }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
