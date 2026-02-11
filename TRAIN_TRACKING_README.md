# 🚂 Train Tracking System

A real-time train tracking application with a Leaflet map interface. Tracking devices send GPS data to MongoDB, and the frontend displays live train locations with status, speed, and passenger information.

## Features

✨ **Real-time Train Tracking**
- Live GPS coordinates on interactive Leaflet map
- Auto-refresh every 5 seconds
- Train status indicators (On Time, Delayed, Cancelled, Arriving)

🗺️ **Interactive Map**
- OpenStreetMap tiles
- Train markers with custom emojis
- Click markers to view detailed information
- Sidebar with train list

📊 **Train Information**
- Train name and ID
- Current location and next stop
- Speed (km/h)
- Passenger count vs capacity
- Last update timestamp

## Backend API Endpoints

### Get All Trains
```bash
GET http://localhost:3000/api/trains
```

### Get Single Train
```bash
GET http://localhost:3000/api/trains/:trainId
```

### Update/Create Train Location
```bash
POST http://localhost:3000/api/trains/update-location
Content-Type: application/json

{
  "trainId": "TR001",
  "trainName": "Express North",
  "latitude": 7.2906,
  "longitude": 80.6337,
  "status": "On Time",
  "nextStop": "Kandy",
  "currentStop": "Colombo",
  "speed": 85,
  "passengers": 150
}
```

**Required Fields:**
- `trainId` - Unique train identifier
- `trainName` - Display name
- `latitude` - Current latitude
- `longitude` - Current longitude

**Optional Fields:**
- `status` - "On Time" | "Delayed" | "Cancelled" | "Arriving" (default: "On Time")
- `nextStop` - Next station (default: "Unknown")
- `currentStop` - Current station
- `speed` - Speed in km/h
- `passengers` - Current passenger count
- `capacity` - Total capacity (default: 200)

### Delete Train
```bash
DELETE http://localhost:3000/api/trains/:trainId
```

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Update MongoDB connection in `server.js` if needed.

### 2. Start Backend Server

```bash
npm run server
```

Server runs on `http://localhost:3000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

### 4. Start Frontend

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## Testing

### Option 1: Using the Test Script

```bash
cd backend
node utils/testTrains.js
```

This populates 5 sample trains with realistic data.

### Option 2: Manual API Calls

Use curl or Postman:
```bash
curl -X POST http://localhost:3000/api/trains/update-location \
  -H "Content-Type: application/json" \
  -d '{
    "trainId": "TR001",
    "trainName": "Express North",
    "latitude": 7.2906,
    "longitude": 80.6337,
    "status": "On Time",
    "nextStop": "Kandy",
    "currentStop": "Colombo",
    "speed": 85,
    "passengers": 150
  }'
```

### Option 3: IoT Device Integration

Your tracking devices should POST to the same endpoint:
```
POST http://your-server:3000/api/trains/update-location
```

With GPS coordinates and train data.

## Database Schema

### Train Model
```javascript
{
  _id: ObjectId,
  trainId: String (unique),
  trainName: String,
  latitude: Number,
  longitude: Number,
  status: String,
  nextStop: String,
  currentStop: String,
  speed: Number,
  capacity: Number,
  passengers: Number,
  lastUpdated: Date
}
```

## Frontend Components

### TrainTracking.jsx
Main component that:
- Fetches trains from backend API
- Renders Leaflet map with train markers
- Shows train list sidebar
- Real-time updates every 5 seconds

## Technologies Used

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- CORS enabled

**Frontend:**
- React 19
- Leaflet + React-Leaflet
- Tailwind CSS

## Troubleshooting

### Backend not connecting to MongoDB
- Check MongoDB connection string in `server.js`
- Ensure internet connection for cloud database
- Check firewall/security group rules

### Map not loading trains
- Ensure backend is running on port 3000
- Check browser console for errors
- Verify CORS is enabled in server.js

### Trains not updating
- Check that tracking devices are posting to correct endpoint
- Verify request body has required fields
- Check MongoDB connection and storage

## Future Enhancements

- 🔔 Alert notifications for delays/cancellations
- 📱 Mobile-optimized UI
- 👤 User authentication
- 🛤️ Route visualization
- 💾 Historical tracking data
- 📈 Analytics dashboard
- 🔗 Real-time WebSocket updates

## License

ISC
