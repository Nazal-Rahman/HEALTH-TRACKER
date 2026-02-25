import React from "react";
import { NavLink as RouterNavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { LayoutDashboard, BarChart3, Settings, Heart } from "lucide-react";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/analytics", label: "Analytics", icon: BarChart3 },
  { path: "/settings", label: "Settings", icon: Settings },
];

const AppSidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="hidden md:flex flex-col w-64 min-h-screen p-4 border-r border-border bg-sidebar">
      <div className="flex items-center gap-3 px-3 py-4 mb-6">
        <div className="p-2 rounded-2xl gradient-blue-red">
          <Heart className="w-6 h-6 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-display font-bold gradient-text">CareNest</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <RouterNavLink key={item.path} to={item.path} className="block">
              <motion.div
                whileHover={{ x: 4 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-colors ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="ml-auto w-1.5 h-1.5 rounded-full gradient-blue-red"
                  />
                )}
              </motion.div>
            </RouterNavLink>
          );
        })}
      </nav>

      <div className="glass-card p-4 mt-auto">
        <p className="text-xs text-muted-foreground">
          Track your health daily for a better life ✨
        </p>
      </div>
    </aside>
  );
};

export default AppSidebar;
