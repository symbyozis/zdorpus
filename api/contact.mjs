export default async function contact(req, res) {
  const origin = req.headers.origin;
  if (origin && origin === process.env.SITE_ORIGIN) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  }
  if (req.method === 'OPTIONS') return res.writeHead(204).end();
  if (req.method !== 'POST') return res.writeHead(405, { Allow: 'POST' }).end();
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return res.writeHead(415).end();
  let body = req.body;
  try {
    if (body === undefined) {
      let raw = '';
      for await (const chunk of req) {
        raw += chunk.toString('binary');
        if (raw.length > 32768) return res.writeHead(413).end();
      }
      body = Buffer.from(raw, 'binary').toString('utf8');
    }
    if (typeof body === 'string') body = JSON.parse(body);
  } catch {
    return res.writeHead(400).end();
  }
  if (typeof body?.text !== 'string' || !body.text.trim() || body.text.length > 4096) return res.writeHead(400).end();
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = process.env;
  if (!token || !chatId) return res.writeHead(503).end();
  try {
    const response = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: body.text }),
      signal: AbortSignal.timeout(10000),
    });
    const delivered = response.ok && (await response.json()).ok;
    res.writeHead(delivered ? 204 : 502).end();
  } catch {
    res.writeHead(502).end();
  }
}
