import { Steps, Form, Button, message, Card, Typography } from "antd";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
const { Step } = Steps;
const { Title, Text } = Typography;

const Checkout = () => {
  const { cart, clearCart, totalPrice } = useCart();
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();

  const next = () => setCurrent((p) => p + 1);
  const prev = () => setCurrent((p) => p - 1);

  const navigate = useNavigate();

  // STEP 1: PLACE ORDER
  const placeOrder = async (values) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        messageApi.error("Please login to continue");
        return;
      }

      const orderItems = cart.map((item) => ({
        product: {
          _id: item.product._id,
          title: item.product.title,
          price: item.product.priceInr || item.product.price,
        },
        quantity: item.qty || item.quantity,
        priceAtAddTime: item.product.priceInr || item.product.price || 0,
      }));

      await axios.post(
        "http://localhost:5000/api/orders/checkout",
        { items: orderItems, totalPrice, shippingInfo: values },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      messageApi.success("Shipping details saved ✅");
      next();
    } catch (err) {
      messageApi.error(err?.response?.data?.message || "Order failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: PAYMENT
  const handlePayment = () => {
    messageApi.loading("Processing payment...", 1.5).then(() => {
      messageApi.success("Payment successful 💳🎉");
      next(); // ❗ clearCart yahan nahi
    });
  };

  // ❌ EMPTY CART CHECK SIRF STEP 0 PE
  if (!cart.length && current === 0)
    return (
      <div className="min-h-screen z-20 flex items-center justify-center">
        <Title level={3} className="whitetext z-20">
          Your cart is empty 🛒
        </Title>
      </div>
    );

  return (
    <div className="bgimg min-h-screen flex items-center justify-center px-4 z-20">
      {contextHolder}
      <Card className="bgcolor w-full max-w-[520px] rounded-2xl shadow-xl z-20">
        <Title level={3} className="whitetext text-center font-bold z-20">
          Secure Checkout
        </Title>

        <Text className="whitetext block text-center mb-6 text-gray-400 z-20">
          Complete your order safely 🛒
        </Text>

        <Steps current={current} size="small" className="mb-8 z-20">
          <Step title="Shipping" />
          <Step title="Payment" />
          <Step title="Done" />
        </Steps>

        {/* STEP 1 */}
        {current === 0 && (
          <Form layout="vertical" form={form} onFinish={placeOrder} className="z-20">
            <Form.Item label="Full Name" className="lable-text" name="name" rules={[{ required: true }]}>
              <input className="bgcolor w-full px-4 py-3 rounded-xl outline-none z-20" />
            </Form.Item>

            <Form.Item label="Email" name="email" className="lable-text" rules={[{ required: true, type: "email" }]}>
              <input className="bgcolor w-full px-4 py-3 rounded-xl outline-none z-20" />
            </Form.Item>

            <Form.Item label="Phone" className="lable-text" name="phone" rules={[{ required: true }]}>
              <input className="bgcolor w-full px-4 py-3 rounded-xl outline-none z-20" />
            </Form.Item>

            <Form.Item label="Address" className="lable-text" name="address" rules={[{ required: true }]}>
              <textarea rows={3} className="bgcolor w-full px-4 py-3 rounded-xl resize-none outline-none z-20" />
            </Form.Item>

            <Button htmlType="submit" block size="large" loading={loading} className="custom-button z-20">
              Continue to Payment
            </Button>
          </Form>
        )}

        {/* STEP 2 */}
        {current === 1 && (
          <div className="text-center z-20">
            <Title level={4} className="whitetext z-20">
              Pay ₹{totalPrice.toLocaleString("en-IN")}
            </Title>

            <div className="flex gap-3 z-20">
              <Button block onClick={prev}>
                Back
              </Button>
              <Button block className="custom-button z-20" onClick={handlePayment}>
                Pay Now
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {current === 2 && (
          <div className="text-center z-20">
            <Title level={3} className="whitetext z-20">
              Order Placed 🎉
            </Title>

            <Text className="whitetext block mb-6 text-gray-400 z-20">
              Thank you for shopping with us ❤️
            </Text>

            <Button
              block
              size="large"
              className="custom-button z-20"
              onClick={() => {
                clearCart();
                navigate("/");
              }}
            >
              Continue Shopping
            </Button>

            <Button
              block
              size="large"
              className="custom-button mt-3 z-20"
              onClick={() => {
                clearCart();
                navigate("/my-orders");
              }}
            >
              View My Orders
            </Button>

          </div>
        )}
      </Card>
    </div>
  );
};

export default Checkout;
