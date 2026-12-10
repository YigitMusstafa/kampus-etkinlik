import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CampusEvent, Category, EventFormData } from "../types/campus-event";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { toApiDate } from "../utils/format-date";

// Liste, durumu ve üç fonksiyon tek yerde: sayfalar props beklemeden useEvents() ile alır
interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => void;
  updateEvent: (id: string, data: EventFormData) => void;
  deleteEvent: (id: string) => void;
}

const EventsContext = createContext<EventsContextValue | null>(null);

// toEvent: form verisini CampusEvent'e çevirir
function toEvent(id: string, data: EventFormData): CampusEvent {
  return {
    _id: id,
    title: data.title.trim(),
    category: data.category as Category,
    capacity: Number(data.capacity),
    date: toApiDate(data.date),
    time: data.time,
    location: data.location.trim(),
    description: data.description.trim(),
    owner: "",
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

  // push, splice yok: eski dizi değişirse React farkı görmez; her seferinde yeni dizi
  function addEvent(data: EventFormData) {
    setEvents([...events, toEvent(`event-${Date.now()}`, data)]);
  }

  function updateEvent(id: string, data: EventFormData) {
    setEvents(events.map((e) =>
      e._id === id ? { ...toEvent(id, data), owner: e.owner } : e));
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
