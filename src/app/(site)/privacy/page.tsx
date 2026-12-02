import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What Bible Notes Journal stores, and how that data is kept.',
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p className="legal-review">
        This page is being finalized and is not legal advice.
      </p>
      <p>
        Bible Notes Journal stores an account and the notes and prayers you
        save. That data is kept with the app&apos;s hosting provider. Nothing
        is sold. You can delete your data. Contact details will be listed
        here.
      </p>
      <p>This project is open source under the MIT License.</p>
    </LegalPage>
  );
}
