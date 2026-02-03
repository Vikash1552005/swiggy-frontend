import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { message } from "antd";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msgApi, contextHolder] = message.useMessage();

  // Function to get token from localStorage
  const getToken = () => localStorage.getItem("token");

  useEffect(() => {
    const fetchWishlist = async () => {
      const token = getToken();
      if (!token) {
        msgApi.error("Please login to view wishlist");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/wishlist", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setWishlist(res.data.products || []);
      } catch (err) {
        console.error(err);
        msgApi.error("Failed to load wishlist");
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const addToWishlist = async (product) => {
    const token = getToken();
    if (!token) {
      msgApi.error("Please login first");
      return;
    }

    try {
      setWishlist((prev) => [...prev, product]);
      await axios.post(
        "http://localhost:5000/api/wishlist/add",
        { productId: product._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      msgApi.success(`${product.title} added to wishlist ❤️`);
    } catch (err) {
      setWishlist((prev) => prev.filter((item) => item._id !== product._id));
      msgApi.error("Failed to add to wishlist");
    }
  };

  const removeFromWishlist = async (id) => {
    const token = getToken();
    if (!token) {
      msgApi.error("Please login first");
      return;
    }

    try {
      setWishlist((prev) => prev.filter((item) => item._id !== id));
      await axios.delete(`http://localhost:5000/api/wishlist/remove/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      msgApi.info("Item removed from wishlist ❤️");
    } catch (err) {
      console.error(err);
      msgApi.error("Failed to remove from wishlist");
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        setWishlist,
        loading,
        addToWishlist,
        removeFromWishlist,
        msgApi,
      }}
    >
      <div className="z-20">{contextHolder}</div>
      <div className="z-20">{children}</div>
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
