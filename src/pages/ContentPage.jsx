import { Alert, Snackbar } from "@mui/material";
import emailjs from "emailjs-com";
import { Mail, MessageSquare, User } from "lucide-react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function ContentPage() {
    const formRef = useRef();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // MUI Message State
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs
            .sendForm(
                "service_3ikotqq",
                "template_wxb8osn",
                formRef.current,
                "51ikRuYjgyY-RxCVU",
                {
                    time: new Date().toLocaleString(),
                }
            )
            .then(() => {
                setSnackbar({
                    open: true,
                    message: "Message sent successfully!",
                    severity: "success",
                });

                formRef.current.reset();
                setLoading(false);

                // ✅ Redirect after 1 second
                setTimeout(() => {
                    navigate("/thank-you");
                }, 1000);
            })
            .catch((error) => {
                console.error(error);
                setSnackbar({
                    open: true,
                    message: "Failed to send message. Try again!",
                    severity: "error",
                });
                setLoading(false);
            });
    };

    return (
        <div className="min-h-screen bg-white/30 flex items-center justify-center px-4">
            <div className="w-full max-w-[600px] bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">

                {/* HEADER */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold whitetext">
                        Get in Touch
                    </h2>
                    <p className="text-gray-600 mt-2 text-sm whitetext">
                        Have a question or want to work together? Send us a message.
                    </p>
                </div>

                {/* FORM */}
                <form ref={formRef} onSubmit={sendEmail} className="space-y-6">

                    {/* NAME */}
                    <div>
                        <label className="block text-sm font-medium whitetext text-gray-700 mb-1">
                            Full Name
                        </label>
                        <div className="relative">
                            <User
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                size={18}
                            />
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="John Doe"
                               className="mt-1 w-full whitetext rounded-lg border border-gray-300 px-4 py-2 
focus:ring-1 focus:ring-[#22c55e] focus:border-[#22c55e] focus:outline-none pl-10"
                            />
                        </div>
                    </div>

                    {/* EMAIL */}
                    <div>
                        <label className="block text-sm font-medium whitetext text-gray-700 mb-1">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                size={18}
                            />
                            <input
                                type="email"
                                name="email"
                                required
                                placeholder="you@example.com"
                             className="mt-1 w-full whitetext rounded-lg border border-gray-300 px-4 py-2 
focus:ring-1 focus:ring-[#22c55e] focus:border-[#22c55e] focus:outline-none pl-10"
                            />
                        </div>
                    </div>

                    {/* MESSAGE */}
                    <div>
                        <label className="block text-sm font-medium whitetext text-gray-700 mb-1">
                            Message
                        </label>
                        <div className="relative">
                            <MessageSquare
                                className="absolute left-3 top-4 text-gray-400"
                                size={18}
                            />
                            <textarea
                                name="message"
                                required
                                rows="5"
                                placeholder="Write your message here..."
                                className="mt-1 w-full whitetext rounded-lg border border-gray-300 px-4 py-2 
focus:ring-1 focus:ring-[#22c55e] focus:border-[#22c55e] focus:outline-none pl-10"
                            ></textarea>
                        </div>
                    </div>

                    {/* BUTTON */}
                    <button
                        type="submit"
                        disabled={loading}
                       className="custom-button"
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </button>
                </form>

                <p className="text-center text-sm whitetext text-gray-500 mt-6">
                    We usually respond within 24 hours.
                </p>
            </div>

            {/* MUI MESSAGE */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={handleClose}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Alert
                    onClose={handleClose}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </div>
    );

}

export default ContentPage;
