// A pretend Cloudflare KV store, for the test server and test/mailbox.mjs.
export const pretendBox = (m = new Map()) => ({
  m, get: async (k, how) => m.has(k) ? how === 'stream' ? new Blob([m.get(k)]).stream() : new TextDecoder().decode(m.get(k)) : null,
  put: async (k, v) => { m.set(k, await new Response(v).arrayBuffer()); }, delete: async k => { m.delete(k); }, list: async ({ prefix }) => ({ keys: [...m.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })) }),
});
