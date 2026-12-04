"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { API_URL } from "@/lib/api";
import EventCard from "@/components/EventCard";

const galleryPhotos = [
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80",
    caption: "Winter Clothes Distribution",
  },
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80",
    caption: "Neighborhood Tree Plantation",
  },
  {
    src: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=600&q=80",
    caption: "Roadside Cleanup Drive",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80",
    caption: "Community Food Support",
  },
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=600&q=80",
    caption: "Local Volunteer Meet",
  },
  {
    src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=600&q=80",
    caption: "Charity Donation Camp",
  },
];

export default function HomePage() {
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/events/recent`)
      .then((res) => res.json())
      .then((data) => {
        setRecentEvents(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast.success("Thanks for subscribing to community updates!");
    setNewsletterEmail("");
  };

  return (
    <div>
      {/* 1. Banner Section */}
      <section className="bg-base-200 border-b border-base-300 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center space-y-5">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Build a Stronger Community, One Event at a Time
          </h1>
          <p className="max-w-2xl mx-auto text-base opacity-80">
            Discover local cleanups, tree plantations, and winter donation
            drives near you. Create an initiative or join neighbors already
            making a difference.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/events" className="btn btn-primary">
              Explore Upcoming Events
            </Link>
            <Link href="/create-event" className="btn btn-outline">
              Create an Event
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Feature Section */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          How ServeLocal Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-100 border border-base-300 p-6">
            <h3 className="font-bold text-lg mb-2">Organize Local Drives</h3>
            <p className="text-sm opacity-80">
              Post cleanups, plantations, or blanket distributions in minutes
              with clear dates and locations.
            </p>
          </div>
          <div className="card bg-base-100 border border-base-300 p-6">
            <h3 className="font-bold text-lg mb-2">Join With One Click</h3>
            <p className="text-sm opacity-80">
              Browse verified upcoming community events and sign up to volunteer
              right from the event page.
            </p>
          </div>
          <div className="card bg-base-100 border border-base-300 p-6">
            <h3 className="font-bold text-lg mb-2">Track Your Schedule</h3>
            <p className="text-sm opacity-80">
              Keep all your joined events sorted by date and manage or update
              events you created anytime.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Recent Upcoming Events Section (6 from MongoDB via .limit(6)) */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Recent Upcoming Events
          </h2>
          <Link href="/events" className="btn btn-primary btn-sm">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="skeleton h-80 w-full rounded-xl"></div>
            ))}
          </div>
        ) : recentEvents.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-base-300 rounded-xl">
            <p className="opacity-75 mb-4">No upcoming events posted yet.</p>
            <Link href="/create-event" className="btn btn-primary btn-sm">
              Create First Event
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Static Gallery Section */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Community Service Gallery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {galleryPhotos.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden border border-base-300 bg-base-100"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="h-48 w-full object-cover"
              />
              <p className="p-3 text-sm font-medium text-center">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Newsletter Section (UI Only) */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-base-200 border border-base-300 rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold">
            Stay Updated on Local Events
          </h2>
          <p className="text-sm opacity-80 max-w-lg mx-auto">
            Subscribe to our weekly newsletter to hear about upcoming cleanups,
            plantations, and charity drives in your neighborhood.
          </p>
          <form
            onSubmit={handleNewsletter}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="input input-bordered flex-1"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}