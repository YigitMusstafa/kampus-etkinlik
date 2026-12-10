import { useNavigate } from "react-router-dom";
import type { EventFormData } from "../types/campus-event";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/forms/EventForm";

const emptyForm: EventFormData = {
  title: "", category: "", date: "", time: "",
  location: "", capacity: "", description: "",
};

// /admin/new: form boş başlar
function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate(); // koddan sayfa değiştirir

  return (
    <EventForm initialData={emptyForm}
      submitText="Kaydet"
      onSubmit={async (data) => {
        await addEvent(data); // hata olursa fırlar, form mesajı gösterir
        navigate("/admin"); // başarılıysa tabloya dön
      }} />
  );
}

export default AddEventPage;
