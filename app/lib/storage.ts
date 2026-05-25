import type { GeneratedContent, CalendarEvent, ContentStats } from "../types";

const CONTENT_KEY = "contentpilot_content";
const CALENDAR_KEY = "contentpilot_calendar";

export function getContents(): GeneratedContent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CONTENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveContent(content: GeneratedContent): void {
  const contents = getContents();
  contents.unshift(content);
  localStorage.setItem(CONTENT_KEY, JSON.stringify(contents));
}

export function deleteContent(id: string): void {
  const contents = getContents().filter((c) => c.id !== id);
  localStorage.setItem(CONTENT_KEY, JSON.stringify(contents));
}

export function toggleFavorite(id: string): void {
  const contents = getContents().map((c) =>
    c.id === id ? { ...c, favorite: !c.favorite } : c
  );
  localStorage.setItem(CONTENT_KEY, JSON.stringify(contents));
}

export function getCalendarEvents(): CalendarEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CALENDAR_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCalendarEvent(event: CalendarEvent): void {
  const events = getCalendarEvents();
  events.push(event);
  localStorage.setItem(CALENDAR_KEY, JSON.stringify(events));
}

export function deleteCalendarEvent(id: string): void {
  const events = getCalendarEvents().filter((e) => e.id !== id);
  localStorage.setItem(CALENDAR_KEY, JSON.stringify(events));
}

export function updateCalendarEvent(updated: CalendarEvent): void {
  const events = getCalendarEvents().map((e) =>
    e.id === updated.id ? updated : e
  );
  localStorage.setItem(CALENDAR_KEY, JSON.stringify(events));
}

export function getStats(): ContentStats {
  const contents = getContents();
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  return {
    totalGenerated: contents.length,
    totalFavorites: contents.filter((c) => c.favorite).length,
    generatedThisWeek: contents.filter(
      (c) => new Date(c.createdAt) >= weekAgo
    ).length,
  };
}
