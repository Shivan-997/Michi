function parsePlaceLink(input) {
  let url;
  try { url = new URL(input.trim()); } catch { return { error: 'Bitte gib einen vollständigen Link ein.' }; }
  if (!['http:', 'https:'].includes(url.protocol)) return { error: 'Bitte verwende einen HTTP- oder HTTPS-Link.' };

  const result = { url: url.href, name: '', city: '', category: 'Sonstiges' };
  const host = url.hostname.toLowerCase();
  const isShortLink = host === 'maps.app.goo.gl' || (host === 'goo.gl' && url.pathname.startsWith('/maps'));
  const isGoogle = /^(?:(?:www|maps)\.)?google\.[a-z.]+$/.test(host);
  if (isShortLink) return { ...result, notice: 'Kurze Google-Maps-Links enthalten keine Ortsdaten. Bitte Name und Kategorie ergänzen oder einen vollständigen Maps-Link verwenden.' };
  if (!isGoogle || !(url.pathname.startsWith('/maps') || host.startsWith('maps.google.'))) {
    return { ...result, notice: 'Dieser Link wird gespeichert. Name und Kategorie bitte selbst ergänzen.' };
  }

  const pathMatch = url.pathname.match(/\/maps\/place\/([^/]+)/);
  let label = url.searchParams.get('query') || url.searchParams.get('q') || '';
  if (pathMatch) {
    try { label = decodeURIComponent(pathMatch[1].replace(/\+/g, ' ')); } catch { label = ''; }
  }
  const coordinateQuery = label.match(/^\s*(?:loc:)?(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/i);
  if (label && !coordinateQuery && !/^0x[\da-f]+:0x[\da-f]+$/i.test(label)) {
    const parts = label.split(',');
    result.name = parts.shift().trim();
    result.city = parts.join(',').trim();
    const text = label.toLocaleLowerCase();
    if (/anime|manga|otaku|ghibli|アニメ|まんが|漫画/.test(text)) result.category = 'Anime';
    else if (/restaurant|ramen|sushi|cafe|café|coffee|izakaya|food|bakery|レストラン|ラーメン|寿司|カフェ|居酒屋/.test(text)) result.category = 'Essen';
    else if (/electronics|electronic|computer|gaming|technology|tech shop|電気|電器|家電/.test(text)) result.category = 'Tech';
    else if (/museum|temple|shrine|castle|gallery|神社|寺院|博物館|美術館/.test(text)) result.category = 'Kultur';
  }

  let decoded = url.href;
  try { decoded = decodeURIComponent(decoded); } catch { /* Keep the original URL if it contains malformed escapes. */ }
  const point = decoded.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/i) || coordinateQuery;
  if (point) {
    const lat = Number(point[1]);
    const lon = Number(point[2]);
    if (Math.abs(lat) <= 90 && Math.abs(lon) <= 180) Object.assign(result, { lat, lon });
  }
  result.notice = result.name
    ? 'Vorschläge aus dem Link übernommen. Bitte vor dem Speichern prüfen.'
    : 'Im Link wurde kein Ortsname erkannt. Bitte Name und Kategorie ergänzen.';
  return result;
}

if (typeof module !== 'undefined') module.exports = { parsePlaceLink };
