// src/components/order/CartSummary.jsx
import { cart } from "../../data/cart.js";

function CartSummary() {
  // Add up every line total (price * qty) with a for loop
  let subtotal = 0;
  for (let i = 0; i < cart.length; i++) {
    subtotal = subtotal + cart[i].price * cart[i].qty;
  }

  // Ternary: free delivery from Rs 3000, otherwise Rs 100
  const delivery = subtotal >= 3000 ? 0 : 100;
  const total = subtotal + delivery;

  return (
    <section className="cart-summary">
      <h2>Your box</h2>

      {cart.length === 0 ? (
        <p>Your box is empty. Add something yummy!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-row" key={item.id}>
              <span>
                {item.name} × {item.qty}
              </span>
              <span>Rs {item.price * item.qty}</span>
            </div>
          ))}

          <div className="cart-row">
            <span>Subtotal</span>
            <span>Rs {subtotal}</span>
          </div>

          <div className="cart-row">
            <span>Delivery</span>
            <span>{delivery === 0 ? "Free" : "Rs " + delivery}</span>
          </div>

          <div className="cart-row cart-total">
            <strong>Total</strong>
            <strong>Rs {total}</strong>
          </div>
        </>
      )}
    </section>
  );
}

export default CartSummary;