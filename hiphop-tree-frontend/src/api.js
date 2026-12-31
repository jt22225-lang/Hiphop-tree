// Small JSON client over fetch. Same shape the app used from axios: resolves to { data }; a non-2xx answer
// rejects with err.response = { status, data }, and a timeout rejects with err.code 'ECONNABORTED'.
async function request(url, { timeout, ...options } = {}) {
  const abort = timeout ? new AbortController() : null;
  const timer = abort && setTimeout(() => abort.abort(), timeout);
  try {
    let res, text;
    try {
      res = await fetch(url, { ...options, ...(abort ? { signal: abort.signal } : {}) });
      text = await res.text();
    } catch (e) {
      if (abort?.signal.aborted) throw Object.assign(new Error(`timeout of ${timeout}ms exceeded`), { code: 'ECONNABORTED' });
      throw new Error('Network Error');
    }
    let data = text;
    try { data = JSON.parse(text); } catch { /* not JSON: keep the text */ }
    if (!res.ok) throw Object.assign(new Error(`Request failed with status code ${res.status}`), { response: { status: res.status, data } });
    return { data };
  } finally {
    clearTimeout(timer);
  }
}

const api = {
  get: (url, options) => request(url, options),
  post: (url, body) => request(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
};
export default api;
