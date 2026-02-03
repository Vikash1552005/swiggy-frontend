function ThankYou() {
    return (
        <div className="min-h-screen z-20 flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 px-4">
            <div className="bg-white z-20 shadow-xl rounded-2xl p-10 text-center max-w-md w-full">
                <h1 className="text-3xl z-20 font-bold text-green-600 mb-4">
                    Thank You! 🙏
                </h1>
                <p className="z-20 text-gray-600">
                    Your message has been sent successfully.
                    Our team will contact you shortly.
                </p>
            </div>
        </div>
    );
}

export default ThankYou;
