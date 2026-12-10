import { client } from "./client";
import type { CampusEvent } from "../types/campus-event";

// API'ye giden gövde: _id ve owner yok (sahibi backend token'dan belirler)
export type EventBody = Omit<CampusEvent, "_id" | "owner" | "image">;

// Arama ve kategori boşsa parametre gönderilmez (undefined'ı axios atlar)
export interface EventQuery {
  search?: string;
  category?: string;
}

export async function getEvents(query: EventQuery = {}): Promise<CampusEvent[]> {
  const res = await client.get<CampusEvent[]>("/events", {
    params: { search: query.search || undefined, category: query.category || undefined },
  });
  return res.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const res = await client.get<CampusEvent[]>("/events/upcoming");
  return res.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const res = await client.get<CampusEvent>(`/events/${id}`);
  return res.data;
}

export async function createEvent(body: EventBody): Promise<CampusEvent> {
  const res = await client.post<CampusEvent>("/events", body);
  return res.data;
}

export async function updateEvent(id: string, body: EventBody): Promise<CampusEvent> {
  const res = await client.patch<CampusEvent>(`/events/${id}`, body);
  return res.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await client.delete(`/events/${id}`);
}
