import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("YOUR_PUBLIC_KEY"); // 🔑 replace later

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const handleCheckout = async () => {
    const stripe = await stripePromise;

    await stripe.redirectToCheckout({
      lineItems: [
        {
          price: "price_id", // 🔑 replace from Stripe dashboard
          quantity: 1,
        },
      ],
      mode: "payment",
      successUrl: window.location.origin,
      cancelUrl: window.location.origin,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              <p>
                {item.name} - ${item.price}
              </p>
              <button onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ${total}</h3>

          <button
            onClick={handleCheckout}
            style={{
              marginTop: "10px",
              background: "green",
              color: "white",
              padding: "10px",
            }}
          >
            Pay Now 💳
          </button>
        </>
      )}
    </div>
  );
}