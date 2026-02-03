import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = ({ children }) => {
  const { token } = useAuth();

  // agar already login hai → home bhejo
  if (token) {
    return <Navigate to="/" replace />;
  }

  // login nahi hai → page allow
  return children;
};

export default PublicRoute;
