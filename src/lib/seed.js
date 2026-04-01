export function hashString(value) {
  let hash = 2166136261

  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i)
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24)
  }

  return hash >>> 0
}

export async function getVisitorIp() {
  try {
    const response = await fetch('https://api.ipify.org?format=json', {
      cache: 'no-store'
    })

    if (!response.ok) {
      return null
    }

    const data = await response.json()
    return typeof data.ip === 'string' ? data.ip : null
  } catch {
    return null
  }
}

export function getUserSeed() {
  const parts = [
    navigator.userAgent,
    navigator.language,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    String(window.screen.width),
    String(window.screen.height)
  ]

  return hashString(parts.join('|'))
}

export function pickScenario(items, seed, offset = 0) {
  if (!items.length) {
    return null
  }

  const index = (seed + offset) % items.length
  return items[index]
}

export function pickStablePageIndex(identifier, totalPages) {
  if (!identifier || totalPages <= 0) {
    return 0
  }

  return hashString(String(identifier)) % totalPages
}
