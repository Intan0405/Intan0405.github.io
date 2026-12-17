import type { PortfolioData } from '../types/portfolio';

const LOCAL_DRAFT_KEY = 'portfolio_it_local_draft_v1';

export function isLocalhostEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '::1';
}

export async function checkLocalDevApi(): Promise<boolean> {
  if (!isLocalhostEnvironment()) return false;
  try {
    const res = await fetch('/api/health', { method: 'GET' });
    if (!res.ok) return false;
    const json = (await res.json()) as { ok?: boolean };
    return Boolean(json?.ok);
  } catch {
    return false;
  }
}

export function loadInitialPortfolio(bundled: PortfolioData): PortfolioData {
  if (!isLocalhostEnvironment()) {
    return bundled;
  }
  try {
    const raw = window.localStorage.getItem(LOCAL_DRAFT_KEY);
    if (!raw) return bundled;
    const parsed = JSON.parse(raw) as PortfolioData;
    if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
      return parsed;
    }
  } catch {
    // ignore malformed draft
  }
  return bundled;
}

export function clearLocalDraft(): void {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(LOCAL_DRAFT_KEY);
  }
}

export async function savePortfolioData(
  data: PortfolioData
): Promise<{ savedTo: 'file' | 'localStorage'; error?: string }> {
  if (!isLocalhostEnvironment()) {
    return { savedTo: 'localStorage', error: 'Pengeditan hanya tersedia di localhost.' };
  }

  try {
    const res = await fetch('/api/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      window.localStorage.removeItem(LOCAL_DRAFT_KEY);
      return { savedTo: 'file' };
    }
  } catch {
    // Dev server API not available (e.g. vite preview), fallback to localStorage
  }

  window.localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify(data));
  return { savedTo: 'localStorage' };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadAssetFile(file: File): Promise<string> {
  const dataUrl = await readFileAsDataUrl(file);
  if (!isLocalhostEnvironment()) {
    return dataUrl;
  }

  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        filename: file.name,
        dataUrl,
      }),
    });

    if (res.ok) {
      const json = (await res.json()) as { url?: string };
      if (json.url) {
        return json.url;
      }
    }
  } catch {
    // Fallback to inline data URL when dev API is unavailable
  }

  return dataUrl;
}
