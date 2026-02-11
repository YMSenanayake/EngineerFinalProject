import mongoose from "mongoose";

const TrainSchema = new mongoose.Schema({
  trainId: { type: String, required: true, unique: true },
  trainName: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ["On Time", "Delayed", "Cancelled", "Arriving"], 
    default: "On Time" 
  },
  nextStop: { type: String, required: true },
  currentStop: { type: String, default: null },
  speed: { type: Number, default: 0 },
  capacity: { type: Number, default: 200 },
  passengers: { type: Number, default: 0 },
  lastUpdated: { type: Date, default: Date.now }
});

// Auto-update lastUpdated timestamp before saving
TrainSchema.pre("save", function(next) {
  this.lastUpdated = Date.now();
  next();
});

export default mongoose.model("Train", TrainSchema);