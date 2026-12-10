// Arama ve kategori süzmesini artık backend yapıyor (/events?search=...&category=...).
import type { CampusEvent } from "../types/campus-event";

// Tek etkinlik ya da bulunamazsa undefined
export function findEventById(
  list: CampusEvent[],
  id: string
): CampusEvent | undefined {
  return list.find((e) => e._id === id);
}
