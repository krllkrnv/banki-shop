export type BuyButtonState = 'idle' | 'processing' | 'inCart'

export interface Product {
  id: string
  name: string
  description: string
  price: number | null
  oldPrice: number | null
  sold: boolean
  defaultInCart: boolean
  image: string
  images: string[]
}

export type CartMap = Record<string, boolean>
