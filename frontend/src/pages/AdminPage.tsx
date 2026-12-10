import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";
import { formatDate } from "../utils/format-date";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [deleteError, setDeleteError] = useState("");

  // Silmeden önce sor; vazgeçilirse hiçbir şey olmaz. Önce API, sonra state.
  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setDeleteError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setDeleteError(getErrorMessage(err)); // 403 → "Bu etkinlik size ait değil."
    }
  }

  return (
    <>
      <p>
        <Link className="buton" to="/admin/new">+ Yeni etkinlik</Link>
      </p>

      {deleteError && <p className="hata-kutusu" role="alert">{deleteError}</p>}

      {loading ? (
        <p className="sonuc">Yükleniyor…</p>
      ) : error ? (
        <p className="hata-kutusu" role="alert">{error}</p>
      ) : events.length === 0 ? (
        <p className="sonuc">Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                {/* data-baslik: telefonda hücrenin önüne yazılır (CSS) */}
                <td data-baslik="Etkinlik">{event.title}</td>
                <td data-baslik="Tarih">{formatDate(event.date)}</td>
                <td data-baslik="Kategori">{event.category}</td>
                <td className="islemler">
                  {/* Düzenle ve Sil yalnızca etkinliğin sahibine (asıl kontrol backend'de: 403) */}
                  {user && event.owner === user._id && (
                    <>
                      <Link className="buton" to={`/admin/${event._id}/edit`}>Düzenle</Link>
                      <button type="button" className="buton buton-sil"
                        onClick={() => handleDelete(event._id, event.title)}>
                        Sil
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default AdminPage;
