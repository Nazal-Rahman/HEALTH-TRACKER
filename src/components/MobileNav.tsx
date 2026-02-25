import React from "react";
import { useLocation, NavLink as RouterNavLink } from "react-router-dom";
import { LayoutDashboard, BarChart3, Settings, Heart } from "lucide-react";

const MobileNav: React.FC = () => {
  const location = useLocation();
  const items = [
    { path: "/", label: "Home", icon: LayoutDashboard },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-border bg-sidebar/95 backdrop-blur-lg">
      <div className="flex items-center justify-around py-2">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <RouterNavLink key={item.path} to={item.path} className="flex flex-col items-center gap-1 py-1 px-3">
              <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-[10px] font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                {item.label}
              </span>
            </RouterNavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;
