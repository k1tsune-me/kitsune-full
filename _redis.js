// Общий помощник: Upstash Redis через REST (подключается в Vercel → Storage → Upstash Redis).
// Переменные окружения Vercel добавит сам: KV_REST_API_URL/KV_REST_API_TOKEN или UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(...cmd) {
  if (!URL_ || !TOKEN) { const e = new Error('storage_not_configured'); e.status = 503; throw e; }
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd)
  });
  const j = await r.json();
  if (!r.ok || j.error || !Object.hasOwn(j,'result')) { const e = new Error('storage_unavailable'); e.status = 500; throw e; }
  return j.result;
}

function ip(req) {
  return String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'anon').split(',')[0].trim();
}

// не чаще одного раза в N секунд с одного адреса
async function limit(req, key, seconds) {
  const ok = await module.exports.redis('SET', `rl:${key}:${ip(req)}`, '1', 'NX', 'EX', String(seconds));
  return ok === 'OK';
}

function send(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  let raw = '';
  for await (const chunk of req) { raw += chunk; if (raw.length > 400000) break; }
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
}

const clean = (s, n) => String(s || '').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

module.exports = { redis, limit, send, body, clean };
