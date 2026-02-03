import { Button, Card, Form, Input, message, Typography } from "antd";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // ✅ added

const { Title, Text } = Typography;

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // ✅ added
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        values
      );

      // ❌ localStorage.setItem हटाया
      // ✅ AuthContext के through login
      login(res.data.token);

      message.success("Login successful ✅");
      navigate("/");
    } catch (error) {
      message.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };
    return (
         <div className="bgimg min-h-screen flex items-center justify-center bg-[#eaf2ff1e] px-4"
                   >
            <Card className="bgcolor w-full max-w-[500px] rounded-2xl shadow-xl ">
                <Title level={3} className="whitetext text-center font-bold">
                    Welcome Back
                </Title>

                <Text
                    type="secondary"
                    className="whitetext block text-center mb-6 text-gray-500"
                >
                    Login to continue ordering 🍕
                </Text>

                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        label="Email Address"
                        name="email"
                         className="lable-text"
                        rules={[
                            { required: true, message: "Email is required" },
                            { type: "email", message: "Enter valid email" }
                        ]}
                    >
                        <Input size="large" className="bgcolor" placeholder="Enter your email" />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                         className="lable-text"
                        rules={[{ required: true, message: "Password is required" }]}
                    >
                        <Input.Password size="large"  className=" passworsinput bgcolor rounded-xl" placeholder="Enter your password" />
                    </Form.Item>

                    {/* 🔹 Forgot Password Link */}
                    <div style={{ textAlign: "right", marginBottom: 10 } }className="cursor-pointer">
                        <Link to="/forgot-password">Forgot password?</Link>
                    </div>

                    <Button
                        type="primary"
                        htmlType="submit"
                        block
                         className="custom-button"
                        size="large"
                        loading={loading}
                    >
                        Login
                    </Button>
                </Form>

                <div style={{ marginTop: 16, textAlign: "center" }}>
                    <Text className="whitetext block text-center mb-6 text-gray-500">
                        Don&apos;t have an account?{" "}
                        <Link to="/signup" style={{ fontWeight: 500 }}>
                            Sign up here
                        </Link>
                    </Text>
                </div>
            </Card>
        </div>
    );
};

export default Login;
