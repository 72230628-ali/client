import React, { useState, useEffect } from "react";
import "../styles/Cart.css";

 function Cart({ cart, onRemove, onUpdateQuantity, onClearCart }) {
  
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const newTotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotal(newTotal);
  }, [cart]);

  return (
    <section className="cart">
      <div className="cart-card">
        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <p className="cart-empty">Your MenStyle cart is empty.</p>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map((item) => (
                <li key={`${item.id}-${item.size}`} className="cart-item">
                  <div className="cart-item-main">
                    <h3>{item.name}</h3>
                    <p className="cart-item-details">
                      Size: {item.size} · ${item.price}
                    </p>
                  </div>

                  <div className="cart-item-actions">
                    <div className="cart-qty">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, item.size, item.quantity - 1)
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, item.size, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="cart-remove"
                      onClick={() => onRemove(item.id, item.size)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <p className="cart-total">
                Total: <span>${total.toFixed(2)}</span>
              </p>

              <div className="cart-summary-actions">
                <button onClick={onClearCart} className="btn-outline">
                  Clear Cart
                </button>

                <button
                  className="btn-primary"
                  onClick={() =>
                    alert("Checkout is not implemented in this demo.")
                  }
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
export default Cart;