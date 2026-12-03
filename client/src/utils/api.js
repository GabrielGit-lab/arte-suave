const API_BASE = '/api';

const RETRYABLE_STATUSES = new Set([502, 503, 504]);

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('artesuave_token');
  const maxRetries = options.method === 'GET' || !options.method ? 3 : 1;

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let lastError;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
      });

      // Retry automatically if Render is waking up or deploying (502/503/504)
      if (RETRYABLE_STATUSES.has(response.status) && attempt < maxRetries) {
        await wait(1500 * (attempt + 1));
        continue;
      }

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || 'Ocorreu um erro na requisição');
      }

      return data;
    } catch (err) {
      lastError = err;
      const isNetworkError = err instanceof TypeError || err.name === 'AbortError';
      if (isNetworkError && attempt < maxRetries) {
        await wait(1500 * (attempt + 1));
        continue;
      }
      throw err;
    }
  }

  throw lastError || new Error('Servidor temporariamente indisponível. Tente novamente.');
}

export const api = {
  get: (endpoint) => apiRequest(endpoint, { method: 'GET' }),
  post: (endpoint, body) => apiRequest(endpoint, { method: 'POST', body: JSON.stringify(body) }),
  put: (endpoint, body) => apiRequest(endpoint, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (endpoint) => apiRequest(endpoint, { method: 'DELETE' }),
};
