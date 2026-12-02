const crypto = require('node:crypto');
const { redis, send, body, clean } = require('./_redis');
const capacity = 23;
const reserve = `
local prior = redis.call('GET',KEYS[1])
if prior then return prior end
if tonumber(redis.call('GET',KEYS[2]) or 0) + tonumber(ARGV[2]) > tonumber(ARGV[3]) then return false end
redis.call('INCRBY',KEYS[2],ARGV[2])
redis.call('SET',KEYS[1],ARGV[1])
return ARGV[1]`;

module.exports = async function orders(req, res) {
  try {
    if (req.method === 'GET') return send(res, 200, { left: capacity - Number(await redis('GET','orders:sold')) });
    if (req.method !== 'POST') return send(res,405,{error:'Метод недоступен'});
    const data = await body(req);
    if (data.action === 'wait') {
      const email = clean(data.email,254).toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res,400,{error:'Проверь почту'});
      await redis('SADD','concert:wait',email);
      return send(res,200,{ok:true});
    }
    const token = String(data.key || '');
    if (!/^[a-f0-9]{48}$/.test(token)) return send(res,400,{error:'Проверь личную ссылку'});
    const key = 'order:' + crypto.createHash('sha256').update(token).digest('hex');
    let record;
    if (data.action === 'create') {
      const qty = data.qty, name = clean(data.name,40);
      if (!Number.isInteger(qty) || qty < 1 || qty > 4 || !name) return send(res,400,{error:'Проверь имя и количество билетов'});
      const ticket = {name, qty, per:1000, total:qty*1000, created:Date.now(),code:'K1-'+crypto.randomBytes(5).toString('hex').toUpperCase()};
      record = await redis('EVAL',reserve,'2',key,'orders:sold',JSON.stringify(ticket),String(qty),String(capacity));
      if (!record) return send(res,409,{error:'На выбранное количество мест уже нет. Проверь остаток на странице концерта.'});
    } else {
      record = await redis('GET',key);
      if (!record) return send(res,404,{error:'Билет по этой ссылке не найден'});
    }
    if (data.action === 'design') {
      if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data.design || '') || data.design.length > 200000 || !Array.isArray(data.editor?.items) || JSON.stringify(data.editor).length>170000)
        return send(res,400,{error:'Рисунок слишком большой. Скачай его или упрости перед сохранением.'});
      await redis('SET',key+':design',JSON.stringify({design:data.design,editor:data.editor}));
    } else if (!['create','open'].includes(data.action)) return send(res,400,{error:'Неизвестное действие'});
    const design = await redis('GET',key+':design');
    return send(res,200,{...JSON.parse(record),...JSON.parse(design || '{}')});
  } catch (e) { return send(res,e.status || 503,{error:'Хранилище недоступно. Попробуй ещё раз.', code:e.message === 'storage_not_configured' ? 'storage_not_configured' : undefined}); }
};
