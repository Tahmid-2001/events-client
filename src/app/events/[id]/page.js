"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { API_URL } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function EventDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/events/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setEvent(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleJoinEvent = async () => {
    if (!session?.user) {
      toast.error("Please login first to join this event.");
      return router.push("/login");
    }

    setJoining(true);
    try {
      const res = await fetch(`${API_URL}/api/joined-events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          eventId: event._id,
          title: event.title,
          thumbnail: event.thumbnail,
          location: event.location,
          eventType: event.eventType,
          eventDate: event.eventDate,
          userName: session.user.name,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Could not join event.");
      } else {
        toast.success("You have successfully joined this event!");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
    setJoining(false);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="skeleton h-80 w-full rounded-xl mb-6"></div>
        <div className="skeleton h-8 w-2/3 mb-3"></div>
        <div className="skeleton h-24 w-full"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold">Event Not Found</h1>
        <Link href="/events" className="btn btn-primary btn-sm">
          Back to Upcoming Events
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link href="/events" className="btn btn-ghost btn-sm mb-4">
        ← Back to Upcoming Events
      </Link>

      <div className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden">
        <figure className="h-72 md:h-96 w-full bg-base-200">
          <img
            src={event.thumbnail}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </figure>

        <div className="card-body space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="badge badge-primary">{event.eventType}</span>
            <span className="text-sm font-medium opacity-80">
              Event Date: {event.eventDate}
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold">{event.title}</h1>

          <div className="text-sm opacity-80 space-y-1">
            <p>
              <strong>Location:</strong> {event.location}
            </p>
            <p>
              <strong>Organized by:</strong> {event.creatorEmail}
            </p>
          </div>

          <p className="leading-relaxed opacity-90 pt-2">{event.description}</p>

          <div className="card-actions pt-4">
            <button
              onClick={handleJoinEvent}
              disabled={joining}
              className="btn btn-primary w-full sm:w-auto"
            >
              {joining ? "Joining..." : "Join Event"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}