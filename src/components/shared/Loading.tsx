import { Spinner } from 'kalki-ui';
import Logo from './TopBar/Logo';

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4 bg-background">
      <Logo />
      <Spinner variant="secondary" size="md" aria-label="Loading page" />
    </div>
  );
}
