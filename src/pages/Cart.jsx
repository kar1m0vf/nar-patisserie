import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { useCart } from '../context/CartContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatPrice } from '../utils/format';

export function Cart() {
  const [message, setMessage] = useState({ text: '', type: '' });
  const {
    detailedCart,
    totalCount,
    totalPrice,
    changeCartQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  usePageMeta({
    page: 'cart',
    title: 'Nar Patisserie - Shopping Cart',
    description: 'Nar Patisserie shopping cart: review selected desserts and place an order.'
  });

  const handleOrderSubmit = event => {
    event.preventDefault();

    if (detailedCart.length === 0) {
      setMessage({ text: 'Add items to the cart first.', type: 'error' });
      return;
    }

    setMessage({
      text: 'Order placed. A manager will contact you to confirm it.',
      type: 'success'
    });

    clearCart();
  };

  return (
    <main>
      <PageHero eyebrow="Checkout" title="Shopping Cart">
        Review the selected items, change quantities, and place a simple demo order.
      </PageHero>

      <section className="section">
        <div className="container cart-layout">
          <div className="cart-panel">
            <div className="panel-header">
              <h2>Selected Items</h2>
              <button className="text-button" type="button" onClick={clearCart}>Clear Cart</button>
            </div>

            <div className="cart-items">
              {detailedCart.map(item => (
                <article className="cart-item" key={item.product.id}>
                  <img src={item.product.image} alt={item.product.name} referrerPolicy="no-referrer" />

                  <div className="cart-item-info">
                    <span>
                      {item.product.categoryName}
                      {item.product.weight ? ` / ${item.product.weight}` : ''}
                    </span>
                    <h3>{item.product.name}</h3>
                    <p>{formatPrice(item.product.price)} each</p>
                  </div>

                  <div className="quantity-control" aria-label="Quantity">
                    <button type="button" onClick={() => changeCartQuantity(item.product.id, 'decrease')}>&minus;</button>
                    <strong>{item.quantity}</strong>
                    <button type="button" onClick={() => changeCartQuantity(item.product.id, 'increase')}>+</button>
                  </div>

                  <strong className="cart-item-total">
                    {formatPrice(item.product.price * item.quantity)}
                  </strong>

                  <button className="remove-btn" type="button" onClick={() => removeFromCart(item.product.id)}>
                    Remove
                  </button>
                </article>
              ))}
            </div>

            {detailedCart.length === 0 && (
              <div className="empty-state">
                <h3>Your Cart Is Empty</h3>
                <p>Add desserts or drinks from the catalog to place an order.</p>
                <Link className="btn btn-primary" to="/catalog">Go to Catalog</Link>
              </div>
            )}
          </div>

          <aside className="order-panel">
            <h2>Order Details</h2>

            <div className="summary-box">
              <div><span>Items</span><strong>{totalCount}</strong></div>
              <div><span>Total</span><strong>{formatPrice(totalPrice)}</strong></div>
            </div>

            <form className="order-form" onSubmit={handleOrderSubmit}>
              <button className="btn btn-primary full-width" type="submit">Place Order</button>
              <p className={`form-message${message.type ? ` ${message.type}` : ''}`}>{message.text}</p>
            </form>
          </aside>
        </div>
      </section>
    </main>
  );
}
