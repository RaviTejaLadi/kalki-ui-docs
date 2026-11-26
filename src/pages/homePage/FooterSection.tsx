import { Link } from 'kalki-ui';
import Logo from '@/components/shared/TopBar/Logo';

export const FooterSection = () => {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="docs-width flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="inline-flex items-center" aria-label="Kalki UI">
          <Logo />
        </Link>

        <p className="text-xs text-muted-foreground">
          Designed and developed by{' '}
          <Link
            target="_blank"
            to="https://ravitejaladi.vercel.app/"
            className="font-medium text-foreground transition-colors hover:text-primary"
            aria-label="Ravi Teja Ladi"
          >
            Ravi Teja Ladi
          </Link>
        </p>
      </div>
    </footer>
  );
};

