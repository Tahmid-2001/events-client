"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import { API_URL } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function ManageEventsPage() {
  const { data: session } = useSession();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // update modal state
  const [editingEvent, setEditingEvent] = useState(null);
  const [saving, setSaving] = useState(false);

  // delete modal state
  const [deletingId, setDeletingId] = useState(null);

  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const loadMyEvents = () => {
    fetch(`${API_URL}/api/my-events`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setEvents(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    if (!session?.user?.email) return;
    loadMyEvents();
  }, [session?.user?.email]);

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    if (
      !editingEvent.title.trim() ||
      !editingEvent.description.trim() ||
      !editingEvent.thumbnail.trim() ||
      !editingEvent.location.trim() ||
      !editingEvent.eventDate
    ) {
      return toast.error("All fields are required.");
    }

    if (editingEvent.eventDate < tomorrow) {
      return toast.error("Event date must be in the future.");
    }

    setSaving(true);
    try {
      const res = await fetch(`${API_URL}/api/events/${editingEvent._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          title: editingEvent.title,
          description: editingEvent.description,
          eventType: editingEvent.eventType,
          thumbnail: editingEvent.thumbnail,
          location: editingEvent.location,
          eventDate: editingEvent.eventDate,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Update failed.");
      } else {
        toast.success("Event updated successfully!");
        setEditingEvent(null);
        loadMyEvents();
      }
    } catch {
      toast.error("Something went wrong.");
    }
    setSaving(false);
  };

  const handleConfirmDelete = async () => {
    if (!deletingId) return;
    try {
      const res = await fetch(`${API_URL}/api/events/${deletingId}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Delete failed.");
      } else {
        toast.success("Event deleted successfully!");
        setEvents((prev) => prev.filter((item) => item._id !== deletingId));
      }
    } catch {
      toast.error("Something went wrong.");
    }
    setDeletingId(null);
  };

  return (
    <PrivateRoute>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage My Events</h1>
            <p className="text-sm opacity-75 mt-1">
              Update or delete social events you created.
            </p>
          </div>
          <Link href="/create-event" className="btn btn-primary btn-sm">
            + Create Event
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-80 w-full rounded-xl"></div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-base-300 rounded-xl space-y-4">
            <p className="opacity-75">You haven&apos;t created any events yet.</p>
            <Link href="/create-event" className="btn btn-primary btn-sm">
              Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div
                key={event._id}
                className="card bg-base-100 border border-base-300 shadow-sm h-full flex flex-col"
              >
                <figure className="h-44 w-full bg-base-200">
                  <img
                    src={event.thumbnail}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </figure>
                <div className="card-body p-5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="badge badge-primary badge-outline text-xs">
                        {event.eventType}
                      </span>
                      <span className="text-xs opacity-75">
                        {event.eventDate}
                      </span>
                    </div>
                    <h3 className="card-title text-lg">{event.title}</h3>
                    <p className="text-sm opacity-75">{event.location}</p>
                  </div>

                  <div className="card-actions grid grid-cols-2 gap-2 mt-4">
                    <button
                      onClick={() => setEditingEvent({ ...event })}
                      className="btn btn-outline btn-sm"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => setDeletingId(event._id)}
                      className="btn btn-error btn-outline btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Update Event Modal */}
        {editingEvent && (
          <div className="modal modal-open">
            <div className="modal-box max-w-lg">
              <h3 className="font-bold text-lg mb-4">Update Event</h3>
              <form onSubmit={handleUpdateSubmit} className="space-y-3">
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Event Title"
                  value={editingEvent.title}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, title: e.target.value })
                  }
                  required
                />

                <div className="grid grid-cols-2 gap-3">
                  <select
                    className="select select-bordered w-full"
                    value={editingEvent.eventType}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        eventType: e.target.value,
                      })
                    }
                  >
                    <option value="Cleanup">Cleanup</option>
                    <option value="Plantation">Plantation</option>
                    <option value="Donation">Donation</option>
                    <option value="Food Distribution">Food Distribution</option>
                    <option value="Education">Education</option>
                  </select>

                  <input
                    type="date"
                    min={tomorrow}
                    className="input input-bordered w-full"
                    value={editingEvent.eventDate}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        eventDate: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Location"
                  value={editingEvent.location}
                  onChange={(e) =>
                    setEditingEvent({
                      ...editingEvent,
                      location: e.target.value,
                    })
                  }
                  required
                />

                <input
                  type="url"
                  className="input input-bordered w-full"
                  placeholder="Thumbnail Image URL"
                  value={editingEvent.thumbnail}
                  onChange={(e) =>
                    setEditingEvent({
                      ...editingEvent,
                      thumbnail: e.target.value,
                    })
                  }
                  required
                />

                <textarea
                  rows={3}
                  className="textarea textarea-bordered w-full"
                  placeholder="Description"
                  value={editingEvent.description}
                  onChange={(e) =>
                    setEditingEvent({
                      ...editingEvent,
                      description: e.target.value,
                    })
                  }
                  required
                />

                <div className="modal-action">
                  <button
                    type="button"
                    onClick={() => setEditingEvent(null)}
                    className="btn btn-ghost btn-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn btn-primary btn-sm"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deletingId && (
          <div className="modal modal-open">
            <div className="modal-box max-w-sm">
              <h3 className="font-bold text-lg">Delete Event?</h3>
              <p className="py-3 text-sm opacity-80">
                Are you sure you want to permanently delete this event?
              </p>
              <div className="modal-action">
                <button
                  onClick={() => setDeletingId(null)}
                  className="btn btn-ghost btn-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="btn btn-error btn-sm"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PrivateRoute>
  );
}