# Evently — Event Booking Management System

Full-stack event booking application built with React + TypeScript, Tailwind CSS, Node.js, Express, MongoDB/Mongoose and JWT.

## Features

- User registration/login with bcrypt password hashing and JWT authentication.
- User/admin roles. Public registration always creates a normal user.
- Event listing and filtering by name, venue, category, date and ticket price.
- Admin event create/update/delete and seat inventory management.
- Unique event codes: normalized to uppercase, checked before create/update, and protected by a MongoDB unique index (including duplicate-key race handling).
- Ticket count validation on both frontend and backend: integer, minimum 1, and no more than available seats.
- No booking after an event starts.
- Transactional seat decrement + booking creation to prevent overselling.
- Booking snapshots: user, event, ticket quantity, ticket price at booking time, total price, booking timestamp and confirmed/cancelled status.
- Owner-only cancellation before event start; status changes once and seats are restored in the same transaction.
- Six sample events are inserted automatically when their demo event codes are missing; existing records are not overwritten.
- Booking history displays event code, ticket count, ticket price snapshot, total and booking timestamp.

## Requirements

- Node.js 20.19+ (Node 22 recommended; Mongoose 9 requirement)
- MongoDB configured as a replica set. Transactions do not work on a standalone MongoDB server.
- npm

## 1. Configure local MongoDB

Your local MongoDB server must run as replica set `rs0`. Configure `mongod` with:

```yaml
replication:
  replSetName: rs0
```

Restart the MongoDB Windows service, open `mongosh`, and run once:

```js
rs.initiate()
rs.status()
```

Wait for the member state to become `PRIMARY`. MongoDB Compass can connect to the same local instance using `mongodb://127.0.0.1:27017`.

## 2. Configure and start backend (PowerShell)

```powershell
cd backend
Copy-Item .env.example .env
```

Edit `backend/.env`. For local MongoDB use:

```env
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/event_booking?replicaSet=rs0&retryWrites=false
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Install and run:

```powershell
npm install
npm run build
npm run dev
```

The backend inserts six upcoming sample events automatically when their demo event codes are missing. Existing event data is not overwritten.

## 3. Start frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The frontend connects to `http://localhost:5001/api` by default. If you change
the backend port, set `VITE_API_URL` in `frontend/.env` to the matching API URL
and restart the frontend dev server.

## 4. Create an admin account

Register a normal account first. Promote it manually in MongoDB Compass or `mongosh` after confirming the email:

```js
use event_booking
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Log out and log in again so the new JWT contains the admin role.

## Booking rules

1. Event codes must be unique (case-insensitive through uppercase normalization).
2. Ticket quantity must be a whole number >= 1 and <= seats currently available. Failed validation does not decrement seats.
3. Events whose date/time has passed cannot be booked.
4. Every booking stores the user, event, ticket count, ticket-price snapshot, total price, booking date/time and status.
5. Only the booking owner can cancel, and only before the event starts. A confirmed booking transitions to cancelled once; the same MongoDB transaction restores its tickets. A second cancellation is rejected.

## API routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (Bearer token)

### Events
- `GET /api/events`
- `GET /api/events/search?name=music&venue=hall&category=concert&from=2027-01-01&to=2027-12-31&minPrice=100&maxPrice=1000`
- `POST /api/events` — admin
- `PUT /api/events/:id` — admin
- `DELETE /api/events/:id` — admin
- `POST /api/events/:id/add-seats` — admin
- `POST /api/events/:id/book` `{ "tickets": 2 }` — authenticated user

### Bookings
- `GET /api/bookings/me` — authenticated user
- `POST /api/bookings/:id/cancel` — booking owner, before event starts

Protected routes require `Authorization: Bearer <token>`.

## Notes

- Booking and cancellation use MongoDB transactions; configure a replica set before testing those actions.
- Event times are stored as JavaScript dates (UTC internally); clients send ISO-8601 timestamps.
- The seeder adds missing demo event codes using upserts and never overwrites an existing event with the same code.
- This is a development starter, not a completed production security audit.




how run this project 

1.command for backend :

cd backend
npm install
npm run dev

2. command for frontend:

cd frontend
npm install
npm run dev
