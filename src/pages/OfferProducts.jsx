import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const OfferProducts = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!category) {
      setError("Category is missing in URL");
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/products/categorys-product?category=${category.toLowerCase()}`
        );

        if (data.success) {
          setProducts(data.products);
        } else {
          setError(data.message || "No products found");
        }
      } catch (err) {
        console.error("❌ Axios error:", err);
        setError(err.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Products in "{category}"</h1>
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <li
              key={p._id}
              className="border p-3 rounded shadow hover:shadow-lg transition"
            >
              <img
                src={p.images?.[0]?.url || ""}
                alt={p.name}
                className="w-full h-40 object-cover mb-2 rounded"
              />
              <h2 className="font-semibold">{p.name}</h2>
              <p>₹{p.price}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OfferProducts;
