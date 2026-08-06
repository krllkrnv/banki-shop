import { CartMap } from '@/types/product'

const STORAGE_KEY = 'banki-shop-cart'

export function loadCart(fallback: CartMap = {}): CartMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { ...fallback }
    }
    const parsed = JSON.parse(raw) as CartMap
    return { ...fallback, ...parsed }
  } catch (error) {
    return { ...fallback }
  }
}

export function saveCart(cart: CartMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  } catch (error) {
    // ignore quota / private mode errors
  }
}
