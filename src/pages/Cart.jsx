import { message } from "antd";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, updateQty, removeFromCart } = useCart();
  const [messageApi, contextHolder] = message.useMessage();

  const usdToInr = (val) =>
    (val * 1).toLocaleString("en-IN", { maximumFractionDigits: 2 });

  if (!cart.length) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] z-20">
        {contextHolder}
        <h2 className="text-2xl font-semibold text-white z-20">
          Your Cart is Empty 🛒
        </h2>
      </div>
    );
  }

  const handleQty = (id, type) => {
    updateQty(id, type);
    messageApi.success(
      type === "inc" ? "Quantity Increased" : "Quantity Decreased"
    );
  };

  const handleRemove = (id) => {
    removeFromCart(id);
    messageApi.warning("Item removed from cart");
  };

  // 🔹 Calculate total price with discount
  const totalPrice = cart.reduce((sum, item) => {
    const { price, discount = 0, discountType } = item.product;
    let finalPrice = price;
    if (discount > 0 && discountType) {
      if (discountType === "PERCENT") finalPrice = price - (price * discount) / 100;
      else if (discountType === "FLAT") finalPrice = price - discount;
    }
    return sum + finalPrice * (item.qty || item.quantity);
  }, 0);

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 min-h-screen z-20 text-white">
      {contextHolder}

      <h2 className="text-3xl font-bold text-white mb-6 z-20">Your Cart</h2>

      <div className="space-y-4 bgcolor p-4 rounded-lg z-20">
        {cart.map((item) => {
          const qty = item.qty || item.quantity;
          const { price, discount = 0, discountType } = item.product;

          let finalPrice = price;
          let offerText = "";
          if (discount > 0 && discountType) {
            if (discountType === "PERCENT") {
              finalPrice = price - (price * discount) / 100;
              offerText = `${discount}% OFF`;
            } else if (discountType === "FLAT") {
              finalPrice = price - discount;
              offerText = `₹${discount.toLocaleString("en-IN")} OFF`;
            }
          }

          return (
            <div
              key={item._id}
              className="flex flex-col md:flex-row items-center justify-between bg-gray-900 p-4 rounded-lg z-20"
            >
              <div className="flex items-center gap-4 z-20">
                <img
                  src={item.product.thumbnail}
                  alt={item.product.title}
                  className="w-20 h-20 object-cover rounded z-20"
                />
                <div className="z-20">
                  <h4 className="text-lg font-semibold z-20">{item.product.title}</h4>

                  {discount > 0 ? (
                    <>
                      <p className="text-gray-400 text-sm line-through z-20">
                        ₹ {usdToInr(price * qty)}
                      </p>
                      <p className="text-green-500 font-semibold text-sm z-20">
                        ₹ {usdToInr(finalPrice * qty)}
                      </p>
                      <p className="text-red-500 text-xs z-20">{offerText}</p>
                    </>
                  ) : (
                    <p className="text-green-500 font-semibold text-sm z-20">
                      ₹ {usdToInr(price * qty)}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 md:mt-0 z-20">
                <div className="flex gap-3 bg-gray-800 px-3 py-1 rounded z-20">
                  <button className="z-20" onClick={() => handleQty(item._id, "dec")}>−</button>
                  <span className="z-20">{qty}</span>
                  <button className="z-20" onClick={() => handleQty(item._id, "inc")}>+</button>
                </div>

                <button
                  onClick={() => handleRemove(item._id)}
                  className="bg-red-500 px-4 py-2 rounded z-20"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* TOTAL + CHECKOUT */}
      <div className="mt-8 p-4 border border-gray-600 flex justify-between items-center z-20">
        <h3 className="text-2xl font-bold z-20">
          Total:{" "}
          <span className="text-4xl font-bold text-green-600 z-20">
            ₹ {usdToInr(totalPrice)}
          </span>
        </h3>

        <Link
          to="/checkout"
          className="bg-orange-500 px-6 py-3 rounded-xl hover:bg-orange-600 z-20"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;
