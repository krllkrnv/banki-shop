export type BuyButtonState = 'idle' | 'processing' | 'inCart'

export interface Product {
  id: string
  title: string
  artist: string
  description: string
  price: number | null
  oldPrice: number | null
  sold: boolean
  defaultInCart: boolean
  image: string
  images: string[]
}

export type CartMap = Record<string, boolean>

export function getProductName(product: Product): string {
  return `${product.title} ${product.artist}`
}
