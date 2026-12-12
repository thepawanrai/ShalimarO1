export interface UtmAttribution {
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  gclid: string | null;
}

const STORAGE_KEY = 'gn_oneworld_utm';

export function captureUtmFromUrl(): UtmAttribution {
  if (typeof window === 'undefined') {
    return {
      utmSource: null,
      utmMedium: null,
      utmCampaign: null,
      utmContent: null,
      gclid: null,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const incoming: Partial<UtmAttribution> = {};
  const map: Array<[string, keyof UtmAttribution]> = [
    ['utm_source', 'utmSource'],
    ['utm_medium', 'utmMedium'],
    ['utm_campaign', 'utmCampaign'],
    ['utm_content', 'utmContent'],
    ['gclid', 'gclid'],
  ];

  let hasIncoming = false;
  for (const [qKey, field] of map) {
    const val = params.get(qKey)?.trim();
    if (val) {
      incoming[field] = val.slice(0, 120);
      hasIncoming = true;
    }
  }

  const existing = getStoredUtm();
  const merged: UtmAttribution = {
    utmSource: incoming.utmSource ?? existing.utmSource,
    utmMedium: incoming.utmMedium ?? existing.utmMedium,
    utmCampaign: incoming.utmCampaign ?? existing.utmCampaign,
    utmContent: incoming.utmContent ?? existing.utmContent,
    gclid: incoming.gclid ?? existing.gclid,
  };

  if (hasIncoming) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage failures
    }
  }

  return merged;
}

export function getStoredUtm(): UtmAttribution {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        utmSource: parsed.utmSource || null,
        utmMedium: parsed.utmMedium || null,
        utmCampaign: parsed.utmCampaign || null,
        utmContent: parsed.utmContent || null,
        gclid: parsed.gclid || null,
      };
    }
  } catch {
    // Ignore parse/storage failures
  }
  return {
    utmSource: null,
    utmMedium: null,
    utmCampaign: null,
    utmContent: null,
    gclid: null,
  };
}
