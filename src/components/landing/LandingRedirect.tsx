'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export function LandingRedirect({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  // Keep the marketing HTML in the first response so crawlers can see it.
  // Hide it only after auth has resolved and a signed-in user is present.
  if (!loading && user) {
    return null;
  }

  return <>{children}</>;
}
