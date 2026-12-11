export type VisitAnalyticsProvider = 'vercount' | 'custom' | 'local';

export interface VisitCounterConfig {
  enabled: boolean;
  provider: VisitAnalyticsProvider;
  vercountEndpoint: string;
  customEndpoint: string;
  useLocalOnDev: boolean;
}

export interface VisitStats {
  site_pv: number;
  site_uv: number;
  page_pv: number;
}

interface LocalVisitStore {
  site_pv: number;
  site_uv: number;
  pages: Record<string, number>;
}

const LOCAL_STORE_KEY = 'jing_visit_stats_v1';
const REMOTE_CACHE_KEY = 'jing_visit_cache_v1';
const REMOTE_TIMEOUT_MS = 5000;

const numFormatter = new Intl.NumberFormat('zh-CN');

function normalizePathname(rawPath: string): string {
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned || '/';
}

function isLocalPreviewHost(): boolean {
  const { protocol, hostname } = window.location;
  if (protocol === 'file:') return true;
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname === '0.0.0.0' ||
    hostname.endsWith('.local')
  );
}

function getHostKey(): string {
  return (window.location.host || 'local').replace(/[^a-zA-Z0-9_-]/g, '_');
}

function hasCookie(name: string): boolean {
  return document.cookie.split('; ').some((pair) => pair === `${name}=1`);
}

function checkAndMarkUniqueVisitor(): boolean {
  const hostKey = getHostKey();
  const storageKey = `jing_uv_seen_${hostKey}`;
  const cookieKey = `jing_uv_${hostKey}`;

  let seen = false;
  try {
    seen = localStorage.getItem(storageKey) === '1';
  } catch {}
  if (!seen) seen = hasCookie(cookieKey);

  if (!seen) {
    try {
      localStorage.setItem(storageKey, '1');
    } catch {}
    try {
      document.cookie = `${cookieKey}=1; path=/; max-age=31536000; samesite=lax`;
    } catch {}
  }

  return !seen;
}

function updateLocalStats(pathname: string, isNewUv: boolean): VisitStats {
  let store: LocalVisitStore = { site_pv: 0, site_uv: 0, pages: {} };
  try {
    const raw = localStorage.getItem(LOCAL_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalVisitStore>;
      store = {
        site_pv: Math.max(0, Number(parsed.site_pv ?? 0) || 0),
        site_uv: Math.max(0, Number(parsed.site_uv ?? 0) || 0),
        pages: parsed.pages && typeof parsed.pages === 'object' ? parsed.pages : {},
      };
    }
  } catch {}

  store.site_pv += 1;
  if (isNewUv || store.site_uv === 0) {
    store.site_uv += 1;
  }
  const prevPage = Math.max(0, Number(store.pages[pathname] ?? 0) || 0);
  store.pages[pathname] = prevPage + 1;

  try {
    localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(store));
  } catch {}

  return {
    site_pv: store.site_pv,
    site_uv: store.site_uv,
    page_pv: store.pages[pathname],
  };
}

function parseRemotePayload(payload: unknown): VisitStats | null {
  if (!payload || typeof payload !== 'object') return null;
  const obj = payload as Record<string, unknown>;
  const source =
    obj.data && typeof obj.data === 'object' ? (obj.data as Record<string, unknown>) : obj;

  const site_pv = Number(source.site_pv);
  const site_uv = Number(source.site_uv);
  const page_pv = Number(source.page_pv);

  if ([site_pv, site_uv, page_pv].some((n) => Number.isNaN(n) || n < 0)) {
    return null;
  }

  return {
    site_pv: Math.floor(site_pv),
    site_uv: Math.floor(site_uv),
    page_pv: Math.floor(page_pv),
  };
}

function readRemoteCache(pathname: string): VisitStats | null {
  try {
    const raw = localStorage.getItem(REMOTE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      site_pv?: number;
      site_uv?: number;
      pages?: Record<string, number>;
    };
    const site_pv = Math.max(0, Number(parsed.site_pv ?? 0) || 0);
    const site_uv = Math.max(0, Number(parsed.site_uv ?? 0) || 0);
    const page_pv = Math.max(0, Number(parsed.pages?.[pathname] ?? 0) || 0);
    if (site_pv === 0 && site_uv === 0 && page_pv === 0) return null;
    return { site_pv, site_uv, page_pv };
  } catch {
    return null;
  }
}

function writeRemoteCache(pathname: string, stats: VisitStats): void {
  try {
    const raw = localStorage.getItem(REMOTE_CACHE_KEY);
    const prev = raw
      ? (JSON.parse(raw) as { pages?: Record<string, number> })
      : { pages: {} };
    const pages = prev.pages && typeof prev.pages === 'object' ? prev.pages : {};
    pages[pathname] = stats.page_pv;
    localStorage.setItem(
      REMOTE_CACHE_KEY,
      JSON.stringify({
        site_pv: stats.site_pv,
        site_uv: stats.site_uv,
        pages,
      })
    );
  } catch {}
}

async function fetchRemoteStats(
  endpoint: string,
  canonicalUrl: string,
  pathname: string,
  isNewUv: boolean
): Promise<VisitStats> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REMOTE_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: canonicalUrl, pathname, isNewUv }),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const json = (await res.json()) as unknown;
    const parsed = parseRemotePayload(json);
    if (!parsed) {
      throw new Error('Invalid analytics response schema');
    }
    return parsed;
  } finally {
    window.clearTimeout(timer);
  }
}

function setMetricText(el: HTMLElement, target: number, animate: boolean): void {
  const finalText = numFormatter.format(target);
  const currentRaw = Number((el.textContent || '').replace(/[^\d]/g, ''));
  const start = Number.isFinite(currentRaw) ? currentRaw : 0;

  if (!animate || start === target || target === 0) {
    el.textContent = finalText;
    return;
  }

  const duration = 340;
  const startedAt = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(start + (target - start) * eased);
    el.textContent = numFormatter.format(val);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = finalText;
    }
  };
  requestAnimationFrame(step);
}

function renderStats(stats: VisitStats, modeLabel: string | null): void {
  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate = !reducedMotion;

  (['site_pv', 'site_uv', 'page_pv'] as const).forEach((key) => {
    document.querySelectorAll<HTMLElement>(`[data-visit-metric="${key}"]`).forEach((el) => {
      setMetricText(el, stats[key], animate);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-visit-mode-badge]').forEach((badge) => {
    if (modeLabel) {
      badge.textContent = modeLabel;
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  });
}

export async function initVisitCounter(config: VisitCounterConfig): Promise<void> {
  if (!config.enabled) return;

  const hasTargets = document.querySelector('[data-visit-metric]') !== null;
  if (!hasTargets) return;

  const pathname = normalizePathname(window.location.pathname);
  const canonicalUrl = `${window.location.origin}${pathname}`;
  const isNewUv = checkAndMarkUniqueVisitor();
  const useLocal =
    config.provider === 'local' ||
    (config.useLocalOnDev && isLocalPreviewHost()) ||
    (config.provider === 'custom' && !config.customEndpoint.trim());

  if (useLocal) {
    const stats = updateLocalStats(pathname, isNewUv);
    renderStats(stats, '本地预览');
    return;
  }

  const cached = readRemoteCache(pathname);
  if (cached) {
    renderStats(cached, null);
  }

  const endpoint =
    config.provider === 'custom' ? config.customEndpoint.trim() : config.vercountEndpoint.trim();

  try {
    const liveStats = await fetchRemoteStats(endpoint, canonicalUrl, pathname, isNewUv);
    writeRemoteCache(pathname, liveStats);
    renderStats(liveStats, null);
  } catch {
    if (cached) {
      renderStats(cached, '离线缓存');
    } else {
      const localFallback = updateLocalStats(pathname, isNewUv);
      renderStats(localFallback, '本地缓存');
    }
  }
}
