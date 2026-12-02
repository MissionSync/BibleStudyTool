import { SupportLink } from '@/components/ui/SupportLink';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <p className="site-footer-credit">
          Developed by{' '}
          <a
            href="https://missionsynclab.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer-link"
          >
            MissionSync Lab
          </a>
        </p>
        <SupportLink />
      </div>
    </footer>
  );
}
