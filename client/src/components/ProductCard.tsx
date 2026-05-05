import { Link } from 'react-router-dom'
import { Product } from '../types/product'
import { useCart } from '../store/cartStore'

type ProductCardProps = {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart()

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
          <button className="button" onClick={() => addToCart(product)}>
            В корзину
          </button>
        </div>
      </div>
    </article>
  )
}
