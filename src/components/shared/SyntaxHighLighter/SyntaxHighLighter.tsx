import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { githubLightInit, githubDarkInit } from '@uiw/codemirror-theme-github';
import { Clipboard, Check } from 'lucide-react';
import { javascript } from '@codemirror/lang-javascript';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { Button } from 'kalki-ui';
import { useToast } from 'kalki-ui-toast';
import { useTheme } from '@/context/ThemeContext';

interface SyntaxHighlighterProps {
  code: string;
  language?: string;
  lineNumbers?: boolean;
  title?: string;
}

const sharedThemeSettings = {
  background: 'transparent',
  gutterBackground: 'transparent',
  fontSize: '12.5px',
  fontFamily: 'var(--font-code)',
} as const;

export const SyntaxHighlighter: React.FC<SyntaxHighlighterProps> = ({
  code,
  language = 'jsx',
  lineNumbers = false,
  ...rest
}) => {
  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const { addToast } = useToast();

  const extensions = useMemo(() => {
    const languageMap = {
      typescript: [javascript({ typescript: true })],
      ts: [javascript({ typescript: true })],
      jsx: [javascript({ jsx: true })],
      tsx: [javascript({ jsx: true, typescript: true })],
      html: [html()],
      css: [css()],
      javascript: [javascript()],
      bash: [javascript()],
    };
    return languageMap[language as keyof typeof languageMap] || [javascript()];
  }, [language]);

  const codeTheme = useMemo(
    () =>
      isDark
        ? githubDarkInit({
            settings: {
              ...sharedThemeSettings,
              foreground: '#e6edf3',
              caret: '#e6edf3',
              selection: 'rgba(10, 132, 255, 0.35)',
              selectionMatch: 'rgba(10, 132, 255, 0.25)',
              gutterForeground: '#8b949e',
              lineHighlight: 'transparent',
            },
          })
        : githubLightInit({
            settings: {
              ...sharedThemeSettings,
              foreground: '#1d1d1f',
              caret: '#1d1d1f',
              selection: 'rgba(0, 113, 227, 0.2)',
              selectionMatch: 'rgba(0, 113, 227, 0.14)',
              gutterForeground: '#6e6e73',
              lineHighlight: 'transparent',
            },
          }),
    [isDark]
  );

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(async () => {
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code.trim());
      setIsCopied(true);
      addToast({
        message: 'Copied to clipboard',
        variant: 'default',
      });
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setIsCopied(false);
      }, 1800);
    } catch (err) {
      console.error('Failed to copy code:', err);
      setIsCopied(false);
    }
  }, [code, addToast]);

  return (
    <div className="relative w-full max-w-full overflow-x-auto rounded-xl border border-border/80 bg-muted/35">
      <div className="absolute right-2 top-2 z-10">
        <Button
          onClick={() => {
            handleCopy().catch(() => undefined);
          }}
          size="xs"
          variant="outline"
          title={isCopied ? 'Copied!' : 'Copy code'}
          aria-label={isCopied ? 'Copied code' : 'Copy code'}
          className="h-7 w-7 px-0"
        >
          {isCopied ? (
            <Check className="size-3.5 text-success" aria-hidden="true" />
          ) : (
            <Clipboard className="size-3.5" aria-hidden="true" />
          )}
        </Button>
      </div>

      <CodeMirror
        key={theme}
        value={code.trim()}
        height="auto"
        editable={false}
        theme={codeTheme}
        extensions={extensions}
        basicSetup={{
          lineNumbers,
          foldGutter: false,
          highlightActiveLineGutter: false,
          highlightActiveLine: false,
          tabSize: 2,
        }}
        className="min-w-0 py-3 pl-2.5 pr-12 font-normal"
        {...rest}
      />
    </div>
  );
};
