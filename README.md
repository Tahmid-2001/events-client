# ServeLocal

**Live Site:** https://events-client-one.vercel.app/

ServeLocal is a community-driven social development events platform where users can create, browse, join, and manage local social service initiatives such as cleanups, tree plantations, and winter donation drives.

## Features

- Browse upcoming local community events filtered automatically to exclude past dates, with title search and event type filtering.
- User authentication built with BetterAuth and MongoDB adapter supporting email/password registration, Google login, and password validation.
- Create, update, and delete personal social service events with future-date validation and ownership enforcement protected by JWT cookies.
- Public event details page with a Join Event action for logged-in users and a dedicated Joined Events page sorted by event date.
- Light and dark theme switcher persisted across sessions, responsive layout across all screen sizes, loading skeletons, and toast notifications.

## Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, DaisyUI, React Hot Toast
- **Authentication:** BetterAuth (MongoDB Adapter) and JWT
- **Backend:** Express.js, MongoDB, Cookie Parser, CORS
