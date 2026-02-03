import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, loading } = useCart();

  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <h2 className="font-semibold text-lg">{product.title}</h2>
      <p className="text-gray-600">₹{product.price}</p>
      <p className="text-sm text-green-600">
        Stock: {product.stock}
      </p>

      <button
        disabled={loading}
        onClick={() => addToCart(product._id, 1)}
        className="mt-3 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;




// import { useCart } from "../context/CartContext";

// const ProductCard = ({ product }) => {
//   const { addToCart } = useCart();

//   return (
//     <div>
//       <h3>{product.title}</h3>
//       <p>₹{product.price}</p>
//       <button
//         onClick={() => addToCart(product._id)}
//         className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"
//       >
//         ADD TO CART
//       </button>

//     </div>
//   );
// };

// export default ProductCard;
