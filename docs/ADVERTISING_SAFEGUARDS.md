OverComer advertising safeguards

The web app contains a fail-closed policy and SafeAdSlot component. Ads remain disabled unless VITE_ADS_ENABLED=true, VITE_ADSENSE_CLIENT_ID, and VITE_ADSENSE_SLOT_ID are configured. Protected surfaces never render ads: Companion, journal, SOS/crisis, recovery exercises, mental-health support, spiritual warfare, community testimony, and authentication. The component does not use user data and is intended for contextual/non-personalized advertising only. Provider-level category blocking must still be configured in the AdSense account. Do not enable ads until publisher settings, blocked categories, privacy disclosures, consent requirements, and store metadata are reviewed.

2026-12-31 build repair checkpoint
- PR #3 was merged at 9911a0b. Workflow 53002669677 failed on the adsbygoogle Window declaration, element ref type, and unused import. Main already has HTMLModElement; corrected ambient Window interface and removed unused import.
- Paid and unknown membership status are ad-free. Bible study is explicitly protected. AdSlot remains unmounted; provider settings and verified free-tier eligibility must be completed before enabling live ads. No publisher settings, subscriptions, or production records changed.
- Local advertising policy regression script passes. Run node scripts/verify-advertising-policy.mjs and npm run build before enabling a placement.

- Dependency audit: 19 findings (11 moderate, 6 high, 2 critical); production-only audit returned zero. Compatible lockfile-only audit fix reduced total findings to 2 (Vite critical, esbuild moderate); no forced upgrades. Plan a separately tested Vite major upgrade and do not expose the dev server publicly.
- Clean npm ci, policy regression checks, TypeScript and Vite production build succeeded after the lockfile repair. Live ads remain disabled.
