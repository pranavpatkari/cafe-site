import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, addToCart, removeFromCart, clearCart } = useContext(CartContext);

  const [ordered, setOrdered] = useState(false);
  const [coffeeClaimed, setCoffeeClaimed] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const generateMessage = () => {
    let message = "🧾 *New Order*%0A%0A";

    cart.forEach((item) => {
      message += `• ${item.name} x${item.qty} = ₹${item.price * item.qty}%0A`;
    });

    message += `%0A💰 Total: ₹${total}%0A`;

    if (coffeeClaimed) {
      message += "%0A☕ Complimentary Coffee Included!";
    }

    return message;
  };

  const handleOrder = () => {
    if (cart.length === 0) return;

    const phone = "91XXXXXXXXXX"; // 🔥 replace with real number
    const msg = generateMessage();

    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");

    setOrdered(true);
    clearCart();
  };

  if (ordered) {
    return (
      <section className="cart" id="cart">
        <h2>✅ Order Sent!</h2>
        <p>We’ll confirm your order on WhatsApp ☕</p>

        {coffeeClaimed && (
          <p className="coffee-msg">
            ☕ Your complimentary coffee will be ready soon!
          </p>
        )}
      </section>
    );
  }

  return (
    <section className="cart" id="cart">
      <h2>Your Order</h2>

      {cart.length === 0 ? (
        <p>No items yet</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div key={i} className="cart-item">
              <span>
                {item.name} (₹{item.price})
              </span>

              <div>
                <button onClick={() => removeFromCart(item)}>-</button>
                <span> {item.qty} </span>
                <button onClick={() => addToCart(item)}>+</button>
              </div>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          {/* FREE COFFEE */}
          {total >= 60 && !coffeeClaimed && (
            <div className="coffee-offer">
              <p>🎁 You unlocked a free coffee!</p>
              <button onClick={() => setCoffeeClaimed(true)}>
                Claim Coffee
              </button>
            </div>
          )}

          {coffeeClaimed && (
            <p className="coffee-msg">
              ☕ Your coffee will be ready in a few minutes!
            </p>
          )}

          <button onClick={handleOrder}>
            Order on WhatsApp
          </button>
        </>
      )}
    </section>
  );
}
