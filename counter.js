// Счётчики: visits — посетители Лисьей норы, fed — сколько раз всем сайтом покормили лису.
// GET /api/counter?key=visits — узнать; &hit=1 — прибавить один.
const { redis, limit, send } = require('./_redis');
const KEYS = ['visits', 'fed'];

module.exports = async (req, res) => {
  try {
    const u = new URL(req.url, 'http://x');
    const key = u.searchParams.get('key');
    if (!KEYS.includes(key)) return send(res, 400, { error: 'unknown_key' });
    let value;
    if (u.searchParams.get('hit') === '1' && (await limit(req, 'c-' + key, key === 'fed' ? 2 : 1800))) {
      value = await redis('INCR', 'count:' + key);
    } else {
      value = Number(await redis('GET', 'count:' + key)) || 0;
    }
    return send(res, 200, { value });
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
