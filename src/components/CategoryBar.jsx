import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import api from "../api/api";

const CategoryBar = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await api.get("/categories");
      setCategories(["all", ...data.categories]);
    } catch (error) {
      console.error("Category fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-2 md:mx-10 h-11 bg-gray-700 animate-pulse rounded" />
    );
  }

  return (
    <div className="sticky top-[64px] z-500 bg-[#232f3e] text-white">
      <div className="flex items-center gap-3 md:gap-6 px-2 md:px-10 py-2 text-sm overflow-x-auto scrollbar-hide">
        {categories.map((cat) => (
          <NavLink
            key={cat}
            to={cat === "all" ? "/" : `/category/${cat}`}
            className={({ isActive }) =>
              `
              whitespace-nowrap
              px-3
              py-1.5
              rounded-md
              transition
              ${
                isActive
                  ? "bg-white text-[#232f3e] font-semibold"
                  : "hover:bg-white/10"
              }
            `
            }
          >
            {cat.replace("-", " ").toUpperCase()}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;
