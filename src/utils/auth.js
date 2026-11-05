import { ref, readonly } from 'vue';

/**
 * In-Memory Authentication State Store
 *
 * SECURITY BEST PRACTICE:
 * Never store JWT access tokens in localStorage or sessionStorage, as any XSS vulnerability
 * allows an attacker to extract them via `localStorage.getItem()`.
 *
 * Instead, store short-lived access tokens IN MEMORY (cleared when the tab closes or refreshes),
 * and rely on HttpOnly, Secure, SameSite cookies for long-lived refresh tokens.
 */

// In-memory state (invisible to localStorage and sessionStorage inspection)
const _accessToken = ref(null);
const _currentUser = ref(null);

export const authState = {
  // Readonly exposures prevent components from mutating state directly
  accessToken: readonly(_accessToken),
  currentUser: readonly(_currentUser),

  /**
   * Check whether an active session exists in memory.
   * @returns {boolean}
   */
  isAuthenticated() {
    return !!_accessToken.value;
  },

  /**
   * Store short-lived access token and user metadata in memory.
   * @param {string} token
   * @param {object|null} user
   */
  setSession(token, user = null) {
    _accessToken.value = token;
    _currentUser.value = user;
  },

  /**
   * Clear in-memory session upon logout.
   */
  clearSession() {
    _accessToken.value = null;
    _currentUser.value = null;
  },

  /**
   * Retrieve current short-lived access token.
   * @returns {string|null}
   */
  getToken() {
    return _accessToken.value;
  },
};

export default authState;

