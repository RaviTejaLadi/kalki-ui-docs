const RELOAD_FLAG_KEY = 'kalki-docs-chunk-reload-at';
const RELOAD_COOLDOWN_MS = 10_000;

const CHUNK_ERROR_PATTERNS = [
  'failed to fetch dynamically imported module',
  'error loading dynamically imported module',
  'importing a module script failed',
  'chunkloaderror',
  'loading chunk',
  'loading css chunk',
];

export function isChunkLoadError(error: { name?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  const combined = `${error.name || ''} ${error.message || ''}`.toLowerCase();
  return CHUNK_ERROR_PATTERNS.some((pattern) => combined.includes(pattern));
}

export function canAttemptChunkReload(): boolean {
  try {
    const raw = window.sessionStorage.getItem(RELOAD_FLAG_KEY);
    const lastAttempt = raw ? Number(raw) : 0;
    return !Number.isFinite(lastAttempt) || Date.now() - lastAttempt > RELOAD_COOLDOWN_MS;
  } catch {
    return false;
  }
}

export function attemptChunkReload(): boolean {
  if (!canAttemptChunkReload()) return false;
  try {
    window.sessionStorage.setItem(RELOAD_FLAG_KEY, String(Date.now()));
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

export function clearChunkReloadFlag(): void {
  try {
    const raw = window.sessionStorage.getItem(RELOAD_FLAG_KEY);
    if (!raw) return;
    const elapsed = Date.now() - Number(raw);
    if (Number.isFinite(elapsed) && elapsed > RELOAD_COOLDOWN_MS) {
      window.sessionStorage.removeItem(RELOAD_FLAG_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
}
