import { Link } from 'react-router-dom';
import Logo from '@/components/shared/TopBar/Logo';

export const FooterSection = () => {
  return (
    <footer className="border-t border-border/80 bg-card/50">
      <div className="docs-width flex flex-col gap-5 py-9 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="inline-flex items-center" aria-label="Kalki UI home">
          <Logo />
        </Link>

        <p className="text-xs text-muted-foreground">
          Designed and developed by{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://ravitejaladi.vercel.app/"
            className="font-medium text-foreground transition-colors hover:text-[var(--docs-accent)]"
          >
            Ravi Teja Ladi
          </a>
        </p>
      </div>
    </footer>
  );
};
