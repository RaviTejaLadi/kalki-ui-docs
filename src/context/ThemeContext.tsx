import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
}

const STORAGE_KEY = 'theme';
const LEGACY_COLOR_KEYS = ['colorTheme', 'colorThemeDayIndex'] as const;
const COLOR_THEME_CLASSES = ['ocean', 'purple', 'emerald', 'amber', 'rose', 'teal'] as const;

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const getSystemTheme = (): ThemeMode =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const isThemeMode = (value: string | null): value is ThemeMode => value === 'light' || value === 'dark';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isThemeMode(saved)) return saved;
    } catch {
      // Ignore storage errors (private browsing, etc.)
    }
    return getSystemTheme();
  });

  const [hasExplicitPreference, setHasExplicitPreference] = useState<boolean>(() => {
    try {
      return isThemeMode(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const toggleTheme = () => {
    setHasExplicitPreference(true);
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    try {
      LEGACY_COLOR_KEYS.forEach((key) => localStorage.removeItem(key));
    } catch {
      // Ignore storage errors
    }

    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    COLOR_THEME_CLASSES.forEach((cls) => root.classList.remove(cls));
    root.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    if (hasExplicitPreference || typeof window === 'undefined') return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setTheme(event.matches ? 'dark' : 'light');
    };
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, [hasExplicitPreference]);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
