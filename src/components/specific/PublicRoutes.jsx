import React from "react";
import { useUserStore } from "../../store/use-user-store";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoutes = () => {
  const { isAuthenticated } = useUserStore();
  return isAuthenticated ? (
    <Navigate to="/dashboard" replace={true} />
  ) : (
    <Outlet />
  );
};

export default PublicRoutes;
