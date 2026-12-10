import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Giriş isteyen sayfaların sarmalayıcısı (yönetim, ekleme, düzenleme)
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  // Token kontrolü bitmeden karar verme: yoksa yenileyen kullanıcı girişe atılır
  if (loading) return <p className="sonuc">Yükleniyor…</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default ProtectedRoute;
