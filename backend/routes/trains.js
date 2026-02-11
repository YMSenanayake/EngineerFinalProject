import express from "express";
import Train from "../models/Train.js";

const router = express.Router();

// GET all trains (Frontend will poll this)
router.get("/", async (req, res) => {
  try {
    const trains = await Train.find().sort({ lastUpdated: -1 });
    res.status(200).json(trains);
  } catch (err) {
    console.error("Error fetching trains:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET single train by ID
router.get("/:trainId", async (req, res) => {
  try {
    const train = await Train.findOne({ trainId: req.params.trainId });
    if (!train) {
      return res.status(404).json({ error: "Train not found" });
    }
    res.status(200).json(train);
  } catch (err) {
    console.error("Error fetching train:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST update location (Used by IoT devices or Simulation Scripts)
router.post("/update-location", async (req, res) => {
  try {
    const { 
      trainId, 
      trainName, 
      latitude, 
      longitude, 
      status, 
      nextStop, 
      currentStop, 
      speed, 
      passengers 
    } = req.body;

    // Validate required fields
    if (!trainId || !trainName || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ 
        error: "trainId, trainName, latitude, and longitude are required" 
      });
    }

    // Find and Update, or Create if it doesn't exist (upsert: true)
    const train = await Train.findOneAndUpdate(
      { trainId },
      {
        trainName,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        status: status || "On Time",
        nextStop: nextStop || "Unknown",
        currentStop: currentStop || null,
        speed: speed ? parseFloat(speed) : 0,
        passengers: passengers ? parseInt(passengers) : 0,
        lastUpdated: Date.now()
      },
      { new: true, upsert: true }
    );

    console.log(`✓ Train ${trainId} location updated.`);
    res.status(200).json({ message: "Train updated", train });
  } catch (err) {
    console.error("Error updating train:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// DELETE train
router.delete("/:trainId", async (req, res) => {
  try {
    const train = await Train.findOneAndDelete({ trainId: req.params.trainId });
    if (!train) {
      return res.status(404).json({ error: "Train not found" });
    }
    res.status(200).json({ message: "Train deleted", train });
  } catch (err) {
    console.error("Error deleting train:", err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;