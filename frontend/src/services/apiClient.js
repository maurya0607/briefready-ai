const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Perform a JSON HTTP request against the configured BriefReady backend API.
 */
export async function apiRequest(endpoint, options = {}) {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 6000;
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
      const message = data?.error || data?.message || `Request failed (${response.status})`;
      throw new Error(message);
    }

    return data;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Checks whether the teammate's Express backend (/api/health) is reachable.
 * Matches backend/src/routes/analysisRoutes.js -> GET /api/health -> { status: "ok" }.
 */
export async function checkBackendHealth() {
  try {
    const res = await apiRequest('/health', { timeoutMs: 2500 });
    return {
      connected: res?.status === 'ok',
      status: res?.status || 'unknown',
      baseUrl: API_BASE_URL,
    };
  } catch (err) {
    return {
      connected: false,
      status: 'offline',
      baseUrl: API_BASE_URL,
      error: err.message,
    };
  }
}

export { API_BASE_URL };
