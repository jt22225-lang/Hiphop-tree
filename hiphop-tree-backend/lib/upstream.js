// Retry wrapper for Wikipedia and Wikidata calls made while a visitor waits.
// Retries 429, 5xx and network/timeouts, honouring Retry-After; anything still failing becomes
// UpstreamUnavailableError so routes can answer 503 instead of pretending the data is missing.

const DEFAULT_RETRIES = 2;
const DEFAULT_MAX_WAIT_MS = 10000;
const DEFAULT_WAIT_SECONDS = 2;

class UpstreamUnavailableError extends Error {
  constructor(service, cause, retryAfterSeconds) {
    super(`${service} temporarily unavailable: ${cause}`);
    this.service = service;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

// No response at all (timeout, DNS, reset) or a 429/5xx is worth retrying; other 4xx are not
function isTransient(err) {
  const status = err.response?.status;
  return !err.response || status === 429 || status >= 500;
}

function retryAfterSeconds(err) {
  const seconds = Number.parseInt(err.response?.headers?.['retry-after'], 10);
  return Number.isFinite(seconds) && seconds > 0 ? seconds : DEFAULT_WAIT_SECONDS;
}

async function withRetry(service, fn, { retries = DEFAULT_RETRIES, maxWaitMs = DEFAULT_MAX_WAIT_MS } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (!isTransient(err)) throw err;
      const waitSeconds = retryAfterSeconds(err);
      const cause = err.response ? `status ${err.response.status}` : (err.code || err.message);
      if (attempt >= retries) throw new UpstreamUnavailableError(service, cause, waitSeconds);
      const waitMs = Math.min(waitSeconds * 1000, maxWaitMs);
      console.warn(`[${service}] ${cause}; retrying in ${waitMs}ms (${retries - attempt} left)`);
      await new Promise(resolve => setTimeout(resolve, waitMs));
    }
  }
}

module.exports = { withRetry, UpstreamUnavailableError, isTransient };
