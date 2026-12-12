/** Fire-and-forget click count. The endpoint is a no-op without analytics KV. */
export function trackClick(url: string, title: string) {
  if (!url.startsWith('http')) return
  fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url, title }),
    keepalive: true
  }).catch(() => {})
}
