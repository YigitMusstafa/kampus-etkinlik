import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventList from "../components/events/EventList";

function HomePage() {
  // Yaklaşanlar /events/upcoming'ten: backend bugün ve sonrasını, en yakın önce verir
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setUpcoming(await getUpcomingEvents());
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <>
      <p>
        Kampüs Etkinlikleri, SDÜ Yapay Zekâ Uygulama ve Araştırma Merkezi'nin (AIARC)
        düzenlediği "Minds of AI" webinar serisi başta olmak üzere kampüsteki
        etkinlikleri tek yerden takip edebileceğiniz basit bir duyuru sayfasıdır.
      </p>
      <div className="bolum">
        <h2 id="yaklasan-baslik">Yaklaşan Etkinlikler</h2>
        {loading ? (
          <p className="sonuc">Yükleniyor…</p>
        ) : error ? (
          <p className="hata-kutusu" role="alert">{error}</p>
        ) : (
          <section className="kartlar" aria-labelledby="yaklasan-baslik">
            {/* En yakın 2 etkinlik */}
            <EventList events={upcoming.slice(0, 2)} emptyText="Henüz etkinlik yok." />
          </section>
        )}
      </div>
      <p>
        <Link className="buton" to="/events">Tüm etkinlikleri gör</Link>
      </p>
    </>
  );
}

export default HomePage;
