import React from "react";
import Header from "../components/layout/Header";

const MainLayout = ({ children, isFromDashboard = false }) => {
  return (
    <div>
      <Header isFromDashboard={isFromDashboard} />
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;
