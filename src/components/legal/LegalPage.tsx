import Link from 'next/link';
import { SiteFooter } from '@/components/ui/SiteFooter';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen animate-fade-in" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <header className="mast">
        <div className="wrap mast-inner" style={{ gridTemplateColumns: '1fr auto auto' }}>
          <Link href="/" className="brand-mark">Bible Notes Journal</Link>
          <Link href="/auth/login" className="mast-link caps">Sign In</Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="content-narrow py-12 legal-page">
        <h1
          className="mb-6"
          style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}
        >
          {title}
        </h1>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
