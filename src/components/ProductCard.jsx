// import { useContext, useState } from "react";
// import { CartContext } from "../context/CartContext";

// function ProductCard({ product }) {
//   const { addToCart } = useContext(CartContext);
//   const [fav, setFav] = useState(false);

//   return (
//     <div className="product-card">
//       <h4>{product.name}</h4>
//       <p>₹{product.price}</p>

//       <div className="actions">
//         <button onClick={() => addToCart(product)}>Add to Cart</button>
//         <button onClick={() => setFav(!fav)}>
//           {fav ? "❤️" : "🤍"}
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ProductCard;

// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// function ProductCard({ product }) {
//   const { addToCart } = useContext(CartContext);

//   return (
//     <div className="product-card">
//       <h4>{product.name}</h4>
//       <p>₹{product.price}</p>

//       <button onClick={() => addToCart(product)}>
//         🛒 Add to Cart
//       </button>
//     </div>
//   );
// }

// export default ProductCard;


import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

export default function ProductCard({ p }) {
  const { addToCart, toggleFav, fav } = useContext(StoreContext);

  return (
    <div className="card">
      <h4>{p.name}</h4>
      <p>₹{p.price}</p>

      <div className="card-actions">
        <button onClick={() => addToCart(p)}>Add</button>
        <span onClick={() => toggleFav(p.id)}>
          {fav.includes(p.id) ? "❤️" : "🤍"}
        </span>
      </div>
    </div>
  );
}


