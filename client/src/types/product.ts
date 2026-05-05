export type Product = {
  _id: string
  title: string
  description: string
  price: number
  image: string
  category: string
  inStock: number
}

export type CartItem = Product & {
  quantity: number
}
