import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { message } from "antd";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children, setOrders }) => {
  const [cart, setCart] = useState([]);
  const { token } = useAuth();

  const api = axios.create({
    baseURL: "http://localhost:5000/api/cart",
    headers: { Authorization: token ? `Bearer ${token}` : "" },
  });

  // Get cart
  const getCart = async () => {
    if (!token) return;
    try {
      const { data } = await api.get("/");
      setCart(data?.items || []);
    } catch (err) {
      console.error("GET CART ERROR:", err);
      setCart([]);
    }
  };

  // Add to cart
  const addToCart = async (productId) => {
    if (!token) {
      message.warning("Please login to add items to cart");
      return;
    }
    try {
      await api.post("/add", { productId });
      message.success("Item added to cart");
      await getCart();
    } catch (err) {
      console.error("ADD TO CART ERROR:", err);
      message.error("Failed to add item");
    }
  };

  // Update quantity
  const updateQty = async (itemId, action) => {
    try {
      await api.put("/update-qty", { itemId, action });
      await getCart();
    } catch (err) {
      console.error("UPDATE QTY ERROR:", err);
      message.error("Quantity update failed");
    }
  };

  // Remove item
  const removeFromCart = async (itemId) => {
    try {
      await api.delete(`/remove/${itemId}`);
      message.success("Item removed from cart");
      await getCart();
    } catch (err) {
      console.error("REMOVE CART ERROR:", err);
      message.error("Failed to remove item");
    }
  };

  // Clear cart & reset orders
  const clearCart = async () => {
    try {
      await api.delete("/clear");
      setCart([]);
      if (setOrders) setOrders([]);
    } catch (err) {
      console.error("CLEAR CART ERROR:", err);
    }
  };

  // Total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + (item.product?.priceInr || item.product?.price || 0) * item.qty,
    0
  );

  useEffect(() => {
    if (!token) setCart([]);
    else getCart();
  }, [token]);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
