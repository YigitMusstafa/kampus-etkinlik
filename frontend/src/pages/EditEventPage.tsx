import { useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { findEventById } from "../utils/filter-events";
import { toInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";
import NotFoundPage from "./NotFoundPage";

// /admin/:id/edit: aynı form, etkinliğin değerleriyle dolu başlar
function EditEventPage() {
  const { id } = useParams();
  const { events, updateEvent } = useEvents();
  const navigate = useNavigate();
  const event = findEventById(events, id ?? "");
  if (!event) return <NotFoundPage />;

  // Kontenjan sayı → metin; tarih API biçiminden kutunun biçimine
  return (
    <EventForm initialData={{
        title: event.title, category: event.category,
        capacity: String(event.capacity), date: toInputDate(event.date),
        time: event.time, location: event.location, description: event.description }}
      submitText="Güncelle"
      onSubmit={async (data) => {
        updateEvent(event._id, data);
        navigate("/admin");
      }} />
  );
}

export default EditEventPage;
