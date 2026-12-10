import { useEffect, useState } from "react";
import type { CampusEvent, Category } from "../types/campus-event";
import { useEvents } from "../context/EventsContext";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

function EventsPage() {
  // Kategori seçenekleri context'teki tam listeden: her kategori bir kez
  const { events: allEvents } = useEvents();
  const categories = [...new Set(allEvents.map((e) => e.category))];

  // Arama metnini sadece bu sayfa kullanıyor: state context'te değil, burada
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  // Süzülmüş liste backend'den gelir: üç durum
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Arama ya da kategori değişince istek yeniden atılır; değerler parametre olur.
  // Eski istek geç dönerse (ignore) yeni sonucun üstüne yazmaz.
  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const list = await getEvents({ search: searchText.trim(), category });
        if (!ignore) setEvents(list);
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [searchText, category]);

  const filtering = searchText.trim() !== "" || category !== "";

  return (
    <div className="bolum">
      <EventFilter searchText={searchText} category={category} categories={categories}
        onSearchChange={setSearchText} onCategoryChange={setCategory} />
      {loading ? (
        <p className="sonuc">Yükleniyor…</p>
      ) : error ? (
        <p className="hata-kutusu" role="alert">{error}</p>
      ) : (
        <>
          {events.length > 0 && (
            <p className="sonuc" aria-live="polite">{events.length} etkinlik listeleniyor.</p>
          )}
          <section className="kartlar kartlar-3">
            <EventList events={events}
              emptyText={filtering ? "Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."} />
          </section>
        </>
      )}
    </div>
  );
}

export default EventsPage;
