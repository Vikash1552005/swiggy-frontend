import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Pagination, Skeleton } from "antd";
import api from "../api/api";

import RestaurantCard from "../components/RestaurantCard";
import CarouselPages from "./CarouselPages";
import OffersPage from "./OffersPage";

const Home = () => {
  // ================= STATE =================
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0); // backend se total count

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const [page, setPage] = useState(1);
  const limit = 8; // per page items

  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";

  // ================= FETCH PRODUCTS =================
  useEffect(() => {
    fetchProducts();
  }, [category, sort, page]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const { data } = await api.get("/products", {
        params: {
          category: category !== "all" ? category : undefined,
          sort,
          page,
          limit,
        },
      });

      setProducts(data.products || []);
      setTotalProducts(data.totalProducts || 0); // backend se total
    } catch (error) {
      console.error("Fetch products error", error);
    } finally {
      setLoading(false);
    }
  };

  // ================= SEARCH FILTER (CLIENT SIDE) =================
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* 🔥 TOP SECTIONS */}
      <div className="z-20">
        <CarouselPages />
      </div>
      <div className="z-20">
        <OffersPage />
      </div>

      {/* ================= MAIN LAYOUT ================= */}
     <div className="px-3 sm:px-6 py-6 z-20">
  <div className="flex flex-col md:flex-row gap-6 z-20 items-start">

    {/* ================= FILTER PANEL ================= */}
    <aside className="w-full md:max-w-[260px] bg-white/20 backdrop-blur-md border rounded-xl p-4 space-y-5 sticky top-30 z-20 self-start">
      <h2 className="text-lg font-semibold text-white z-20">Filters</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-2 rounded-lg border bg-transparent text-white placeholder-gray-300 focus:outline-none z-20"
      />

      {/* ↕ Sort */}
      <div className="z-20">
        <h3 className="text-white font-medium mb-2 z-20">Sort by Price</h3>
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1); // reset page
          }}
          className="w-full px-4 py-2 rounded-lg border bg-transparent text-white focus:outline-none z-20"
        >
          <option value="">None</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>
    </aside>

    {/* ================= PRODUCTS SECTION ================= */}
    <main className="flex-1 space-y-8 z-20">

      {/* 🧾 PRODUCTS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-5 z-20">
        {loading ? (
          [...Array(limit)].map((_, i) => (
            <Skeleton key={i} active className="rounded-xl z-20" />
          ))
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div key={item._id} className="z-20">
              <RestaurantCard data={item} />
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-400 z-20">
            No products found 😔
          </p>
        )}
      </div>

      {/* ================= PAGINATION ================= */}
      {!loading && totalProducts > limit && (
        <div className="w-full flex justify-center mt-6 z-20">
          <Pagination
            current={page}
            pageSize={limit}
            total={totalProducts}
            onChange={(p) => setPage(p)}
            showSizeChanger={false}
            showQuickJumper
          />
        </div>
      )}
    </main>
  </div>
</div>

    </>
  );
};

export default Home;
