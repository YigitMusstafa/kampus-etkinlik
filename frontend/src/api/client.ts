import axios from "axios";

// Bütün istekler bu istemciden geçer: adres yalnızca .env'den gelir
export const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Her istekten hemen önce: token varsa "Authorization: Bearer <token>"
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Yakalanan hatayı kullanıcıya gösterilecek tek cümleye çevirir
export function getErrorMessage(err: unknown): string {
  if (!axios.isAxiosError(err)) return "Beklenmeyen bir hata oluştu.";
  if (!err.response) return "Sunucuya ulaşılamadı."; // yanıt yok: backend kapalı
  switch (err.response.status) {
    case 401: return "Giriş yapmalısınız.";
    case 403: return "Bu etkinlik size ait değil.";
    case 404: return "Kayıt bulunamadı.";
    default: return err.response.data?.error?.message ?? "Beklenmeyen bir hata oluştu.";
  }
}
