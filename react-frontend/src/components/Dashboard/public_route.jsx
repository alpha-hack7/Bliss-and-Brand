import { Navigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import Loader from "../general/loader";

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <Loader />;
  if (user) {
    if (user.role === "client") {
      return <Navigate to="/dashboard/client" replace />;
    } else if (user.role === "supplier") {
      return <Navigate to="/dashboard/supplier" replace />;
    }
  }

  return children;
};

export default PublicRoute;
