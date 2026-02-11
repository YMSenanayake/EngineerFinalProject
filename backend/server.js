import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import trainRoutes from "./routes/trains.js";
import schedulesRoutes from "./routes/schedules.js";
import newsRoutes from "./routes/news.js";

const app = express();

// --- Middleware ---
app.use(cors({
  origin: ['http://localhost:5173', 'https://final-year-project-mobile-app-backe.vercel.app/'],
  credentials: true
}));
app.use(express.json());

// --- Database Connection ---
// Updated connection string with database name and proper options
const MONGO_URI = process.env.MONGO_URI || 
  "mongodb+srv://plantzenagri_db_user:Ky39aqTms4HmeQGC@cluster0.d4ursph.mongodb.net/?appName=Cluster0";

// Connect with better error handling and logging
mongoose.connect(MONGO_URI, {
  serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds
})
  .then(() => {
    console.log("✓ MongoDB connected successfully");
    console.log("  Database:", mongoose.connection.name);
    console.log("  Host:", mongoose.connection.host);
  })
  .catch(err => {
    console.error("✗ MongoDB connection FAILED:");
    console.error("  Error:", err.message);
    console.error("  Code:", err.code);
    
    // Specific error messages
    if (err.message.includes('authentication failed')) {
      console.error("  → Check username/password in connection string");
    } else if (err.message.includes('ENOTFOUND')) {
      console.error("  → Check cluster URL is correct");
    } else if (err.message.includes('timeout')) {
      console.error("  → Check MongoDB Atlas Network Access (IP whitelist)");
      console.error("  → Add 0.0.0.0/0 to allow all IPs");
    }
  });

// Monitor connection events
mongoose.connection.on('error', (err) => {
  console.error('MongoDB runtime error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected. Attempting to reconnect...');
});

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB reconnected');
});

// --- IoT Sensor Data Model (Temperature/Humidity) ---
const DataSchema = new mongoose.Schema({
  temperature: Number,
  humidity: Number,
  timestamp: { type: Date, default: Date.now }
});

const Data = mongoose.model("Data", DataSchema);

// --- Routes ---

// Root endpoint for health check
app.get("/", (req, res) => {
  const mongoStatus = mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected';
  
  res.json({ 
    message: "🚂 Train Tracking API is running",
    status: "OK",
    mongodb: mongoStatus,
    database: mongoose.connection.name || 'Not connected',
    endpoints: {
      trains: "/api/trains",
      schedules: "/api/schedules",
      news: "/api/news",
      iot: "/upload",
      health: "/health"
    },
    environment: process.env.NODE_ENV || 'development'
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  const health = {
    status: "OK",
    timestamp: new Date().toISOString(),
    mongodb: {
      connected: mongoose.connection.readyState === 1,
      readyState: mongoose.connection.readyState,
      // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
      database: mongoose.connection.name,
      host: mongoose.connection.host
    },
    environment: process.env.NODE_ENV || 'development'
  };
  
  const statusCode = health.mongodb.connected ? 200 : 503;
  res.status(statusCode).json(health);
});

// 1. IoT Upload Endpoint (for DHT11/DHT22 sensors)
app.post("/upload", async (req, res) => {
  try {
    console.log("📨 IoT Data received:", JSON.stringify(req.body));
    
    if (!req.body.temperature || req.body.humidity === undefined) {
      console.warn("⚠ Missing required fields");
      return res.status(400).json({ error: "temperature and humidity are required" });
    }
    
    const data = new Data({
      temperature: parseFloat(req.body.temperature),
      humidity: parseFloat(req.body.humidity)
    });
    
    const savedData = await data.save();
    console.log("✓ IoT Data saved:", savedData._id);
    res.status(200).json({ message: "Data saved", id: savedData._id });
  } catch (err) {
    console.error("✗ Error saving data:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 2. Main API Routes
app.use("/api/trains", trainRoutes);       // Handles tracking, locations, train details
app.use('/api/schedules', schedulesRoutes); // Handles time tables
app.use('/api/news', newsRoutes);           // Handles admin news

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// --- Local Development Server ---
// Only start server if not in Vercel environment
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚂 Train Tracking Server running on port ${PORT}`);
    console.log(`👉 Root:         http://localhost:${PORT}/`);
    console.log(`👉 Health Check: http://localhost:${PORT}/health`);
    console.log(`👉 IoT Endpoint: http://localhost:${PORT}/upload`);
    console.log(`👉 Train API:    http://localhost:${PORT}/api/trains`);
  });
}

// Export for Vercel
export default app;