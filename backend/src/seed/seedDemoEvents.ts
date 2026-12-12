import Event from "../models/Event";

export async function seedDemoEvents(): Promise<void> {
  const now = new Date();
  const at = (daysAhead: number, hour: number) => {
    const date = new Date(now);
    date.setDate(date.getDate() + daysAhead);
    date.setHours(hour, 0, 0, 0);
    return date;
  };

  const demoEvents = [
    { eventCode: "EVT-CON-001", name: "Rhythm Nights Live", venue: "Riverfront Event Centre, Ahmedabad", category: "concert", dateTime: at(7, 19), ticketPrice: 799, seatsAvailable: 120, description: "An energetic evening of live music, local artists and unforgettable performances." },
    { eventCode: "EVT-TEC-002", name: "Gujarat Tech Summit", venue: "University Convention Hall, Gandhinagar", category: "conference", dateTime: at(12, 10), ticketPrice: 499, seatsAvailable: 200, description: "Technology talks, startup showcases and practical sessions with industry speakers." },
    { eventCode: "EVT-CRI-003", name: "City Premier Cricket Final", venue: "Narendra Modi Stadium, Ahmedabad", category: "sports", dateTime: at(18, 18), ticketPrice: 599, seatsAvailable: 350, description: "Experience the excitement of a live city cricket championship final." },
    { eventCode: "EVT-THE-004", name: "The Gujarati Stage Show", venue: "Tagore Hall, Ahmedabad", category: "theatre", dateTime: at(23, 20), ticketPrice: 350, seatsAvailable: 90, description: "A family-friendly Gujarati comedy and theatre performance." },
    { eventCode: "EVT-WRK-005", name: "AI & Automation Workshop", venue: "GIFT City, Gandhinagar", category: "workshop", dateTime: at(29, 11), ticketPrice: 999, seatsAvailable: 60, description: "A hands-on introduction to AI tools, workflow automation and real-world use cases." },
    { eventCode: "EVT-MUS-006", name: "Acoustic Sunset Festival", venue: "Kankaria Event Ground, Ahmedabad", category: "concert", dateTime: at(36, 17), ticketPrice: 649, seatsAvailable: 150, description: "A relaxed outdoor music festival featuring acoustic performances and food stalls." }
  ];

  const result = await Event.bulkWrite(demoEvents.map((event) => ({
    updateOne: {
      filter: { eventCode: event.eventCode },
      update: { $setOnInsert: event },
      upsert: true
    }
  })));
  if (result.upsertedCount > 0) console.log(`Added ${result.upsertedCount} sample event(s).`);
}
