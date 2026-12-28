import { HelmetProvider } from 'react-helmet-async';
import Router from '@/components/router/Router';
import { ThemeProvider } from './context/ThemeContext';

/**
 * Root component of the Kalki UI documentation application.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HelmetProvider>
        <ThemeProvider>
          <Router />
        </ThemeProvider>
      </HelmetProvider>
    </div>
  );
}
