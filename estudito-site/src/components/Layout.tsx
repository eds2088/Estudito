import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Plus, Users, LogOut } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/dashboard", label: "Painel", icon: LayoutDashboard },
  { to: "/novo-plano", label: "Novo plano", icon: Plus },
  { to: "/familia", label: "Família", icon: Users },
];

export function Layout() {
  const { profile, signOut } = useAuth();
  const nav = useNavigate();

  async function handleSignOut() {
    await signOut();
    nav("/");
  }

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {/* Sidebar — desktop */}
      <aside className="hidden w-60 shrink-0 border-r bg-card lg:flex lg:flex-col">
        <div className="flex h-16 items-center border-b px-5">
          <NavLink to="/dashboard"><Logo size="sm" /></NavLink>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t p-3">
          <div className="mb-2 px-3 text-xs">
            <div className="font-medium text-foreground">{profile?.nome ?? "—"}</div>
            <div className="text-muted-foreground">{profile?.email}</div>
          </div>
          <Button onClick={handleSignOut} variant="ghost" size="sm" className="w-full justify-start">
            <LogOut size={16} />
            Sair
          </Button>
        </div>
      </aside>

      <div className="flex-1">
        {/* Mobile top bar */}
        <header className="flex h-14 items-center justify-between border-b bg-card px-4 lg:hidden">
          <NavLink to="/dashboard"><Logo size="sm" /></NavLink>
          <Button onClick={handleSignOut} variant="ghost" size="icon" aria-label="Sair">
            <LogOut size={18} />
          </Button>
        </header>

        {/* Mobile bottom nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-30 flex border-t bg-card lg:hidden">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs",
                  isActive ? "text-primary" : "text-muted-foreground"
                )
              }
            >
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>

        <main className="container max-w-5xl py-6 pb-24 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
