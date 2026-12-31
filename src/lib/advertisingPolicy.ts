/**
 * OverComer advertising safety policy.
 * Fail-closed: no ad request is made until the owner explicitly enables ads
 * and supplies approved public publisher and slot IDs.
 */
export type AdSurface = 'freedom' | 'inspiration' | 'companion' | 'journal' | 'bible' | 'sos' | 'recovery-exercise' | 'mental-health' | 'spiritual-warfare' | 'community-testimony' | 'auth' | 'sponsors'

export const BLOCKED_AD_CATEGORIES = [
  'alcohol', 'tobacco', 'vaping', 'recreational-drugs', 'gambling',
  'sports-betting', 'dating', 'sexually-suggestive', 'occult',
  'inappropriate-spiritual', 'predatory-financial-services',
] as const

export const AD_FREE_SURFACES: ReadonlySet<AdSurface> = new Set([
  'companion', 'journal', 'sos', 'recovery-exercise', 'mental-health',
  'spiritual-warfare', 'community-testimony', 'auth', 'bible', 'freedom', 'inspiration',
])

export function isAdFreeSurface(surface: AdSurface): boolean {
  return AD_FREE_SURFACES.has(surface)
}

export function canRenderAd(input: { surface: AdSurface; isPlusSubscriber?: boolean; consentGranted?: boolean }): boolean {
  if (input.isPlusSubscriber !== false || input.consentGranted !== true || input.surface !== 'sponsors' || isAdFreeSurface(input.surface)) return false
  return import.meta.env.VITE_ADS_ENABLED === 'true'
    && import.meta.env.VITE_ADS_PROVIDER_VERIFIED === 'true'
    && Boolean(import.meta.env.VITE_ADSENSE_CLIENT_ID)
    && Boolean(import.meta.env.VITE_ADSENSE_SLOT_ID)
}

export const ADVERTISING_PRIVACY_NOTICE =
  'OverComer uses contextual, non-personalized advertising only. Private journals, recovery information, mental-health information, prayer requests, testimonies, and Companion conversations are never used for ad targeting.'