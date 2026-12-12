// import dotenv from "dotenv";
// dotenv.config();
// import app from "./app";
// import { connectDB } from "./config/db";
// import { seedDemoEvents } from "./seed/seedDemoEvents";

// const port = Number(process.env.PORT || 5000);
// connectDB()
//   .then(seedDemoEvents)
//   .then(() => {
//     app.listen(port, () => console.log(`API running at http://localhost:${port}`));
//   })
//   .catch((error) => {
//     console.error("Failed to start server:", error);
//     process.exit(1);
//   });



// import dotenv from "dotenv";
// dotenv.config();

// import app from "./app";
// import { connectDB } from "./config/db";
// import { seedDemoEvents } from "./seed/seedDemoEvents";

// const port = Number(process.env.PORT || 5000);

// connectDB()
//   .then(seedDemoEvents)
//   .then(() => {
//     app.listen(port, () => {
//       console.log(`API running at http://localhost:${port}`);
//       console.log("Allowed frontend origins: http://localhost:5173, http://localhost:5174");
//     });
//   })
//   .catch((error) => {
//     console.error("Failed to start server:", error);
//     process.exit(1);
//   });



import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDB } from "./config/db";
import { seedDemoEvents } from "./seed/seedDemoEvents";

const PORT = Number(process.env.PORT || 5001);

async function startServer() {
  try {
    await connectDB();
    console.log("MongoDB connected successfully");

    await seedDemoEvents();
    console.log("Demo events seeded successfully");

    app.listen(PORT, () => {
      console.log(`Backend running at http://localhost:${PORT}`);
      console.log(`API available at http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error("Backend startup failed:", error);
    process.exit(1);
  }
}

startServer();
