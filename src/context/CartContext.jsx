import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bellora-cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("bellora-cart", JSON.stringify(cart));
  }, [cart]);

  const add = (product, qty = 1) => {
    setCart((oldCart) => {
      const found = oldCart.find((item) => item.id === product.id);

      if (found) {
        return oldCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }

      return [...oldCart, { ...product, quantity: qty }];
    });
  };

  const update = (id, quantity) => {
    setCart((oldCart) =>
      oldCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  const remove = (id) => {
    setCart((oldCart) => oldCart.filter((item) => item.id !== id));
  };

  const clear = () => {
    setCart([]);
  };

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping =
    subtotal === 0 || subtotal >= 600 ? 0 : 30;

  const value = useMemo(
    () => ({
      cart,
      add,
      update,
      remove,
      clear,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping
    }),
    [cart, count, subtotal, shipping]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);