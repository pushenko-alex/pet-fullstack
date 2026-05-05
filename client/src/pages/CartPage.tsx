import { useCart } from '../store/cartStore'

export const CartPage = () => {
  const { items, totalPrice, addToCart, decreaseQuantity, removeFromCart, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <section className="page-section">
        <h1>Корзина</h1>
        <p className="muted">Ваша корзина пока пуста.</p>
      </section>
    )
  }

  return (
    <section className="page-section">
      <div className="row-between page-head">
        <div>
          <h1>Корзина</h1>
          <p className="muted">Проверьте выбранные товары и оформите заказ.</p>
        </div>
        <button className="button danger" onClick={clearCart}>
          Очистить корзину
        </button>
      </div>

      <div className="cart-list">
        {items.map((item) => (
          <article className="card cart-item" key={item._id}>
            <img src={item.image} alt={item.title} className="cart-image" />
            <div>
              <h3>{item.title}</h3>
              <p className="muted">${item.price} за шт.</p>
            </div>
            <div className="quantity-actions">
              <button className="button secondary" onClick={() => decreaseQuantity(item._id)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button className="button secondary" onClick={() => addToCart(item)}>
                +
              </button>
            </div>
            <strong>${item.price * item.quantity}</strong>
            <button className="button danger" onClick={() => removeFromCart(item._id)}>
              Удалить
            </button>
          </article>
        ))}
      </div>

      <div className="card total-box">
        <h2>Итого: ${totalPrice}</h2>
      </div>
    </section>
  )
}
