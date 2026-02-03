import { Button, Divider, List, Popover, Typography } from "antd";
import { RiDeleteBin5Line } from "react-icons/ri";
import { VscInbox } from "react-icons/vsc";
import { useCart } from "../context/CartContext";
import CartCount from "./CartCount";
import { Link } from "react-router-dom";
const CartLink = () => {
    const { cart = [], updateQty, removeFromCart } = useCart();

    // 🛡️ Safety
    const safeCart = Array.isArray(cart) ? cart : [];

    // Total items
    const totalItems = safeCart.reduce((sum, item) => sum + item.qty, 0);

    // Total price in INR (final price if exists else normal price)
    const totalPriceINR = safeCart.reduce((sum, item) => {
        const price = item.product.finalPrice || item.product.price || 0;
        return sum + price * item.qty;
    }, 0);

    const content = (
        <div className="w-72">
            <Typography.Title level={5}>Cart Details</Typography.Title>

            {safeCart.length ? (
                <>
                    <List
                        size="small"
                        dataSource={safeCart}
                        renderItem={(item) => {
                            const product = item.product;
                            const itemPrice = product.finalPrice || product.price || 0;
                            const itemTotalINR = itemPrice * item.qty;

                            return (
                                <List.Item>
                                    <div className="flex gap-3 w-full">
                                        <img
                                            src={product.thumbnail}
                                            alt={product.title}
                                            className="w-14 h-14 object-cover rounded"
                                            onError={(e) =>
                                                (e.target.src =
                                                    "https://via.placeholder.com/80x80?text=Food")
                                            }
                                        />

                                        <div className="flex-1">
                                            <div className="flex justify-between">
                                                <span className="font-medium text-sm">
                                                    {product.title}
                                                </span>
                                                <span className="text-sm font-semibold">
                                                    ₹{itemTotalINR.toLocaleString("en-IN")}
                                                </span>
                                            </div>

                                            <div className="flex justify-between items-center mt-1">
                                                <div className="flex gap-2 items-center">
                                                    <Button
                                                        size="small"
                                                        onClick={() =>
                                                            updateQty(item._id, "dec")
                                                        }
                                                    >
                                                        -
                                                    </Button>

                                                    <span>{item.qty}</span>

                                                    <Button
                                                        size="small"
                                                        onClick={() =>
                                                            updateQty(item._id, "inc")
                                                        }
                                                    >
                                                        +
                                                    </Button>
                                                </div>

                                                <Button
                                                    danger
                                                    size="small"
                                                    onClick={() =>
                                                        removeFromCart(item._id)
                                                    }
                                                >
                                                    <RiDeleteBin5Line size={18} />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </List.Item>
                            );
                        }}
                    />

                    <Divider style={{ margin: "8px 0" }} />

                    <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>₹{totalPriceINR.toLocaleString("en-IN")}</span>
                    </div>
                </>
            ) : (
                <Typography.Text type="secondary">
                    Cart is empty
                </Typography.Text>
            )}
        </div>
    );

    return (
        <Popover
            content={content}
            trigger="hover"
            placement="bottomRight"
        >
            <Link to="/cart">
            <div className="relative flex items-center gap-2 font-semibold text-orange-500 hover:text-orange-500 cursor-pointer">
                <span className="relative">
                    <VscInbox size={30} />
                    <CartCount count={totalItems} />
                </span>
                Cart
            </div>
            </Link>
        </Popover>
    );
};

export default CartLink;
