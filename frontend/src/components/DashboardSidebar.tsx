import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  History,
  FileText,
  Settings,
  Upload,
  Sparkles,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/upload", label: "New Interview", icon: Upload },
  { to: "/history", label: "Interview History", icon: History },
  { to: "/dashboard", label: "Reports", icon: FileText, hash: "reports" },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function DashboardSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/5 bg-sidebar/50 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-2 px-6 border-b border-white/5">
        <div className="grid h-8 w-8 place-items-center rounded-lg gradient-brand">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        <span className="font-semibold">VerbaHire</span>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {items.map((it, i) => {
          const Icon = it.icon;
          const active = pathname === it.to && i !== 3;
          return (
            <Link
              key={i}
              to={it.to}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                active
                  ? "gradient-brand text-white shadow-lg shadow-primary/20"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/5 space-y-3">
        <div className="glass rounded-xl p-4">
          <div className="text-sm font-medium">Upgrade to Pro</div>
          <div className="mt-1 text-xs text-muted-foreground">
            Unlimited interviews, deep reports.
          </div>
          <button className="mt-3 w-full rounded-lg gradient-brand py-1.5 text-xs font-medium text-white">
            Upgrade
          </button>
        </div>
        <SignOutButton />
      </div>
    </aside>
  );
}

function SignOutButton() {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign out failed:", error);
      return;
    }

    navigate({ to: "/auth" });
  };

  return (
    <button
      onClick={handleSignOut}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground"
    >
      <LogOut className="h-4 w-4" />
      Sign out
    </button>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
