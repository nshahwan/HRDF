/*
 * Third-party integrations (tag manager, accessibility toolbar, consent).
 * Loaders only run on the live hosts below — never on localhost, *.aem.page or *.aem.live.
 * On local preview, ?integrations=check turns them on for testing and exposes
 * window.excatIntegrations.grantConsent().
 */
import { loadScript } from './aem.js';
import { readConsent, CONSENT_EVENT } from './consent.js';

/* The production hostnames. Edit this list when the site moves to a new domain. */
export const LIVE_HOSTS = ['www.hrdf.org.sa'];

const GTM_CONTAINER_ID = 'GTM-5Z7S38RV';
/* Muneer accessibility toolbar: public site ID from the previous site's loader. */
const MUNEER_LOADER = 'https://muneer.cx/static/v3/js/loader.min.js?cid=409665f6-a4a5-4e6b-a4ff-dbab3b618e3d';

const { hostname, search } = window.location;
const LOCAL = hostname === 'localhost' || hostname === '127.0.0.1';
const CHECK_MODE = LOCAL && new URLSearchParams(search).get('integrations') === 'check';
const ACTIVE = LIVE_HOSTS.includes(hostname) || CHECK_MODE;

window.dataLayer = window.dataLayer || [];
function gtag() {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

const ADS_FIELDS = ['ad_storage', 'ad_user_data', 'ad_personalization'];
const fields = (names, value) => Object.fromEntries(names.map((name) => [name, value]));

/*
 * Consent bus. The site's cookie notice (blocks/footer/cookie-notice.js, storage in
 * scripts/consent.js) reports the visitor's choice: performance cookies = analytics,
 * targeting cookies = marketing, plus functional.
 */
const granted = new Set();
const subscribers = { analytics: [], functional: [], marketing: [] };

function grant(category) {
  if (granted.has(category)) return;
  granted.add(category);
  if (category === 'analytics') gtag('consent', 'update', { analytics_storage: 'granted' });
  if (category === 'marketing') gtag('consent', 'update', fields(ADS_FIELDS, 'granted'));
  (subscribers[category] || []).forEach((fn) => fn());
}

function withdraw(category) {
  if (!granted.has(category)) return;
  if (category === 'analytics') gtag('consent', 'update', { analytics_storage: 'denied' });
  if (category === 'marketing') gtag('consent', 'update', fields(ADS_FIELDS, 'denied'));
  // a loaded tag can't be unloaded: start again in the denied state
  window.location.reload();
}

function applyConsent(state) {
  if (!state) return;
  Object.keys(subscribers).forEach((category) => {
    if (state[category]) grant(category);
  });
  Object.keys(subscribers).forEach((category) => {
    if (!state[category]) withdraw(category);
  });
}

/*
 * Google Tag Manager. The source loads the container before consent, so it loads
 * ungated here too; Consent Mode defaults to denied, and the cookie notice's choice
 * grants analytics (performance cookies) and advertising (targeting cookies).
 */
function loadGtm() {
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ...fields(ADS_FIELDS, 'denied'),
  });
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`, { async: '' });
}

/*
 * Muneer accessibility toolbar. As on the source, it loads on the visitor's first
 * tap, click or key press (not before consent-gated: the source didn't gate it).
 */
function loadMuneerOnInteraction() {
  const events = ['touchstart', 'keydown', 'click'];
  const load = () => {
    events.forEach((e) => window.removeEventListener(e, load));
    document.documentElement.style.setProperty('--muneer-font-family', 'var(--body-font-family)');
    const script = document.createElement('script');
    script.type = 'module';
    script.src = MUNEER_LOADER;
    script.id = 'muneer-loader-js';
    document.head.append(script);
  };
  // check mode (local preview only) loads it straight away so the check can see it
  if (CHECK_MODE) load();
  else events.forEach((e) => window.addEventListener(e, load, { passive: true, once: true }));
}

export default function loadIntegrations() {
  if (!ACTIVE) return;
  if (CHECK_MODE) {
    window.excatIntegrations = {
      grantConsent: () => Object.keys(subscribers).forEach(grant),
    };
  }
  loadGtm();
  applyConsent(readConsent());
  window.addEventListener(CONSENT_EVENT, (e) => applyConsent(e.detail));
  loadMuneerOnInteraction();
}
