import { Product } from '../types/product'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch(`${API_URL}/products`)
  if (!response.ok) {
    throw new Error('Failed to load products')
  }
  return response.json()
}

export const getProductById = async (id: string, signal?: AbortSignal): Promise<Product> => {
  const response = await fetch(`${API_URL}/products/${id}`, { signal })
  if (!response.ok) {
    throw new Error('Failed to load product')
  }
  return response.json()
}
