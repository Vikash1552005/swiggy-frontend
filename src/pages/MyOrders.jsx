import { useEffect, useState } from "react";
import axios from "axios";
import { message, Spin, Tag, Modal } from "antd";

const { confirm } = Modal;

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messageApi, contextHolder] = message.useMessage();

  // 🔹 Fetch orders
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        messageApi.error("Please login first");
        return;
      }

      const { data } = await axios.get(
        "http://localhost:5000/api/orders/my-orders",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setOrders(data.orders || []);
    } catch (err) {
      messageApi.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Cancel Order with confirm
  const cancelOrder = (orderId) => {
    confirm({
      title: "Cancel Order?",
      content: "Are you sure you want to cancel this order?",
      okText: "Yes",
      cancelText: "No",
      onOk: async () => {
        try {
          const token = localStorage.getItem("token");

          const { data } = await axios.put(
            `http://localhost:5000/api/orders/cancel/${orderId}`,
            {},
            { headers: { Authorization: `Bearer ${token}` } }
          );

          if (data.success) {
            messageApi.success("Order cancelled successfully");

            setOrders((prev) =>
              prev.map((o) =>
                o._id === orderId ? { ...o, status: "Cancelled" } : o
              )
            );
          }
        } catch (err) {
          messageApi.error(
            err.response?.data?.message || "Cancel failed"
          );
        }
      },
    });
  };

  // 🔹 Delete Order with confirm
  const deleteOrder = (orderId) => {
    confirm({
      title: "Delete Order?",
      content: "This action cannot be undone. Continue?",
      okText: "Yes",
      cancelText: "No",
      okType: "danger",
      onOk: async () => {
        try {
          const token = localStorage.getItem("token");

          const { data } = await axios.delete(
            `http://localhost:5000/api/orders/delete/${orderId}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );

          if (data.success) {
            messageApi.success("Order deleted successfully");

            setOrders((prev) =>
              prev.filter((o) => o._id !== orderId)
            );
          }
        } catch (err) {
          messageApi.error(
            err.response?.data?.message || "Delete failed"
          );
        }
      },
    });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔹 Loading
  if (loading) {
    return (
      <div className="flex justify-center mt-20 z-20">
        <Spin size="large" />
      </div>
    );
  }

  // 🔹 No orders
  if (!orders.length) {
    return (
      <div className="text-center mt-20 text-white z-20">
        <h2 className="text-2xl font-bold">No Orders Found 📦</h2>
      </div>
    );
  }

  return (
    <div className="relative z-20 max-w-5xl mx-auto p-6 text-white min-h-screen">
      {contextHolder}

      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-gray-900 rounded-xl p-5 shadow-md"
          >
            {/* 🔹 HEADER */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-sm text-gray-400">
                  Order ID: {order._id}
                </p>
                <p className="text-sm text-gray-400">
                  Date: {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>

              <Tag
                color={
                  order.status === "Delivered"
                    ? "green"
                    : order.status === "Cancelled"
                    ? "red"
                    : "gold"
                }
              >
                {order.status}
              </Tag>
            </div>

            {/* 🔹 ITEMS */}
            {order.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 border-t border-gray-700 pt-4"
              >
                {item.product?.thumbnail && (
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="w-16 h-16 rounded object-cover"
                  />
                )}

                <div className="flex-1">
                  <h4 className="font-semibold">
                    {item.product?.title || item.name}
                  </h4>
                  <p className="text-sm text-gray-400">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-bold text-green-500">
                  ₹ {item.price * item.quantity}
                </p>
              </div>
            ))}

            {/* 🔹 ACTIONS + TOTAL */}
            <div className="flex justify-between items-center mt-4">
              <div className="flex gap-3">
                {["Pending", "Processing"].includes(order.status) && (
                  <button
                    onClick={() => cancelOrder(order._id)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg text-sm"
                  >
                    Cancel Order
                  </button>
                )}

                {order.status === "Cancelled" && (
                  <button
                    onClick={() => deleteOrder(order._id)}
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                )}
              </div>

              <div className="text-xl font-bold text-green-600">
                Total: ₹ {order.totalPrice}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
