import React from "react";
import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import MobileNav from "./MobileNav";

const AppLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <main className="flex-1 pb-20 md:pb-0 overflow-auto scrollbar-thin">
        <Outlet />
      </main>
      <MobileNav />
    </div>
  );
};

export default AppLayout;
