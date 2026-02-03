
import { useCart } from "../context/CartContext";

const CartCount = () => {
      const { cart } = useCart();

  const totalQty = Array.isArray(cart)
    ? cart.reduce((sum, item) => sum + Number(item.qty || 0), 0)
    : 0;

    return (
        <span
            className="absolute z-20 top-1/2 left-1/2 
  -translate-x-1/2 -translate-y-[75%]
  
  text-xs w-4 h-4 flex text-orange-500 items-center justify-center rounded-full"
        >
            {String(totalQty)}
        </span>
    );
};

export default CartCount;



