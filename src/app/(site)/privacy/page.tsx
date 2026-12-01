import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Bible Notes Journal, operated by Poietes LLC, handles information.',
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p className="legal-review">
        This page is a general information placeholder. It names Poietes LLC as
        the operator of Bible Notes Journal. It has not been reviewed by counsel
        and is not legal advice. Cassidy should have this copy legally reviewed
        before relying on it.
      </p>
      <p>Last updated: December 1, 2026</p>
      <h2>Who we are</h2>
      <p>
        Bible Notes Journal is a Scripture study application operated by
        Poietes LLC.
      </p>
      <h2>Information we collect</h2>
      <p>
        When you create an account, we collect the name, email address, and
        password you provide. We also store the study notes, prayer requests,
        and related content you choose to save in the app.
      </p>
      <h2>How we use information</h2>
      <p>
        We use this information to operate the app, authenticate you, and store
        the study data you create. We do not sell your personal information.
      </p>
      <h2>Sharing</h2>
      <p>
        Your notes and prayers stay private unless you choose to share them.
        A shared note is available to people who have the link.
      </p>
      <h2>Analytics</h2>
      <p>
        If Cloudflare Web Analytics is enabled, the app loads a cookieless public
        beacon that collects aggregate traffic information. See Cloudflare&apos;s
        documentation for details about that service.
      </p>
      <h2>Cookies and sessions</h2>
      <p>
        We use session cookies or similar technology as needed to keep you
        signed in and to operate the site.
      </p>
      <h2>Data retention</h2>
      <p>
        We keep your account and content until you delete them or ask us to
        delete them.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy questions, contact Poietes LLC, the operator of Bible Notes
        Journal. A public contact email can be added after legal review.
      </p>
    </LegalPage>
  );
}
