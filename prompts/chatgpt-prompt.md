
1. Backend API (RESTful) 
You are to build a robust backend API that will serve as the brain of the application. 
• Technology: Choose one of the following: Node.js/TypeScript (with Express/NestJS), Python (with 
Django/FastAPI), or Ruby (with Rails). 
• Database: The application must connect to a database (e.g., PostgreSQL, MongoDB, SQLite). An in
memory database is not sufficient. 
• User Authentication: 
• Users must be able to register and log in. 
• Implement token-based authentication (e.g., JWT) to secure certain API endpoints. 
• API Endpoints: 
• Auth: POST /api/auth/register, POST /api/auth/login 
• Events (Protected): 
• POST /api/events: Add a new event (Admin only). 
• GET /api/events: View a list of all upcoming events. 
• GET /api/events/search: Search for events by name, venue, category, date range, or 
price range. 
• PUT /api/events/:id: Update an event's details (Admin only). 
• DELETE /api/events/:id: Delete an event (Admin only). 
• Bookings (Protected): 
• POST /api/events/:id/book: Book tickets for an event. The request body carries the 
number of tickets, e.g. { "tickets": 2 }, and seats available decrease by that amount. 
• POST /api/events/:id/add-seats: Add seats to an event, e.g. { "seats": 50 } (Admin 
only). 
• GET /api/bookings/me: View the logged-in user's bookings. 
• POST /api/bookings/:id/cancel: Cancel a booking (only the user who made it). 
Each event must have a unique ID, event code, name, venue, category (e.g., concert, conference, sports, 
theatre), date and time, ticket price, and number of seats available. 
Business rules: 
• Unique event code: No two events may share an event code. Adding or updating an event with a 
code that already exists must be rejected with a clear error. 
• Ticket count: The number of tickets must be a whole number of at least 1 and must not exceed the 
seats available. Invalid requests must be rejected with a clear error, and seats available must not 
change. 
• No past events: An event whose date and time have already passed cannot be booked. 
• Booking record: Every successful booking must be stored with the user, the event, the number of 
tickets, the total price (ticket price at the time of booking multiplied by the number of tickets), the 
date and time of booking, and a status (confirmed or cancelled). 
• Cancellation: Only the user who made a booking can cancel it, and only before the event starts. 
Cancelling marks the booking as cancelled and returns its tickets to the seats available. A booking 
cannot be cancelled twice. 
2. Frontend Application 
You must build a modern, single-page application (SPA) to interact with your backend API. 
• Technology: You must use HTML5, CSS3, Tailwind, and React. 
• Functionality: 
• User registration and login forms. 
• A dashboard or homepage to display all upcoming events. 
• Functionality to search and filter events. 
• A "Book" button on each event that lets the user choose how many tickets to book. The button 
should be disabled if the event is sold out or has already started. 
• A "My Bookings" page listing the logged-in user's bookings, with a "Cancel" button on bookings 
that can still be cancelled. 
• (For Admin Users) Forms/UI to add, update, and delete events, and to add seats. 
• Design: This is a chance to show your creativity. The application,, crete thi as per requirment proper as it is give  all complete file for this , and file structure also proper use use typescript, nodejs, tailwind css, react js , storage use mongo db , also use authentication jwt , proepr give it

I recommend building this as a complete MERN Stack Event Booking Management System using TypeScript, MongoDB, JWT authentication, React, and Tailwind CSS.

The project will have two roles: User and Admin. It will include all the API endpoints and business rules mentioned in your requirements.

1. Technology stack
Layer

Technology

Frontend

React.js + TypeScript

Build tool

Vite

Styling

Tailwind CSS

Backend

Node.js + Express.js + TypeScript

Database

MongoDB + Mongoose

Authentication

JWT + bcrypt

API communication

Axios

Routing

React Router

Notifications

React Hot Toast

2. Project architecture

event-booking-system/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.ts
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Event.ts
│   │   │   └── Booking.ts
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── eventController.ts
│   │   │   └── bookingController.ts
│   │   ├── middleware/
│   │   │   ├── authMiddleware.ts
│   │   │   ├── errorMiddleware.ts
│   │   │   └── validate.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   ├── eventRoutes.ts
│   │   │   └── bookingRoutes.ts
│   │   ├── utils/
│   │   │   └── asyncHandler.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.ts
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── EventCard.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── AdminRoute.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Events.tsx
│   │   │   ├── MyBookings.tsx
│   │   │   └── AdminDashboard.tsx
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
└── README.md
3. Important business logic
The backend will enforce the rules rather than relying on frontend validation.

Event codes must be unique.

Only admins can create, update, delete events, or add seats.

Users cannot book past events.

Ticket quantities must be positive whole numbers.

Booking and seat reduction happen atomically to prevent overselling.

Each booking stores the ticket price at booking time.

Only the booking owner can cancel.

Cancellation is allowed only before the event starts.

Cancelled bookings restore the available seats exactly once.

4. Download the complete project
event-booking-system.zip

Complete React + TypeScript + Node.js + MongoDB project · 41 files

Ready
Download complete source code⁠

5. How to run the project
You need Node.js and MongoDB installed, or a MongoDB Atlas account.

Step 1: Extract the ZIP

Extract event-booking-system.zip and open the project in VS Code.

Step 2: Start MongoDB

Use MongoDB Atlas or a local MongoDB replica set.

Important: This project uses MongoDB transactions for safe booking and cancellation. A replica set is required, including when running MongoDB locally.

Step 3: Start backend

Open terminal 1:

cd event-booking-system/backend

npm install

Copy .env.example to .env and configure:

PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/event_booking?replicaSet=rs0
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
Start:

npm run dev

Backend http://localhost:5000

Step 4: Start frontend

Open terminal 2:

cd event-booking-system/frontend

npm install
npm run dev

Frontend http://localhost:5173

6. Admin account setup
Registration automatically creates a normal user. It does not allow users to register themselves as admins.

To promote an account, open MongoDB Compass or mongosh and execute:

use event_booking

db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)

Log out and log in again to receive a JWT containing the updated role.

7. API endpoints included
Method

Endpoint

Access

POST

/api/auth/register

Public

POST

/api/auth/login

Public

GET

/api/events

Public

GET

/api/events/search

Public

POST

/api/events

Admin

PUT

/api/events/:id

Admin

DELETE

/api/events/:id

Admin

POST

/api/events/:id/book

User

POST

/api/events/:id/add-seats

Admin

GET

/api/bookings/me

User

POST

/api/bookings/:id/cancel

Booking owner

8. Application functionality
All your events, one smart dashboard. by Akansha Gupta on Dribbble
User dashboard

Browse upcoming events, search, filter, and book tickets.

Glowpass | Event booking page login page by Prateek Sahu on Dribbble
Authentication

Register, login, JWT authorization, and role-based access.

Event Management System by Nishant sharma for illuminz on Dribbble
Admin dashboard

Create, edit, delete events and manage available seats.

Ticketing Responsive Website UX & UI :: Behance
My bookings

View booking history, total ticket costs, and cancel eligible bookings.

One important note: The ZIP contains the complete source implementation, but I haven't executed it against your MongoDB instance or run an end-to-end test. Configure your database and environment variables before using it.

My recommendation: First run the backend, verify registration and login in Postman, then start the frontend and test booking and cancellation. This will help you identify any setup issues before submission.


Context window full
Start a new chat with an automatic summary of this conversation, or upgrade to continue here with more context available in every chat.

how share copilot history in vs code 


Outputs

event-booking-system.zip
File
Could not open chat sharing

