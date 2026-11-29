function parseChannel(html, channel) {
  const items = []

  // Each post is wrapped in a block with data-post="channel/ID"
  const postRegex = /data-post="([^"]+)"[\s\S]*?(?=data-post="|<\/section>|$)/g
  let match

  while ((match = postRegex.exec(html)) !== null) {
    const postId = match[1] // e.g. "zdorplus/42"
    if (!postId.startsWith(channel + '/') || !/^\d+$/.test(postId.split('/')[1])) continue
    const block = match[0]

    // Skip service/admin messages (channel created, pinned, etc.)
    if (/tgme_widget_message[_\s]service/.test(block)) continue

    // Extract image from background-image style on the photo wrap
    const imageMatch = block.match(/tgme_widget_message_photo_wrap[^>]*style="[^"]*background-image:url\('([^']+)'\)/)
    const image = imageMatch ? imageMatch[1] : null

    // Extract text — take first non-empty text node inside message_text div
    const textMatch = block.match(/class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/)
    let title = ''
    if (textMatch) {
      // Strip HTML tags and decode basic entities
      title = textMatch[1]
        .replace(/<br\s*\/?>/gi, ' ')
        .replace(/<[^>]+>/g, '')
        .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(parseInt(code, 10)))
        .replace(/&#x([0-9a-fA-F]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .trim()
    }

    // Skip posts with no text and no image, or known service message texts
    if (!title && !image) continue
    const SERVICE_TEXTS = /^(channel created|канал создан|pinned message|закреплено сообщение)$/i
    if (SERVICE_TEXTS.test(title.trim())) continue

    // Extract datetime
    const dateMatch = block.match(/datetime="([^"]+)"/)
    const createdAt = dateMatch ? dateMatch[1] : new Date().toISOString()

    const idNum = parseInt(postId.split('/')[1], 10)

    items.push({
      id: idNum,
      url: `https://t.me/${postId}`,
      image,
      title: title || '—',
      createdAt,
    })
  }

  return items.reverse().slice(0, 10)
}


let cached = [];
let updated = 0;

export default async function news(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET') return res.writeHead(405).end();
  if (Date.now() - updated > 3600000) {
    try {
      const response = await fetch('https://t.me/s/zdorplus', { signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error('Channel unavailable');
      const items = parseChannel(await response.text(), 'zdorplus');
      if (!items.length) throw new Error('No posts');
      cached = items;
      updated = Date.now();
    } catch {
      if (!cached.length) return res.writeHead(502).end();
    }
  }
  res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' }).end(JSON.stringify(cached));
}
