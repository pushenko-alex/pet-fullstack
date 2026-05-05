import { create } from 'zustand'
import { CartItem, Product } from '../types/product'

type CartState = {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  addToCart: (product: Product) => 'added' | 'preorder'
  addToCartPreorder: (product: Product) => void
  decreaseQuantity: (productId: string) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,

  addToCart: (product) => {
    const existingItems = get().items
    const existingItem = existingItems.find((item) => item._id === product._id)

    if (existingItem && existingItem.quantity >= product.inStock) {
      return 'preorder'
    }

    const items = existingItem
      ? existingItems.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [...existingItems, { ...product, quantity: 1 }]

    set({
      items,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    })

    return 'added'
  },

  addToCartPreorder: (product) => {
    const existingItems = get().items
    const existingItem = existingItems.find((item) => item._id === product._id)

    const items = existingItem
      ? existingItems.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [...existingItems, { ...product, quantity: 1 }]

    set({
      items,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    })
  },

  decreaseQuantity: (productId) => {
    const items = get()
      .items.map((item) => (item._id === productId ? { ...item, quantity: item.quantity - 1 } : item))
      .filter((item) => item.quantity > 0)

    set({
      items,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    })
  },

  removeFromCart: (productId) => {
    const items = get().items.filter((item) => item._id !== productId)

    set({
      items,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    })
  },

  clearCart: () => {
    set({ items: [], totalItems: 0, totalPrice: 0 })
  }
}))