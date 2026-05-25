"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { v4 as uuid } from "uuid";
import type { CalendarEvent, ContentType, ContentStatus } from "../types";
import { getCalendarEvents, saveCalendarEvent, deleteCalendarEvent, updateCalendarEvent } from "../lib/storage";

const typeColors: Record<ContentType, string> = {
  blog: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  social: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  email: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  ad: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

const statusColors: Record<ContentStatus, string> = {
  draft: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  scheduled: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
  published: "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400",
};

export default function ContentCalendar() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAdd, setShowAdd] = useState(false);
  const [newEvent, setNewEvent] = useState<Partial<CalendarEvent>>({
    title: "",
    type: "blog",
    status: "draft",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  useEffect(() => {
    setEvents(getCalendarEvents());
  }, []);

  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDay(currentDate);
  const monthName = currentDate.toLocaleString("default", { month: "long", year: "numeric" });

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const getEventsForDay = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((e) => e.date === dateStr);
  };

  const addEvent = () => {
    if (!newEvent.title?.trim()) return;
    const event: CalendarEvent = {
      id: uuid(),
      date: newEvent.date || new Date().toISOString().split("T")[0],
      title: newEvent.title!,
      type: (newEvent.type as ContentType) || "blog",
      status: (newEvent.status as ContentStatus) || "draft",
      notes: newEvent.notes,
    };
    saveCalendarEvent(event);
    setEvents(getCalendarEvents());
    setShowAdd(false);
    setNewEvent({ title: "", type: "blog", status: "draft", date: new Date().toISOString().split("T")[0], notes: "" });
  };

  const cycleStatus = (event: CalendarEvent) => {
    const cycle: ContentStatus[] = ["draft", "scheduled", "published"];
    const nextIdx = (cycle.indexOf(event.status) + 1) % cycle.length;
    updateCalendarEvent({ ...event, status: cycle[nextIdx] });
    setEvents(getCalendarEvents());
  };

  const removeEvent = (id: string) => {
    deleteCalendarEvent(id);
    setEvents(getCalendarEvents());
  };

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600">
          <CalendarIcon className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Content Calendar</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Plan and organize your content schedule</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{monthName}</h3>
        <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {weekdays.map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-gray-500 dark:text-gray-400 py-2">
            {d}
          </div>
        ))}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="h-24" />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dayEvents = getEventsForDay(day);
          return (
            <div
              key={day}
              className="h-24 p-1 rounded-lg border border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-colors overflow-hidden"
            >
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{day}</span>
              <div className="mt-0.5 space-y-0.5">
                {dayEvents.slice(0, 2).map((ev) => (
                  <div
                    key={ev.id}
                    className={`text-[10px] px-1 py-0.5 rounded truncate cursor-pointer ${typeColors[ev.type]}`}
                    onClick={() => cycleStatus(ev)}
                    title={`${ev.title} — ${ev.status}`}
                  >
                    {ev.title}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <span className="text-[10px] text-gray-400">+{dayEvents.length - 2} more</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Upcoming Content</h3>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 text-sm font-medium hover:bg-violet-200 dark:hover:bg-violet-800/40 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Content
        </button>
      </div>

      {showAdd && (
        <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 space-y-3 animate-fade-in">
          <input
            type="text"
            value={newEvent.title}
            onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
            placeholder="Content title..."
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent"
          />
          <div className="grid grid-cols-3 gap-2">
            <select
              value={newEvent.type}
              onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value as ContentType })}
              className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
            >
              <option value="blog">Blog</option>
              <option value="social">Social</option>
              <option value="email">Email</option>
              <option value="ad">Ad</option>
            </select>
            <select
              value={newEvent.status}
              onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value as ContentStatus })}
              className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
            >
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
            </select>
            <input
              type="date"
              value={newEvent.date}
              onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
              className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
            />
          </div>
          <button
            onClick={addEvent}
            disabled={!newEvent.title?.trim()}
            className="w-full py-2 rounded-lg bg-violet-600 text-white text-sm font-medium hover:bg-violet-700 disabled:opacity-50 transition-colors"
          >
            Add to Calendar
          </button>
        </div>
      )}

      <div className="space-y-2">
        {events.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-4">No content planned yet. Add your first item!</p>
        ) : (
          events
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((ev) => (
              <div
                key={ev.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 group hover:border-gray-300 dark:hover:border-gray-600 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeColors[ev.type]}`}>
                    {ev.type}
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{ev.title}</span>
                  <span className="text-xs text-gray-400">{ev.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => cycleStatus(ev)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${statusColors[ev.status]}`}
                  >
                    {ev.status}
                  </button>
                  <button
                    onClick={() => removeEvent(ev.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
