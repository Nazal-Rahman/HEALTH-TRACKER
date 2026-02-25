import React from "react";
import { User } from "lucide-react";

interface AppHeaderProps {
  title: string;
  userName: string;
}

const AppHeader: React.FC<AppHeaderProps> = ({ title, userName }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border">
      <h2 className="text-xl font-display font-bold text-foreground">{title}</h2>
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground hidden sm:block">Hi, {userName}</span>
        <div className="w-9 h-9 rounded-full gradient-blue-red flex items-center justify-center">
          <User className="w-4 h-4 text-primary-foreground" />
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
