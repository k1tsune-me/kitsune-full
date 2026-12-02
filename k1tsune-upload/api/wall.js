// Стена билетов: GET — последние 24 билета, POST — повесить свой (JPEG до ~120 КБ).
const { redis, limit, send, body, clean } = require('./_redis');

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const raw = await redis('LRANGE', 'wall', '0', '23');
      return send(res, 200, { items: (raw || []).map((s) => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean) });
    }
    if (req.method === 'POST') {
      const b = await body(req);
      const name = clean(b.name, 24) || 'гость';
      const img = String(b.img || '');
      if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(img)) return send(res, 400, { error: 'Нужна картинка билета' });
      if (img.length > 160000) return send(res, 400, { error: 'Картинка слишком большая' });
      if (!(await limit(req, 'wall', 60))) return send(res, 429, { error: 'too_fast' });
      await redis('LPUSH', 'wall', JSON.stringify({ name, img, ts: Date.now() }));
      await redis('LTRIM', 'wall', '0', '59');
      return send(res, 200, { ok: true });
    }
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'method_not_allowed' });
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
