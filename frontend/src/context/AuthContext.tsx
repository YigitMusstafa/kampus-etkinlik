import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import axios from "axios";
import type { User } from "../types/user";
import { getCurrentUser, login as loginRequest } from "../api/auth-service";

// EventsContext etkinlikleri nasıl paylaşıyorsa, AuthContext de kullanıcıyı öyle paylaşır
interface AuthContextValue {
  user: User | null; // giriş yapan kullanıcı ya da null
  loading: boolean; // sayfa açılırken token kontrol ediliyor mu
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Token varsa /auth/me cevabı gelene kadar karar verilmez
  const [loading, setLoading] = useState(() => localStorage.getItem("token") !== null);

  // Sayfa yenilenince state sıfırlanır ama token localStorage'da durur
  useEffect(() => {
    if (localStorage.getItem("token") === null) return; // yapacak bir şey yok
    // ignore: bırakılan isteğin geç gelen cevabı (ör. çıkıştan sonra) kullanıcıyı geri yazmasın
    let ignore = false;
    async function restore() {
      try {
        const me = await getCurrentUser();
        if (!ignore) setUser(me);
      } catch (err) {
        // 401: token'ın süresi dolmuş ya da bozuk → sil
        if (!ignore && axios.isAxiosError(err) && err.response?.status === 401)
          localStorage.removeItem("token");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    restore();
    return () => { ignore = true; };
  }, []);

  async function login(email: string, password: string) {
    const data = await loginRequest(email, password); // hata olursa form yakalar
    localStorage.setItem("token", data.token);
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("AuthProvider yok");
  return value;
}
