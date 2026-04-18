import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";   // ✅ NEW
import "../App.css";

const products = [
  { id: 1, name: "Shoes", price: 100 },
  { id: 2, name: "Shirt", price: 50 },
  { id: 3, name: "Watch", price: 200 },
];

export default function Home() {
  const { addToCart, addToWishlist } = useContext(CartContext);

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <div className="product" key={p.id}>
          
          {/* ✅ CLICKABLE PRODUCT NAME */}
          <h3>
            <Link to={`/product/${p.id}`}>{p.name}</Link>
          </h3>

          <p>${p.price}</p>

          <button onClick={() => addToCart(p)}>Add to Cart</button>

          <button
            onClick={() => addToWishlist(p)}
            style={{
              marginLeft: "10px",
              background: "pink",
              color: "black",
            }}
          >
            ❤️ Wishlist
          </button>

        </div>
      ))}
    </div>
  );
}