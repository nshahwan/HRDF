/*
 * Cookie consent choice made in the site's cookie notice (blocks/footer/cookie-notice.js).
 * Uses the same storage keys as the previous www.hrdf.org.sa site, so returning
 * visitors keep the choice they already made there.
 *
 * Categories: analytics (performance cookies), functional, marketing (targeting cookies).
 */

const STORE_KEY = 'cookieConsent'; // 'accepted' | 'custom' | 'declined'
const PREFS_KEY = 'cookiePrefs'; // JSON { performance, functional, targeting } for 'custom'

export const CONSENT_EVENT = 'hrdf:consent';

const ALL = { analytics: true, functional: true, marketing: true };
const NONE = { analytics: false, functional: false, marketing: false };

/**
 * The visitor's stored choice, or null when they haven't chosen yet.
 * @returns {{analytics: boolean, functional: boolean, marketing: boolean}|null}
 */
export function readConsent() {
  try {
    const choice = localStorage.getItem(STORE_KEY);
    if (choice === 'accepted') return { ...ALL };
    if (choice === 'declined') return { ...NONE };
    if (choice === 'custom') {
      const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      return {
        analytics: Boolean(prefs.performance),
        functional: Boolean(prefs.functional),
        marketing: Boolean(prefs.targeting),
      };
    }
  } catch (e) {
    // storage unavailable: treat as no choice
  }
  return null;
}

function announce(state) {
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
}

/**
 * Stores a choice and tells the integrations about it.
 * @param {'accepted'|'custom'|'declined'} choice
 * @param {{performance: boolean, functional: boolean, targeting: boolean}} [prefs] for 'custom'
 */
export function saveConsent(choice, prefs) {
  try {
    localStorage.setItem(STORE_KEY, choice);
    if (choice === 'custom') localStorage.setItem(PREFS_KEY, JSON.stringify(prefs || {}));
    else localStorage.removeItem(PREFS_KEY);
    document.cookie = 'cookieConsent=true; max-age=31536000; path=/; SameSite=Lax';
  } catch (e) {
    // storage unavailable: the choice applies to this page view only
  }
  announce(readConsent() || (choice === 'accepted' ? { ...ALL } : { ...NONE }));
}

/** Forgets the choice (the notice's Undo) and withdraws any consent given. */
export function clearConsent() {
  try {
    localStorage.removeItem(STORE_KEY);
    localStorage.removeItem(PREFS_KEY);
    document.cookie = 'cookieConsent=; max-age=0; path=/';
  } catch (e) {
    // nothing stored
  }
  announce({ ...NONE });
}
