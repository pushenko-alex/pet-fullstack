import { useEffect, useState } from 'react'
import { getProducts } from '../api/products'
import { Product } from '../types/product'
import { ProductCard } from '../components/ProductCard'

export const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  if (loading) return <p>Загрузка моделей...</p>
  if (error) return <p>{error}</p>

  return (
    <section className="page-section">
      <div className="page-head">
        <h1>Модели телефонов</h1>
      </div>

      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  )
}
