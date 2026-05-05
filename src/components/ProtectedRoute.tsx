import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { isSupabaseConfigured } from "@/lib/supabase";

function FullPageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center text-muted-foreground">
      <Loader2 className="animate-spin" size={28} />
    </div>
  );
}

interface ProtectedProps {
  children: ReactNode;
  requireProfile?: boolean;
}

export function ProtectedRoute({ children, requireProfile = true }: ProtectedProps) {
  const { user, profile, loading } = useAuth();

  // In demo mode (no Supabase), let routes render so Lovable preview works.
  if (!isSupabaseConfigured) return <>{children}</>;

  if (loading) return <FullPageLoader />;
  if (!user) return <Navigate to="/login" replace />;
  if (requireProfile && !profile) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}

export function PublicOnly({ children }: { children: ReactNode }) {
  const { user, profile, loading } = useAuth();
  if (!isSupabaseConfigured) return <>{children}</>;
  if (loading) return <FullPageLoader />;
  if (user && profile) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}
