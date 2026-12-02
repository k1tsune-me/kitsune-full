// Анкета для друзей (бывшая гостевая): GET — последние 60 анкет, POST — новая анкета.
const { redis, limit, send, body, clean } = require('./_redis');
const TEXT = { color: 60, food: 60, animal: 60, dream: 80, song: 80, think: 140, wish: 140 };
const CHOICE = { season: ['зима', 'весна', 'лето', 'осень'], sun: ['рассвет', 'закат'], sticker: ['heart', 'star', 'flower', 'note'] };

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const raw = await redis('LRANGE', 'ank', '0', '59');
      return send(res, 200, { items: (raw || []).map((s) => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean) });
    }
    if (req.method === 'POST') {
      const b = await body(req);
      const item = {};
      const name = clean(b.name, 24); if (name) item.name = name;
      let answered = name ? 1 : 0;
      for (const [k, max] of Object.entries(TEXT)) {
        const v = clean(b[k], max);
        if (!v) continue;
        if (/https?:\/\/|www\./i.test(v)) return send(res, 400, { error: 'Ссылки в анкете нельзя' });
        item[k] = v; answered++;
      }
      for (const [k, opts] of Object.entries(CHOICE)) if (opts.includes(b[k])) { item[k] = b[k]; if (k !== 'sticker') answered++; }
      if (!answered) return send(res, 400, { error: 'Анкета пустая' });
      if (!(await limit(req, 'ank', 30))) return send(res, 429, { error: 'too_fast' });
      item.ts = Date.now();
      await redis('LPUSH', 'ank', JSON.stringify(item));
      await redis('LTRIM', 'ank', '0', '499');
      return send(res, 200, { item });
    }
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'method_not_allowed' });
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
