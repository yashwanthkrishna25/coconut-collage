import { createContext, useState } from "react";

export const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [fav, setFav] = useState([]);

  const addToCart = (p) => {
    const exist = cart.find(i => i.id === p.id);
    exist
      ? setCart(cart.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
      : setCart([...cart, { ...p, qty: 1 }]);
  };

  const changeQty = (id, delta) => {
    setCart(
      cart
        .map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
        .filter(i => i.qty > 0)
    );
  };

  const toggleFav = (id) => {
    setFav(fav.includes(id) ? fav.filter(f => f !== id) : [...fav, id]);
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <StoreContext.Provider value={{ cart, fav, addToCart, changeQty, toggleFav, total }}>
      {children}
    </StoreContext.Provider>
  );
}