// Bir etkinlik neye benzer: API'nin döndürdüğü nesneyle aynı.
export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface CampusEvent {
  _id: string; // MongoDB kimliği
  title: string;
  category: Category;
  capacity: number;
  date: string; // API biçimi "GG-AA-YYYY"
  time: string; // "SS:DD"
  location: string;
  description: string;
  owner: string; // etkinliği oluşturan kullanıcının _id'si
  image?: string; // afiş isteğe bağlı
}

// Formdaki değerler: _id ve owner yok; input hep metin verdiği için kontenjan string,
// kategori seçilmediyse "", tarih kutunun biçiminde "YYYY-AA-GG"
export interface EventFormData {
  title: string;
  category: Category | "";
  capacity: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

// Her alana en fazla bir hata mesajı
export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;
