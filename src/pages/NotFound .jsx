import { NavLink } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-[#0f172a] text-white overflow-hidden">

            {/* Background blur effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-600/20 blur-3xl" />

            {/* Content */}
            <div className="relative z-20 text-center px-6">

                {/* 404 */}
                <h1 className="text-[120px] font-extrabold tracking-widest z-20">
                    404
                </h1>

                {/* Line */}
                <div className="h-1 w-24 bg-white mx-auto my-4 z-20"></div>

                {/* Message */}
                <h2 className="text-2xl font-semibold mb-2 z-20">
                    Page Not Found
                </h2>

                <p className="text-gray-300 mb-6 z-20">
                    Sorry, the page you are looking for does not exist.
                </p>

                {/* Button */}
                <NavLink
                    to="/"
                    className="inline-block px-6 py-2 rounded bg-blue-600 hover:bg-blue-700 transition font-medium z-20"
                >
                    Go Back Home
                </NavLink>
            </div>
        </div>
    );
};

export default NotFound;
