import { Link } from 'react-router-dom'
import { Product } from '../types/product'
import { useCart } from '../store/cartStore'

type ProductCardProps = {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, addToCartPreorder } = useCart()

  const handleAddToCart = () => {
    const status = addToCart(product)

    if (status === 'preorder') {
      const shouldAddPreorder = confirm(
        'Товар в наличии закончился. Добавить следующую модель под заказ?'
      )

      if (shouldAddPreorder) {
        addToCartPreorder(product)
      }
    }
  }

  return (
    <article className="card product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="card-body">
        <span className="badge">{product.category}</span>
        <h3>{product.title}</h3>
        <p className="muted">{product.description}</p>
        <div className="row-between card-footer">
          <strong>${product.price}</strong>
          <span>В наличии: {product.inStock}</span>
        </div>
        <div className="actions">
          <Link to={`/products/${product._id}`} className="button secondary">
            Смотреть
          </Link>
          <button className="button" onClick={handleAddToCart}>
            В корзину
          </button>
        </div>
      </div>
    </article>
  )
}
