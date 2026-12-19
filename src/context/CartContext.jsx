
import {
  createContext,
  useContext,
  useMemo,
  useState,
  useCallback,
  useEffect,
} from "react";

import { useAuth } from "./useAuth";
import { databaseURL } from "../firebase";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { uid, token } = useAuth();

  const [cartItems, setCartItems] = useState([]);

  // User-specific Firebase URL
  const getCartUrl = () => {
    if (!uid || !token) return null;

    return `${databaseURL}/carts/${uid}.json?auth=${encodeURIComponent(token)}`;
  };

  // Fetch cart from Firebase
  const fetchCart = useCallback(async () => {
    const url = getCartUrl();

    if (!url) {
      setCartItems([]);
      return;
    }

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch cart");
      }

      const data = await response.json();

      setCartItems(data ? Object.values(data) : []);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  }, [uid, token]);

  // Add product to cart
  const addToCart = useCallback(async (product) => {
    const url = getCartUrl();

    if (!url) return;

    try {
      const existingProduct = cartItems.find(
        (item) => item.title === product.title
      );

      let updatedCart;

      if (existingProduct) {
        updatedCart = cartItems.map((item) =>
          item.title === product.title
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [
          ...cartItems,
          { ...product, quantity: 1 },
        ];
      }

      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedCart),
      });

      if (!response.ok) {
        throw new Error("Failed to save cart");
      }

      setCartItems(updatedCart);
    } catch (error) {
      console.error("Error adding product:", error);
    }
  }, [cartItems, uid, token]);

  // Remove product from cart
  const removeFromCart = useCallback(async (title) => {
    const url = getCartUrl();

    if (!url) return;

    try {
      const updatedCart = cartItems.filter(
        (item) => item.title !== title
      );

      const response = updatedCart.length === 0
        ? await fetch(url, { method: "DELETE" })
        : await fetch(url, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedCart),
          });

      if (!response.ok) {
        throw new Error("Failed to update cart");
      }

      setCartItems(updatedCart);
    } catch (error) {
      console.error("Error removing product:", error);
    }
  }, [cartItems, uid, token]);

  // Clear cart when user changes
  useEffect(() => {
  if (uid && token) {
    fetchCart();
  } else {
    setCartItems([]);
  }
}, [uid, token, fetchCart]);
  // Calculate total quantity
  const cartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      fetchCart,
      cartQuantity,
    }),
    [
      cartItems,
      addToCart,
      removeFromCart,
      fetchCart,
      cartQuantity,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
};
