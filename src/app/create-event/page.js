"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import { API_URL } from "@/lib/api";

export default function CreateEventPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventType, setEventType] = useState("Cleanup");
  const [thumbnail, setThumbnail] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [loading, setLoading] = useState(false);

  // tomorrow's date as YYYY-MM-DD so past/today dates are blocked
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const handleCreate = async (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      !description.trim() ||
      !thumbnail.trim() ||
      !location.trim() ||
      !eventDate
    ) {
      return toast.error("Please fill out all fields.");
    }

    if (eventDate < tomorrow) {
      return toast.error("Event date must be a future date.");
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          title,
          description,
          eventType,
          thumbnail,
          location,
          eventDate,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to create event.");
      } else {
        toast.success("Event created successfully!");
        router.push("/events");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <PrivateRoute>
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body">
            <h1 className="text-2xl font-bold mb-2">Create Social Event</h1>
            <p className="text-sm opacity-75 mb-4">
              Share a local community service initiative so neighbors can join.
            </p>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Event Title</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Winter Clothes Distribution - Mirpur 10"
                  className="input input-bordered w-full"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Event Type</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                  >
                    <option value="Cleanup">Cleanup</option>
                    <option value="Plantation">Plantation</option>
                    <option value="Donation">Donation</option>
                    <option value="Food Distribution">Food Distribution</option>
                    <option value="Education">Education</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Event Date (Future Only)</span>
                  </label>
                  <input
                    type="date"
                    min={tomorrow}
                    className="input input-bordered w-full"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Location</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Mirpur 10, Dhaka"
                  className="input input-bordered w-full"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Thumbnail Image URL</span>
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  className="input input-bordered w-full"
                  value={thumbnail}
                  onChange={(e) => setThumbnail(e.target.value)}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Description</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the event purpose, meeting point, and what volunteers should bring..."
                  className="textarea textarea-bordered w-full"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading ? "Creating..." : "Create Event"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </PrivateRoute>
  );
}