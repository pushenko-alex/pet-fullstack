import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../api/products'
import { Product } from '../types/product'
import { useCart } from '../store/cartStore'

export const ProductPage = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) {
      setNotFound(true)
      setLoading(false)
      setProduct(null)
      return
    }

    const controller = new AbortController()
    const { signal } = controller

    const loadProduct = async () => {
      try {
        setNotFound(false)
        setProduct(null)
        setError('')
        setLoading(true)
        const data = await getProductById(id, signal)
        setProduct(data)
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        if (!signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadProduct()

    return () => {
      controller.abort()
    }
  }, [id])

  if (loading) return <p>Загрузка модели телефона...</p>
  if (notFound) return <p>Отсутствует ID товара в адресной строке</p>
  if (error) return <p>{error}</p>
  if (!product) return <p>Модель телефона не найдена</p>

  return (
    <section className="product-view">
      <Link to="/" className="link-back">
        ← Вернуться к списку моделей
      </Link>

      <div className="product-layout card">
        <img src={product.image} alt={product.title} className="product-detail-image" />

        <div>
          <span className="badge">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="muted">{product.description}</p>
          <p className="price">${product.price}</p>
          <p>В наличии: {product.inStock}</p>
          <button className="button" onClick={() => addToCart(product)}>
            Добавить в корзину
          </button>
        </div>
      </div>
    </section>
  )
}
