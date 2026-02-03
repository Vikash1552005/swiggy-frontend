import { Button, Card, Form, Input, message, Typography } from "antd";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const { Title, Text } = Typography;

const Signup = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();

    const onFinish = async (values) => {
        try {
            setLoading(true);
            const { confirmPassword, ...payload } = values;

            const { data } = await axios.post(
                "http://localhost:5000/api/auth/signup",
                payload
            );

            if (data.success) {
                message.success("Signup successful 🎉 Please login");
                form.resetFields();
                navigate("/login");
            } else {
                message.error(data.message || "Signup failed");
            }
        } catch (err) {
            message.error(err.response?.data?.message || "Signup failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bgimg min-h-screen flex items-center justify-center bg-[#eaf2ff1e] px-4"
             >
            <Card
                className="bgcolor w-full max-w-[600px] rounded-2xl shadow-xl "


            >
                <Title
                    level={3}
                    className="whitetext text-center font-bold"
                >
                    Create Account
                </Title>

                <Text className="whitetext block text-center mb-6 text-gray-500">
                    Join us and order your favorite food 🍔
                </Text>

                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    requiredMark={false}
                >
                    {/* Full Name */}
                    <Form.Item
                        className="lable-text"
                        label="Full Name"
                        name="name"
                        // className="whitetext"
                        rules={[{ required: true, message: "Please enter your name" }]}
                    >
                        <Input
                            size="large"
                            placeholder="John Doe"
                            autoFocus
                            className=" bgcolor text-input rounded-xl"
                        />
                    </Form.Item>

                    {/* Email */}
                    <Form.Item
                        label="Email Address"
                        className="lable-text"

                        name="email"
                        // className="whitetext"
                        rules={[
                            { required: true, message: "Please enter email" },
                            { type: "email", message: "Enter a valid email" },
                        ]}
                    >
                        <Input
                            size="large"
                            placeholder="example@email.com"
                            className="rounded-xl bgcolor"
                        />
                    </Form.Item>

                    {/* Password */}
                    <Form.Item
                        label="Password"
                        className="lable-text"

                        name="password"
                        rules={[
                            { required: true, message: "Please enter password" },
                            { min: 6, message: "Minimum 6 characters required" },
                        ]}
                        hasFeedback
                    >
                        <Input.Password
                            size="large"
                            placeholder="••••••••"
                            className=" passworsinput bgcolor rounded-xl"
                        />
                    </Form.Item>

                    {/* Confirm Password */}
                    <Form.Item
                        label="Confirm Password"
                        className="lable-text"

                        name="confirmPassword"
                        dependencies={["password"]}
                        hasFeedback
                        rules={[
                            { required: true, message: "Please confirm password" },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue("password") === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(
                                        new Error("Passwords do not match")
                                    );
                                },
                            }),
                        ]}
                    >
                        <Input.Password
                            size="large"
                            placeholder="••••••••"
                            className="passworsinput bgcolor rounded-xl"
                        />
                    </Form.Item>

                    {/* Submit Button */}
                    <Button
                        htmlType="submit"
                        loading={loading}
                        block
                        size="large"
                        className="custom-button"
                    >
                        Sign Up
                    </Button>

                </Form>

                {/* Footer */}
                <div className="text-center mt-6">
                    <Text className="whitetext block text-center mb-6 text-gray-500">
                        Already have an account?{" "}
                        <Link to="/login" className="text-[#007AFF] font-medium cursor-pointer">
                            Login here
                        </Link>
                    </Text>
                </div>
            </Card>
        </div>
    );
};

export default Signup;
