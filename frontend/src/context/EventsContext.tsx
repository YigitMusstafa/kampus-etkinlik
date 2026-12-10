import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CampusEvent, Category, EventFormData } from "../types/campus-event";
import { createEvent, getEvents, type EventBody } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { toApiDate } from "../utils/format-date";

// Liste, durumu ve üç fonksiyon tek yerde: sayfalar props beklemeden useEvents() ile alır
interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => void;
  deleteEvent: (id: string) => void;
}

const EventsContext = createContext<EventsContextValue | null>(null);

// toBody: form verisini API'nin beklediği gövdeye çevirir
// (kontenjan sayı, tarih GG-AA-YYYY; owner yok, sahibi backend token'dan belirler)
function toBody(data: EventFormData): EventBody {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    capacity: Number(data.capacity),
    date: toApiDate(data.date),
    time: data.time,
    location: data.location.trim(),
    description: data.description.trim(),
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  // Sahte liste yok: boş başlar, API'den dolar
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // [] : yalnızca ilk açılışta bir kez (yoksa istek sonsuz döngüde tekrar eder)
  useEffect(() => {
    async function load() {
      try {
        setEvents(await getEvents());
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Önce API, sonra state. Listeye form verisi değil backend'in yanıtı eklenir:
  // _id ve owner yalnızca yanıtta var. Hata olursa fırlar, form yakalar.
  async function addEvent(data: EventFormData) {
    const created = await createEvent(toBody(data));
    setEvents((prev) => [...prev, created]);
  }

  function updateEvent(id: string, data: EventFormData) {
    setEvents(events.map((e) =>
      e._id === id ? { ...e, ...toBody(data) } : e));
  }

  function deleteEvent(id: string) {
    setEvents(events.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) throw new Error("Provider yok");
  return value;
}
