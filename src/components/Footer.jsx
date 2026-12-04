import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-base-200 text-base-content border-t border-base-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link href="/" className="text-xl font-bold text-primary">
            ServeLocal
          </Link>
          <p className="text-sm opacity-80 mt-2">
            A community-driven platform where neighbors organize, join, and
            track local social development events.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:underline">
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link href="/create-event" className="hover:underline">
                Create Event
              </Link>
            </li>
            <li>
              <Link href="/joined-events" className="hover:underline">
                Joined Events
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3">Follow Us</h3>
          <div className="flex items-center gap-4 text-sm font-medium">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-primary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>X</span>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              Instagram
            </a>
          </div>
          <p className="text-xs opacity-70 mt-4">
            Contact: support@servelocal.org
          </p>
        </div>
      </div>

      <div className="border-t border-base-300 py-4 text-center text-xs opacity-75">
        © {new Date().getFullYear()} ServeLocal. All rights reserved.
      </div>
    </footer>
  );
}