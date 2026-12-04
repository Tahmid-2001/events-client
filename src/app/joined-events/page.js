"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PrivateRoute from "@/components/PrivateRoute";
import { API_URL } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function JoinedEventsPage() {
  const { data: session } = useSession();
  const [joined, setJoined] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.email) return;

    fetch(`${API_URL}/api/joined-events`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setJoined(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [session?.user?.email]);

  return (
    <PrivateRoute>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-2">Joined Events</h1>
        <p className="text-sm opacity-75 mb-8">
          Events you have joined, sorted by upcoming event date.
        </p>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-72 w-full rounded-xl"></div>
            ))}
          </div>
        ) : joined.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-base-300 rounded-xl space-y-4">
            <p className="opacity-75">You haven&apos;t joined any events yet.</p>
            <Link href="/events" className="btn btn-primary btn-sm">
              Browse Upcoming Events
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {joined.map((item) => (
              <div
                key={item._id}
                className="card bg-base-100 border border-base-300 shadow-sm h-full flex flex-col"
              >
                <figure className="h-44 w-full bg-base-200">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </figure>
                <div className="card-body p-5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="badge badge-primary badge-outline text-xs">
                        {item.eventType}
                      </span>
                      <span className="text-xs font-semibold">
                        {item.eventDate}
                      </span>
                    </div>
                    <h3 className="card-title text-lg">{item.title}</h3>
                    <p className="text-sm opacity-75">{item.location}</p>
                  </div>

                  <div className="card-actions mt-4">
                    <Link
                      href={`/events/${item.eventId}`}
                      className="btn btn-outline btn-sm w-full"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PrivateRoute>
  );
}