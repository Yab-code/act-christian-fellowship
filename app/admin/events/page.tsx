"use client";

import React, { useState, useEffect } from "react";
import {
  MdCalendarMonth,
  MdAdd,
  MdLocationOn,
  MdCheckCircle,
  MdDelete,
  MdClose,
} from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAccessModule, hasPermission } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";
import {
  subscribeEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  type EventItem,
} from "@/lib/events";
import { logAuditEvent } from "@/lib/audit";
import ImageUploader from "@/components/ImageUploader";

export default function AdminEventsPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [titleAm, setTitleAm] = useState("");
  const [description, setDescription] = useState("");
  const [descriptionAm, setDescriptionAm] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("upcoming");
  const [image, setImage] = useState("");
  const [published, setPublished] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const unsub = subscribeEvents((items) => {
      setEvents(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (!canAccessModule(adminUser, "events")) {
    return <AccessDenied module="events" />;
  }

  const canCreate = hasPermission(adminUser, "events", "create");
  const canPublish = hasPermission(adminUser, "events", "publish");
  const canDelete = hasPermission(adminUser, "events", "delete");

  const togglePublish = async (evt: EventItem) => {
    if (!canPublish) return;
    try {
      const nextStatus = !evt.published;
      await updateEvent(evt.id, { published: nextStatus });
      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: nextStatus ? "PUBLISH_EVENT" : "UNPUBLISH_EVENT",
          module: "events",
          targetId: evt.id,
          details: `${nextStatus ? "Published" : "Unpublished"} event: ${evt.title}.`,
        });
      }
      setNotice(`Event status updated to ${nextStatus ? "Published" : "Draft"}.`);
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error toggling event:", err);
      alert("Failed to update event.");
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dateStr.trim()) return;

    setSubmitting(true);
    try {
      const newId = await createEvent({
        title: title.trim(),
        titleAm: titleAm.trim() || undefined,
        description: description.trim(),
        descriptionAm: descriptionAm.trim() || undefined,
        date: dateStr.trim(),
        dateStr: dateStr.trim(),
        time: time.trim() || "7:00 PM",
        location: location.trim() || adminUser?.departmentName || "Campus Chapel",
        category,
        image: image.trim() || undefined,
        published: canPublish ? published : false,
      });

      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "CREATE_EVENT",
          module: "events",
          targetId: newId,
          details: `Admin created event: ${title.trim()}.`,
        });
      }

      setIsModalOpen(false);
      setTitle("");
      setTitleAm("");
      setDescription("");
      setDescriptionAm("");
      setDateStr("");
      setTime("");
      setLocation("");
      setImage("");
      setNotice(isAmh ? "መርሐግብሩ በተሳካ ሁኔታ ተፈጥሯል" : "New event created successfully.");
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error creating event:", err);
      alert("Failed to create event.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (evt: EventItem) => {
    if (!confirm(`Are you sure you want to delete "${evt.title}"?`)) return;
    try {
      await deleteEvent(evt.id);
      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "DELETE_EVENT",
          module: "events",
          targetId: evt.id,
          details: `Admin deleted event: ${evt.title}.`,
        });
      }
      setNotice("Event deleted.");
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error deleting event:", err);
      alert("Failed to delete event.");
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Ministry Operations</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Events</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የመርሐግብራት አስተዳደር" : "Events & Gatherings"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የካምፓስ ህብረት ፕሮግራሞችን እና መርሐግብራትን ያስተዳድሩ"
              : "Coordinate fellowship meetings, weekly Bible study groups, and conferences."}
          </p>
        </div>

        {canCreate && (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md self-start sm:self-auto cursor-pointer"
          >
            <MdAdd className="text-[18px] text-secondary-fixed" />
            <span>{isAmh ? "+ አዲስ መርሐግብር" : "+ Create Event"}</span>
          </button>
        )}
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {/* Events List */}
      {loading ? (
        <div className="py-16 text-center text-xs text-on-surface-variant animate-pulse">
          Loading events from Firestore...
        </div>
      ) : events.length === 0 ? (
        <div className="py-16 text-center bg-surface-container-lowest rounded-3xl border border-dashed border-surface-container-high/60 p-8 flex flex-col items-center">
          <MdCalendarMonth className="text-4xl text-on-surface-variant/40 mb-3" />
          <h4 className="text-base font-bold text-on-surface">No fellowship events found</h4>
          <p className="text-xs text-on-surface-variant mt-1 max-w-sm">
            {canCreate ? "Click '+ Create Event' above to publish an event." : "Events will appear once published."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-secondary text-[11px] font-bold uppercase">
                    {evt.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      evt.published
                        ? "bg-emerald-500/10 text-emerald-600"
                        : "bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    {evt.published ? "Published" : "Draft"}
                  </span>
                </div>
                {evt.image && (
                  <div className="h-32 rounded-xl overflow-hidden mb-3 bg-surface-container">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <h3 className="text-base font-bold text-on-surface leading-tight">
                  {isAmh && evt.titleAm ? evt.titleAm : evt.title}
                </h3>
                {evt.description && (
                  <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">
                    {isAmh && evt.descriptionAm ? evt.descriptionAm : evt.description}
                  </p>
                )}
              </div>

              <div className="space-y-2 text-xs text-on-surface-variant pt-2 border-t border-surface-container-high/40">
                <div className="flex items-center gap-2">
                  <MdCalendarMonth className="text-secondary text-[16px]" />
                  <span>{evt.dateStr || evt.date} • {evt.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MdLocationOn className="text-secondary text-[16px]" />
                  <span className="truncate">{evt.location}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-surface-container-high/50">
                {canPublish && (
                  <button
                    type="button"
                    onClick={() => togglePublish(evt)}
                    className="text-xs font-semibold text-secondary hover:underline cursor-pointer"
                  >
                    {evt.published ? "Unpublish" : "Publish to Site"}
                  </button>
                )}

                {canDelete && (
                  <button
                    type="button"
                    onClick={() => handleDelete(evt)}
                    className="text-on-surface-variant hover:text-error p-1 cursor-pointer"
                    title="Delete"
                  >
                    <MdDelete className="text-[18px]" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Event Modal with Local Image Upload */}
      {isModalOpen && canCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-surface-container-high shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container-high">
              <h3 className="text-base font-bold text-on-surface">
                {isAmh ? "አዲስ መርሐግብር ማከል" : "Create New Fellowship Event"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container"
              >
                <MdClose className="text-[20px]" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold block mb-1">
                  {isAmh ? "የመርሐግብሩ ርዕስ (እንግሊዝኛ) *" : "Event Title (English) *"}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Campus Worship Night"
                  className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">
                  {isAmh ? "የመርሐግብሩ ርዕስ (አማርኛ)" : "Event Title (Amharic)"}
                </label>
                <input
                  type="text"
                  value={titleAm}
                  onChange={(e) => setTitleAm(e.target.value)}
                  placeholder="ምሳሌ፡ የካምፓስ የአምልኮ ምሽት"
                  className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">
                    {isAmh ? "ቀን *" : "Date *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={dateStr}
                    onChange={(e) => setDateStr(e.target.value)}
                    placeholder="e.g. Friday, 7:00 PM"
                    className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">
                    {isAmh ? "ሰዓት" : "Time"}
                  </label>
                  <input
                    type="text"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="e.g. 7:00 PM - 9:00 PM"
                    className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">
                    {isAmh ? "ቦታ" : "Location"}
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Central Campus Chapel"
                    className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">
                    {isAmh ? "ምድብ" : "Category"}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer"
                  >
                    <option value="upcoming">Upcoming Gathering</option>
                    <option value="weekly">Weekly Gathering</option>
                    <option value="retreats">Retreat / Conference</option>
                    <option value="outreach">Outreach & Evangelism</option>
                  </select>
                </div>
              </div>

              {/* Local Photo Upload */}
              <ImageUploader
                label={isAmh ? "የመርሐግብሩ ፎቶ (ከስልክ/ኮምፒውተር ይጫኑ)" : "Event Banner Photo (Local Device Upload)"}
                value={image}
                onChange={(url) => setImage(url)}
                folder="events"
                helpText={isAmh ? "የተመረጠውን ፎቶ በራስ-ሰር ያዘጋጃል" : "Upload promotional poster or photo for this event from your computer."}
              />

              <div>
                <label className="font-bold block mb-1">
                  {isAmh ? "መግለጫ" : "Description"}
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details about the event..."
                  className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              {canPublish && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="published-admin"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="rounded text-primary focus:ring-secondary cursor-pointer"
                  />
                  <label htmlFor="published-admin" className="font-semibold text-xs text-on-surface cursor-pointer">
                    {isAmh ? "በቀጥታ በድረ-ገጹ ላይ ይታይ (Publish immediately)" : "Publish to public website immediately"}
                  </label>
                </div>
              )}

              <div className="pt-3 border-t border-surface-container-high flex justify-end gap-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
                >
                  {isAmh ? "ይቅር" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold shadow-sm flex items-center gap-1.5"
                >
                  {submitting && (
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  )}
                  <span>{isAmh ? "መርሐግብር ፍጠር" : "Create Event"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
