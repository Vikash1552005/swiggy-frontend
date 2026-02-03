import { message } from "antd";
import axios from "axios";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            message.warning("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            const { data } = await axios.post(
                `http://localhost:5000/api/auth/reset-password/${token}`,
                { password, confirmPassword }
            );

            message.success(data.message || "Password reset successful ✅");
            navigate("/login");

        } catch (err) {
            message.error(
                err.response?.data?.message || "Reset failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bgimg min-h-screen flex items-center justify-center bg-[#eaf2ff1e] px-4"
             >
            <div className="w-full max-w-md bgcolor rounded-2xl shadow-lg p-8">

                {/* Header */}
                <div className="text-center mb-6">
                    <h2 className="text-2xl whitetext font-semibold text-gray-800">
                        Reset Password
                    </h2>
                    <p className="text-sm whitetext text-gray-500 mt-1">
                        Create a new password for your account
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block whitetext text-sm font-medium text-gray-600">
                            New Password
                        </label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter new password"
                            className="mt-1 w-full whitetext rounded-lg border border-gray-300 px-4 py-2 
focus:ring-1 focus:ring-[#22c55e] focus:border-[#22c55e] focus:outline-none"/>

                    </div>

                    <div>
                        <label className="block whitetext text-sm font-medium text-gray-600">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            required

                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter new password"
                            className="mt-1 w-full whitetext rounded-lg border border-gray-300 px-4 py-2 
focus:ring-1 focus:ring-[#22c55e] focus:border-[#22c55e] focus:outline-none"
                        />
                    </div>

                    <button
                        disabled={loading}
                        className="custom-button"

                    >
                        {loading ? "Updating password..." : "Reset Password"}
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-6 whitetext text-center">
                    <button
                        onClick={() => navigate("/login")}
                        className="text-sm text-blue-600 cursor-pointer"
                    >
                        Back to login
                    </button>
                </div>
               

            </div>
        </div>
    );
};

export default ResetPassword;
