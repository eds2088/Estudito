import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute, PublicOnly } from "@/components/ProtectedRoute";
import { Layout } from "@/components/Layout";

import Landing from "@/pages/Landing";
import Pricing from "@/pages/Pricing";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Onboarding from "@/pages/Onboarding";
import Dashboard from "@/pages/Dashboard";
import NovoPlano from "@/pages/NovoPlano";
import PlanoView from "@/pages/PlanoView";
import PaiDashboard from "@/pages/PaiDashboard";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/precos" element={<Pricing />} />
          <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
          <Route path="/cadastro" element={<PublicOnly><Signup /></PublicOnly>} />

          {/* Authed but no profile yet */}
          <Route path="/onboarding" element={
            <ProtectedRoute requireProfile={false}><Onboarding /></ProtectedRoute>
          } />

          {/* Authed app */}
          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/novo-plano" element={<NovoPlano />} />
            <Route path="/plano/:id" element={<PlanoView />} />
            <Route path="/familia" element={<PaiDashboard />} />
          </Route>

          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
