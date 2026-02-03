import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import RestaurantCard from "../components/RestaurantCard";

const CategoryProducts = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (category) fetchCategoryProducts();
  }, [category]);

  const fetchCategoryProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get(`/products/category/${category}`);
      setProducts(data.products || []);
    } catch (err) {
      console.error("CATEGORY PRODUCTS ERROR:", err);
      setError("Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-6">
      {/* 🏷 Heading */}
      <h1 className="text-xl sm:text-2xl font-bold capitalize mb-6 text-center sm:text-left">
        {category === "all" ? "All" : category} Products
      </h1>

      {/* 🔄 States */}
      {loading ? (
        <p className="text-center py-10">Loading...</p>
      ) : error ? (
        <p className="text-center text-red-500 py-10">{error}</p>
      ) : products.length === 0 ? (
        <p className="text-center py-10">No products found</p>
      ) : (
        /* 🧾 PRODUCTS GRID */
        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-6
            z-20
          "
        >
          {products.map((item) => (
            <RestaurantCard key={item._id} data={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryProducts;
