import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Wishlist() {
  const { wishlist } = useContext(CartContext);

  return (
    <div>
      <h2>My Wishlist ❤️</h2>
      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((item, index) => (
          <p key={index}>
            {item.name} - ${item.price}
          </p>
        ))
      )}
    </div>
  );
}