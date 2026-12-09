import { Navigate } from "react-router-dom";
import { useUser } from "../hooks/useUser";

const RememberRoute = () => {
  const { user } = useUser();

  if (!user) {
    return <Navigate to="/" replace />;
  }
  if (user.role === "Admin") {
    return <Navigate to="/admin" replace />;
  }
  if (user.role === "User") {
    return <Navigate to="/user" replace />;
  }

  return <Navigate to="/referee" replace />;
};

export default RememberRoute;
