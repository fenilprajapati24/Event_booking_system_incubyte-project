I’ll trace the event model and booking/cancellation flows first, then make the smallest consistent backend and UI changes and run the relevant checks.

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\backend\\src\\models\\Event.ts"
}

Find files matching `**/*{Booking,booking,Event,event}*`

Find files matching `**/package.json`

Search for `seat|booking|cancel|availableSeats|capacity`

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\backend\\src\\controllers\\bookingController.ts"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\backend\\src\\controllers\\eventController.ts"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\backend\\src\\models\\Booking.ts"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\backend\\src\\routes\\bookingRoutes.ts"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\frontend\\src\\pages\\Events.tsx"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\frontend\\src\\components\\EventCard.tsx"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\frontend\\src\\pages\\MyBookings.tsx"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\frontend\\src\\pages\\AdminDashboard.tsx"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\frontend\\src\\types\\index.ts"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\backend\\package.json"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\backend\\src\\routes\\eventRoutes.ts"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\backend\\src\\app.ts"
}

Read 
Completed with input: {
  "path": "D:\\in2\\event-booking-system\\frontend\\package.json"
}

Search for `seatsAvailable|addSeats|bookEvent|cancelBooking`

Find files matching `**/*.{test,spec}.{ts,tsx,js,jsx}`

The app already tracks seat counts and applies them during booking and cancellation. I found one related inventory bug: editing an event can save a stale seat count over recent bookings. I’m fixing that update path and making the refreshed availability visible in booking history.

Edit , , , , 

Ran terminal command: npm run build
Tool execution failed with exit code -4058

Ran terminal command: npm run build
Tool execution failed with exit code -4058

Ran terminal command: Set-Location 'D:\in2\event-booking-system\backend'; npm run build
Tool execution failed with exit code 2

Ran terminal command: Set-Location 'D:\in2\event-booking-system\frontend'; npm run build

Edit 

The frontend build passed. The backend build caught a TypeScript narrowing issue in the new partial-update validation; I’ve corrected it and am rerunning the backend build now.

Ran terminal command: Set-Location 'D:\in2\event-booking-system\backend'; npm run build

Edit 

Ran terminal command: Set-Location 'D:\in2\event-booking-system\frontend'; npm run build

Edit 

Edit 

Ran terminal command: Set-Location 'D:\in2\event-booking-system\frontend'; npm run build

Completed the seat-availability flow. Event listings show available seats; booking reduces the count, and cancellation restores it. Booking history now also shows current availability.

I fixed event edits so unchanged seat counts aren’t resubmitted and overwrite newer bookings. Admins can still deliberately edit the count or add seats. The `Event model` already had the required seat field.

Both backend and frontend builds pass.
