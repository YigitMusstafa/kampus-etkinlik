import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { toInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

// /admin/:id/edit: aynı form, etkinliğin değerleriyle dolu başlar.
// Adres elle yazılarak da açılabilir: etkinlik API'den istenir, sahibi kontrol edilir.
function EditEventPage() {
  const { id } = useParams();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const found = await getEventById(id ?? "");
        if (!ignore) setEvent(found);
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [id]);

  if (loading) return <p className="sonuc">Yükleniyor…</p>;
  if (error || !event) return <p className="hata-kutusu" role="alert">{error}</p>;
  // Sahibi değilse form yerine mesaj
  if (event.owner !== user?._id)
    return <p className="hata-kutusu" role="alert">Bu etkinlik size ait değil.</p>;

  // Kontenjan sayı → metin; tarih API biçiminden kutunun biçimine
  return (
    <EventForm initialData={{
        title: event.title, category: event.category,
        capacity: String(event.capacity), date: toInputDate(event.date),
        time: event.time, location: event.location, description: event.description }}
      submitText="Güncelle"
      onSubmit={async (data) => {
        await updateEvent(event._id, data); // 403 ise fırlar, form mesajı gösterir
        navigate("/admin");
      }} />
  );
}

export default EditEventPage;
