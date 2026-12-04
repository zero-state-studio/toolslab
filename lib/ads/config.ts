/**
 * Single switch for everything ad-related: the AdSense script, the ad units
 * and the Google consent dialog (Funding Choices) that comes with them.
 *
 * ADS_PAUSED overrides the NEXT_PUBLIC_ENABLE_ADS environment variable.
 *
 * Paused on 2026-12-04 as a ranking experiment: on mobile the consent dialog
 * covered the whole page before any content, and the site's main landing page
 * had dropped from position ~3 to ~19 on Google since August, while ads earned
 * about $3/month. Re-evaluate after 6–8 weeks; set ADS_PAUSED to false to turn
 * ads back on.
 */
const ADS_PAUSED = true;

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export const ADS_ENABLED =
  !ADS_PAUSED &&
  process.env.NEXT_PUBLIC_ENABLE_ADS === 'true' &&
  Boolean(ADSENSE_CLIENT);
