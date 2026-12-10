// API "GG-AA-YYYY" verir ve öyle bekler; input type="date" ise "YYYY-AA-GG" ister.

// API → kutu: "15-10-2026" → "2026-10-15"
export function toInputDate(apiDate: string): string {
  return apiDate.split("-").reverse().join("-");
}

// Kutu → API: "2026-10-15" → "15-10-2026"
export function toApiDate(inputDate: string): string {
  return inputDate.split("-").reverse().join("-");
}

// "15-10-2026" → "15 Ekim 2026"
export function formatDate(apiDate: string): string {
  return new Date(`${toInputDate(apiDate)}T00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
