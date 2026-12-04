"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signOut, useSession } from "@/lib/auth-client";
import { clearJwtCookie, syncJwtCookie } from "@/lib/api";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const [theme, setTheme] = useState("light");

  // load saved theme on mount
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  // keep JWT cookie synced when user is logged in (handles Google login & reloads)
  useEffect(() => {
    if (session?.user?.email) {
      syncJwtCookie(session.user.email).catch(() => {});
    }
  }, [session?.user?.email]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const handleLogout = async () => {
    await signOut();
    await clearJwtCookie();
    toast.success("Logged out successfully!");
    router.push("/");
  };

  return (
    <div className="navbar bg-base-100 border-b border-base-300 sticky top-0 z-50 px-4 lg:px-8">
      <div className="navbar-start">
        <Link href="/" className="text-xl font-bold text-primary">
          ServeLocal
        </Link>
      </div>

      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal px-1 gap-2 font-medium">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/events">Upcoming Events</Link>
          </li>
        </ul>
      </div>

      <div className="navbar-end gap-2">
        {/* Mobile link to Upcoming Events */}
        <Link href="/events" className="btn btn-ghost btn-sm md:hidden">
          Events
        </Link>

        {/* Light / Dark Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-sm border border-base-300"
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>

        {!session?.user ? (
          <Link href="/login" className="btn btn-primary btn-sm">
            Login
          </Link>
        ) : (
          <div className="flex items-center gap-2">
            {/* Profile Picture with Hover Name + Click Dropdown */}
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                title={session.user.name || "User"}
                className="tooltip tooltip-bottom"
                data-tip={session.user.name || "User"}
              >
                <div className="w-9 h-9 rounded-full overflow-hidden border border-base-300">
                  <img
                    src={
                      session.user.image ||
                      "https://i.ibb.co/2kR5zq0/default-avatar.png"
                    }
                    alt={session.user.name || "Profile"}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-50 p-2 shadow bg-base-100 border border-base-300 rounded-box w-52"
              >
                <li className="menu-title px-2 py-1 text-xs opacity-70">
                  {session.user.name}
                </li>
                <li>
                  <Link href="/create-event">Create Event</Link>
                </li>
                <li>
                  <Link href="/manage-events">Manage Events</Link>
                </li>
                <li>
                  <Link href="/joined-events">Joined Events</Link>
                </li>
              </ul>
            </div>

            <button onClick={handleLogout} className="btn btn-outline btn-sm">
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}