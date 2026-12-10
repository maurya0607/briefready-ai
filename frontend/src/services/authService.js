/**
 * Authentication service layer.
 *
 * IMPORTANT: Backend inspection confirmed that authentication endpoints
 * (e.g., POST /api/auth/login, POST /api/auth/register, GET /api/auth/me)
 * are NOT implemented in the backend yet.
 *
 * Therefore, this module provides a clearly labelled Frontend Demo Mode session
 * flow. It NEVER stores passwords in localStorage/sessionStorage and NEVER
 * pretends to perform cryptographic or server-side verification.
 */

const SESSION_KEY = 'briefready_demo_session_v1';

function computeInitials(name) {
  const parts = (name || 'Alex Rivera').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function nameFromEmail(email) {
  const local = (email || '').split('@')[0] || 'Alex Rivera';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function getStoredDemoSession() {
  try {
    const raw =
      window.localStorage.getItem(SESSION_KEY) ||
      window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Simulated demo sign-in (does not persist password).
 * Replace with `apiRequest('/auth/login', { method: 'POST', body: ... })`
 * once the backend authentication endpoint is available.
 */
export async function signInDemo({ email, password, rememberMe }) {
  if (!email?.trim() || !password) {
    throw new Error('Please enter both your email address and password.');
  }

  // Brief simulated network delay for realistic loading UX
  await new Promise((resolve) => setTimeout(resolve, 450));

  const cleanEmail = email.trim();
  const displayName =
    cleanEmail.toLowerCase() === 'alex@studionorth.co'
      ? 'Alex Rivera'
      : nameFromEmail(cleanEmail);

  const session = {
    name: displayName,
    email: cleanEmail,
    initials: computeInitials(displayName),
    isDemo: true,
    signedInAt: new Date().toISOString(),
  };

  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);

  const storage = rememberMe ? window.localStorage : window.sessionStorage;
  storage.setItem(SESSION_KEY, JSON.stringify(session));

  return session;
}

/**
 * Simulated demo registration (does not persist password).
 */
export async function signUpDemo({ name, email, password }) {
  if (!name?.trim() || !email?.trim() || !password) {
    throw new Error('Please fill in your name, email address, and password.');
  }

  await new Promise((resolve) => setTimeout(resolve, 450));

  const cleanName = name.trim();
  const session = {
    name: cleanName,
    email: email.trim(),
    initials: computeInitials(cleanName),
    isDemo: true,
    signedInAt: new Date().toISOString(),
  };

  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function signOutDemo() {
  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
}
