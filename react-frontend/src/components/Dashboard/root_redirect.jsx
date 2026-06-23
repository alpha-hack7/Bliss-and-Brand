import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

const RootRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user) return <Navigate to="/login" replace />;

  return user.role === "client" ? (
    <Navigate to="/dashboard/client" replace />
  ) : (
    <Navigate to="/dashboard/supplier" replace />
  );
};

export default RootRedirect;
