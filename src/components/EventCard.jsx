import Link from "next/link";

export default function EventCard({ event }) {
  return (
    <div className="card bg-base-100 shadow-sm border border-base-300 h-full flex flex-col">
      <figure className="h-48 w-full overflow-hidden bg-base-200">
        <img
          src={event.thumbnail}
          alt={event.title}
          className="w-full h-full object-cover"
        />
      </figure>

      <div className="card-body flex flex-col justify-between p-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="badge badge-primary badge-outline text-xs">
              {event.eventType}
            </span>
            <span className="text-xs opacity-75">{event.eventDate}</span>
          </div>

          <h3 className="card-title text-lg">{event.title}</h3>
          <p className="text-sm opacity-75">{event.location}</p>
        </div>

        <div className="card-actions mt-4">
          <Link
            href={`/events/${event._id}`}
            className="btn btn-primary btn-sm w-full"
          >
            View Event
          </Link>
        </div>
      </div>
    </div>
  );
}