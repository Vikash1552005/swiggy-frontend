import { Rate, message } from "antd";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";

const RestaurantCard = ({ data }) => {
  if (!data || !data.isActive || data.isDeleted) return null;

  const { cart = [], addToCart, updateQty } = useCart();
  const [messageApi, contextHolder] = message.useMessage();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const {
    _id,
    title,
    thumbnail,
    description,
    category,
    brand,
    rating = 0,
    stock = 0,
    price = 0,
    discount = 0,
    discountType,
  } = data;

  const cartItem = Array.isArray(cart)
    ? cart.find(item => item.product === _id || item.product?._id === _id)
    : null;

  const isWishlisted = wishlist.some(item => item._id === _id);

  const handleAdd = (e) => {
    e.preventDefault();
    if (stock === 0) return messageApi.error("Out of stock");
    addToCart(_id);
    messageApi.success("Item added to cart");
  };

  const handleQty = (e, type) => {
    e.preventDefault();
    updateQty(cartItem._id, type);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    isWishlisted ? removeFromWishlist(_id) : addToWishlist(data);
  };

  let finalPrice = price;
  let offerText = "";
  const hasDiscount = discount > 0 && discountType;

  if (hasDiscount) {
    if (discountType === "PERCENT") {
      finalPrice = price - (price * discount) / 100;
      offerText = `${discount}% OFF`;
    }
    if (discountType === "FLAT") {
      finalPrice = price - discount;
      offerText = `₹${discount.toLocaleString("en-IN")} OFF`;
    }
  }

  return (
    <div className="
      relative 
      rounded-xl 
      border 
      bg-white/20 
      backdrop-blur-md 
      shadow-md 
      overflow-hidden 
      w-full
      transition hover:shadow-lg
    ">
      {contextHolder}

      {/* ❤️ Wishlist */}
      <button onClick={handleWishlist} className="absolute top-3 right-3 z-30">
        <Heart
          size={20}
          className={`transition-all ${
            isWishlisted
              ? "fill-red-500 text-red-500 scale-125"
              : "text-gray-400 hover:scale-110"
          }`}
        />
      </button>

      {/* 🖼 Image */}
      <img
        src={thumbnail}
        alt={title}
        className="
          w-full 
          h-[140px] 
          sm:h-[160px] 
          md:h-[180px] 
          object-cover
        "
      />

      <Link to={`/product/${_id}`}>
        <div className="p-3 space-y-1">
          <h3 className="font-semibold text-sm sm:text-base text-gray-300 truncate">
            {title}
          </h3>

          {rating > 0 && (
            <div className="flex items-center gap-1">
              <Rate allowHalf disabled value={rating} />
              <span className="text-xs">{rating}</span>
            </div>
          )}

          <p className="text-xs sm:text-sm text-gray-400 truncate">
            {brand || category}
          </p>

          <p className="text-xs sm:text-sm text-gray-400 line-clamp-2">
            {description}
          </p>
        </div>
      </Link>

      {/* 💰 Price + Cart */}
      <div className="flex justify-between items-center px-3 pb-3 gap-2">
        <div>
          {hasDiscount ? (
            <>
              <span className="text-xs line-through text-gray-400">
                ₹ {price.toLocaleString("en-IN")}
              </span>
              <span className="block font-semibold text-green-700 text-sm">
                ₹ {finalPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-red-500">{offerText}</span>
            </>
          ) : (
            <span className="font-semibold text-green-700 text-sm">
              ₹ {price.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {!cartItem ? (
          <button
            disabled={stock === 0}
            onClick={handleAdd}
            className="
              px-3 
              py-1.5 
              text-xs 
              sm:text-sm 
              rounded-lg 
              bg-orange-500 
              text-white 
              disabled:bg-gray-400
            "
          >
            ADD
          </button>
        ) : (
          <div className="flex items-center gap-3 border rounded-lg px-2 py-1 text-white">
            <button onClick={(e) => handleQty(e, "dec")}>−</button>
            <span className="text-sm">{cartItem.qty}</span>
            <button
              disabled={cartItem.qty >= stock}
              onClick={(e) => handleQty(e, "inc")}
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantCard;
