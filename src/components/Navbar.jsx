import { BsFillPinMapFill } from "react-icons/bs";
import { FaHandsHelping } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { IoTv } from "react-icons/io5";
import { LuBadgePlus } from "react-icons/lu";
import { RiArrowDropDownLine } from "react-icons/ri";
import { MenuOutlined } from "@ant-design/icons";
import { Drawer, Input, Button } from "antd";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import CartLink from "./CartLink";
import CategoryBar from "./CategoryBar";
import { useCart } from "../context/CartContext";
import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrdersContext";
import { useState } from "react";

const Navbar = () => {
  const { clearCart } = useCart();
  const { logout, token } = useAuth();
  const { wishlist, setWishlist } = useWishlist();
  const { clearOrders } = useOrders();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  if (!token) return null;

  const handleLogout = () => {
    logout();
    clearCart();
    setWishlist([]);
    clearOrders();
    navigate("/login");
  };

  const goToSearchPage = () => {
    if (!query.trim()) return;
    navigate(`/search?q=${query}`);
    setQuery("");
    setOpen(false);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-1000 px-3 md:px-10 lg:px-10 py-2 bg-white/30 backdrop-blur-xl shadow-lg">
        <div className="flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-3">
            <Link to="/">
              <img src={logo} alt="logo" className="h-[45px]" />
            </Link>

            <span className="hidden sm:flex items-center gap-1 text-white cursor-pointer">
              Other
              <RiArrowDropDownLine size={22} className="text-orange-500" />
            </span>
          </div>

          {/* CENTER MENU (≥768px) */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-white">

            {/* 🔍 SEARCH → ONLY LAPTOP+ */}
            <div className="hidden lg:flex items-center gap-2">
              <div className="flex items-center bg-white rounded-full px-4 py-2 text-gray-700">
                <IoIosSearch size={20} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && goToSearchPage()}
                  placeholder="Search products..."
                  className="ml-2 outline-none text-sm w-56"
                />
              </div>
              <button
                onClick={goToSearchPage}
                className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                Search
              </button>
            </div>

            

            <Link to="/offers" className="relative flex items-center gap-1 hover:text-orange-500">
              <LuBadgePlus size={22} /> Offers
              <span className="absolute -top-2 -right-1 text-[10px] text-orange-400">
                NEW
              </span>
            </Link>

            <Link to="/my-orders" className="flex items-center gap-1 hover:text-orange-500">
              <FaHandsHelping size={22} /> My Orders
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-red-500 hover:text-red-600"
            >
              <BsFillPinMapFill size={22} /> Logout
            </button>
          </div>

          {/* RIGHT (ALWAYS VISIBLE) */}
          <div className="flex items-center gap-4">

            {/* ❤️ WISHLIST */}
            <Link to="/wishlist" className="relative">
              <Heart size={24} className="text-red-500" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* 🛒 CART */}
            <CartLink />

            {/* ☰ DRAWER TOGGLE (≤767px) */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden text-white"
            >
              <MenuOutlined style={{ fontSize: 26 }} />
            </button>
          </div>

        </div>
      </nav>

      {/* ================= DRAWER (MOBILE / TABLET) ================= */}
      <Drawer
        title="Menu"
        placement="right"
        open={open}
        onClose={() => setOpen(false)}
        width={280}
      >
        {/* 🔍 SEARCH (MOBILE / TABLET ONLY) */}
        <div className="flex gap-2 mb-5">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
          />
          <Button type="primary" onClick={goToSearchPage}>
            Go
          </Button>
        </div>

        <div className="flex flex-col gap-4 text-lg">
          <Link to="/offers" onClick={() => setOpen(false)}>🔥 Offers</Link>
          <Link to="/my-orders" onClick={() => setOpen(false)}>📦 My Orders</Link>

          <button
            onClick={handleLogout}
            className="text-left text-red-500 mt-6"
          >
            🚪 Logout
          </button>
        </div>
      </Drawer>

      <CategoryBar />
    </>
  );
};

export default Navbar;
