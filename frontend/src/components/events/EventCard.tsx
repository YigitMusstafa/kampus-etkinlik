import { Link } from "react-router-dom";
import type { CampusEvent } from "../../types/campus-event";
import { formatDate, toInputDate } from "../../utils/format-date";

interface EventCardProps {
  event: CampusEvent;
}

// key burada yok: listeyi yapan EventList verir
function EventCard({ event }: EventCardProps) {
  return (
    <article className="kart">
      <h3>{event.title}</h3>
      <p><span className="rozet">{event.category}</span></p>
      <p>Tarih: <time dateTime={`${toInputDate(event.date)}T${event.time}`}>{formatDate(event.date)}, {event.time}</time></p>
      <p>Yer: {event.location}</p>
      <p>Kontenjan: {event.capacity} kişi</p>
      <p>{event.description}</p>
      <Link to={`/events/${event._id}`}>Detayları gör</Link>
    </article>
  );
}

export default EventCard;
