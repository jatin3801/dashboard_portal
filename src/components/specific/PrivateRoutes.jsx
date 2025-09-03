import React, { useEffect } from "react";
import { useUserStore } from "../../store/use-user-store";
import { Navigate, Outlet } from "react-router-dom";
import { useGetUser } from "../../features/auth/services/authService";

const PrivateRoutes = () => {
  const { isAuthenticated } = useUserStore();

  const { isLoading } = useGetUser();

  if (isLoading) return <div>Loading....</div>;
  return isAuthenticated ? <Outlet /> : <Navigate replace={true} to="/login" />;
};

export default PrivateRoutes;
