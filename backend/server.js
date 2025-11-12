import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import petRoutes from "./routes/petRoutes.js";
import ownerRoutes from "./routes/ownerRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/api/pets", petRoutes);
app.use("/api/owners", ownerRoutes);
app.use("/api/appointments", appointmentRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


