import { useSyncExternalStore } from 'react'

// Tiny wishlist store. Works anywhere, no Provider needed.
// Saved in localStorage, so likes stay after refresh and across tabs.
const KEY = 'divyam-wishlist'
const listeners = new Set()

function read() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

let items = read()

function emit() {
  try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* storage blocked */ }
  listeners.forEach((l) => l())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      items = read()
      listeners.forEach((l) => l())
    }
  })
}

const getSnapshot = () => items

export function toggleWishlist(id) {
  items = items.includes(id) ? items.filter((i) => i !== id) : [...items, id]
  emit()
}

export function useWishlist() {
  const list = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  return {
    items: list,
    count: list.length,
    has: (id) => list.includes(id),
    toggle: toggleWishlist,
  }
}
