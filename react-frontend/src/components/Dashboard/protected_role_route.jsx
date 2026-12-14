import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import Loader from "../general/loader";

const ProtectedRoleRoutes = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoleRoutes;
