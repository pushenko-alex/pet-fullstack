import { useState } from 'react'
import { useCart } from '../store/cartStore'
import { ConfirmModal } from '../components/ConfirmModal'

export const CartPage = () => {
  const { items, totalPrice, addToCart, addToCartPreorder, decreaseQuantity, removeFromCart, clearCart } = useCart()
  const [pendingPreorderItemId, setPendingPreorderItemId] = useState<string | null>(null)

  const handleIncrease = (item: (typeof items)[number]) => {
    const status = addToCart(item)

    if (status === 'preorder') {
      setPendingPreorderItemId(item._id)
    }
  }

  const handleConfirmPreorder = () => {
    const pendingItem = items.find((item) => item._id === pendingPreorderItemId)

    if (pendingItem) {
      addToCartPreorder(pendingItem)
    }

    setPendingPreorderItemId(null)
  }

  const handleCancelPreorder = () => {
    setPendingPreorderItemId(null)
  }

  if (items.length === 0) {
    return (
      <section className="page-section">
        <h1>Корзина</h1>
        <p className="muted">Ваша корзина пока пуста.</p>
      </section>
    )
  }

  return (
    <>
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
          {items.map((item) => {
            const inStockQuantity = Math.min(item.quantity, item.inStock)
            const preorderQuantity = Math.max(item.quantity - item.inStock, 0)

            return (
              <article className="card cart-item" key={item._id}>
                <img src={item.image} alt={item.title} className="cart-image" />
                <div>
                  <h3>{item.title}</h3>
                  <p className="muted">${item.price} за шт.</p>
                  <p className="stock-line">В наличии: {inStockQuantity} шт.</p>
                  {preorderQuantity > 0 && (
                    <p className="preorder-line">Под заказ: {preorderQuantity} шт.</p>
                  )}
                </div>
                <div className="quantity-actions">
                  <button className="button secondary" onClick={() => decreaseQuantity(item._id)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button className="button secondary" onClick={() => handleIncrease(item)}>
                    +
                  </button>
                </div>
                <strong>${item.price * item.quantity}</strong>
                <button className="button danger" onClick={() => removeFromCart(item._id)}>
                  Удалить
                </button>
              </article>
            )
          })}
        </div>

        <div className="card total-box">
          <h2>Итого: ${totalPrice}</h2>
        </div>
      </section>

      <ConfirmModal
        isOpen={pendingPreorderItemId !== null}
        title="Товар закончился"
        message="Эта модель больше не доступна со склада. Добавить следующую единицу под заказ?"
        onConfirm={handleConfirmPreorder}
        onCancel={handleCancelPreorder}
      />
    </>
  )
}
