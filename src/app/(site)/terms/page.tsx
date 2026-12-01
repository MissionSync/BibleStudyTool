import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of use for Bible Notes Journal, operated by Poietes LLC.',
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p className="legal-review">
        This page is a general information placeholder. It names Poietes LLC as
        the operator of Bible Notes Journal. It has not been reviewed by counsel
        and is not legal advice. Cassidy should have this copy legally reviewed
        before relying on it.
      </p>
      <p>Last updated: December 1, 2026</p>
      <h2>Agreement</h2>
      <p>
        Bible Notes Journal is a Scripture study application operated by
        Poietes LLC. By creating an account or using the site, you agree to
        these terms.
      </p>
      <h2>The service</h2>
      <p>
        The app is provided free of charge for personal Scripture study,
        note-taking, and prayer. Features may change. The service is provided
        &quot;as is&quot; without warranties of any kind.
      </p>
      <h2>Your account and content</h2>
      <p>
        You are responsible for your account credentials and for the content
        you post. Do not use the service for unlawful, harmful, or infringing
        material. You retain your rights in the notes and prayers you create.
        Poietes LLC may remove content or close accounts that misuse the
        service.
      </p>
      <h2>Acceptable use</h2>
      <p>
        You may not attempt to disrupt the service, access another user&apos;s
        account or data without permission, or misuse shared links.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, Poietes LLC is not liable for
        indirect, incidental, or consequential damages, or for loss of data,
        arising from your use of the app.
      </p>
      <h2>Changes</h2>
      <p>
        These terms may be updated from time to time. The date at the top of
        this page will change when that happens.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be directed to Poietes LLC, the
        operator of Bible Notes Journal. A public contact email can be added
        after legal review.
      </p>
    </LegalPage>
  );
}
