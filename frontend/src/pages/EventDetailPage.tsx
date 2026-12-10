import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import EventDetail from "../components/events/EventDetail";

// Detay listeden bulunmaz: adres doğrudan açılabilir, sayfa kendi verisini ister
function EventDetailPage() {
  const { id } = useParams(); // 1. adres
  const { user } = useAuth();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 2. veri: id değişince yeniden istenir
  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const found = await getEventById(id ?? "");
        if (!ignore) setEvent(found);
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err)); // 404 → "Kayıt bulunamadı."
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [id]);

  // 3. üç durum
  if (loading) return <p className="sonuc">Yükleniyor…</p>;
  if (error || !event) return <p className="hata-kutusu" role="alert">{error}</p>;

  // Başlık (etkinliğin adı) Sprint 5'teki gibi üstteki şeritte, Header adresten bulur
  // "Bu etkinliği güncelle" yalnızca sahibine
  return <EventDetail event={event} canEdit={!!user && event.owner === user._id} />;
}

export default EventDetailPage;
