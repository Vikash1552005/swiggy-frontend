import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import RestaurantCard from "../components/RestaurantCard"; // path check kar lena

const SearchResults = () => {
  const location = useLocation();
  const q = new URLSearchParams(location.search).get("q");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchResults = async () => {
      if (!q) return;

      try {
        setLoading(true);

        const res = await axios.get(
          `http://localhost:5000/api/search?q=${q}`
        );


        // ⚠️ important: backend structure check
        setResults(res.data?.results || []);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [q]);

  return (
    <div className="p-6 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">
        Search results for "<span className="text-orange-500">{q}</span>"
      </h1>

      {/* Loading */}
      {loading && (
        <p className="text-gray-500 text-lg">Loading products...</p>
      )}

      {/* No results */}
      {!loading && results.length === 0 && (
        <p className="text-gray-400 text-lg">No products found</p>
      )}

      {/* Results */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6">
        {results.map((item) => (
          <RestaurantCard key={item._id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
