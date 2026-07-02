import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // 💰 preço com desconto (TOTAL REAL)
  const getOfferPrice = (item) =>
    item.variations?.[0]?.offer_price || 0;

  // 💰 preço original (parcelamento)
  const getPrice = (item) =>
    item.variations?.[0]?.price || 0;

  // 🔥 TOTAL FINAL (usa offer_price)
  const total = cart.reduce((acc, item) => {
    return acc + getOfferPrice(item) * (item.quantity || 0);
  }, 0);

  const subtotal = cart.reduce((acc, item) => {
    return acc + getPrice(item) * (item.quantity || 0);
  }, 0);

  

  // 📦 total de itens
  const totalItems = cart.reduce(
    (acc, item) => acc + (item.quantity || 0),
    0
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function increase(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decrease(id) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increase,
        decrease,
        totalItems,
        subtotal,
        total,
        getPrice,
        getOfferPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}