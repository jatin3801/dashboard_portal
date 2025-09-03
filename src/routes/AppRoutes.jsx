import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import Login from "../features/auth/pages/Login";
import AuthProvider from "../providers/AuthProvider";
import PrivateRoutes from "../components/specific/PrivateRoutes";
import Activity from "../features/activity/pages/Activity";
import PublicRoutes from "../components/specific/PublicRoutes";
import Settings from "../features/settings/pages/Settings";
import Dashboard from "../features/Dashboard/pages/Dashboard";
import Analytics from "../features/analytics/pages/Analytics";
import Connect from "../features/connect/pages/Connect";
import { Playground } from "../features/playground/pages/Playground";

const AppRoutes = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to={"/login"} />} />
        <Route path="/" element={<PublicRoutes />}>
          <Route path="login" element={<Login />} />
        </Route>
        <Route path="/" element={<PrivateRoutes />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="activity" element={<Activity />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="connect" element={<Connect />} />
          <Route path="settings" element={<Settings />} />
          <Route path="playground" element={<Playground />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
};

export default AppRoutes;
