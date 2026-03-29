import Groq from 'groq-sdk';

let _groq: Groq | null = null;

/**
 * Lazy-load the Groq client to prevent initialization crashes.
 * If the GROQ_API_KEY is missing, we'll return a placeholder key 
 * to allow the route POST logic to handle the error gracefully with a JSON message.
 */
function getGroq() {
  if (!_groq) {
    const key = process.env.GROQ_API_KEY || 'missing_key_fallback';
    _groq = new Groq({ apiKey: key });
  }
  return _groq;
}

// Export a Proxy that forwards to the lazily initialized client.
export const groq = new Proxy({} as Groq, {
  get(target, prop, receiver) {
    const client = getGroq();
    const value = Reflect.get(client, prop, client);
    return typeof value === 'function' ? value.bind(client) : value;
  }
});
