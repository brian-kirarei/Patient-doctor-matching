import express from "express";
import cors from "cors";
import diagnoseRoute from "./routes/diagnose.js"; // import the route

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/diagnose", diagnoseRoute);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
