import { MailOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, message, Typography } from "antd";
import axios from "axios";
import { useState } from "react";

const { Title, Text } = Typography;

const ForgotPassword = () => {
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();

    const submit = async (values) => {
        setLoading(true);
        try {
            await axios.post(
                "http://localhost:5000/api/auth/forget-password",
                { email: values.email }
            );

            message.success("Reset link sent to your email 📧");
            form.resetFields();
        } catch (err) {
            message.error(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center px-4"
           
        >
            <Card
                className="w-full bgcolor max-w-md rounded-2xl shadow-2xl"
             
            >
                {/* Header */}
                <div className="text-center mb-6">
                    <div className="inline-flex bgcolor items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-3">
                        <MailOutlined style={{ fontSize: 22, color: "#fff" }} />
                    </div>

                    <Title level={3} className="whitetext " >
                        Forgot Password?
                    </Title>

                    <Text className="whitetext" type="secondary">
                        Enter your registered email and we’ll send you a reset link.
                    </Text>
                </div>

                {/* Form */}
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={submit}
                    requiredMark={false}
                >
                    <Form.Item
                        label="Email address"
                        className="lable-text"
                        name="email"
                        rules={[
                            { required: true, message: "Please enter your email" },
                            { type: "email", message: "Enter a valid email" },
                        ]}
                    >
                        <Input
                            size="large"
                            placeholder="you@example.com"
                        />
                    </Form.Item>

                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                        block
                        className="custom-button"
                        size="large"
                    >
                        Send Reset Link
                    </Button>
                </Form>

                {/* Footer */}
                <div className="text-center whitetext mt-6">
                    <a href="/login" className="text-blue-600 ">
                        Back to Login
                    </a>
                </div>
            </Card>
        </div>
    );
};

export default ForgotPassword;
