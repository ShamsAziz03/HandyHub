const memoryStorage = new Map<string, string>()

function getLocalStorage(): Storage | null {
  if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
    return globalThis.localStorage
  }
  return null
}

export function readStorage<T>(key: string, fallback: T): T {
  const ls = getLocalStorage()
  const raw = ls ? ls.getItem(key) : memoryStorage.get(key) ?? null
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T): void {
  const serialized = JSON.stringify(value)
  const ls = getLocalStorage()
  if (ls) {
    ls.setItem(key, serialized)
  } else {
    memoryStorage.set(key, serialized)
  }
}

export function removeStorage(key: string): void {
  const ls = getLocalStorage()
  if (ls) {
    ls.removeItem(key)
  } else {
    memoryStorage.delete(key)
  }
}

export function clearMemoryStorage(): void {
  memoryStorage.clear()
}
