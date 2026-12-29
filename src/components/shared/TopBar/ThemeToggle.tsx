import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="docs-icon transition-transform duration-150 hover:rotate-12"
      onClick={toggleTheme}
    >
      {isDark ? <Sun className="size-[17px] text-foreground" aria-hidden="true" /> : <Moon className="size-[17px] text-foreground" aria-hidden="true" />}
    </button>
  );
};
