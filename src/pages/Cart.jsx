// import { products } from "../data/products";
// import CategorySection from "../components/CategorySection";
// import "../styles/Products.css";

// function Products() {
//   return (
//     <>
//       <CategorySection title="🥥 Coconut Water" products={products} category="water" />
//       <CategorySection title="🍬 Coconut Sweets" products={products} category="sweets" />
//       <CategorySection title="🧴 Coconut Oil" products={products} category="oil" />
//       <CategorySection title="🥛 Coconut Milk" products={products} category="milk" />
//       <CategorySection title="🌴 Raw Coconut Materials" products={products} category="raw" />
//     </>
//   );
// }

// export default Products;

import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, changeQty, total } = useContext(StoreContext);

  return (
    <div className="cart">
      {cart.map(i => (
        <div key={i.id} className="cart-row">
          <p>{i.name}</p>
          <div>
            <button onClick={() => changeQty(i.id, -1)}>-</button>
            {i.qty}
            <button onClick={() => changeQty(i.id, 1)}>+</button>
          </div>
          <p>₹{i.price * i.qty}</p>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
      <Link to="/checkout">Checkout</Link>
    </div>
  );
}

