import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, FileText, Settings, Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Applications", url: "/applications", icon: FileText },
  { title: "Settings", url: "/settings", icon: Settings },
];

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error signing out",
        description: error.message,
        variant: "destructive",
      });
    } else {
      navigate("/auth/login");
    }
  };

  const SidebarContent = () => (
    <>
      <div className="flex items-center justify-between p-6">
        <h2 className={`text-xl font-bold gradient-primary bg-clip-text text-transparent transition-opacity ${isCollapsed ? "opacity-0 w-0" : "opacity-100"}`}>
          AURA
        </h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden md:flex hover-lift"
          aria-label="Toggle sidebar"
        >
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </Button>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.url}
            to={item.url}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-[10px] transition-all duration-200 ${
                isActive
                  ? "gradient-primary text-white shadow-aura"
                  : "text-[hsl(var(--text))] hover:bg-[hsl(var(--surface-veil))]"
              }`
            }
            onClick={() => setIsMobileOpen(false)}
          >
            <item.icon size={20} />
            {!isCollapsed && <span className="font-medium">{item.title}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-[hsl(var(--border))]">
        <div className={`flex items-center gap-3 ${isCollapsed ? "justify-center" : ""}`}>
          <Avatar>
            <AvatarFallback className="bg-gradient-to-br from-[hsl(var(--primary-0))] to-[hsl(var(--primary-1))]">
              U
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">User</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="h-auto p-0 text-xs text-[hsl(var(--text))]/60 hover:text-[hsl(var(--text))]"
              >
                <LogOut size={12} className="mr-1" />
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 glass-surface"
        aria-label="Toggle menu"
      >
        <Menu size={20} />
      </Button>

      {/* Mobile sidebar overlay */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 h-screen
          glass-surface flex flex-col
          transition-all duration-300 z-40
          ${isCollapsed ? "md:w-20" : "md:w-64"}
          ${isMobileOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <SidebarContent />
      </aside>
    </>
  );
};
