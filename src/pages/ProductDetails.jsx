import { Rate, message } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import RestaurantCard from "../components/RestaurantCard";

const USD_TO_INR = 1;

const ProductDetails = () => {
  const { id } = useParams();
  const { cart = [], addToCart, updateQty } = useCart();
  const [messageApi, contextHolder] = message.useMessage();

  const safeCart = Array.isArray(cart) ? cart : [];

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");

  const [related, setRelated] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(false);

  const cartItem = safeCart.find(
    (item) => item.product?._id === id || item.product === id
  );

  useEffect(() => {
    fetchProduct();
    // eslint-disable-next-line
  }, [id]);

  /* ================= PRODUCT ================= */
  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );

      const prod = data.product || null;
      setProduct(prod);

      if (prod?.thumbnail) setSelectedImage(prod.thumbnail);
      else if (prod?.images?.length) setSelectedImage(prod.images[0].url);

      if (prod?.category) {
        fetchRelatedProducts(prod.category);
      }
    } catch (err) {
      console.error(err);
      messageApi.error("Failed to load product");
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  /* ================= RELATED ================= */
  const fetchRelatedProducts = async (category) => {
    try {
      setRelatedLoading(true);

      const { data } = await axios.get(
        `http://localhost:5000/api/products?category=${category}`
      );

      const list = data.products || data.results || [];

      const filtered = list.filter((p) => p._id !== id);
      setRelated(filtered);
    } catch (err) {
      console.error("Related products error", err);
      setRelated([]);
    } finally {
      setRelatedLoading(false);
    }
  };

  const usdToInr = (val) =>
    (val * USD_TO_INR).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  if (loading)
    return (
      <p className="text-center mt-20 text-white z-20">Loading...</p>
    );

  if (!product)
    return (
      <p className="text-center mt-20 text-white z-20">
        Product not found
      </p>
    );

  const {
    title,
    price,
    description,
    category,
    brand,
    rating = 0,
    stock = 0,
    images = [],
    thumbnail,
    discount = 0,
    discountType,
  } = product;

  let finalPrice = price;
  const hasDiscount = discount > 0 && discountType;

  if (hasDiscount) {
    if (discountType === "PERCENT")
      finalPrice = price - (price * discount) / 100;
    if (discountType === "FLAT") finalPrice = price - discount;
  }

  const handleAdd = () => {
    addToCart(product._id);
    messageApi.success("Added to cart");
  };

  const handleQty = (type) => {
    updateQty(cartItem._id, type);
    messageApi.success(
      type === "inc" ? "Quantity increased" : "Quantity decreased"
    );
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-10 relative z-20 text-white">
        {contextHolder}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white/20 backdrop-blur-md rounded-2xl shadow-lg p-3 md:p-10">

          {/* LEFT */}
          <div className="w-full">

  {/* MAIN IMAGE */}
  <div className="border rounded-2xl overflow-hidden
                  w-full
                  sm:max-w-[220px]
                  md:max-w-[480px]
                  lg:max-w-[520px]
                  mx-auto">
    <img
      src={selectedImage || thumbnail}
      alt={title}
      className="
        w-full
        aspect-square
        object-cover
        transition-transform
        duration-300
        hover:scale-105
      "
      onError={(e) =>
        (e.target.src =
          "https://via.placeholder.com/400x400?text=Product")
      }
    />
  </div>

  {/* THUMBNAILS */}
  {images.length > 0 && (
    <div
      className="
        flex
        gap-3
        mt-4
        overflow-x-auto
        px-1
        sm:justify-center
      "
    >
      {images.map((img) => (
        <img
          key={img.public_id}
          src={img.url}
          alt="thumb"
          onClick={() => setSelectedImage(img.url)}
          className={`
            w-16 h-16
            sm:w-18 sm:h-18
            md:w-20 md:h-20
            object-cover
            rounded-xl
            cursor-pointer
            border-2
            flex-shrink-0
            transition
            ${
              selectedImage === img.url
                ? "border-orange-500 scale-105"
                : "border-gray-300 hover:border-orange-400"
            }
          `}
        />
      ))}
    </div>
  )}

</div>


          {/* RIGHT */}
          <div className="space-y-5">
            <h1 className="text-3xl font-bold">{title}</h1>

            {rating > 0 && (
              <div className="flex items-center gap-3">
                <Rate allowHalf disabled value={rating} />
                <span className="text-sm">{rating} Ratings</span>
              </div>
            )}

            <p className="text-sm">
              Brand: <span className="font-medium">{brand || category}</span>
            </p>

            <div className="flex items-end gap-4">
              {hasDiscount ? (
                <>
                  <div>
                    <span className="text-sm line-through text-gray-300">
                      ₹ {usdToInr(price)}
                    </span>
                    <span className="block text-4xl font-bold text-green-600">
                      ₹ {usdToInr(finalPrice)}
                    </span>
                  </div>
                  {discountType === "PERCENT" && (
                    <span className="text-sm font-semibold bg-green-600 px-3 py-1 rounded-full">
                      {discount}% OFF
                    </span>
                  )}
                </>
              ) : (
                <span className="text-4xl font-bold text-green-600">
                  ₹ {usdToInr(price)}
                </span>
              )}
            </div>

            {stock > 0 ? (
              <p className="text-green-500 font-semibold">✔ In Stock</p>
            ) : (
              <p className="text-red-500 font-semibold">✖ Out of Stock</p>
            )}

            <p className="leading-relaxed text-sm">{description}</p>

            {stock > 0 && (
              <div className="pt-4">
                {!cartItem ? (
                  <button
                    onClick={handleAdd}
                    className="bg-orange-500 text-white px-10 py-3 rounded-xl hover:bg-orange-600"
                  >
                    ADD TO CART
                  </button>
                ) : (
                  <div className="flex items-center gap-6 border rounded-xl max-w-[140px] px-6 py-3">
                    <button onClick={() => handleQty("dec")}>−</button>
                    <span className="font-semibold">
                      {cartItem.qty || cartItem.quantity}
                    </span>
                    <button onClick={() => handleQty("inc")}>+</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 🔥 RELATED PRODUCTS */}
      <div className="max-w-7xl mx-auto px-4 mt-3 z-20">
        <h2 className="text-2xl font-bold mb-6 text-white">
          Related Products
        </h2>

        {relatedLoading && (
          <p className="text-gray-300">Loading related products...</p>
        )}

        {!relatedLoading && related.length === 0 && (
          <p className="text-gray-400">No related products found</p>
        )}

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
          {related.map((item) => (
            <RestaurantCard key={item._id} data={item} />
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
