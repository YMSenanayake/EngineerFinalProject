import mongoose from "mongoose";

const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  throw new Error("MONGO_URI environment variable is not set");
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(mongoUri).then((mongoose) => {
      return mongoose;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

const DataSchema = new mongoose.Schema({
  temperature: Number,
  humidity: Number,
  timestamp: { type: Date, default: Date.now }
});

const Data = mongoose.models.Data || mongoose.model("Data", DataSchema);

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await connectDB();

    console.log("📨 Request received:", JSON.stringify(req.body));

    if (!req.body.temperature || req.body.humidity === undefined) {
      console.warn("⚠ Missing required fields");
      return res.status(400).json({ error: "temperature and humidity are required" });
    }

    const data = new Data({
      temperature: parseFloat(req.body.temperature),
      humidity: parseFloat(req.body.humidity)
    });

    const savedData = await data.save();
    console.log("✓ Data saved to MongoDB:", savedData);

    res.status(200).json({ message: "Data saved", id: savedData._id });
  } catch (err) {
    console.error("✗ Error saving data:", err.message);
    res.status(500).json({ error: err.message });
  }
}
